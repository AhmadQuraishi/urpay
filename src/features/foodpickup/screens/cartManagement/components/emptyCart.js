// @flow

import getTestId from 'urpay/utils/getTestId';
import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppStylesV2 } from 'src/AppV2.style';
import ButtonV2 from 'src/components/ButtonV2';
import Icon from 'src/components/IconsV2';
import Text from 'src/components/Text';
import { PrivateRoutes } from 'src/routes/RoutesList';

const EmptyCart = ({ isCartCleared = false }) => {
  const { t } = useTranslation();
  const navigation = useNavigation();

  const closeModal = () => {
    navigation.navigate(PrivateRoutes.NGO.FOODPICKUP);
  };

  return (
    <SafeAreaView
      {...getTestId('SafeAreaView.cd644b22-9853-4357-8f72-51f5e87ca99f')}
      style={style.mainContainer}
    >
      <View
        {...getTestId('View.44fb1bbe-673d-4f2e-afd2-1b4b5b6a011e')}
        style={style.topSection}
      >
        <Icon
          {...getTestId('Icon.280c473a-86e3-422e-ad8e-b5c5e1588afb')}
          name={'BagCross'}
          width={94.13}
          height={94.13}
          style={style.icon}
        />
        <Text
          {...getTestId('Text.53fbbe87-acc8-4ff6-9ede-015fd25ed4e7')}
          weight={'bold'}
          size={9}
          style={style.title}
          color={AppStylesV2.content_paragraph}
        >
          {t('foodPickup.cart.oops')}
        </Text>
        <Text
          {...getTestId('Text.0b20bd2b-b208-47f5-bf5d-e55085ccd0b9')}
          weight={'regular'}
          size={6}
          style={style.subTitle}
          color={AppStylesV2.content_paragraph}
        >
          {isCartCleared
            ? t('foodPickup.cart.yourCartCleared')
            : t('foodPickup.cart.yourCartIsEmpty')}
        </Text>
      </View>
      <View style={style.btn}>
        <ButtonV2
          label={t('foodPickup.cart.placeAnother')}
          action={closeModal}
        />
      </View>
    </SafeAreaView>
  );
};

const style = StyleSheet.create({
  mainContainer: {
    justifyContent: 'space-between',
    alignItems: 'center',
    flex: 1,
    marginHorizontal: AppStylesV2.page_padding, // backgroundColor: 'red',
  },
  topSection: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 0.8,
  },
  title: {
    marginVertical: 25,
  },
  subTitle: {
    textAlign: 'center',
    justifyContent: 'center',
  },
  icon: {},
  btn: {
    bottom: 20,
    width: '100%',
  },
});
export default EmptyCart;
