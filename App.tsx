import { useState } from 'react';
import { StyleSheet, View, Button, Text, ScrollView } from 'react-native';
import { calculateExercises } from './src/exercises/calculator';

export default function App() {
  const [result, setResult] = useState<any>(null);

  const handleCalculate = () => {
    const exampleData = [3, 0, 2, 4.5, 0, 3, 1];
    const target = 2;
    const calculationResult = calculateExercises(exampleData, target);
    setResult(calculationResult);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🏋️ Calculadora de Ejercicios</Text>
      
      <Button 
        title="Calcular semana de ejemplo" 
        onPress={handleCalculate} 
        color="#4CAF50"
      />

      {result && (
        <ScrollView style={styles.resultContainer}>
          <Text style={styles.resultText}>
            <Text style={styles.bold}>Días analizados:</Text> {result.periodLength}
          </Text>
          <Text style={styles.resultText}>
            <Text style={styles.bold}>Días entrenados:</Text> {result.trainingDays}
          </Text>
          <Text style={styles.resultText}>
            <Text style={styles.bold}>Objetivo diario:</Text> {result.target} hrs
          </Text>
          <Text style={styles.resultText}>
            <Text style={styles.bold}>Promedio diario:</Text> {result.average} hrs
          </Text>
          <Text style={styles.resultText}>
            {result.success ? '✅' : '⚠️'} <Text style={styles.bold}>Meta:</Text> {result.success ? 'Cumplida' : 'No cumplida'}
          </Text>
          <Text style={styles.resultText}>
            <Text style={styles.bold}>Calificación:</Text> {result.rating}/3 ({result.ratingDescription})
          </Text>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f0f8ff',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginVertical: 20,
    textAlign: 'center',
    color: '#333',
  },
  resultContainer: {
    marginTop: 20,
    padding: 15,
    backgroundColor: 'white',
    borderRadius: 10,
    elevation: 3,
  },
  resultText: {
    fontSize: 16,
    marginVertical: 5,
  },
  bold: {
    fontWeight: 'bold',
  },
});