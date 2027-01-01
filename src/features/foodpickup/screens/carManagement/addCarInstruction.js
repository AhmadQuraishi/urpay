// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/core';
import {useTranslation} from 'react-i18next';
import {View, StyleSheet} from 'react-native';

import {AppStylesV2} from 'src/AppV2.style';
import Text from 'src/components/TextV2';
import {Dashboard_HeaderText} from 'src/container/dashboard/headerText';
import Icon from 'src/components/IconsV2';
import Button from 'src/components/ButtonV2';
import {ModalRoutes} from 'src/routes/RoutesList';
import PageContainer from 'src/components/PageContainer';
import {AppHeader} from 'src/components/AppHeaderV2';
export const AddCarInstruction = ({route}, props: Props) => {
  const {onCarAdded} = route.params;
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const modalRef = React.useRef();
  const navigation = useNavigation();
  const lables = [1, 2, 3, 4];
  React.useEffect(() => {}, []);

  const open = () => {
    modalRef.current.open('top');

    if (typeof props.deliverFlag === 'function') {
      props.deliverFlag(false);
    }
  };

  const close = () => {
    modalRef.current.close();
  };

  const addCar = () => {
    navigation.goBack();
    navigation.navigate(ModalRoutes.NGO.ADD_CAR, {
      onCarAdded: onCarAdded,
    });
  };

  const onClose = () => {
    navigation.goBack();
  };

  return (
    <View
      {...getTestId('View.6c07f4ef-46c0-4954-b7ed-f86677f86923')}
      style={styles.container}>
      <AppHeader
        rightIcon={[
          {
            icon: 'Cancel',
            action: onClose,
          },
        ]}
      />
      <PageContainer
        {...getTestId('PageContainer.4bf3fc5b-ff52-4e92-bf71-4073099fc1c2')}
        bgColor={'#F9FAFC'}
        withPadding={false}
        withScroll={false}
        withBottomPadding={true}>
        <View
          {...getTestId('View.f897bdf3-9363-40ea-849c-f5d2c68367be')}
          style={styles.contentContainer}>
          <View
            {...getTestId('View.04e760da-7230-4077-ac54-2346ea19c389')}
            style={styles.topImage}>
            <Icon
              {...getTestId('Icon.ec6a2b5f-bf34-4fd1-8883-f3d5d05aa930')}
              name={'FoodPickupNGOAddCar'}
              height={215}
              width={225}
            />
            <Dashboard_HeaderText
              {...getTestId(
                'Dashboard_HeaderText.67b200ca-fa7d-482c-a9cd-51bd64bef6ec'
              )}
              titleSize={12}
              titleStyle={{
                color: AppStylesV2.content_body,
                textAlign: 'center',
                marginTop: 50,
              }}
              title={t('FoodPickup.Onboarding.Title')}
            />
            <View
              {...getTestId('View.d34d9add-f35c-4423-98c4-a70886d115ad')}
              style={styles.labels}>
              {lables.map((label) => {
                return (
                  <View
                    {...getTestId('View.5610c354-59bd-4750-bbbd-418ec93c3423')}
                    style={styles.label}>
                    <Icon
                      {...getTestId(
                        'Icon.fd04128f-6d42-4055-ba12-b2b41a1deb82'
                      )}
                      name={'FoodPickupNGOChecked'}
                      width={20}
                      height={20}
                    />
                    <Text
                      {...getTestId(
                        'Text.94ce0632-121d-4993-8077-c77a96da3c8d'
                      )}
                      style={styles.labelText}
                      size={16}>
                      {t(`FoodPickup.Onboarding.Label${label}`)}
                    </Text>
                  </View>
                );
              })}
            </View>
          </View>
          <Button
            label={t('GetStarted1.Button')}
            action={addCar}
            style={styles.button}
          />
        </View>
      </PageContainer>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F9FAFC',
    flex: 1,
  },
  contentContainer: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'space-around',
  },
  topImage: {
    alignItems: 'center',
  },
  labels: {
    marginTop: 32,
  },
  label: {
    flexDirection: 'row',
    paddingBottom: 24,
  },
  labelText: {
    color: AppStylesV2.content_heading,
    marginLeft: 12,
  },
  button: {
    minWidth: '90%',
    justifyContent: 'center',
  },
});
