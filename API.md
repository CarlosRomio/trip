# API Integration Guide

Este projeto está configurado para conectar com uma API local.

## Setup

### 1. Arquivo de Configuração
O arquivo `.env.local` define a URL base da API:
```
EXPO_PUBLIC_API_URL=http://localhost:3000/api
```

**Para diferentes plataformas:**
- **Web/iOS Simulator**: `http://localhost:3000/api`
- **Android Emulator**: `http://10.0.2.2:3000/api` (não use `localhost`)

### 2. Usando o Hook `useApi`

```typescript
import { useApi } from '@/src/hooks/useApi';

export function MyComponent() {
  const { data, loading, error, request } = useApi<User>();

  const fetchUser = async () => {
    try {
      await request('/users/123');
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <Text>Carregando...</Text>;
  if (error) return <Text>Erro: {error.message}</Text>;
  if (!data) return <Text>Nenhum dado</Text>;

  return <Text>{data.name}</Text>;
}
```

### 3. Usando o Cliente Direto

```typescript
import { apiClient } from '@/src/services/api';

// GET
const { data } = await apiClient.get<User>('/users/123');

// POST
const { data } = await apiClient.post<User>('/users', { name: 'John' });

// PUT
const { data } = await apiClient.put<User>('/users/123', { name: 'Jane' });

// DELETE
await apiClient.delete('/users/123');
```

### 4. Tipos TypeScript

Defina seus tipos de API em `src/types/index.ts`:

```typescript
export interface User {
  id: string;
  name: string;
  email: string;
}
```

## Estrutura de Pastas

```
src/
├── config/         # Configurações (API, etc)
├── services/       # Clientes HTTP, serviços
├── types/          # Tipos TypeScript compartilhados
├── hooks/          # Hooks customizados (useApi, etc)
└── screens/        # Telas da aplicação (futuro)
```

## Iniciar API Local

Para testar com uma API local na porta 3000:
```bash
# Terminal 1: API
npm run dev  # ou seu comando para iniciar a API

# Terminal 2: App Expo
npm start
```

## Autenticação

### Sistema de Login

O app possui autenticação baseada em token armazenado localmente.

#### 1. Fazendo Login

```typescript
import { useAuth } from '@/src/context/AuthContext';

export function LoginComponent() {
  const { login } = useAuth();

  const handleLogin = async () => {
    try {
      await login('joao@example.com', 'senha123');
      // Usuário autenticado, app redireciona para home
    } catch (error) {
      console.error(error);
    }
  };

  return <Button onPress={handleLogin} />;
}
```

#### 2. Usando o ID do Usuário

Após login, o `x-user-id` é enviado automaticamente em todas as requisições:

```typescript
const { data } = await apiClient.get<User>('/users/profile');
// Header automático: x-user-id: user-abc123
```

#### 3. Fazendo Logout

```typescript
const { logout } = useAuth();

await logout();
// ID removido do AsyncStorage, app redireciona para login
```

#### 4. Verificando Estado de Autenticação

```typescript
const { isLoggedIn, userId } = useAuth();

if (isLoggedIn) {
  console.log(`Logado como: ${userId}`);
}
```

### Fluxo de Autenticação

1. **Login**: POST `/api/auth/login` com `email` e `password`
2. **Resposta**: API retorna `{ id: "user-abc123" }`
3. **Armazenamento**: ID salvo em AsyncStorage
4. **Headers**: `x-user-id` adicionado automaticamente em todas requisições
5. **Navegação**: App redireciona para home automaticamente
6. **Logout**: ID removido, volta para login

### Storage Local

O ID do usuário é armazenado usando `@react-native-async-storage/async-storage`:

```typescript
// Salvo em: AsyncStorage.getItem('user_id')
// Removido em logout
```

### Context API

Use o hook `useAuth()` para acessar:

```typescript
interface AuthContextType {
  userId: string | null;
  isLoggedIn: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}
```
