// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View} from 'react-native';
import {useTranslation} from 'react-i18next';
import API from '../../api';
import PageContainer from '../../components/PageContainer';
import {AppHeader} from '../../components/AppHeader';

import {useDispatch, useSelector} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import {ActivityIndicator} from '../../components/ActivityIndicator';
import {ManageDevices_Item} from './item';
import {Loader} from '../../components/Loader';
import {Util} from 'urpay/utils';
import {Title} from '../../components/Title';
import {PageTitle} from '../../components/PageTitle';
import {getUserPoiNumber} from 'urpay/redux/redux.selectors';
import {useTheme} from 'src/Theme/useTheme';

type Props = {};
export const Profile_ManageDevices = (props: Props) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();

  const poiNumber = useSelector(getUserPoiNumber);

  const dispatch = useDispatch();
  const [devicesList, setDevicesList] = React.useState<
    {
      os: 'Android' | 'IOS',
      name: string,
      dateTime: string,
      token: string,
    }[],
  >(null);
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    getDevicesList();
  }, []);

  const getDevicesList = async () => {
    try {
      const response = await API.API_Calls.Authentication.getDevicesList({
        poiNumber,
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        setDevicesList([]);
        return;
      }

      //set devices list in the state
      Util.Functions.LayoutAnimation('easeInEaseOut');
      setDevicesList(
        response.body.map((device) => ({
          token: device.token,
          id: device.id,
          name: device.name,
          dateTime: device.lastSeenDateTime,
          os: device.os,
        }))
      );
      setLoading(false);
    } catch (e) {
      setDevicesList([]);
      setLoading(false);
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
    }
  };

  const removeDevice = async (deviceId) => {
    try {
      //will stop loader in getDevicesList function
      setLoading(true);
      const response = await API.API_Calls.Authentication.removeDevice({
        poiNumber,
        removalType: 'LOGGED',
        deviceId: deviceId,
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        setLoading(false);
        return;
      }
      dispatch(SetToast(t('profile.messages.2'), 'success'));
      getDevicesList();
    } catch (e) {
      console.error(e);
      setLoading(false);
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
    }
  };

  const onRemoveAlert = (deviceId: string) => {
    Util.Functions.Alert(
      `${t('profile.removeDevice')}`,
      `${t('profile.messages.8')}`,
      'aa',
      `${t('profile.yes')}`,
      `${t('profile.cancel')}`,
      async (id, isSuccess) => {
        if (isSuccess) {
          removeDevice(deviceId);
        }
      }
    );
  };

  const goBack = () => {
    props.navigation.goBack();
  };
  return (
    <PageContainer
      {...getTestId('PageContainer.3a979f28-00d8-4d41-be62-4e98b9c64941')}
      withPadding={false}
      bgColor={AppStylesV2.background_default}>
      <AppHeader
        icon={'ManageDevices'}
        headerText={t('profile.manageDevices')}
        leftIcon={{icon: 'Back', action: goBack}}
      />
      <PageContainer
        {...getTestId('PageContainer.5c4e8f43-3206-4465-80ba-bbfecd8ff4c1')}
        withPadding={true}
        withScroll={true}
        style={{paddingTop: 20}}
        bgColor={AppStylesV2.background_default}>
        <PageTitle
          {...getTestId('PageTitle.c474d87c-f7fc-42d9-8890-ede48bd07a98')}
          title={t('profile.loggedInDevices')}
          size={8}
          color={AppStylesV2.content_heading}
        />
        {devicesList === null ? (
          <ActivityIndicator
            {...getTestId(
              'ActivityIndicator.07b419c4-b987-4afc-82f1-1588dc564856'
            )}
          />
        ) : (
          devicesList.map((device) => (
            <ManageDevices_Item
              {...getTestId(
                'ManageDevices_Item.459022da-d254-45cc-8fe0-91f0f8d52cbc'
              )}
              id={device.id}
              type={device.os}
              name={device.name}
              dateTime={device.dateTime}
              removeAction={onRemoveAlert.bind(this, device.id)}
            />
          ))
        )}
      </PageContainer>
      <Loader
        {...getTestId('Loader.b02efb27-c685-4138-b9ae-686a2de38eac')}
        visible={loading}
      />
    </PageContainer>
  );
};
