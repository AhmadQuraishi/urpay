import React, {useState} from 'react';
import {View, StyleSheet} from 'react-native';
import {RadioGroup} from 'src/v2/components/organisms/radioGroup';

const CompleteExample = () => {
  const [selectedValue, setSelectedValue] = useState('visa');

  const paymentOptions = [
    {
      value: 'visa',
      label: 'Visa Card',
      iconName: 'visa',
      iconColor: '#1A1F71',
    },
    {
      value: 'mastercard',
      label: 'Mastercard',
      iconName: 'mastercard',
      iconColor: '#EB001B',
    },
    {
      value: 'paypal',
      label: 'PayPal',
      iconName: 'paypal',
      iconColor: '#003087',
      disabled: true,
    },
    {
      value: 'cash',
      label: 'Cash on Delivery',
      iconName: 'money',
      iconColor: '#FF9500',
    },
  ];

  const handleValueChange = (value: string) => {
    console.log('Selected payment method:', value);
    setSelectedValue(value);
  };

  return (
    <View style={styles.container}>
      <RadioGroup
        options={paymentOptions}
        value={selectedValue}
        onValueChange={handleValueChange}
        size="medium"
        radioPosition="end"
        style={styles.radioGroup}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  radioGroup: {
    marginVertical: 10,
  },
});

export default CompleteExample;
