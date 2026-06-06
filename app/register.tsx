import { useApi } from '@/src/hooks/useApi';
import { User } from '@/src/types/index';
import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function RegisterScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const { data, loading, error, request } = useApi<User>();

  const handleSubmit = async () => {
    if (!name.trim() || !email.trim()) {
      Alert.alert('Erro', 'Preencha todos os campos');
      return;
    }

    try {
      await request('/users', 'POST', { name, email });
      setSubmitted(true);
      setName('');
      setEmail('');
      Alert.alert('Sucesso', 'Usuário cadastrado com sucesso!');
    } catch (err) {
      Alert.alert('Erro', error?.message || 'Erro ao cadastrar');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Cadastro de Usuário</Text>
        <Text style={styles.subtitle}>Preencha os dados para se registrar</Text>
      </View>

      <View style={styles.form}>
        <View style={styles.field}>
          <Text style={styles.label}>Nome</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: Carlos Romio"
            value={name}
            onChangeText={setName}
            editable={!loading}
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: carlos@gmail.com"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            editable={!loading}
          />
        </View>

        <TouchableOpacity
          style={[styles.button, loading && styles.buttonDisabled]}
          onPress={handleSubmit}
          disabled={loading}
        >
          <Text style={styles.buttonText}>
            {loading ? 'Enviando...' : 'Cadastrar'}
          </Text>
        </TouchableOpacity>
      </View>

      {submitted && data && (
        <View style={styles.successBox}>
          <Text style={styles.successTitle}>✓ Cadastro realizado!</Text>
          <Text style={styles.successText}>ID: {data.id}</Text>
          <Text style={styles.successText}>Nome: {data.name}</Text>
          <Text style={styles.successText}>Email: {data.email}</Text>
        </View>
      )}

      {error && (
        <View style={styles.errorBox}>
          <Text style={styles.errorTitle}>✗ Erro na requisição</Text>
          <Text style={styles.errorText}>{error.message}</Text>
        </View>
      )}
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
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
  },
  form: {
    marginBottom: 24,
  },
  field: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    backgroundColor: '#f9f9f9',
  },
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonDisabled: {
    backgroundColor: '#ccc',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  successBox: {
    backgroundColor: '#d4edda',
    borderColor: '#c3e6cb',
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
  },
  successTitle: {
    color: '#155724',
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 8,
  },
  successText: {
    color: '#155724',
    fontSize: 13,
    marginBottom: 4,
  },
  errorBox: {
    backgroundColor: '#f8d7da',
    borderColor: '#f5c6cb',
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
  },
  errorTitle: {
    color: '#721c24',
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 8,
  },
  errorText: {
    color: '#721c24',
    fontSize: 13,
  },
});
