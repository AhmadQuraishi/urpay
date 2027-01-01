import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import FormBuilder from '../index'
import {  FIELD_TYPES, VALIDATION_TYPES } from '../constants';
import {FormConfig} from '../types'
const PaySalaryExample: React.FC = () => {
  const [formData, setFormData] = useState<any>(null);

  const formConfig: FormConfig = {
    id: 'pay-salary-form',
    title: 'Pay Salary',
    description: 'Enter details',
    sections: [
      {
        name: 'salaryDetails',
        title: '',
        order: 1,
        fields: [
          {
            name: 'salaryType',
            label: 'Salary type',
            type: FIELD_TYPES.CHIPS,
            required: true,
            order: 1,
            options: [
              { label: 'Full salary', value: 'full' },
              { label: 'Advanced salary', value: 'advanced' },
              { label: 'Deducted salary', value: 'deducted' },
              { label: 'Other salary', value: 'other' }
            ],
            validation: [
              { type: VALIDATION_TYPES.REQUIRED, message: 'Please select a salary type' }
            ]
          },
          {
            name: 'paymentAmount',
            label: 'Payment Amount',
            type: FIELD_TYPES.NUMBER,
            required: true,
            order: 2,
            placeholder: 'Enter amount',
            validation: [
              { type: VALIDATION_TYPES.REQUIRED, message: 'Please enter payment amount' },
              { type: VALIDATION_TYPES.MIN, value: 0.01, message: 'Amount must be greater than 0' }
            ]
          },
          {
            name: 'paymentPurpose',
            label: 'Purpose of payment',
            type: FIELD_TYPES.SELECT,
            required: true,
            order: 3,
            options: [
              { label: 'Overtime', value: 'overtime' },
              { label: 'Bonus', value: 'bonus' },
              { label: 'Commission', value: 'commission' },
              { label: 'Allowance', value: 'allowance' },
              { label: 'Other', value: 'other' }
            ],
            validation: [
              { type: VALIDATION_TYPES.REQUIRED, message: 'Please select payment purpose' }
            ]
          },
          {
            name: 'notes',
            label: 'Notes',
            type: FIELD_TYPES.TEXT,
            required: false,
            order: 4,
            placeholder: 'Enter any additional notes',
            validation: []
          },
          {
            name: 'schedulePayment',
            label: 'Do you want to schedule Payment?',
            type: FIELD_TYPES.CHIPS,
            required: true,
            order: 5,
            multiple: false, // Single selection
            options: [
              { label: 'Yes', value: 'yes' },
              { label: 'No', value: 'no' }
            ],
            validation: [
              { type: VALIDATION_TYPES.REQUIRED, message: 'Please select whether to schedule payment' }
            ]
          }
        ]
      }
    ],
    submitButtonText: 'Next',
    onSubmit: async (values) => {
      console.log('Pay Salary Form Submitted:', values);

    }
  };

  const initialValues = {
    salaryType: 'other',
    paymentAmount: '200.00',
    paymentPurpose: 'overtime',
    notes: 'July Overtime',
    schedulePayment: 'no'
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

export default PaySalaryExample;
