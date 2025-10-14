#!/bin/zsh
echo "🚀 Bootstrapping YYC3 Dev Environment..."

# 加载环境变量
if [ -f .env ]; then
  export $(grep -v '^#' .env | xargs)
  echo "✅ 环境变量已加载"
else
  echo "⚠️ 未找到 .env 文件，请复制 .env.example"
fi

# 初始化 asdf 工具链
if command -v asdf > /dev/null; then
  source ~/.asdf/asdf.sh
  echo "✅ asdf 已加载"
else
  echo "❌ 未安装 asdf，请先安装"
fi

# 显示当前工具链版本
asdf current

# 可选：启动本地服务或提示
echo "🌿 YYC3 环境已准备好，开始构建吧！"
