import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ImageBackground } from 'react-native';

export default function App() {
  const [ativo, setAtivo] = useState(false);

  return (
    <ImageBackground 
      source={{ uri: 'https://i.imgur.com/9z0Hn1p.jpeg' }}
      style={styles.container}
    >
      <Text style={styles.title}>🦇 Bat-Sinal</Text>
      <TouchableOpacity style={styles.button} onPress={() => setAtivo(!ativo)}>
        <Text style={styles.buttonText}>{ativo ? "Desligar" : "Acionar"} Bat-Sinal</Text>
      </TouchableOpacity>
      {ativo && <Text style={styles.signal}>🔦 O Bat-Sinal está no céu!</Text>}
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'yellow',
    marginBottom: 20,
  },
  button: {
    backgroundColor: 'yellow',
    padding: 15,
    borderRadius: 8,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  signal: {
    marginTop: 20,
    fontSize: 20,
    color: 'white',
  },
});