# Mobile Automation - Native Demo App

## Instalação Rápida

```bash
# Clone e instale
git clone <repo>
cd mobile-automation-project
npm install

# Configure ambiente
cp .env.example .env
# Edite o .env com suas configurações

# Execute testes
npm run test:android
npm run test:ios

# Gere relatórios
npm run report:generate
npm run report:open