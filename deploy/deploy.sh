#!/bin/bash
# ============================================================
# Script deploy automatico per VPS (NGINX + CERTBOT)
# Uso: ./deploy.sh [first|update|logs|backup|restore|status|ssl]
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
    if [[ -z "${DOMAIN:-}" ]] || [[ -z "${CERTBOT_EMAIL:-}" ]]; then
        error "DOMAIN e CERTBOT_EMAIL devono essere impostati in $ENV_FILE"
        exit 1
    fi
}

cmd_first() {
    log "=== PRIMO DEPLOY (NGINX + CERTBOT) ==="
    check_env

    log "Build immagini (prima volta, 5-10 min)..."
    docker compose -f "$COMPOSE_FILE" build --no-cache

    log "Avvio servizi..."
    docker compose -f "$COMPOSE_FILE" up -d

    log "Attesa health checks (nginx ottiene certificato)..."
    sleep 45

    # Verifica
    if curl -sf "https://${DOMAIN}/api/health" > /dev/null; then
        log "✅ Deploy completato! App: https://${DOMAIN}"
        log "🔐 Payload Admin: https://${DOMAIN}/admin"
        log "📊 ATM Proxy: ${ATMPROXY_URL}/arrivi/12892"
    else
        warn "Health check fallito, controlla log: docker compose logs -f nginx"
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
    sleep 15

    if curl -sf "https://${DOMAIN}/api/health" > /dev/null; then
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
    log "=== CERTIFICATI SSL ==="
    docker compose exec nginx ls -la /etc/letsencrypt/live/ 2>/dev/null || echo "Nessun certificato ancora"
}

cmd_ssl() {
    log "=== GESTIONE SSL ==="
    echo "1) Rinnovo manuale certificato"
    echo "2) Verifica certificato"
    echo "3) Forza rinnovo"
    read -p "Scelta (1-3): " choice

    case $choice in
        1)
            log "Rinnovo certificato per $DOMAIN..."
            docker compose exec nginx certbot renew --webroot --webroot-path=/var/www/certbot --quiet
            docker compose exec nginx nginx -s reload
            log "Fatto"
            ;;
        2)
            log "Verifica certificato $DOMAIN..."
            docker compose exec nginx certbot certificates
            echo
            openssl s_client -connect "${DOMAIN}:443" -servername "$DOMAIN" </dev/null 2>/dev/null | openssl x509 -noout -dates
            ;;
        3)
            log "Forza rinnovo certificato..."
            docker compose exec nginx certbot renew --force-renewal --webroot --webroot-path=/var/www/certbot --quiet
            docker compose exec nginx nginx -s reload
            log "Fatto"
            ;;
        *)
            error "Scelta non valida"
            ;;
    esac
}

# Main
case "${1:-}" in
    first) cmd_first ;;
    update) cmd_update ;;
    logs) cmd_logs "$@" ;;
    backup) cmd_backup ;;
    restore) cmd_restore "$@" ;;
    status) cmd_status ;;
    ssl) cmd_ssl ;;
    *)
        echo "Uso: $0 {first|update|logs|backup|restore|status|ssl}"
        echo
        echo "  first    - Primo deploy completo (build + up + SSL)"
        echo "  update   - Aggiornamento codice (git pull + rebuild app)"
        echo "  logs     - Segui log (opzionale: servizio app|postgres|nginx)"
        echo "  backup   - Backup database (compresso, mantiene 7 giorni)"
        echo "  restore  - Ripristina backup: ./deploy.sh restore file.sql.gz"
        echo "  status   - Stato container, risorse, certificati SSL"
        echo "  ssl      - Gestione certificati SSL (rinnovo, verifica)"
        exit 1
        ;;
esac