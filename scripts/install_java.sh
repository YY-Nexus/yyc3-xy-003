#!/bin/bash
echo "🔧 Installing Java..."
asdf plugin add java || echo "Java 插件已存在"
asdf install java temurin-21.0.7+6.0.LTS
asdf set java temurin-21.0.7+6.0.LTS
asdf reshim java temurin-21.0.7+6.0.LTS
