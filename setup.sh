#!/bin/bash
echo "🚀 初始化开发环境中..."

# ✅ Java（已完成，可跳过或保留）
asdf plugin add java || echo "Java 插件已存在"
asdf install java temurin-21.0.7+6.0.LTS
asdf set java temurin-21.0.7+6.0.LTS
asdf reshim java temurin-21.0.7+6.0.LTS

# ✅ Node.js
asdf plugin add nodejs || echo "Node.js 插件已存在"
bash ~/.asdf/plugins/nodejs/bin/import-release-team-keyring
asdf install nodejs latest
asdf set nodejs latest
asdf reshim nodejs latest

# ✅ Python
asdf plugin add python || echo "Python 插件已存在"
asdf install python latest
asdf set python latest
asdf reshim python latest

# ✅ Redis
asdf plugin add redis || echo "Redis 插件已存在"
asdf install redis latest
asdf set redis latest
asdf reshim redis latest

# ✅ 验证版本
echo "🔍 当前版本配置："
asdf current

echo "✅ 初始化完成！建议将 .tool-versions 文件纳入版本控制。"

