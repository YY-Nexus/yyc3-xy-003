# yyc3_dev-env

🌿 Developer Environment Baseline for YYC3 Platform

This repository defines a unified, reproducible development environment using [asdf](https://asdf-vm.com). It includes version control for Java, Node.js, Python, Redis, and more.

## 🔧 Included Tool Versions

```txt
java    temurin-21.0.7+6.0.LTS
nodejs  24.10.0
python  3.14.0t
redis   8.2.2

🚀 Quick Start
git clone https://github.com/YY-Nexus/yyc3_dev-env.git
cd yyc3_dev-env
chmod +x setup.sh
./setup.sh

📂 Structure
yyc3_dev-env/
├── .tool-versions
├── setup.sh
├── README.md
├── .env.example
├── bootstrap.zsh
└── docs/
    └── ENVIRONMENT.md
🧪 GitHub Actions (Coming Soon)
Automated checks for .tool-versions consistency, shell linting, and environment validation.

🧠 Philosophy
This repo reflects the YYC3 principle: 可观测、可维护、可复用。每个工具链都经过精心挑选与版本锁定，确保团队协作与系统稳定性。

