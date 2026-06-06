# Reiment - Mobile App with API Integration

App mobile desenvolvido com Expo e React Native, configurado para conectar em uma API local.

## Quick Start

### 1. Instalar dependências
```bash
npm install
```

### 2. Configurar API Local
Edite `.env.local` com a URL da sua API:
```
EXPO_PUBLIC_API_URL=http://localhost:3000/api
```

Para Android Emulator, use: `http://10.0.2.2:3000/api`

### 3. Iniciar o app
```bash
npm start
```

Escolha a plataforma:
- `i` para iOS Simulator
- `a` para Android Emulator
- `w` para Web
- `j` para Expo Go (Android)
- `s` para Expo Go (iOS)

## Estrutura de Projeto

```
.
├── app/                 # Telas e navegação (Expo Router)
├── src/
│   ├── config/         # Configurações (API, constantes)
│   ├── services/       # Cliente HTTP e serviços
│   ├── types/          # Tipos TypeScript compartilhados
│   ├── hooks/          # Hooks customizados (useApi)
│   └── screens/        # Componentes de tela (futuro)
├── components/         # Componentes reutilizáveis
├── hooks/              # Hooks do Expo (tema, etc)
├── constants/          # Constantes globais
├── assets/             # Imagens e fontes
└── API.md              # Documentação de API
```

## Usando a API

### Hook `useApi`
```typescript
import { useApi } from '@/src/hooks/useApi';

export function MyComponent() {
  const { data, loading, error, request } = useApi<User>();

  const loadUser = async () => {
    await request('/users/123');
  };

  // Use data, loading, error...
}
```

### Cliente Direto
```typescript
import { apiClient } from '@/src/services/api';

const { data } = await apiClient.get<User>('/users/123');
```

## Documentação

- [Guia de API](./API.md) - Como usar o cliente HTTP e hook useApi
- [Expo Docs](https://docs.expo.dev/versions/v54.0.0/) - Documentação oficial
- [React Native Docs](https://reactnative.dev/) - React Native

## Scripts

```bash
npm start              # Inicia o dev server
npm run android        # Inicia para Android
npm run ios            # Inicia para iOS
npm run web            # Inicia para Web
npm run lint           # Lint do código
npm run reset-project  # Reseta para projeto em branco
```

## Requisitos

- Node.js 18+
- npm ou yarn
- Expo CLI (instalado via npm)
- Emulator/Simulator para testar (opcional)

## API Local

Exemplo de server para testar (Node.js + Express):

```typescript
// server.ts
import express from 'express';

const app = express();
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date() });
});

app.listen(3000, () => {
  console.log('API running on http://localhost:3000');
});
```

Para mais exemplos, veja `API.md`.
