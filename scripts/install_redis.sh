#!/bin/bash
echo "🔧 Installing Redis..."
asdf plugin add redis || echo "Redis 插件已存在"
asdf install redis latest
asdf set redis latest
asdf reshim redis latest
