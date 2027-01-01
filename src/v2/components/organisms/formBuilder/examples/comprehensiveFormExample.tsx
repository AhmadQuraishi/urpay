import React, { useRef, useState } from 'react';
import { View, Text, StyleSheet, Alert, Button } from 'react-native';
import FormBuilder, { IFormBuilderRef } from '../index'
import { FormConfig } from '../types';
import { FIELD_TYPES, VALIDATION_TYPES } from '../constants';

/**
 * Comprehensive example demonstrating ALL available field types using FormBuilder
 */
export const ComprehensiveFormExample: React.FC = () => {
  const [formData, setFormData] = useState<any>(null);

  const handleSubmit = async (values: any) => {
    try {
      console.log('Form submitted with values:', values);
      setFormData(values);
      
      Alert.alert(
        'Success!',
        'Form submitted successfully. Check console for values.',
        [{ text: 'OK' }]
      );
    } catch (error) {
      console.error('Form submission error:', error);
      Alert.alert('Error', 'Failed to submit form. Please try again.');
    }
  };

  // Provide proper initial values to avoid validation errors
  const initialValues = {
    fullName: '',
    email: '',
    phone: '123123123',
    age: '',
    password: '',
    confirmPassword: '',
    bio: '',
    gender: '',
    interests: [],
    notifications: true,
    termsAccepted: false,
    subscriptionFrequency: '',
    subscriptionTypeMonthly: '',
    subscriptionTypeYearly: '',
    preferredContact: '',
    birthDate: new Date("1998-01-01"),
    appointmentDate: null,
    eventDate: null,
    vacationPeriod: { startDate: null, endDate: null },
    profilePicture: null,
    singleCheckbox: 'agreed',
    multipleCheckboxes: ["sms"],
  };

  // Comprehensive form configuration with ALL field types using FormBuilder
  const comprehensiveFormConfig: FormConfig = {
    id: 'comprehensive-form-demo',
    title: 'Complete Form Example',
    description: 'Demonstrating ALL Available Field Types',
    sections: [
      {
        name: 'basic-inputs',
        title: 'Basic Input Fields',
        description: 'Standard text and input fields with validation',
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
              { type: VALIDATION_TYPES.REQUIRED, message: 'Full name is required' },
              { type: VALIDATION_TYPES.MIN_LENGTH, value: 2, message: 'Name must be at least 2 characters' }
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
            name: 'phone',
            label: 'Phone Number',
            type: FIELD_TYPES.PHONE,
            options: [
              { label: 'Kuwait (+965)', value: '+965' },
              { label: 'Saudi Arabia (+966)', value: '+966' },
              { label: 'UAE (+971)', value: '+971' },
              { label: 'Qatar (+974)', value: '+974' },
              { label: 'Bahrain (+973)', value: '+973' },
              { label: 'Oman (+968)', value: '+968' }
            ],
            placeholder: 'Enter your phone number',
            required: true,
            order: 3,
            validation: [
              { type: VALIDATION_TYPES.PATTERN, pattern: '^[0-9]{10,15}$', message: 'Please enter a valid phone number' }
            ]
          },
          {
            name: 'age',
            label: 'Age',
            type: FIELD_TYPES.NUMBER,
            placeholder: 'Enter your age',
            required: false,
            order: 4,
            validation: [
              { type: VALIDATION_TYPES.MIN, value: 13, message: 'Must be at least 13 years old' },
              { type: VALIDATION_TYPES.MAX, value: 120, message: 'Please enter a valid age' }
            ]
          },
          {
            name: 'password',
            label: 'Password',
            type: FIELD_TYPES.PASSWORD,
            placeholder: 'Enter your password',
            required: true,
            order: 5,
            validation: [
              { type: VALIDATION_TYPES.REQUIRED, message: 'Password is required' },
              { type: VALIDATION_TYPES.MIN_LENGTH, value: 8, message: 'Password must be at least 8 characters' }
            ]
          },
          {
            name: 'confirmPassword',
            label: 'Confirm Password',
            type: FIELD_TYPES.PASSWORD,
            placeholder: 'Confirm your password',
            required: true,
            order: 6,
            validation: [
              { type: VALIDATION_TYPES.REQUIRED, message: 'Please confirm your password' }
            ]
          },
          {
            name: 'bio',
            label: 'Biography',
            type: FIELD_TYPES.TEXTAREA,
            placeholder: 'Tell us about yourself...',
            required: false,
            order: 7,
            validation: [
              { type: VALIDATION_TYPES.MAX_LENGTH, value: 500, message: 'Bio must be less than 500 characters' }
            ]
          }
        ]
      },
      {
        name: 'selection-fields',
        title: 'Selection Fields',
        description: 'Radio buttons, switches, and dropdowns',
        order: 2,
        fields: [
          {
            name: 'gender',
            label: 'Gender',
            type: FIELD_TYPES.RADIO,
            required: true,
            order: 1,
            options: [
              { label: 'Male', value: 'male' },
              { label: 'Female', value: 'female' },

            ],
            validation: [
              { type: VALIDATION_TYPES.REQUIRED, message: 'Please select your gender' }
            ]
          },
          {
            name: 'interests',
            label: 'Interests',
            type: FIELD_TYPES.SWITCH,
            required: false,
            order: 2,
            options: [
              { label: 'Technology', value: 'technology' },
              { label: 'Sports', value: 'sports' },
              { label: 'Music', value: 'music' },
              { label: 'Travel', value: 'travel' },
              { label: 'Cooking', value: 'cooking' },
              { label: 'Reading', value: 'reading' }
            ]
          },
          {
            name: 'notifications',
            label: 'Email Notifications',
            type: FIELD_TYPES.SWITCH,
            required: true,
            order: 3,
            options: [
              { label: 'Receive email notifications', value: 'email-notifications' }
            ],
            validation: [
              { type: VALIDATION_TYPES.REQUIRED, message: 'Please enable email notifications to continue' }
            ]
          },
          {
            name: 'termsAccepted',
            label: 'Terms & Conditions',
            type: FIELD_TYPES.SWITCH,
            required: true,
            order: 4,
            options: [
              { label: 'I accept the terms and conditions', value: 'accepted' }
            ],
            validation: [
              { type: VALIDATION_TYPES.REQUIRED, message: 'You must accept the terms and conditions' }
            ]
          },
          {
            name: 'subscriptionFrequency',
            label: 'Billing Frequency',
            type: FIELD_TYPES.SELECT,
            required: true,
            order: 5,
            options: [
              { label: 'Monthly', value: 'monthly' },
              { label: 'Yearly', value: 'yearly' }
            ],
            validation: [
              { type: VALIDATION_TYPES.REQUIRED, message: 'Please select billing frequency' }
            ]
          },
          {
            name: 'subscriptionTypeMonthly',
            label: 'Monthly Subscription Plan',
            type: FIELD_TYPES.SELECT,
            required: false,
            order: 6,
            conditional: {
              show: [
                {
                  field: 'subscriptionFrequency',
                  operator: 'equals',
                  value: 'monthly',
                  action: 'required'
                }
              ],
            },
            options: [
              { label: 'Free Plan', value: 'free' },
              { label: 'Basic Plan - $10/month', value: 'basic-monthly' },
              { label: 'Premium Plan - $20/month', value: 'premium-monthly' }
            ],
            validation: [
              { type: VALIDATION_TYPES.REQUIRED, message: 'Please select a monthly subscription plan' }
            ]
          },
          {
            name: 'subscriptionTypeYearly',
            label: 'Yearly Subscription Plan',
            type: FIELD_TYPES.SELECT,
            required: false,
            order: 7,
            conditional: {
              show: [
                {
                  field: 'subscriptionFrequency',
                  operator: 'equals',
                  value: 'yearly',
                  action: 'required'
                }
              ],
              hide: []
            },
            options: [
              { label: 'Free Plan', value: 'free' },
              { label: 'Basic Plan - $7/month ($84/year)', value: 'basic-yearly' },
              { label: 'Premium Plan - $15/month ($180/year)', value: 'premium-yearly' }
            ],
            validation: [
              { type: VALIDATION_TYPES.REQUIRED, message: 'Please select a yearly subscription plan' }
            ]
          },
          {
            name: 'preferredContact',
            label: 'Preferred Contact Method',
            type: FIELD_TYPES.SELECT,
            required: false,
            order: 8,
            options: [
              { label: 'Email', value: 'email' },
              { label: 'Phone', value: 'phone' },
              { label: 'SMS', value: 'sms' },
              { label: 'WhatsApp', value: 'whatsapp' }
            ]
          }
        ]
      },
      {
        name: 'date-fields',
        title: 'Date & Time Fields',
        description: 'Date pickers with validation rules',
        order: 3,
        fields: [
          {
            name: 'birthDate',
            label: 'Date of Birth',
            type: FIELD_TYPES.DATE,
            placeholder: 'Select your birth date',
            required: true,
            order: 1,
            validation: [
              { type: VALIDATION_TYPES.REQUIRED, message: 'Date of birth is required' },
              { type: VALIDATION_TYPES.MAX_DATE, value: new Date(), message: 'Birth date cannot be in the future' }
            ]
          },
          {
            name: 'appointmentDate',
            label: 'Appointment Date & Time',
            type: FIELD_TYPES.DATETIME,
            placeholder: 'Select appointment date and time',
            required: false,
            order: 2,
            validation: [
              { type: VALIDATION_TYPES.MIN_DATE, value: new Date('2024-01-01'), message: 'Appointment must be scheduled for the future' }
            ]
          },
          {
            name: 'eventDate',
            label: 'Event Date',
            type: FIELD_TYPES.DATE,
            placeholder: 'Select event date',
            required: false,
            order: 3,
            validation: [
              { type: VALIDATION_TYPES.MIN_DATE, value: new Date('2024-01-01'), message: 'Event must be after January 1, 2024' },
              { type: VALIDATION_TYPES.MAX_DATE, value: new Date('2025-12-31'), message: 'Event must be before December 31, 2025' }
            ]
          },
          {
            name: 'vacationPeriod',
            labels: ['Vacation Start', 'Vacation End'], // Custom labels for vacation period
            type: FIELD_TYPES.DATE_RANGE,
            placeholder: 'Select vacation start and end dates',
            required: false,
            order: 4,
            helpText: 'End date must be after start date',
            validation: [
              { type: VALIDATION_TYPES.MIN_DATE, value: new Date('2024-01-01'), message: 'Vacation must be after January 1, 2024' }
            ]
          }
        ]
      },
      {
        name: 'checkbox-examples',
        title: 'Checkbox Examples',
        description: 'Single and multiple checkbox selections',
        order: 4,
        fields: [
          {
            name: 'singleCheckbox',
            label: 'Single Checkbox Selection',
            type: FIELD_TYPES.CHECKBOX,
            required: true,
            multiple: false,
            order: 1,
            options: [
              { label: 'I agree to the terms', value: 'agreed' }
            ],
            validation: [
              { type: VALIDATION_TYPES.REQUIRED, message: 'You must agree to the terms to continue' }
            ]
          },
          {
            name: 'multipleCheckboxes',
            label: 'Multiple Checkbox Selection',
            type: FIELD_TYPES.CHECKBOX,
            required: true,
            multiple: true,
            order: 2,
            options: [
              { label: 'Email notifications', value: 'email' },
              { label: 'SMS notifications', value: 'sms' },
              { label: 'Push notifications', value: 'push' },
              { label: 'Marketing emails', value: 'marketing' }
            ],
            validation: [
              { type: VALIDATION_TYPES.REQUIRED, message: 'Please select at least one notification preference' }
            ]
          }
        ]
      }
    ],
    onSubmit: handleSubmit,
    layout: 'vertical',
  };

  const ref = useRef<IFormBuilderRef>(null);
  return (
    <View style={styles.container}>
      {/* Form Builder with comprehensive config */}
      <FormBuilder
        ref={ref}
        config={comprehensiveFormConfig}
        onSubmit={handleSubmit}
        initialValues={initialValues}
      />
      
      {/* Display submitted data */}
      {/* <Button title="Submit" onPress={() => {
        ref.current?.submitForm();
      }} /> */}
      {/* {formData && (
        <View style={styles.dataDisplay}>
          <Text style={styles.dataTitle}>Submitted Form Data:</Text>
          <Text style={styles.dataText}>
            {JSON.stringify(formData, null, 2)}
          </Text>
        </View>
      )} */}

    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingBottom:100,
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
  legendContainer: {
    margin: 20,
    padding: 20,
    backgroundColor: '#e8f4fd',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#2196f3',
  },
  legendTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 15,
    color: '#1976d2',
  },
  legendText: {
    fontSize: 14,
    marginBottom: 5,
    color: '#1565c0',
    lineHeight: 20,
  },
});
