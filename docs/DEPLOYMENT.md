# 🚀 Deployment Guide

This document describes how to deploy the yyc3_dev-env stack using Docker and GitHub Actions.

## 🐳 Local Deployment

```bash
docker-compose up -d
☁️ CI/CD Pipeline
On every push to main, GitHub Actions will:

Run lint and tests

Build Docker image

Push to DockerHub

🔐 Secrets Required
Name	Description
DOCKER_USERNAME	DockerHub username
DOCKER_PASSWORD	DockerHub access token
