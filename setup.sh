#!/bin/bash
source scripts/install_java.sh
source scripts/install_node.sh
source scripts/install_python.sh
source scripts/install_redis.sh

echo "✅ 所有工具链安装完成！"
asdf current
