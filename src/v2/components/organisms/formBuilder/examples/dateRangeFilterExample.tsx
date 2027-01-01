import React, { useRef, useState } from 'react';
import { View, Text, StyleSheet, Alert, Button } from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import FormBuilder, { IFormBuilderRef } from '../';
import { FormConfig } from '../types';
import { FIELD_TYPES, VALIDATION_TYPES } from '../constants';

/**
 * Example demonstrating a Date Range Filter UI with a Hijri switch.
 */
export const DateRangeFilterExample: React.FC = () => {
  const [formData, setFormData] = useState<any>(null);
  const [isHorizontalLayout, setIsHorizontalLayout] = useState(true);
  const formConfig: FormConfig = {
    id: 'date-range-filter',
    title: 'Date',
    sections: [
      {
        name: 'dateFilterSection',
        order: 1,
        fields: [
          {
            name: 'dateRange',
            labels: ['From Date', 'To Date'], // Custom labels for start and end
            type: FIELD_TYPES.DATE_RANGE,
            required: true,
            order: 1,
            layout: 'vertical', // Explicitly set to vertical
            mode: 'DAY_MONTH_YEAR',
            isHijri: true,
          //  format: 'MM/DD/YYYY',
            validation: [
              { type: VALIDATION_TYPES.MIN_DATE, value: new Date('2000-01-01'), message: 'Date range must start after 2000' },
              { type: VALIDATION_TYPES.MAX_DATE, value: new Date(), message: 'Date range cannot be in the future' }
            ]
          },
          {
            name: 'Time',
            label: "Time", // Custom labels for start and end
            type: FIELD_TYPES.TIME,
            required: true,
            order: 1,
          },
          {
            name: 'dateRangeHorizontal',
            labels: ['Start', 'End'], // Shorter labels for horizontal layout
            type: FIELD_TYPES.DATE_RANGE,
            required: false,
            order: 2,
            layout: 'horizontal', // Explicitly set to horizontal
            // mode: 'month_year',
            // format: 'DD/MM/YYYY',
            isHijri: true,
            validation: [
              { type: VALIDATION_TYPES.MIN_DATE, value: new Date('2000-01-01'), message: 'Date range must start after 2000' },
              { type: VALIDATION_TYPES.MAX_DATE, value: new Date(), message: 'Date range cannot be in the future' }
            ]
          },
          {
            name: 'hijriMode',
            type: FIELD_TYPES.SWITCH,
            required: false,
            order: 3,
            options: [{ label: 'Switch to Hijri', value: 'hijri' }],
          }
        ]
      }
    ],
    onSubmit: async (values) => {
      setFormData(values);
    }
  };

  const initialValues = {
    dateRange: { startDate: null, endDate: null },
    hijriMode: false, // Default to Gregorian
    layoutMode: true, // Default to horizontal layout
    Time: new Date(),
  };
  const ref = useRef<IFormBuilderRef>(null);

  return (
    <View style={styles.container}>
      {/* Form Content */}
      <View style={styles.formContent}>
        <FormBuilder
          ref={ref}
          config={formConfig}
          onSubmit={async (values) => {
            console.log('Form submitted with values:', values);
            setFormData(values);
          }}
          initialValues={initialValues}
          onFieldChange={(fieldName, value) => {
            if (fieldName === 'layoutMode') {
              setIsHorizontalLayout(value);
            }
          }}
        />
      </View>
          <Button title="Submit" onPress={() => {
            ref.current?.submitForm();
          }} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f2f5',
    paddingBottom:100,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    backgroundColor: '#fff',
  },
  headerButton: {
    padding: 8,
  },
  closeIcon: {
    fontSize: 24,
    color: '#333',
    fontWeight: 'bold',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  clearText: {
    fontSize: 16,
    color: '#007AFF', // iOS blue
    fontWeight: '500',
  },
  formContent: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 10,
  },
  layoutIndicator: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  layoutText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  layoutValue: {
    fontWeight: '600',
    color: '#007AFF',
  },
  label: {
    fontWeight: '600',
  },
});

export default DateRangeFilterExample;
