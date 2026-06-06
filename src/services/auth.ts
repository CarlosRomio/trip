import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'user_id';

export interface AuthResponse {
  id: string;
}

export class AuthService {
  async login(email: string, password: string): Promise<string> {
    const response = await fetch(`${process.env.EXPO_PUBLIC_API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
      throw new Error(`Login failed: ${response.statusText}`);
    }

    const data: AuthResponse = await response.json();
    await this.saveUserId(data.id);
    return data.id;
  }

  async logout(): Promise<void> {
    await AsyncStorage.removeItem(STORAGE_KEY);
  }

  async getUserId(): Promise<string | null> {
    return await AsyncStorage.getItem(STORAGE_KEY);
  }

  async saveUserId(userId: string): Promise<void> {
    await AsyncStorage.setItem(STORAGE_KEY, userId);
  }

  async isLoggedIn(): Promise<boolean> {
    const userId = await this.getUserId();
    return userId !== null;
  }
}

export const authService = new AuthService();
