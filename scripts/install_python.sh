#!/bin/bash
echo "🔧 Installing Python..."
asdf plugin add python || echo "Python 插件已存在"
asdf install python latest
asdf set python latest
asdf reshim python latest
