FROM python:3.12-slim

# Устанавливаем uv
COPY --from=ghcr.io/astral-sh/uv:latest /uv /usr/local/bin/uv

WORKDIR /app

# Копируем только pyproject.toml
COPY pyproject.toml .

# Экспортируем зависимости в requirements.txt и устанавливаем их через uv в системное окружение
RUN uv export --format requirements-txt --no-editable --no-hashes > requirements.txt && \
    uv pip install --system --no-cache -r requirements.txt

# Копируем весь код
COPY . .

# Удаляем pyproject.toml и uv.lock, чтобы не вызывать ошибки метаданных
RUN rm -f pyproject.toml uv.lock

# Копируем и настраиваем entrypoint
COPY entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh

EXPOSE 8000

ENTRYPOINT ["/entrypoint.sh"]