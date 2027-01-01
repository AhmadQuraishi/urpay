import React from 'react';

import {NativeStackScreenProps} from '@react-navigation/native-stack';

import ScreenWithCountries from 'src/v2/components/templates/screens/screenWithCountries';
import {HOIBillsStackParamList} from 'src/v2/features/hoiBills/routes/types';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

import {useHOIBillsCountryController} from './useController';

type Props = NativeStackScreenProps<
  HOIBillsStackParamList,
  typeof PrivateRoutes.HOI_BILLS.COUNTRY
>;

const HOIBillsCountry: React.FC<Props> = () => {
  const {countries, onCountrySelect} = useHOIBillsCountryController();

  return (
    <ScreenWithCountries
      title={{key: 'InternationalBills.Header'}}
      subtitle={{key: 'IntBills.Country.Title'}}
      countries={countries}
      onCountrySelect={onCountrySelect}
      searchPlaceholder="IntBills.Country.Placeholder"
    />
  );
};

export default HOIBillsCountry;
