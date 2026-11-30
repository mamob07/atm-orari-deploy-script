# Deploy VPS - Orari ATM in Tempo Reale (NGINX + CERTBOT)

Deploy completo su VPS con Docker: Next.js + Payload CMS + PostgreSQL + ATM Proxy + **NGINX + Let's Encrypt (certbot)**.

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

### 1. Clona e prepara

```bash
# Sul VPS
cd /home/ubuntu
git clone <your-repo> atm-orari
cd atm-orari

# Copia file deploy nella root (necessario per COPY context)
cp -r deploy/* .
```

### 2. Configura variabili

```bash
cp .env.production.template .env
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

### 3. Build e avvia

```bash
# Prima build (ci mette 5-10 min)
docker compose build --no-cache

# Avvia
docker compose up -d

# Segui log
docker compose logs -f
```

### 4. Verifica

```bash
# Health checks
curl https://tuodominio.com/api/health
curl https://tuodominio.com/arrivi/12892

# Payload Admin
open https://tuodominio.com/admin
# Login con credenziali create al primo accesso
```

---

## 🔧 Struttura Servizi

| Servizio | Porta Interna | Porta Esterna | Descrizione |
|----------|---------------|---------------|-------------|
| **nginx** | 80/443 | 80/443 | Reverse proxy + SSL (certbot) |
| **app** | 3000 | - | Next.js + Payload CMS |
| **atm-proxy** | 8000 | - | Proxy Python per API ATM |
| **postgres** | 5432 | - | Database Payload |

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
docker compose build --no-cache app
docker compose up -d app
docker compose logs -f app
```

---

## 🗄️ Backup Database

```bash
# Backup
docker compose exec postgres pg_dump -U atm_user atm_db > backup_$(date +%F).sql

# Ripristino
cat backup_2026-11-30.sql | docker compose exec -T postgres psql -U atm_user atm_db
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
docker compose logs nginx
# Verifica:
# - Porta 80/443 aperte su firewall/VPS
# - DNS A record corretto -> IP VPS
# - CERTBOT_EMAIL valida
# - DOMAIN corretto in .env
```

### Rinnovo certificato automatico
```bash
# Il cron inside nginx container gestisce il rinnovo (ogni giorno alle 3:00)
# Verifica:
docker compose exec nginx crontab -l
# Output: 0 3 * * * certbot renew --nginx --quiet && nginx -s reload
```

### Payload non connette a DB
```bash
docker compose logs app
# Verifica: DATABASE_URI corretta, postgres healthy
docker compose exec postgres pg_isready -U atm_user
```

### ATM Proxy bloccato (403)
```bash
docker compose logs atm-proxy
# Cambia IP VPS o usa provider italiano (Aruba, Seeweb, Hetzner DE)
```

---

## 📁 File Principali

```
deploy/
├── docker-compose.yml          # Orchestrazione completa
├── Dockerfile.app              # Next.js + Payload (standalone)
├── Dockerfile.proxy            # ATM Proxy Python
├── Dockerfile.nginx            # Nginx + Certbot
├── nginx.conf                  # Config nginx (template)
├── entrypoint.sh               # Entrypoint nginx + certbot
├── .env.production.template    # Template variabili
├── payload.config.production.ts # Payload config standalone
├── deploy.sh                   # Script deploy automatico
└── README.md                   # Questo file
```

---

## 🔐 Sicurezza

- **NGINX**: HTTPS obbligatorio, HSTS, security headers, rate limiting
- **Certbot**: Certificati Let's Encrypt, rinnovo automatico (cron 3:00)
- **Rate Limiting**: API (30r/s), Admin (10r/s), Proxy (60r/s)
- **Payload**: Secret JWT, CSRF/CORS configurati
- **PostgreSQL**: Solo rete interna Docker, password forte
- **ATM Proxy**: Solo rete interna, non esposto pubblicamente
- **Non-root**: Tutti i container girano come utente non-root

---

## 📊 Monitoring Base

```bash
# Stato container
docker compose ps

# Risorse
docker stats

# Log app
docker compose logs -f app --tail=100

# Log proxy
docker compose logs -f atm-proxy

# Log nginx
docker compose logs -f nginx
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

**Nota**: Il codice Payload (`collections/`, `globals/`, `jobs/`, `access/`) rimane **invariato**. Cambia solo `payload.config.ts`.