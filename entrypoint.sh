#!/bin/bash
# ============================================================
# Entrypoint per nginx + certbot
# Sostituisce variabili, ottiene certificati, avvia nginx
# ============================================================

set -euo pipefail

# Variabili richieste
: "${DOMAIN:?DOMAIN non impostato}"
: "${CERTBOT_EMAIL:?CERTBOT_EMAIL non impostato}"

echo "=== NGINX + CERTBOT ENTRYPOINT ==="
echo "Dominio: $DOMAIN"
echo "Email: $CERTBOT_EMAIL"

# 1. Sostituisci variabili nel template nginx
echo "Configurazione nginx..."
envsubst '${DOMAIN}' < /etc/nginx/nginx.conf.template > /etc/nginx/nginx.conf

# Verifica sintassi
nginx -t

# 2. Avvia nginx in background (solo HTTP per validazione certbot)
echo "Avvio nginx (HTTP only)..."
nginx

# 3. Ottieni/rinnova certificato Let's Encrypt
echo "Richiesta certificato Let's Encrypt per $DOMAIN..."

if [ ! -f "/etc/letsencrypt/live/$DOMAIN/fullchain.pem" ]; then
    echo "Primo certificato..."
    certbot certonly \
        --nginx \
        --non-interactive \
        --agree-tos \
        --email "$CERTBOT_EMAIL" \
        -d "$DOMAIN" \
        --redirect \
        --hsts \
        --staple-ocsp \
        --must-staple \
        --keep-until-expiring
else
    echo "Certificato esistente, tentativo rinnovo..."
    certbot renew --nginx --non-interactive --quiet || true
fi

# 4. Ricarica nginx con configurazione HTTPS completa
echo "Ricarica nginx con HTTPS..."
nginx -s reload

# 5. Setup rinnovo automatico (cron)
echo "0 3 * * * certbot renew --nginx --quiet && nginx -s reload" > /etc/crontabs/root
crond -f -l 8 &

# 6. Mantieni container vivo seguendo log nginx
echo "=== NGINX AVVIATO ==="
tail -f /var/log/nginx/access.log /var/log/nginx/error.log