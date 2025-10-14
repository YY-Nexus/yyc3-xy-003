#!/bin/bash
echo "🔧 Installing Node.js..."
asdf plugin add nodejs || echo "Node.js 插件已存在"
bash ~/.asdf/plugins/nodejs/bin/import-release-team-keyring
asdf install nodejs latest
asdf set nodejs latest
asdf reshim nodejs latest
