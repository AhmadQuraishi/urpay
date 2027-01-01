import React, { useState } from 'react';
import { View, StyleSheet, Alert, Text } from 'react-native';
import { FormConfig } from '../types';
import FormBuilder from '..'
import dateExample from './dateFormExample.json';

const DateFormExample: React.FC = () => {
  const [formData, setFormData] = useState<any>(null);

  const handleSubmit = async (values: any) => {
    // try {
    //   console.log('Form submitted with values:', values);
    //   setFormData(values);
      
    //   // Simulate API call
    //   await new Promise(resolve => setTimeout(resolve, 1000));
      
    //   Alert.alert(
    //     'Success!',
    //     'Form submitted successfully. Check console for values.',
    //     [{ text: 'OK' }]
    //   );
    // } catch (error) {
    //   console.error('Form submission error:', error);
    //   Alert.alert('Error', 'Failed to submit form. Please try again.');
    // }
  };

  const handleCancel = () => {
    Alert.alert('Cancelled', 'Form submission was cancelled.');
  };

  // You can also load the config from an API or file
  const loadFormConfig = async (): Promise<FormConfig> => {
    // This is where you would fetch the form configuration
    // For now, we'll use the static config
    return dateExample as FormConfig;
  };

  return (
    <View style={[styles.container,{paddingBottom:100}]}>
      <FormBuilder
        config={dateExample as FormConfig}
        onSubmit={handleSubmit}
      />
      
      {/* Display submitted data */}
      {formData && (
        <View style={styles.dataDisplay}>
          <Text style={styles.dataTitle}>Submitted Data:</Text>
          <Text style={styles.dataText}>
            {JSON.stringify(formData, null, 2)}
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop:50,
    paddingBottom:100
  },
  form: {
    flex: 1,
  },
  dataDisplay: {
    padding: 16,
    backgroundColor: '#f5f5f5',
    margin: 16,
    borderRadius: 8,
  },
  dataTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  dataText: {
    fontSize: 12,
    fontFamily: 'monospace',
    color: '#333',
  },
});

export default DateFormExample; 