import React, { useState } from 'react';
import { View, StyleSheet, Alert, Text, ScrollView } from 'react-native';
import { FormBuilder, FormConfig } from '../index';
import multipleDependenciesConfig from './multipleDependenciesExample.json';

const MultipleDependenciesExample: React.FC = () => {
  const [formData, setFormData] = useState<any>(null);
  const [currentStep, setCurrentStep] = useState<string>('');

  const handleSubmit = async (values: any) => {

  };



  return (
    <View style={[styles.container,{paddingBottom:100}]}>
      {/* Header with current step */}
      {currentStep && (
        <View style={styles.stepHeader}>
          <Text style={styles.stepTitle}>Current Step: {currentStep}</Text>
          <Text style={styles.stepDescription}>
            Complete the current section to proceed
          </Text>
        </View>
      )}

      {/* Form Builder */}
      <FormBuilder
        config={multipleDependenciesConfig as FormConfig}
        onSubmit={handleSubmit}
      />
      
      {/* Display submitted data */}
      {formData && (
        <View style={styles.dataDisplay}>
          <Text style={styles.dataTitle}>Application Summary:</Text>
          
          {/* Personal Info */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Personal Information</Text>
            <Text style={styles.dataText}>Name: {formData.fullName}</Text>
            <Text style={styles.dataText}>Age: {formData.age}</Text>
            <Text style={styles.dataText}>Employment: {formData.employmentStatus}</Text>
          </View>

          {/* Employment Details */}
          {formData.companyName && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Employment Details</Text>
              <Text style={styles.dataText}>Company: {formData.companyName}</Text>
              {formData.monthlyIncome && (
                <Text style={styles.dataText}>Income: ${formData.monthlyIncome}/month</Text>
              )}
              {formData.unemploymentDuration && (
                <Text style={styles.dataText}>Unemployment: {formData.unemploymentDuration} months</Text>
              )}
              {formData.studentInstitution && (
                <Text style={styles.dataText}>Institution: {formData.studentInstitution}</Text>
              )}
            </View>
          )}

          {/* Loan Details */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Loan Details</Text>
            <Text style={styles.dataText}>Amount: ${formData.loanAmount}</Text>
            <Text style={styles.dataText}>Purpose: {formData.loanPurpose}</Text>
            {formData.propertyAddress && (
              <Text style={styles.dataText}>Property: {formData.propertyAddress}</Text>
            )}
            {formData.vehicleDetails && (
              <Text style={styles.dataText}>Vehicle: {formData.vehicleDetails}</Text>
            )}
            {formData.businessPlan && (
              <Text style={styles.dataText}>Business Plan: {formData.businessPlan}</Text>
            )}
            {formData.educationLevel && (
              <Text style={styles.dataText}>Education: {formData.educationLevel}</Text>
            )}
          </View>

          {/* Collateral */}
          {formData.hasCollateral === 'yes' && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Collateral</Text>
              <Text style={styles.dataText}>Type: {formData.collateralType}</Text>
              {formData.collateralValue && (
                <Text style={styles.dataText}>Value: ${formData.collateralValue}</Text>
              )}
              {formData.propertyDetails && (
                <Text style={styles.dataText}>Details: {formData.propertyDetails}</Text>
              )}
            </View>
          )}

          {/* Co-signer */}
          {formData.hasCoSigner === 'yes' && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Co-signer</Text>
              <Text style={styles.dataText}>Name: {formData.coSignerName}</Text>
              {formData.coSignerIncome && (
                <Text style={styles.dataText}>Income: ${formData.coSignerIncome}/month</Text>
              )}
            </View>
          )}

          {/* Raw Data */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Raw Form Data</Text>
            <Text style={styles.rawData}>
              {JSON.stringify(formData, null, 2)}
            </Text>
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  stepHeader: {
    backgroundColor: '#007AFF',
    padding: 16,
    marginBottom: 16,
  },
  stepTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  stepDescription: {
    fontSize: 14,
    color: '#fff',
    opacity: 0.9,
  },
  form: {
    flex: 1,
  },
  dataDisplay: {
    padding: 16,
    backgroundColor: '#fff',
    margin: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  dataTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#333',
    textAlign: 'center',
  },
  section: {
    marginBottom: 20,
    padding: 12,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#495057',
  },
  dataText: {
    fontSize: 14,
    color: '#6c757d',
    marginBottom: 4,
    lineHeight: 20,
  },
  rawData: {
    fontSize: 10,
    fontFamily: 'monospace',
    color: '#6c757d',
    backgroundColor: '#e9ecef',
    padding: 8,
    borderRadius: 4,
  },
});

export default MultipleDependenciesExample; 