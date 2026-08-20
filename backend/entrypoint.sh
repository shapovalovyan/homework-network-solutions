#!/bin/sh
set -e

echo "Применение миграци базы данных..."
alembic upgrade head

echo "Миграции применились успешно"
echo "Старт сервера..."
exec uvicorn app.main:app --host 0.0.0.0 --port 8000