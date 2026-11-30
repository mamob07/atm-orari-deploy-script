# Deploy VPS - Orari ATM in Tempo Reale (NGINX + CERTBOT)

Deploy completo su VPS con Docker: Next.js + Payload CMS + PostgreSQL + **ATM Proxy Esterno** + NGINX + Let's Encrypt (certbot).

> **Nota**: L'ATM Proxy è **già in funzione** su `https://atm-proxy.matteomobilio.eu.org` e viene usato come servizio esterno.

---

## 📋 Prerequisiti VPS

- **OS**: Ubuntu 22.04/24.04 o Debian 12
- **RAM**: Min 2 GB (consigliato 4 GB per build + runtime)
- **CPU**: 2 vCPU
- **Disco**: 20 GB liberi
- **Docker** + **Docker Compose** installati
- **Dominio** puntato all'IP del VPS (A record)
- **Porte 80/443 aperte** (firewall/cloud provider)

```bash
# Installa Docker + Compose
curl -fsSL https://get.docker.com | sh
sudo usermod -aG docker $USER
newgrp docker

# Verifica
docker compose version
```

---

## 🚀 Deploy Rapido

### 1. Clona repo e prepara

```bash
# Sul VPS
cd /home/ubuntu
git clone https://github.com/mamob07/atm-orari-deploy-script.git atm-orari
cd atm-orari
```

### 2. Configura variabili

```bash
cp deploy/.env.production.template .env
nano .env
```

**Compila TUTTI i campi `CHANGE_ME_*`:**

```bash
# Genera secret sicuri
openssl rand -base64 32  # Per PAYLOAD_SECRET
openssl rand -base64 32  # Per POSTGRES_PASSWORD
```

**Imposta dominio ed email certbot:**
```bash
DOMAIN=atm.tuodominio.com
CERTBOT_EMAIL=admin@tuodominio.com
```

> **ATMPROXY_URL** è già preimpostato su `https://atm-proxy.matteomobilio.eu.org` (proxy già in funzione)

### 3. Deploy

```bash
chmod +x deploy/deploy.sh
./deploy/deploy.sh first
```

Cosa succede:
1. Build immagini app + nginx (~5-10 min)
2. Avvia container (postgres → app → nginx)
3. **Nginx ottiene certificato Let's Encrypt automaticamente**
4. Configura rinnovo automatico (cron 03:00)
5. Verifica HTTPS su `https://${DOMAIN}/api/health`

---

## 🔧 Struttura Servizi

| Servizio | Porta Interna | Porta Esterna | Descrizione |
|----------|---------------|---------------|-------------|
| **nginx** | 80/443 | 80/443 | Reverse proxy + SSL (certbot) |
| **app** | 3001 | - | Next.js + Payload CMS |
| **postgres** | 5432 | - | Database Payload |
| **atm-proxy** | 8000 | 443 | **ESTERNO** - Già in funzione su atm-proxy.matteomobilio.eu.org |

---

## 📝 Primo Accesso Payload Admin

1. Vai su `https://tuodominio.com/admin`
2. Crea il primo utente admin (email/password)
3. Configura: Settings → Access Control → Ruoli utenti

---

## 🔄 Deploy Aggiornamenti

```bash
cd /home/ubuntu/atm-orari
git pull
./deploy/deploy.sh update
```

---

## 🗄️ Backup Database

```bash
# Backup
./deploy/deploy.sh backup

# Ripristino
./deploy/deploy.sh restore /home/ubuntu/backups/atm_backup_2026-11-30_1200.sql.gz
```

---

## 🐛 Troubleshooting

### Build fallisce (memoria)
```bash
# Aggiungi swap se RAM < 4GB
sudo fallocate -l 2G /swapfile
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile
```

### Certificato SSL non generato
```bash
./deploy/deploy.sh logs nginx
# Verifica:
# - Porta 80/443 aperte su firewall/VPS
# - DNS A record corretto -> IP VPS
# - CERTBOT_EMAIL valida
# - DOMAIN corretto in .env
```

### Rinnovo certificato automatico
```bash
# Il cron inside nginx container gestisce il rinnovo (ogni giorno alle 3:00)
./deploy/deploy.sh ssl
# Opzioni: 1) Rinnovo manuale  2) Verifica  3) Forza rinnovo
```

### Payload non connette a DB
```bash
./deploy/deploy.sh logs app
# Verifica: DATABASE_URI corretta, postgres healthy
docker compose exec postgres pg_isready -U atm_user
```

### ATM Proxy non risponde
```bash
# Test proxy esterno
curl https://atm-proxy.matteomobilio.eu.org/health
curl "https://atm-proxy.matteomobilio.eu.org/arrivi/12892"
```

---

## 📁 Struttura File Deploy

```
deploy/
├── docker-compose.yml          # Orchestrazione (app + postgres + nginx)
├── Dockerfile.app              # Next.js + Payload (standalone)
├── Dockerfile.nginx            # Nginx + Certbot
├── nginx.conf                  # Config nginx principale
├── atm-site.conf               # Virtual host ATM (template)
├── entrypoint.sh               # Entrypoint nginx + certbot
├── .env.production.template    # Template variabili
├── payload.config.production.ts # Payload config standalone
├── deploy.sh                   # Script deploy automatico
├── requirements.txt            # Dipendenze Python (per reference)
└── README.md                   # Questo file
```

---

## 🔐 Sicurezza

- **NGINX**: HTTPS obbligatorio, HSTS, security headers, rate limiting
- **Certbot**: Certificati Let's Encrypt, rinnovo automatico (cron 03:00)
- **Rate Limiting**: API (30r/s), Admin (10r/s), Proxy (60r/s)
- **Payload**: Secret JWT, CSRF/CORS configurati
- **PostgreSQL**: Solo rete interna Docker, password forte
- **ATM Proxy**: Servizio esterno separato
- **Non-root**: Tutti i container girano come utente non-root

---

## 📊 Monitoring Base

```bash
# Stato container
docker compose ps

# Risorse
docker stats

# Log app
./deploy/deploy.sh logs app

# Log nginx
./deploy/deploy.sh logs nginx

# Status completo
./deploy/deploy.sh status
```

---

## 🔄 Migrazione da Figma Make

| Componente | Figma Make | VPS Standalone |
|------------|------------|----------------|
| DB | Gestito Figma | **PostgreSQL tuo** |
| Auth Admin | Figma SSO | **Payload native** |
| Storage | Figma Cloud | **Filesystem / S3** |
| Config | `buildFigmaConfig()` | **`buildConfig()` + `postgresAdapter`** |
| Env | Iniettate da sboxd | **`.env` manuale** |
| Deploy | `figma make deploy` | **`docker compose up -d`** |
| SSL | Gestito Figma | **Certbot (Let's Encrypt)** |
| Reverse Proxy | Figma | **NGINX** |
| ATM Proxy | Interno | **Esterno (già attivo)** |

**Nota**: Il codice Payload (`collections/`, `globals/`, `jobs/`, `access/`) rimane **invariato**. Cambia solo `payload.config.ts` (usa `deploy/payload.config.production.ts` come base).