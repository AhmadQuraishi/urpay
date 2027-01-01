
import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {StatusBar, View} from 'react-native';
import {AppHeader} from '../../components/AppHeaderV2';
import {useTranslation} from 'react-i18next';
import {useNavigation} from '@react-navigation/core';
import {useSelector} from 'react-redux';
import {ListItem} from '../../components/MenuListItem';
import type {ReducerTypes} from 'urpay/redux/redux.reducers';
import {PageSpace} from '../../components/PageSpace/pageSpace';
import CardV2 from '../../components/CardV2';
import TextV2 from '../../components/TextV2';
import {getLoyaltyDetails} from 'urpay/redux/redux.selectors';
import { useTheme } from 'src/Theme/useTheme';

function LoyaltyProfile(props) {

  const { AppStylesV2 }  = useTheme()
  const {t} = useTranslation();
  const navigation = useNavigation();
  const loyaltyDetails = useSelector(getLoyaltyDetails);

  return (
    <View

{...getTestId('View.35c80a0b-e01a-40cc-8fb6-6da642209f34')}
      style={{
        flex: 1,
        backgroundColor: AppStylesV2.background_default,
      }}>
      <AppHeader
        headerText={t('Mokafaa.UserInfo.Header')}
        bgColor={AppStylesV2.background_default}
        leftIcon={{
          icon: 'ArrowLeft',
          action: () => navigation.goBack(),
        }}
        style={{paddingTop: StatusBar.currentHeight}}
      />
      <View
{...getTestId('View.447a527b-e3eb-4e44-a1b0-1feadf4978f0')}
 style={{padding: AppStylesV2.page_padding}}>
        <ListItem

{...getTestId('ListItem.4b4aa23c-67fa-470c-9eb2-6835074c2361')}
          isCard={true}
          icon={{
            name: 'mokafaaLoylty',
            bgColor: AppStylesV2.background_light,
            size: 40,
          }}
          text={loyaltyDetails?.argId}
          subText={t('Mokafaa.UserInfo.Label1')}
        />
        <PageSpace
{...getTestId('PageSpace.4ffbf00e-2d85-4d8d-86c7-76640665f10b')}
 />
        <CardV2
{...getTestId('CardV2.34596165-3f7a-486c-a2f0-8eefadee5ba9')}
 style={{width: '100%'}} withShadow={true}>
          <TextV2
{...getTestId('TextV2.42b5b17f-ccb2-4504-8a15-0e12209ccf86')}
 size={10} color={'gray'}>
            {t('Mokafaa.UserInfo.Label2')}
          </TextV2>
          <PageSpace
{...getTestId('PageSpace.686c5219-f7d6-41be-b13c-09d83a19b3b0')}
 size={5} />
          <TextV2
{...getTestId('TextV2.33306235-ee5c-47bf-8534-82bea1716b67')}
 size={14} color={AppStylesV2.content_heading}>
            {loyaltyDetails?.loyaltyMobileNumber}
          </TextV2>
        </CardV2>
      </View>
    </View>
  );
}

export default LoyaltyProfile;
