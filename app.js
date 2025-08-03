import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, Vibration } from 'react-native';

export default function App() {
  const [count, setCount] = useState(0);
  const [target, setTarget] = useState('');
  const [storedTarget, setStoredTarget] = useState(0);

  useEffect(() => {
    const loadData = async () => {
      const savedCount = await AsyncStorage.getItem('mantraCount');
      const savedTarget = await AsyncStorage.getItem('mantraTarget');
      if (savedCount !== null) setCount(Number(savedCount));
      if (savedTarget !== null) setStoredTarget(Number(savedTarget));
    };
    loadData();
  }, []);

  const increment = async () => {
    const newCount = count + 1;
    setCount(newCount);
    await AsyncStorage.setItem('mantraCount', newCount.toString());
    if (storedTarget && newCount === storedTarget) Vibration.vibrate(500);
  };

  const reset = async () => {
    setCount(0);
    await AsyncStorage.setItem('mantraCount', '0');
  };

  const saveTarget = async () => {
    const numericTarget = Number(target);
    if (!isNaN(numericTarget) && numericTarget > 0) {
      setStoredTarget(numericTarget);
      await AsyncStorage.setItem('mantraTarget', numericTarget.toString());
      setTarget('');
    }
  };

  return (
    <LinearGradient colors={['#0f2027', '#203a43', '#2c5364']} style={styles.container}>
      <Text style={styles.title}>🧘‍♂️ Mantra Counter</Text>
      <Text style={styles.count}>Count: {count}</Text>
      <Text style={styles.target}>🎯 Target: {storedTarget}</Text>

      <TouchableOpacity style={styles.buttonPrimary} onPress={increment}>
        <Text style={styles.buttonText}>➕ Count</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.buttonSecondary} onPress={reset}>
        <Text style={styles.buttonText}>🔄 Reset</Text>
      </TouchableOpacity>

      <TextInput
        style={styles.input}
        placeholder="Set Target"
        placeholderTextColor="#AAAAAA"
        keyboardType="numeric"
        value={target}
        onChangeText={setTarget}
      />

      <TouchableOpacity style={styles.buttonTertiary} onPress={saveTarget}>
        <Text style={styles.buttonText}>🎯 Save Target</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 25,
  },
  title: {
    fontSize: 38,
    color: '#FFFFFF',
    marginBottom: 30,
    fontWeight: 'bold',
    textShadowColor: '#000000',
    textShadowOffset: { width: 1, height: 2 },
    textShadowRadius: 4,
  },
  count: {
    fontSize: 42,
    color: '#FFD700',
    fontWeight: '700',
    marginBottom: 15,
  },
  target: {
    fontSize: 22,
    color: '#90CAF9',
    marginBottom: 20,
  },
  input: {
    width: '80%',
    height: 50,
    backgroundColor: '#1E1E2F',
    color: '#FFFFFF',
    borderColor: '#90CAF9',
    borderWidth: 2,
    borderRadius: 12,
    paddingHorizontal: 15,
    fontSize: 18,
    marginBottom: 15,
  },
  buttonPrimary: {
    backgroundColor: '#4CAF50',
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 10,
    marginBottom: 12,
    width: '70%',
    alignItems: 'center',
    elevation: 5,
  },
  buttonSecondary: {
    backgroundColor: '#FF7043',
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 10,
    marginBottom: 12,
    width: '70%',
    alignItems: 'center',
    elevation: 5,
  },
  buttonTertiary: {
    backgroundColor: '#2196F3',
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 10,
    width: '70%',
    alignItems: 'center',
    elevation: 5,
  },
  buttonText: {
    fontSize: 20,
    color: '#FFFFFF',
    fontWeight: '600',
  },
});
