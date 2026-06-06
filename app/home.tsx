import { useAuth } from '@/src/context/AuthContext';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { useApi } from '@/src/hooks/useApi';

export default function HomeScreen() {
  const router = useRouter();
  const { logout, isLoggedIn } = useAuth();
  const { data, loading, error, request } = useApi<{ status: string }>();
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    const testConnection = async () => {
      try {
        await request('/state', 'GET');
        setConnected(true);
      } catch (err) {
        console.log('API connection test:', err);
        setConnected(false);
      }
    };

    testConnection();
  }, [request]);

  const handleLogout = async () => {
    try {
      await logout();
      router.replace('/login');
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Reiment App</Text>
        <Text style={styles.subtitle}>Conectado com API Local</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Status da Conexão</Text>
        <View
          style={[
            styles.statusBox,
            { backgroundColor: connected ? '#d4edda' : '#f8d7da' },
          ]}
        >
          <Text
            style={[
              styles.statusText,
              { color: connected ? '#155724' : '#721c24' },
            ]}
          >
            {connected ? '✓ Conectado' : '✗ Desconectado'}
          </Text>
          <Text style={styles.apiUrl}>API: {process.env.EXPO_PUBLIC_API_URL}</Text>
          {data && (
            <Text style={styles.apiUrl}>
              Status: {data.status}
            </Text>
          )}
          {error && (
            <Text style={[styles.apiUrl, { color: '#721c24' }]}>
              Erro: {error.message}
            </Text>
          )}
        </View>

        <TouchableOpacity
          style={styles.registerButton}
          onPress={() => router.push('/register')}
        >
          <Text style={styles.registerButtonText}>Ir para Cadastro</Text>
        </TouchableOpacity>

        {isLoggedIn && (
          <TouchableOpacity
            style={styles.logoutButton}
            onPress={handleLogout}
          >
            <Text style={styles.logoutButtonText}>Logout</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Como Usar</Text>
        <Text style={styles.instructions}>
          1. Configure a URL da API em <Text style={styles.code}>.env.local</Text>
          {'\n'}
          2. Use o hook <Text style={styles.code}>useApi()</Text> para fazer requisições
          {'\n'}
          3. Consulte <Text style={styles.code}>API.md</Text> para documentação completa
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Estrutura de Pastas</Text>
        <Text style={styles.code}>src/config/</Text>
        <Text style={styles.instructions}>Configurações (API, etc)</Text>
        <Text style={styles.code}>src/services/</Text>
        <Text style={styles.instructions}>Cliente HTTP</Text>
        <Text style={styles.code}>src/types/</Text>
        <Text style={styles.instructions}>Tipos TypeScript</Text>
        <Text style={styles.code}>src/hooks/</Text>
        <Text style={styles.instructions}>Hooks customizados</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  header: {
    marginBottom: 30,
    marginTop: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  statusBox: {
    padding: 12,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  apiUrl: {
    fontSize: 12,
    opacity: 0.7,
  },
  instructions: {
    fontSize: 14,
    color: '#333',
    lineHeight: 22,
  },
  code: {
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius: 4,
    fontFamily: 'Courier New',
    fontSize: 12,
  },
  registerButton: {
    backgroundColor: '#28a745',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 12,
  },
  registerButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  logoutButton: {
    backgroundColor: '#dc3545',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  logoutButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
