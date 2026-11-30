#!/bin/bash
# ============================================================
# Entrypoint per nginx + certbot (struttura sites-available/enabled)
# Sostituisce variabili, crea site config, ottiene certificati, avvia nginx
# ============================================================

set -euo pipefail

# Variabili richieste
: "${DOMAIN:?DOMAIN non impostato}"
: "${CERTBOT_EMAIL:?CERTBOT_EMAIL non impostato}"

echo "=== NGINX + CERTBOT ENTRYPOINT (sites-available/enabled) ==="
echo "Dominio: $DOMAIN"
echo "Email: $CERTBOT_EMAIL"

# 1. Crea directory necessarie
mkdir -p /etc/nginx/sites-available /etc/nginx/sites-enabled /var/www/certbot /etc/letsencrypt

# 2. Sostituisci variabili nel template site config
echo "Configurazione site virtual host..."
envsubst '${DOMAIN}' < /etc/nginx/atm-site.conf.template > /etc/nginx/sites-available/atm-site.conf

# 3. Linka in sites-enabled (se non esiste)
if [ ! -L /etc/nginx/sites-enabled/atm-site.conf ]; then
    ln -sf /etc/nginx/sites-available/atm-site.conf /etc/nginx/sites-enabled/atm-site.conf
    echo "Link creato: sites-enabled/atm-site.conf -> sites-available/atm-site.conf"
fi

# 4. Disabilita default site se esiste
if [ -L /etc/nginx/sites-enabled/default ]; then
    rm -f /etc/nginx/sites-enabled/default
    echo "Rimosso default site"
fi

# 5. Copia nginx.conf principale (già pronto con include sites-enabled/*)
# Già presente da Dockerfile

# 6. Verifica sintassi nginx
echo "Verifica configurazione nginx..."
nginx -t

# 7. Avvia nginx in background (solo HTTP per validazione certbot)
echo "Avvio nginx (HTTP only)..."
nginx

# 8. Ottieni/rinnova certificato Let's Encrypt
echo "Richiesta certificato Let's Encrypt per $DOMAIN..."

if [ ! -f "/etc/letsencrypt/live/$DOMAIN/fullchain.pem" ]; then
    echo "Primo certificato..."
    certbot certonly \
        --webroot \
        --webroot-path=/var/www/certbot \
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
    certbot renew --quiet || true
fi

# 9. Ricarica nginx con configurazione HTTPS completa
echo "Ricarica nginx con HTTPS..."
nginx -s reload

# 10. Setup rinnovo automatico (cron)
echo "0 3 * * * certbot renew --webroot --webroot-path=/var/www/certbot --quiet && nginx -s reload" > /etc/crontabs/root
crond -f -l 8 &

# 11. Mantieni container vivo seguendo log nginx
echo "=== NGINX AVVIATO ==="
tail -f /var/log/nginx/access.log /var/log/nginx/error.log