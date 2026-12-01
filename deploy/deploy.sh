#!/bin/bash
# ============================================================
# Script deploy automatico per VPS (app + postgres only)
# NGINX + SSL gestiti dal reverse proxy esterno sulla VPS
# Uso: ./deploy.sh [first|update|logs|backup|restore|status]
# ============================================================

set -euo pipefail

COMPOSE_FILE="docker-compose.yml"
ENV_FILE=".env"

# Colori
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

log() { echo -e "${GREEN}[$(date +'%H:%M:%S')] $1${NC}"; }
warn() { echo -e "${YELLOW}[$(date +'%H:%M:%S')] $1${NC}"; }
error() { echo -e "${RED}[$(date +'%H:%M:%S')] $1${NC}"; }

check_env() {
    if [[ ! -f "$ENV_FILE" ]]; then
        error "File $ENV_FILE non trovato! Copia da .env.production.template"
        exit 1
    fi
    source "$ENV_FILE"
    if [[ "$PAYLOAD_SECRET" == "CHANGE_ME_"* ]] || [[ "$POSTGRES_PASSWORD" == "CHANGE_ME_"* ]]; then
        error "Variabili CHANGE_ME_* non compilate in $ENV_FILE"
        exit 1
    fi
    if [[ -z "${DOMAIN:-}" ]]; then
        error "DOMAIN deve essere impostato in $ENV_FILE"
        exit 1
    fi
}

cmd_first() {
    log "=== PRIMO DEPLOY (app + postgres) ==="
    check_env

    log "Build immagini (prima volta, 5-10 min)..."
    docker compose -f "$COMPOSE_FILE" build --no-cache

    log "Avvio servizi..."
    docker compose -f "$COMPOSE_FILE" up -d

    log "Attesa health checks..."
    sleep 15

    # Verifica su HTTP locale (SSL gestito da reverse proxy esterno)
    if curl -sf "http://localhost:3001/api/health" > /dev/null; then
        log "✅ Deploy completato! App raggiungibile su http://localhost:3001"
        log "🔐 Configura reverse proxy VPS per ${DOMAIN} -> http://localhost:3001"
        log "📊 ATM Proxy: ${ATMPROXY_URL}/arrivi/12892"
    else
        warn "Health check fallito, controlla log: docker compose logs -f app"
    fi
}

cmd_update() {
    log "=== AGGIORNAMENTO ==="
    check_env

    log "Pull codice..."
    git pull

    log "Rebuild app..."
    docker compose -f "$COMPOSE_FILE" build --no-cache app

    log "Riavvio app..."
    docker compose -f "$COMPOSE_FILE" up -d app

    log "Attesa health check..."
    sleep 10

    if curl -sf "http://localhost:3001/api/health" > /dev/null; then
        log "✅ Aggiornamento completato!"
    else
        warn "Health check fallito: docker compose logs -f app"
    fi
}

cmd_logs() {
    local service="${2:-}"
    docker compose -f "$COMPOSE_FILE" logs -f "$service"
}

cmd_backup() {
    local BACKUP_DIR="/home/ubuntu/backups"
    mkdir -p "$BACKUP_DIR"
    local FILE="$BACKUP_DIR/atm_backup_$(date +%F_%H%M).sql"

    log "Backup database -> $FILE"
    docker compose -f "$COMPOSE_FILE" exec -T postgres pg_dump -U "$POSTGRES_USER" "$POSTGRES_DB" > "$FILE"
    gzip "$FILE"
    log "Backup completato: ${FILE}.gz"

    # Mantieni solo ultimi 7 backup
    find "$BACKUP_DIR" -name "atm_backup_*.sql.gz" -mtime +7 -delete
}

cmd_restore() {
    local FILE="${2:-}"
    if [[ -z "$FILE" ]] || [[ ! -f "$FILE" ]]; then
        error "Uso: ./deploy.sh restore <file.sql.gz>"
        exit 1
    fi

    warn "ATTENZIONE: sovrascrive database corrente!"
    read -p "Confermi? (y/N) " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        log "Annullato"
        exit 0
    fi

    log "Ripristino da $FILE..."
    gunzip -c "$FILE" | docker compose -f "$COMPOSE_FILE" exec -T postgres psql -U "$POSTGRES_USER" "$POSTGRES_DB"
    log "Ripristino completato"
}

cmd_status() {
    log "=== STATO SERVIZI ==="
    docker compose -f "$COMPOSE_FILE" ps
    echo
    log "=== RISORSE ==="
    docker stats --no-stream
    echo
    log "=== HEALTH CHECK ==="
    curl -sf "http://localhost:3001/api/health" && echo " ✅ OK" || echo " ❌ FAIL"
}

# Main
case "${1:-}" in
    first) cmd_first ;;
    update) cmd_update ;;
    logs) cmd_logs "$@" ;;
    backup) cmd_backup ;;
    restore) cmd_restore "$@" ;;
    status) cmd_status ;;
    *)
        echo "Uso: $0 {first|update|logs|backup|restore|status}"
        echo
        echo "  first    - Primo deploy completo (build + up)"
        echo "  update   - Aggiornamento codice (git pull + rebuild app)"
        echo "  logs     - Segui log (opzionale: servizio app|postgres)"
        echo "  backup   - Backup database (compresso, mantiene 7 giorni)"
        echo "  restore  - Ripristina backup: ./deploy.sh restore file.sql.gz"
        echo "  status   - Stato container, risorse, health check"
        exit 1
        ;;
esac