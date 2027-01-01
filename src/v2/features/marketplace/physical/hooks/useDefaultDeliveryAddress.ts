import {getUserWallets} from 'urpay/redux/redux.selectors';
import {useSelector} from 'react-redux';
import {useEffect, useState} from 'react';
import api from 'urpay/api';

import AppContext, {
  MARK_PLACE_DEFAULT_DELIVERY_ADDRESS,
} from 'urpay/utils/AppContext';

const useDefaultDeliveryAddress = (): {
  hasDefaultDeliveryAddress: any | boolean;
  latitude: any | void;
  longitude: any | void;
  locationName: any | void;
  streetNameEn: any | void;
  updateDefaultDeliveryAddress: () => void;
} => {
  const userWallets = useSelector(getUserWallets);
  const [defaultDeliveryAddress, setDefaultDeliveryAddress] = useState<Record<
    string,
    any
  > | null>(null);

  useEffect(() => {
    const deliveryAddress = AppContext.get(
      MARK_PLACE_DEFAULT_DELIVERY_ADDRESS,
      true
    );
    setDefaultDeliveryAddress(deliveryAddress);
  }, []);

  const updateDefaultDeliveryAddress = () => {
    const walletNumber = userWallets?.[0].id;

    if (walletNumber) {
      api.API_Calls.Store.mpGetDefaultDeliveryAddress({
        walletNumber: walletNumber,
      })
        .then((response) => {
          if (response?.body?.hasDefaultDeliveryAddress === 'true') {
            const {latitude, longitude} = response?.body;
            api.setHeaderData({
              XDeliveryLat: latitude,
              XDeliveryLon: longitude,
            });
            setDefaultDeliveryAddress({
              ...response?.body,
              hasDefaultDeliveryAddress: true,
            });
            AppContext.put(
              MARK_PLACE_DEFAULT_DELIVERY_ADDRESS,
              {
                ...response?.body,
                hasDefaultDeliveryAddress: true,
              },
              true
            );
          } else {
            setDefaultDeliveryAddress(null);
          }
        })
        .catch((error) => {
          console.error('API Error:', error);
        });
    }
  };
  return {
    hasDefaultDeliveryAddress:
      defaultDeliveryAddress?.hasDefaultDeliveryAddress ?? false,
    latitude: defaultDeliveryAddress?.latitude,
    longitude: defaultDeliveryAddress?.longitude,
    locationName: defaultDeliveryAddress?.locationName,
    streetNameEn: defaultDeliveryAddress?.streetNameEn,
    updateDefaultDeliveryAddress,
  };
};

export default useDefaultDeliveryAddress;
