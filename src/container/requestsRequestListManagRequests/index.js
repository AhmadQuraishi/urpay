//@flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {View} from 'react-native';
import {ManageRequest} from '../requests.requestsList/manageRequest';
import {AppHeader} from '../../components/AppHeader';
import {PrivateRoutes} from '../../routes/RoutesList';
import {useNavigationState, useNavigation} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import {useTheme} from 'src/Theme/useTheme';

// import {useNavigationState} from '@react-navigation/native';

type Props = {};

export const ManageRequest_Page = (props: Props) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const navigation = useNavigation();

  const onClose = () => {
    const routes = navigation.getState().routes;
    navigation.goBack();
    return;
    if (routes[0].name === PrivateRoutes.DASHBOARD.DASHBOARD) {
      props.navigation.reset({
        index: 0,
        routes: [{name: PrivateRoutes.DASHBOARD.DASHBOARD}],
      });
    } else {
      navigation.goBack();
    }
  };

  return (
    <View
      {...getTestId('View.10b006e4-2b54-47c9-ae96-6ba06be1aba7')}
      style={{flex: 1, backgroundColor: AppStylesV2.background_light}}>
      <AppHeader
        withGradiant={true}
        headerText={t('requests.manageRequest')}
        leftIcon={{icon: 'Back', action: onClose}}
      />
      <ManageRequest
        {...getTestId('ManageRequest.05d66d8e-ed30-4d4e-a47c-8425b1d623b0')}
        id={props.route.params.id}
        type={props.route.params.type}
        refresh={() => {}}
        onClose={onClose}
      />
    </View>
  );
};
