import React, { useState } from 'react';
import { SafeAreaView, View, Text, Pressable, StyleSheet } from 'react-native';

function InputScreen() {
  const [gender, setGender] = useState<'male' | 'female' | null>(null);
  const [height, setHeight] = useState(170);
  const [weight, setWeight] = useState(65);
  const [age, setAge] = useState(20);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>BMI CALCULATOR</Text>

      {/* Gender */}
      <View style={styles.row}>
        <Pressable
          style={[styles.card, gender === 'male' && styles.selectedCard]}
          onPress={() => setGender('male')}
        >
          <Text style={styles.icon}>♂</Text>
          <Text style={styles.label}>MALE</Text>
        </Pressable>

        <Pressable
          style={[styles.card, gender === 'female' && styles.selectedCard]}
          onPress={() => setGender('female')}
        >
          <Text style={styles.icon}>♀</Text>
          <Text style={styles.label}>FEMALE</Text>
        </Pressable>
      </View>

      {/* Height */}
      <View style={styles.section}>
        <Text style={styles.label}>HEIGHT</Text>

        <View style={styles.valueRow}>
          <Text style={styles.value}>{height}</Text>
          <Text style={styles.unit}>cm</Text>
        </View>

        <View style={styles.sliderContainer}>
          <View style={styles.sliderBackground}>
            <View
              style={[
                styles.sliderProgress,
                { width: `${((height - 120) / 100) * 100}%` },
              ]}
            />
          </View>

          <View style={styles.heightButtons}>
            <Pressable
              onPress={() => setHeight(current => Math.max(120, current - 1))}
            >
              <Text style={styles.smallButton}>−</Text>
            </Pressable>

            <Pressable
              onPress={() => setHeight(current => Math.min(220, current + 1))}
            >
              <Text style={styles.smallButton}>+</Text>
            </Pressable>
          </View>
        </View>
      </View>

      {/* Weight and Age */}
      <View style={styles.row}>
        <View style={styles.card}>
          <Text style={styles.label}>WEIGHT</Text>

          <Text style={styles.value}>{weight}</Text>
          <Text style={styles.unit}>kg</Text>

          <View style={styles.buttons}>
            <Pressable
              style={styles.roundButton}
              onPress={() => setWeight(current => Math.max(1, current - 1))}
            >
              <Text style={styles.buttonText}>−</Text>
            </Pressable>

            <Pressable
              style={styles.roundButton}
              onPress={() => setWeight(current => current + 1)}
            >
              <Text style={styles.buttonText}>+</Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>AGE</Text>

          <Text style={styles.value}>{age}</Text>
          <Text style={styles.unit}>years</Text>

          <View style={styles.buttons}>
            <Pressable
              style={styles.roundButton}
              onPress={() => setAge(current => Math.max(1, current - 1))}
            >
              <Text style={styles.buttonText}>−</Text>
            </Pressable>

            <Pressable
              style={styles.roundButton}
              onPress={() => setAge(current => current + 1)}
            >
              <Text style={styles.buttonText}>+</Text>
            </Pressable>
          </View>
        </View>
      </View>

      {/* Calculate */}
      <Pressable style={styles.calculateButton}>
        <Text style={styles.calculateText}>CALCULATE</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0E21',
    padding: 15,
  },

  title: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 20,
  },

  row: {
    flexDirection: 'row',
    gap: 15,
    marginBottom: 15,
  },

  card: {
    flex: 1,
    backgroundColor: '#1D1E33',
    borderRadius: 10,
    padding: 20,
    alignItems: 'center',
  },

  selectedCard: {
    backgroundColor: '#303F9F',
  },

  icon: {
    color: '#FFFFFF',
    fontSize: 50,
    marginBottom: 10,
  },

  label: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

  section: {
    backgroundColor: '#1D1E33',
    borderRadius: 10,
    padding: 20,
    marginBottom: 15,
  },

  valueRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'baseline',
    marginVertical: 10,
  },

  value: {
    color: '#FFFFFF',
    fontSize: 40,
    fontWeight: 'bold',
  },

  unit: {
    color: '#AAAAAA',
    fontSize: 16,
    marginLeft: 5,
  },

  sliderContainer: {
    marginTop: 10,
  },

  sliderBackground: {
    height: 6,
    backgroundColor: '#555555',
    borderRadius: 3,
    overflow: 'hidden',
  },

  sliderProgress: {
    height: 6,
    backgroundColor: '#EB1555',
  },

  heightButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },

  smallButton: {
    color: '#FFFFFF',
    fontSize: 30,
  },

  buttons: {
    flexDirection: 'row',
    gap: 15,
    marginTop: 15,
  },

  roundButton: {
    width: 45,
    height: 45,
    borderRadius: 25,
    backgroundColor: '#4C4F5E',
    justifyContent: 'center',
    alignItems: 'center',
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 28,
  },

  calculateButton: {
    backgroundColor: '#EB1555',
    height: 65,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 'auto',
  },

  calculateText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
});

export default InputScreen;
