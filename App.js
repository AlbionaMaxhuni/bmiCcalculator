import { StatusBar } from 'expo-status-bar';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  TouchableWithoutFeedback, 
  KeyboardAvoidingView, 
  Platform, 
  Keyboard, 
  ScrollView 
} from 'react-native';
import { useState } from 'react';

export default function App() {

  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [bmi, setBmi] = useState('');
  const [category, setCategory] = useState('');
  const [tip, setTip] = useState('');
  const [units, setUnits] = useState('metric'); // 'metric' or 'imperial'
  const [history, setHistory] = useState([]);

  const calculateBMI = () => {
    Keyboard.dismiss();

    const heightValue = parseInt(height);
    const weightValue = parseInt(weight);

    if (!height || !weight) {
      alert("Please enter both height and weight!");
      return;
    }
    if (isNaN(heightValue) || isNaN(weightValue)) {
      alert("Please enter numeric values only!");
      return;
    }
    if (heightValue <= 0 || weightValue <= 0) {
      alert("Please enter positive values!");
      return;
    }
    if (heightValue > 300 || weightValue > 300) {
      alert("Please enter realistic values!");
      return;
    }

    const heightInM = units === 'metric' ? heightValue / 100 : heightValue * 0.0254;
    const weightInKg = units === 'metric' ? weightValue : weightValue * 0.453592;

    const bmiValue = weightInKg / (heightInM * heightInM);
    const bmiRounded = bmiValue.toFixed(1);
    setBmi(bmiRounded);

    let categoryText = '';
    if (bmiValue < 18.5) categoryText = 'Underweight';
    else if (bmiValue < 25) categoryText = 'Normal weight';
    else if (bmiValue < 30) categoryText = 'Overweight';
    else categoryText = 'Obese';
    setCategory(categoryText);

    let tipText = '';
    if (bmiValue < 18.5) tipText = 'Try to eat more nutritious meals.';
    else if (bmiValue < 25) tipText = 'Keep maintaining your healthy lifestyle!';
    else if (bmiValue < 30) tipText = 'Consider light exercise and balanced diet.';
    else tipText = 'Consult a doctor for advice on managing your weight.';
    setTip(tipText);

    setHistory([...history, { bmi: bmiRounded, category: categoryText, date: new Date() }]);
  };

  const resetFields = () => {
    setHeight('');
    setWeight('');
    setBmi('');
    setCategory('');
    setTip('');
    Keyboard.dismiss();
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1 }}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView contentContainerStyle={styles.container}>

          <Text style={styles.title}>BMI Calculator</Text>

          {/* Static units toggle */}
          <View style={styles.unitsContainer}>
            <TouchableOpacity 
              style={[styles.unitButton, units === 'metric' && styles.unitButtonActive]}
              onPress={() => { setUnits('metric'); resetFields(); }}
            >
              <Text style={[styles.unitText, units === 'metric' && styles.unitTextActive]}>Metric (cm/kg)</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.unitButton, units === 'imperial' && styles.unitButtonActive]}
              onPress={() => { setUnits('imperial'); resetFields(); }}
            >
              <Text style={[styles.unitText, units === 'imperial' && styles.unitTextActive]}>Imperial (in/lbs)</Text>
            </TouchableOpacity>
          </View>

          {/* Height input */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Height ({units === 'metric' ? 'cm' : 'in'})</Text>
            <TextInput
              style={styles.input}
              value={height}
              onChangeText={(text) => setHeight(text.replace(/[^0-9]/g, ''))}
              placeholder={`Enter height in ${units === 'metric' ? 'cm' : 'in'}`}
              keyboardType='number-pad'
              maxLength={3}
            />
          </View>

          {/* Weight input */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Weight ({units === 'metric' ? 'kg' : 'lbs'})</Text>
            <TextInput
              style={styles.input}
              value={weight}
              onChangeText={(text) => setWeight(text.replace(/[^0-9]/g, ''))}
              placeholder={`Enter weight in ${units === 'metric' ? 'kg' : 'lbs'}`}
              keyboardType='number-pad'
              maxLength={3}
            />
          </View>

          {/* Calculate button */}
          <TouchableOpacity style={styles.button} onPress={calculateBMI}>
            <Text style={styles.buttonText}>Calculate BMI</Text>
          </TouchableOpacity>

          {/* Result */}
          {bmi ? (
            <View style={[
              styles.resultContainer,
              category === 'Normal weight' ? { backgroundColor: '#d0e8ff' } :
              category === 'Underweight' ? { backgroundColor: '#ffeedd' } :
              category === 'Overweight' ? { backgroundColor: '#ffebcc' } :
              { backgroundColor: '#ffd6d6' } // Obese
            ]}>
              <Text style={styles.resultLabel}>Your BMI is:</Text>
              <Text style={styles.resultValue}>{bmi}</Text>
              <Text style={styles.resultCategory}>{category}</Text>
              <Text style={styles.tipText}>{tip}</Text>

              <TouchableOpacity style={styles.resetButton} onPress={resetFields}>
                <Text style={styles.resetText}>Reset</Text>
              </TouchableOpacity>
            </View>
          ) : null}

          {/* History */}
          {history.length > 0 && (
            <View style={styles.historyContainer}>
              <Text style={styles.historyTitle}>BMI History</Text>
              {history.map((item, index) => (
                <Text key={index} style={styles.historyItem}>
                  {item.date.toLocaleTimeString()}: {item.bmi} ({item.category})
                </Text>
              ))}
            </View>
          )}

          <StatusBar style="auto" />
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#cacad2ff',
    alignItems: 'center',
    justifyContent: 'flex-start',
    padding: 20,
    paddingTop: 60
  },

  title: {
    fontSize: 34,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#1a1a2e',
  },

  unitsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 20,
    borderRadius: 10,
    backgroundColor: '#e1e4ee',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#f9f9fdff',
  },

  unitButton: {
    flex: 1,
    padding: 12,
    alignItems: 'center',
    backgroundColor: '#888b94ff',
  },

  unitButtonActive: {
    backgroundColor: '#5d5d77ff',
  },

  unitText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffffff',
  },

  unitTextActive: {
    color: '#ffffff',
  },

  label: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
    color: '#19191fff',
  },

  inputContainer: {
    width: '80%',
    marginBottom: 15,
  },

  input: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#515163ff',
    borderRadius: 10,
    padding: 15,
    fontSize: 18,
    color:'#535370ff',
  },

  button: {
    backgroundColor: '#272732ff',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    width: '80%',
    marginTop: 10,
  },

  buttonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },

  resultContainer: {
    marginTop: 30,
    alignItems: 'center',
    padding: 20,
    borderRadius: 15,
    width: '80%',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },

  resultLabel: {
    fontSize: 20,
    color: '#1a1a2e',
    marginBottom: 5,
  },

  resultValue: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#1a1a2e',
  },

  resultCategory: {
    fontSize: 22,
    fontWeight: '600',
    marginTop: 5,
    color: '#1a1a2e',
  },

  tipText: {
    marginTop: 10,
    fontSize: 16,
    color: '#1a1a2e',
    fontStyle: 'italic',
    textAlign: 'center',
  },

  resetButton: {
    marginTop: 15,
    backgroundColor: '#e1e4ee',
    padding: 10,
    borderRadius: 8,
  },

  resetText: {
    fontSize: 16,
    color: '#2c2c4cff',
    fontWeight: 'bold',
  },

  historyContainer: {
    marginTop: 30,
    width: '90%',
    backgroundColor: '#ffffff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 30,
  },

  historyTitle: {
    fontWeight: 'bold',
    fontSize: 18,
    marginBottom: 10,
    textAlign: 'center',
    color: '#1a1a2e',
  },

  historyItem: {
    
    fontSize: 16,
    marginBottom: 5,
    color: '#1a1a2e',
  },
});
