# 🌿 Environment Configuration Guide

This document explains the purpose and usage of environment variables in the `yyc3_dev-env` repository.

## 📦 Environment Files

- `.env.example`: Template for required environment variables.
- `.env`: Your actual environment values (excluded from Git).
- `.envrc`: Used by direnv to auto-load `.env`.

## 🔐 Key Variables

| Variable         | Description                          | Example Value                  |
|------------------|--------------------------------------|--------------------------------|
| `API_KEY`        | Generic API key for external service | `sk-xxxxxxx`                   |
| `REDIS_URL`      | Redis connection string              | `redis://localhost:6379`       |
| `PORT`           | Local server port                    | `3000`                         |
| `MODEL_PROVIDER` | AI model provider                    | `openai` / `deepseek`          |
| `ENABLE_CACHE`   | Toggle caching                       | `true` / `false`               |

## 🧪 Usage

```bash
cp .env.example .env
direnv allow

