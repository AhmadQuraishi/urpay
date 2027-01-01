// @flow
import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {getDistance} from 'geolib';

import {useDispatch, useSelector} from 'react-redux';
import API from 'src/api';
import {SetToast} from 'urpay/redux/redux.actions';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {getUserLatitude, getUserLongitude} from 'urpay/redux/redux.selectors';
import Button from 'src/components/ButtonV2';

const PLACEHOLDER_IMAGE_URI =
  'https://placehold.co/28x20/c3002e/FFF/png?text=Logo';

type Props = {
  arrivedDistance: number,
  branchLat: string,
  branchLng: string,
  orderId: number,
  orderStatus: string,
  carLogoUrl: string,
  carName: string,
  onArrived: () => void,
};
export const UserCarArrived = ({
  arrivedDistance,
  branchLat,
  branchLng,
  orderId,
  orderStatus,
  carLogoUrl,
  carName,
  onArrived,
}: Props): React.Node => {
  const {t} = useTranslation();
  const userLng = useSelector(getUserLongitude);
  const userLat = useSelector(getUserLatitude);
  const dispatch = useDispatch();
  const [arrivedDistanceFlag, setArrivedDistanceFlag] = React.useState(false);
  const [isArrivedDisabled, setIsArrivedDisabled] = React.useState(false);

  React.useEffect(() => {
    getLocation().then();
  }, [userLat, userLng]);

  React.useEffect(() => {
    const fetchArrivedDisabledState = async () => {
      const storedValue = await AsyncStorage.getItem(
        `arrivedDisabled_${orderId}`
      );
      if (storedValue === 'true') {
        setIsArrivedDisabled(true);
      }
    };

    fetchArrivedDisabledState().then();
  }, [orderId]);

  const getLocation = async () => {
    const distance = getDistance(
      {
        latitude: userLat,
        longitude: userLng,
      },
      {
        latitude: parseFloat(branchLat),
        longitude: parseFloat(branchLng),
      }
    );

    setArrivedDistanceFlag(
      distance <= arrivedDistance && orderStatus === 'paid'
    );
  };

  const arrived = async () => {
    setIsArrivedDisabled(true);
    try {
      const result = await API.API_Calls.NGO.userCarArrived({
        orderId: orderId,
      });
      if (result.withError === true) {
        setIsArrivedDisabled(false);
        dispatch(SetToast(API.getErrorMessage(result.errorCode), 'danger'));
      } else {
        onArrived();
        await AsyncStorage.setItem(`arrivedDisabled_${orderId}`, 'true');
      }
    } catch (e) {
      console.error(e);
      setIsArrivedDisabled(false);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };

  return (
    <>
      <View
        {...getTestId('View.c3d71be4-665b-49c9-97cf-f06c67496b86')}
        style={[
          {
            paddingHorizontal: 20,
            marginBottom: 50,
          },
        ]}>
        <Button
          style={{marginTop: 5, marginBottom: 30}}
          label={t(
            'foodPickup.ordersMessagesV2.deliverToCar',
            'Deliver order to my car'
          )}
          action={arrived}
          disabled={!arrivedDistanceFlag || isArrivedDisabled}
        />
      </View>
    </>
  );
};
