import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {View} from 'react-native';
import {PrivateRoutes} from 'src/routes/RoutesList';
import {useNavigation} from '@react-navigation/core';
import {useTranslation} from 'react-i18next';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'src/components/IconsV2';
import Text from 'src/components/TextV2/TextV2';
import {PageSpace} from 'urpay/components';
import ButtonV2 from 'src/components/ButtonV2';
import {useTheme} from 'src/Theme/useTheme';

const SuccessPage = (props) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const navigation = useNavigation();
  const done = () => {
    navigation.navigate(PrivateRoutes.DASHBOARD.DASHBOARD);
  };
  const viewTicket = () => {
    navigation.navigate(PrivateRoutes.HELP_AND_SUPPORT.SUPPORT_TICKET_LIST);
  };
  {
    /* TODO: NEED TO NAVIGATE THE USE TO TICKET DETAILS*/
  }
  {
    /* TODO: NEED TO NAVIGATE THE USER TO HELP AND SUPPORT MAIN PAGE*/
  }
  return (
    <>
      <LinearGradient
        {...getTestId('LinearGradient.2c5562fc-d5df-470d-a7d0-b1a651fc71a8')}
        colors={AppStylesV2.gradiant_color_1}
        style={{
          alignItems: 'center',
          height: '100%',
          justifyContent: 'space-between',
          // paddingHorizontal: AppStylesV2.page_padding,
        }}>
        <View
          style={{
            width: '100%',
            alignItems: 'center',
            flex: 1,
            paddingBottom: 29,
            paddingHorizontal: AppStylesV2.page_padding,
          }}>
          <View
            {...getTestId('View.211ea3f3-fe86-4e22-bcfc-8a161024ad92')}
            style={{
              alignItems: 'center',
              justifyContent: 'center',
              flex: 1,
            }}>
            <Icon
              {...getTestId('Icon.3c30a685-3f5c-4124-859f-e00342bca10a')}
              name="SuccessIconScreen"
              height={180}
              width={180}
            />
            <View
              {...getTestId('View.482c9d07-61e4-4f89-8bd4-0efc0c29f79d')}
              style={{
                marginTop: 32,
                marginBottom: 24,
              }}>
              <Text
                {...getTestId('Text.f635ea18-1cf4-4eac-924a-1467981fd643')}
                align={'center'}
                size={'42'}
                color={AppStylesV2.content_inverted}
                weight="bold">
                {t('Help.TicketSuccess.Title')}
              </Text>
            </View>
            <PageSpace
              {...getTestId('PageSpace.01c811f4-0433-4b71-88d8-af719b3db67b')}
              size={10}
            />

            <Text
              {...getTestId('Text.318b9345-af3a-498d-b174-d81708ab99db')}
              align="center"
              size={'16'}
              color={AppStylesV2.content_inverted}
              style={{width: 350}}>
              {t('Help.TicketSuccess.Description')}
            </Text>
          </View>

          <View
            {...getTestId('View.d09e0fd1-7666-4b1d-97ed-d8e945f5939a')}
            style={{width: '100%'}}>
            {/* TODO: NEED TO NAVIGATE THE USE TO TICKET DETAILS*/}
            <ButtonV2
              {...getTestId('ButtonV2.ffb4ae9e-7383-4909-a55b-390368daba85')}
              label={t('ViewMyTickets.Button')}
              action={() => {
                navigation.navigate(
                  PrivateRoutes.HELP_AND_SUPPORT.SUPPORT_TICKET_LIST
                );
              }}
              shape={'round'}
              type={'secondary'}
            />
            <PageSpace
              {...getTestId('PageSpace.1fa01f4e-d04b-41d0-ae3f-db60e2ce4829')}
              size={5}
            />
            {/* TODO: NEED TO NAVIGATE THE USER TO HELP AND SUPPORT MAIN PAGE*/}
            <ButtonV2
              {...getTestId('ButtonV2.263f8272-500a-4b28-ba1b-7c7411077916')}
              label={t('General.Done')}
              action={() => {
                navigation.navigate(PrivateRoutes.DASHBOARD.DASHBOARD);
              }}
              shape={'round'}
            />
          </View>
        </View>
      </LinearGradient>
    </>
  );
};

export default SuccessPage;
