import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import FormBuilder from '..';
import { FormConfig } from '../types';
import { FIELD_TYPES, VALIDATION_TYPES } from '../constants';

/**
 * Example demonstrating hierarchical data handling (countries -> cities)
 * Uses async loading and cascading selects instead of large static objects
 */
export const HierarchicalDataExample: React.FC = () => {
  const [formData, setFormData] = useState<any>(null);
  const [countries, setCountries] = useState<any[]>([]);
  const [cities, setCities] = useState<any[]>([]);
  const [loadingCities, setLoadingCities] = useState(false);

  // Simulate API calls for countries and cities
  const fetchCountries = async () => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    return [
      { label: 'United States', value: 'US', code: 'US' },
      { label: 'Canada', value: 'CA', code: 'CA' },
      { label: 'United Kingdom', value: 'GB', code: 'GB' },
      { label: 'Germany', value: 'DE', code: 'DE' },
      { label: 'France', value: 'FR', code: 'FR' },
      { label: 'Japan', value: 'JP', code: 'JP' },
      { label: 'Australia', value: 'AU', code: 'AU' },
      { label: 'Brazil', value: 'BR', code: 'BR' }
    ];
  };

  const fetchCities = async (countryCode: string) => {
    setLoadingCities(true);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Simulate different cities for different countries
    const cityData: Record<string, any[]> = {
      'US': [
        { label: 'New York', value: 'NYC', state: 'NY' },
        { label: 'Los Angeles', value: 'LA', state: 'CA' },
        { label: 'Chicago', value: 'CHI', state: 'IL' },
        { label: 'Houston', value: 'HOU', state: 'TX' },
        { label: 'Phoenix', value: 'PHX', state: 'AZ' }
      ],
      'CA': [
        { label: 'Toronto', value: 'TOR', province: 'ON' },
        { label: 'Montreal', value: 'MTL', province: 'QC' },
        { label: 'Vancouver', value: 'VAN', province: 'BC' },
        { label: 'Calgary', value: 'CAL', province: 'AB' },
        { label: 'Edmonton', value: 'EDM', province: 'AB' }
      ],
      'GB': [
        { label: 'London', value: 'LON', region: 'England' },
        { label: 'Manchester', value: 'MAN', region: 'England' },
        { label: 'Birmingham', value: 'BIR', region: 'England' },
        { label: 'Glasgow', value: 'GLA', region: 'Scotland' },
        { label: 'Edinburgh', value: 'EDI', region: 'Scotland' }
      ],
      'DE': [
        { label: 'Berlin', value: 'BER', state: 'Berlin' },
        { label: 'Hamburg', value: 'HAM', state: 'Hamburg' },
        { label: 'Munich', value: 'MUN', state: 'Bavaria' },
        { label: 'Cologne', value: 'COL', state: 'North Rhine-Westphalia' },
        { label: 'Frankfurt', value: 'FRA', state: 'Hesse' }
      ]
    };
    
    setLoadingCities(false);
    return cityData[countryCode] || [];
  };

  // Load countries on component mount
  useEffect(() => {
    const loadCountries = async () => {
      const countriesData = await fetchCountries();
      setCountries(countriesData);
    };
    loadCountries();
  }, []);

  const handleSubmit = async (values: any) => {

  };

  // Handle country selection and load cities
  const handleCountryChange = async (countryCode: string) => {
    if (countryCode) {
      const citiesData = await fetchCities(countryCode);
      console.log('cities data is: ',citiesData)
      setCities(citiesData);
    } else {
      setCities([]);
    }
  };

  // Provide proper initial values
  const initialValues = {
    fullName: '',
    email: '',
    country: '',
    city: '',
  };

  // Dynamic form configuration with hierarchical data
  const hierarchicalFormConfig: FormConfig = {
    id: 'hierarchical-data-form',
    title: 'Hierarchical Data Form',
    description: 'Countries and cities with async loading',
    sections: [
      {
        name: 'location-info',
        title: 'Location Information',
        description: 'Select your country and city',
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
            name: 'country',
            label: 'Country',
            type: FIELD_TYPES.SELECT,
            required: true,
            order: 3,
            options: countries,
            validation: [
              { type: VALIDATION_TYPES.REQUIRED, message: 'Please select a country' }
            ]
          },
          {
            name: 'city',
            label: 'City',
            type: FIELD_TYPES.SELECT,
            required: true,
            order: 4,
            options: cities,
            disabled: !cities.length || loadingCities,
            placeholder: loadingCities ? 'Loading cities...' : cities.length ? 'Select a city' : 'Select a country first',
            validation: [
              { type: VALIDATION_TYPES.REQUIRED, message: 'Please select a city' }
            ],
            conditional: {
              show: [
                {
                  field: 'country',
                  operator: 'has_value',
                  value: null,
                  action: 'required'
                }
              ],
              hide: []
            }
          }
        ]
      }
    ],
    onSubmit: handleSubmit,
    layout: 'vertical'
  };

  return (
    <View style={styles.container}>
      {/* Form Builder with hierarchical config */}
      <FormBuilder
        config={hierarchicalFormConfig}
        onSubmit={handleSubmit}
        initialValues={initialValues}
        onFieldChange={(fieldName, value) => {

          if (fieldName === 'country') {
           
            handleCountryChange(value);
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

      {/* Show current data status */}
      <View style={styles.statusDisplay}>
        <Text style={styles.statusTitle}>Data Status:</Text>
        <Text style={styles.statusText}>
          • Countries loaded: {countries.length}
        </Text>
        <Text style={styles.statusText}>
          • Cities loaded: {cities.length}
        </Text>
        <Text style={styles.statusText}>
          • Loading cities: {loadingCities ? 'Yes' : 'No'}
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
  statusDisplay: {
    margin: 20,
    padding: 20,
    backgroundColor: '#fff3e0',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ff9800',
  },
  statusTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 15,
    color: '#e65100',
  },
  statusText: {
    fontSize: 14,
    color: '#bf360c',
    lineHeight: 20,
  },
});

export default HierarchicalDataExample;
