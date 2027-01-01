import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import FormBuilder from '../index';
import { FIELD_TYPES, VALIDATION_TYPES } from '../constants';
import { FormConfig } from '../types';

const ScheduleBillExample: React.FC = () => {
  const [formData, setFormData] = useState<any>(null);

  const formConfig: FormConfig = {
    id: 'schedule-bill-form',
    title: 'Schedule bill',
    description: '',
    sections: [
      {
        name: 'billScheduleDetails',
        title: '',
        order: 1,
        fields: [
          {
            name: 'amountLimit',
            label: 'Amount maximum limit',
            type: FIELD_TYPES.NUMBER,
            required: true,
            order: 1,
            placeholder: 'Enter amount limit',
            helpText: 'Payment will not be made if bill exceeds limit',
            validation: [
              { type: VALIDATION_TYPES.REQUIRED, message: 'Please enter amount limit' },
              { type: VALIDATION_TYPES.MIN, value: 0.01, message: 'Amount must be greater than 0' }
            ]
          },
          {
            name: 'paymentFrequency',
            label: 'Payment frequency',
            type: FIELD_TYPES.CHIPS,
            required: true,
            order: 2,
            multiple: false, // Single selection
            options: [
              { label: 'Once', value: 'once' },
              { label: 'Monthly', value: 'monthly' }
            ],
            validation: [
              { type: VALIDATION_TYPES.REQUIRED, message: 'Please select payment frequency' }
            ]
          },
          {
            name: 'executionDay',
            label: 'Execution day',
            type: FIELD_TYPES.NUMBER,
            required: true,
            order: 3,
            placeholder: 'Enter day (1-31)',
            validation: [
              { type: VALIDATION_TYPES.REQUIRED, message: 'Please enter execution day' },
              { type: VALIDATION_TYPES.MIN, value: 1, message: 'Day must be between 1 and 31' },
              { type: VALIDATION_TYPES.MAX, value: 31, message: 'Day must be between 1 and 31' }
            ]
          },
          {
            name: 'notificationPreferences',
            label: 'Notification preferences',
            type: FIELD_TYPES.CHECKBOX,
            required: true,
            order: 4,
            multiple: true, // Multiple selection
            options: [
              { label: 'Email notifications', value: 'email' },
              { label: 'SMS notifications', value: 'sms' },
              { label: 'Push notifications', value: 'push' },
              { label: 'WhatsApp notifications', value: 'whatsapp' }
            ],
            validation: []
          },
          {
            name: 'dateRange',
            labels: ['Starting date', 'Ending date'],
            type: FIELD_TYPES.DATE_RANGE,
            required: true,
            order: 5,
            layout: 'horizontal',
            validation: [
              { type: VALIDATION_TYPES.REQUIRED, message: 'Please select start and end dates' },
              { type: VALIDATION_TYPES.MIN_DATE, value: new Date(), message: 'Start date cannot be in the past' }
            ]
          }
        ]
      }
    ],
    submitButtonText: 'Next',
    onSubmit: async (values) => {
      console.log('Schedule Bill Form Submitted:', values);
      setFormData(values);
    }
  };

  const initialValues = {
    amountLimit: '800.00',
    paymentFrequency: '',
    executionDay: '06',
    notificationPreferences: ['email'], // Pre-selected notifications
    dateRange: {
      startDate:null,
      endDate: null
    }
  };

  return (
    <View style={styles.container}>
      <FormBuilder
        config={formConfig}
        onSubmit={async (values) => {
          console.log('Form submitted with values:', values);
          setFormData(values);
        }}
        initialValues={initialValues}
      />
      
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f2f5',
    paddingBottom:100
  },
  dataDisplay: {
    margin: 16,
    padding: 16,
    backgroundColor: '#e8f4fd',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#2196f3',
  },
  dataTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#1976d2',
  },
  dataText: {
    fontSize: 14,
    color: '#1565c0',
    lineHeight: 20,
    marginBottom: 8,
  },
  label: {
    fontWeight: '600',
  },
});

export default ScheduleBillExample;
