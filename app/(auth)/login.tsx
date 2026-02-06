import React, { useState } from 'react';
import { StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { useRouter } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const colorScheme = useColorScheme();

  const handleLogin = (role: 'student' | 'teacher') => {
    // In a real app, validation and auth would happen here
    if (role === 'student') {
      router.replace('/(student)');
    } else {
      router.replace('/(teacher)');
    }
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>Campus Innovation</ThemedText>
      <ThemedText style={styles.subtitle}>Sign in to continue</ThemedText>

      <TextInput
        style={[styles.input, { borderColor: colorScheme === 'dark' ? '#555' : '#ccc', color: colorScheme === 'dark' ? '#fff' : '#000' }]}
        placeholder="Email"
        placeholderTextColor="#888"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
      />
      
      <TextInput
        style={[styles.input, { borderColor: colorScheme === 'dark' ? '#555' : '#ccc', color: colorScheme === 'dark' ? '#fff' : '#000' }]}
        placeholder="Password"
        placeholderTextColor="#888"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity style={styles.button} onPress={() => handleLogin('student')}>
        <ThemedText style={styles.buttonText}>Login as Student</ThemedText>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, styles.teacherButton]} onPress={() => handleLogin('teacher')}>
        <ThemedText style={styles.buttonText}>Login as Teacher</ThemedText>
      </TouchableOpacity>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 32,
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: 40,
    opacity: 0.7,
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#0a7ea4',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  teacherButton: {
    backgroundColor: '#2c3e50',
    marginTop: 15,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
