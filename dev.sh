#!/usr/bin/env bash
set -euo pipefail

# ── Colours ────────────────────────────────────────────────────────
GREEN='\033[0;32m'; YELLOW='\033[1;33m'; RED='\033[0;31m'; RESET='\033[0m'
info()    { echo -e "${GREEN}▶ $*${RESET}"; }
warn()    { echo -e "${YELLOW}⚠ $*${RESET}"; }
error()   { echo -e "${RED}✖ $*${RESET}"; exit 1; }

# ── Ensure Docker is on PATH ────────────────────────────────────────
for docker_path in \
  "/usr/local/bin" \
  "/usr/bin" \
  "$HOME/.docker/bin" \
  "/Applications/Docker.app/Contents/Resources/bin"
do
  [ -x "$docker_path/docker" ] && export PATH="$docker_path:$PATH" && break
done

# ── 1. Node 23 via nvm ─────────────────────────────────────────────
info "Loading Node 23..."
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] || error "nvm not found. Install it from https://github.com/nvm-sh/nvm"
source "$NVM_DIR/nvm.sh"
nvm use 23 --silent || error "Node 23 not installed. Run: nvm install 23"

# ── 2. npm install (skips if node_modules is fresh) ────────────────
if [ ! -d node_modules ] || [ package.json -nt node_modules ]; then
  info "Installing dependencies..."
  npm install --silent
else
  info "Dependencies up to date — skipping install."
fi

# ── 3. Start the database ──────────────────────────────────────────
info "Starting PostgreSQL..."
if ! docker info &>/dev/null; then
  warn "Docker is not running — waiting for Docker Desktop to start..."
  warn "Please open Docker Desktop now."
  WAIT=0
  until docker info &>/dev/null; do
    printf '.'
    sleep 2
    WAIT=$((WAIT + 2))
    if [ $WAIT -ge 120 ]; then
      echo ""
      error "Docker did not start after 2 minutes. Please start Docker Desktop and try again."
    fi
  done
  echo ""
  info "Docker is ready."
fi

docker compose up db -d --quiet-pull

info "Waiting for Postgres to be ready..."
until [ "$(docker inspect --format='{{.State.Health.Status}}' "$(docker compose ps -q db)")" = "healthy" ] 2>/dev/null; do
  printf '.'
  sleep 1
done
echo ""

# ── 4. Prisma migrate ──────────────────────────────────────────────
info "Running database migrations..."
# Use 'migrate dev' on first run (creates migration files); 'migrate deploy' if they already exist.
if [ -d prisma/migrations ] && [ "$(ls -A prisma/migrations 2>/dev/null)" ]; then
  npx prisma migrate deploy --schema prisma/schema.prisma 2>/dev/null \
    || warn "migrate deploy had warnings — check above output."
else
  npx prisma migrate dev --name init --schema prisma/schema.prisma 2>/dev/null \
    || warn "migrate dev had warnings — check above output."
fi

# ── 5. Start Next.js dev server ────────────────────────────────────
info "Starting dev server at http://localhost:3000"
echo ""
npm run dev
