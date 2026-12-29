#!/usr/bin/env bash
# ACADEM_SQL — скрипт резервного копирования проекта.
# Использование: bash backups/backup.sh
# Создаёт архив проекта в backups/ (без node_modules, .git и самих архивов).
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

DATE="$(date +%Y%m%d)"
VERSION="$(sed -n 's/.*>\(v[0-9][0-9]\.[0-9][0-9]\)<.*/\1/p' index.html | head -n 1)"
if [ -z "$VERSION" ]; then
  echo "Не удалось определить версию сайта в index.html" >&2
  exit 1
fi
ARCHIVE="backups/academ-sql-${VERSION}-${DATE}.tar.gz"

echo "→ Собираю архив ${ARCHIVE} ..."
tar -czf "$ARCHIVE" \
  --exclude=node_modules \
  --exclude=.git \
  --exclude='backups/*.tar.gz' \
  .

echo "✓ Готово: ${ARCHIVE} ($(du -h "$ARCHIVE" | cut -f1))"

# Храним НЕ БОЛЕЕ 3 резервных копий — удаляем самые старые архивы
echo "→ Проверяю лимит копий (максимум 3)..."
ls -1 backups/academ-sql-*.tar.gz 2>/dev/null | sort -r | tail -n +4 | while read -r old; do
  echo "  удаляю старую копию: $old"
  rm -f "$old"
done
COUNT=$(ls -1 backups/academ-sql-*.tar.gz 2>/dev/null | wc -l)
echo "→ Копий в backups/: ${COUNT} (лимит 3)"

echo "→ Архив локальный (в .gitignore): храни его вне репозитория. Основная копия проекта — git-история в main."
