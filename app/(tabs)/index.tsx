import React, { useState } from 'react';
import { Button, Keyboard, StyleSheet, Text, TextInput, View } from 'react-native';

export default function HomeScreen() {
  const [count, setCount] = useState(0);
  const [target, setTarget] = useState(108);
  const [newTarget, setNewTarget] = useState('');

  const increment = () => {
    setCount(prev => prev + 1);
  };

  const reset = () => {
    setCount(0);
  };

  const updateTarget = () => {
    const parsedTarget = parseInt(newTarget, 10);
    if (!isNaN(parsedTarget)) {
      setTarget(parsedTarget);
      setNewTarget('');
      Keyboard.dismiss();
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🧘 Mantra Counter</Text>
      <Text style={styles.count}>Count: {count}</Text>
      <Text style={styles.target}>Target: {target}</Text>

      <Button title="INCREMENT" onPress={increment} color="#1E90FF" />
      <View style={{ marginVertical: 10 }}>
        <Button title="RESET COUNTER" onPress={reset} color="#FF0000" />
      </View>

      <TextInput
        style={styles.input}
        keyboardType="numeric"
        placeholder="Set new target"
        placeholderTextColor="#888"
        value={newTarget}
        onChangeText={setNewTarget}
      />
      <Button title="SET TARGET" onPress={updateTarget} color="#1E90FF" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000', // dark background
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    marginBottom: 20,
    color: '#fff', // white text
    fontWeight: 'bold',
  },
  count: {
    fontSize: 24,
    margin: 10,
    color: '#fff', // white text
  },
  target: {
    fontSize: 20,
    marginBottom: 20,
    color: '#aaa', // subtle gray
  },
  input: {
    borderWidth: 1,
    borderColor: '#aaa',
    width: '80%',
    padding: 10,
    marginVertical: 10,
    borderRadius: 5,
    textAlign: 'center',
    color: '#fff', // input text color
    backgroundColor: '#222', // input background
  }
});
