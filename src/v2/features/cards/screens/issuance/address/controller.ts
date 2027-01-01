import { useNavigation, useRoute } from '@react-navigation/core';
import { useCallback } from 'react';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import { useCardsContext } from '../../../context';

type AddressFormValues = {
  city: string;
  district: string;
  streetName: string;
  postalCode: string;
  additionalNo: string;
  buildingNo: string;
};

const useController = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { setAddressLine } = useCardsContext();

  const handleSubmit = useCallback(async (values?: AddressFormValues) => {
    if (!values) {
      return;
    }
    setAddressLine({
      city: values.city,
      district: values.district,
      streetName: values.streetName,
      postalCode: values.postalCode,
      additionalNo: values.additionalNo,
      buildingNo: values.buildingNo,
    });
    const nextScreen =
      route.params?.nextScreen || PrivateRoutes.CARDS.ISSUANCE.CONFIRMATION;
    navigation.navigate(nextScreen, {
      ...route.params,
    });
  }, []);

  return {
    handleSubmit,
  };
};

export default useController;
