#!/bin/bash
# Setup script for Supabase self-hosted stack
# Run this once to initialize Supabase services

set -e

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
SUPABASE_DIR="$SCRIPT_DIR/supabase"

if [ ! -d "$SUPABASE_DIR" ]; then
  echo "Cloning Supabase docker setup..."
  cd "$SCRIPT_DIR"
  git clone --depth 1 --filter=blob:none --sparse https://github.com/supabase/supabase.git .supabase-tmp
  cd .supabase-tmp
  git sparse-checkout set docker
  cp -r docker "$SUPABASE_DIR"
  cd "$SCRIPT_DIR"
  rm -rf .supabase-tmp
  echo "Done cloning."
fi

cd "$SUPABASE_DIR"

if [ ! -f .env ] || grep -q "example" .env 2>/dev/null; then
  echo "Generating secrets..."
  cp .env.example .env
  sh utils/generate-keys.sh --update-env
  sh utils/add-new-auth-keys.sh --update-env
  sed -i.bak 's|SITE_URL=http://localhost:3000|SITE_URL=http://localhost:5173|' .env
  rm -f .env.bak
  echo "Secrets generated."
fi

echo ""
echo "Starting Supabase stack..."
sh run.sh start

echo ""
echo "=========================================="
echo "Supabase is running!"
echo ""
echo "Studio (Dashboard): http://localhost:8000"
echo "API:                http://localhost:8000/rest/v1/"
echo "Auth:               http://localhost:8000/auth/v1/"
echo "Realtime:           http://localhost:8000/realtime/v1/"
echo "Storage:            http://localhost:8000/storage/v1/"
echo ""
echo "Database connection string (for Prisma):"
echo "  postgresql://postgres.your-tenant-id:$(grep POSTGRES_PASSWORD .env | cut -d= -f2)@localhost:5432/postgres"
echo ""
echo "Publishable key: $(grep SUPABASE_PUBLISHABLE_KEY .env | head -1 | cut -d= -f2)"
echo "Secret key:      $(grep SUPABASE_SECRET_KEY .env | head -1 | cut -d= -f2)"
echo "=========================================="
