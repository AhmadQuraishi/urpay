import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import FormBuilder from '..';
import { FormConfig, FormField } from '../types';
import { FIELD_TYPES, VALIDATION_TYPES } from '../constants';

/**
 * Example demonstrating dynamic subscription options based on billing frequency
 * Uses the pattern: { "yearly": [...], "monthly": [...] }
 */
export const DynamicSubscriptionExample: React.FC = () => {
  const [formData, setFormData] = useState<any>(null);
  const [subscriptionOptions, setSubscriptionOptions] = useState<any[]>([]);

  // Dynamic subscription options based on frequency
  const subscriptionPlans = {
    monthly: [
      { label: 'Free Plan', value: 'free' },
      { label: 'Basic Plan - $10/month', value: 'basic-monthly' },
      { label: 'Premium Plan - $20/month', value: 'premium-monthly' }
    ],
    yearly: [
      { label: 'Free Plan', value: 'free' },
      { label: 'Basic Plan - $7/month ($84/year)', value: 'basic-yearly' },
      { label: 'Premium Plan - $15/month ($180/year)', value: 'premium-yearly' }
    ]
  };

  const handleSubmit = async (values: any) => {

  };

  // Update subscription options when frequency changes
  const handleFrequencyChange = (frequency: string) => {
    if (frequency && subscriptionPlans[frequency as keyof typeof subscriptionPlans]) {
      setSubscriptionOptions(subscriptionPlans[frequency as keyof typeof subscriptionPlans]);
    } else {
      setSubscriptionOptions([]);
    }
  };

  // Provide proper initial values
  const initialValues = {
    fullName: '',
    email: '',
    subscriptionFrequency: '',
    subscriptionType: '',
  };

  // Dynamic form configuration with subscription options
  const dynamicFormConfig: FormConfig = {
    id: 'dynamic-subscription-form',
    title: 'Dynamic Subscription Form',
    description: 'Subscription options change based on billing frequency',
    sections: [
      {
        name: 'basic-info',
        title: 'Basic Information',
        description: 'User details and subscription preferences',
        order: 1,
        fields: [
          {
            name: 'fullName',
            label: 'Full Name',
            type: FIELD_TYPES.TEXT,
            placeholder: 'Enter your full name',
            required: true,
            order: 1,
            validation: [
              { type: VALIDATION_TYPES.REQUIRED, message: 'Full name is required' }
            ]
          },
          {
            name: 'email',
            label: 'Email Address',
            type: FIELD_TYPES.EMAIL,
            placeholder: 'Enter your email address',
            required: true,
            order: 2,
            validation: [
              { type: VALIDATION_TYPES.REQUIRED, message: 'Email is required' },
              { type: VALIDATION_TYPES.EMAIL, message: 'Please enter a valid email' }
            ]
          },
          {
            name: 'subscriptionFrequency',
            label: 'Billing Frequency',
            type: FIELD_TYPES.SELECT,
            required: true,
            order: 3,
            options: [
              { label: 'Monthly', value: 'monthly' },
              { label: 'Yearly', value: 'yearly' }
            ],
            validation: [
              { type: VALIDATION_TYPES.REQUIRED, message: 'Please select billing frequency' }
            ]
          },
          {
            name: 'subscriptionType',
            label: 'Subscription Plan',
            type: FIELD_TYPES.SELECT,
            required: true,
            order: 4,
            options: subscriptionOptions,
            validation: [
              { type: VALIDATION_TYPES.REQUIRED, message: 'Please select a subscription plan' }
            ]
          }
        ]
      }
    ],
    submitButtonText: 'Submit Subscription',
    onSubmit: handleSubmit,
    layout: 'vertical'
  };

  return (
    <View style={styles.container}>
      {/* Form Builder with dynamic config */}
      <FormBuilder
        config={dynamicFormConfig}
        onSubmit={handleSubmit}
        initialValues={initialValues}
        onFieldChange={(fieldName, value) => {
          if (fieldName === 'subscriptionFrequency') {
            handleFrequencyChange(value);
          }
        }}
      />
      
      {/* Display submitted data */}
      {formData && (
        <View style={styles.dataDisplay}>
          <Text style={styles.dataTitle}>Submitted Form Data:</Text>
          <Text style={styles.dataText}>
            {JSON.stringify(formData, null, 2)}
          </Text>
        </View>
      )}

      {/* Show current subscription options */}
      <View style={styles.optionsDisplay}>
        <Text style={styles.optionsTitle}>Current Subscription Options:</Text>
        <Text style={styles.optionsText}>
          {subscriptionOptions.length > 0 
            ? subscriptionOptions.map(option => `• ${option.label}`).join('\n')
            : 'Select a billing frequency to see available plans'
          }
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingBottom: 100
  },
  dataDisplay: {
    margin: 20,
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  dataTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 15,
    color: '#333',
  },
  dataText: {
    fontSize: 12,
    fontFamily: 'monospace',
    color: '#333',
    lineHeight: 18,
  },
  optionsDisplay: {
    margin: 20,
    padding: 20,
    backgroundColor: '#e8f4fd',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#2196f3',
  },
  optionsTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 15,
    color: '#1976d2',
  },
  optionsText: {
    fontSize: 14,
    color: '#1565c0',
    lineHeight: 20,
  },
});

export default DynamicSubscriptionExample;
