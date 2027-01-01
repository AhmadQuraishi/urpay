import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {View} from 'react-native';
import {AppHeader} from '../../components/AppHeaderV2';
import {useTranslation} from 'react-i18next';
import {useNavigation} from '@react-navigation/core';
import IconsV2 from '../../components/IconsV2';
import TextV2 from '../../components/TextV2';
import {PageSpace} from '../../components/PageSpace/pageSpace';
import ButtonV2 from '../../components/ButtonV2';
import {useDispatch} from 'react-redux';
import {SetIsTabsShowing} from 'urpay/redux/redux.actions';
import {PrivateRoutes as PRV_Routes} from '../../routes/RoutesList';
import {useTheme} from 'src/Theme/useTheme';

function LoyaltyLanding(props) {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const navigation = useNavigation();
  const dispatch = useDispatch();
  React.useEffect(() => {
    dispatch(SetIsTabsShowing(false));
  }, []);

  const ListItem = ({number, label, withoutMargin, index}) => {
    return (
      <View
        {...getTestId('View.f4540efb-7166-4340-850d-866b23375705.' + index)}
        style={{
          flexDirection: 'row',
          marginTop: withoutMargin === true ? 0 : 22,
          alignItems: 'center',
        }}>
        <IconsV2
          {...getTestId(
            'IconsV2.af5f4214-3720-4beb-9c77-78f296a08308.' + index
          )}
          name={'TickCircle'}
          width={20}
          height={20}
          fill={AppStylesV2.new_text_color_1}
        />
        <TextV2
          {...getTestId('TextV2.ed9e34c6-fcfa-46ff-a16a-0a15afd947ec.' + index)}
          size={15}
          color={AppStylesV2.content_heading}
          weight={'light'}
          style={{marginHorizontal: 5}}>
          {label}
        </TextV2>
      </View>
    );
  };

  return (
    <View
      {...getTestId('View.c45b054f-5134-4aff-8a6a-05e5d7b24a7b')}
      style={{
        flex: 1,
        backgroundColor: AppStylesV2.background_default,
      }}>
      <AppHeader
        headerText={t('Mokafaa.GetStarted.Header')}
        bgColor={AppStylesV2.background_default}
        rightIcon={[
          {
            icon: 'Cancel',
            action: () => navigation.goBack(),
          },
        ]}
        // style={{marginTop: StatusBar.currentHeight}}
      />
      <View
        {...getTestId('View.5bc8dba7-d2d7-4716-9aae-f645073a9f9a')}
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          marginTop: 30,
        }}>
        <IconsV2
          {...getTestId('IconsV2.baf626b9-05aa-4649-a90a-283ee0923d0e')}
          name={'LoyaltyLanding'}
          width={350}
          height={270}
        />
      </View>

      <View
        {...getTestId('View.03e5aae9-0a73-4795-b325-887e32110845')}
        style={{
          alignItems: 'center',
          paddingHorizontal: AppStylesV2.page_padding,
          flex: 0.5,
          marginTop: 10,
        }}>
        <TextV2
          {...getTestId('TextV2.9f079614-5f09-490d-9967-5a83fc860944')}
          size={20}
          weight={'regular'}
          align={'center'}
          color={AppStylesV2.content_heading}
          style={{width: '95%'}}>
          {t('Mokafaa.Land.Title')}
        </TextV2>
        <PageSpace
          {...getTestId('PageSpace.5d801134-3815-46c4-b09c-2f727648b5c1')}
          size={30}
        />
        <View
          {...getTestId('View.11ee2384-354b-4ee0-9c70-948828127523')}
          style={{
            alignSelf: 'flex-start',
            paddingHorizontal: AppStylesV2.page_padding,
          }}>
          <ListItem
            {...getTestId('ListItem.da302277-f7a0-43c1-a999-d046dccb6467')}
            number={1}
            label={t('Mokafaa.Land.Label1')}
            withoutMargin={true}
          />
          <ListItem
            {...getTestId('ListItem.9d1e5cbb-96ff-4c48-b84f-0fd48e88ae61')}
            number={2}
            label={t('Mokafaa.Land.Label2')}
          />
          <ListItem
            {...getTestId('ListItem.865c0d91-59ad-4b96-9e41-2010da883210')}
            number={3}
            label={t('Mokafaa.Land.Label3')}
          />
        </View>
        <PageSpace
          {...getTestId('PageSpace.769c4eff-2a79-4d4f-96e8-1ffe3e607a13')}
          size={50}
        />
      </View>
      <View
        {...getTestId('View.4bb6b3f4-0f4f-4aa3-bf46-52d97232e9bc')}
        style={{width: '100%', flex: 0.2, padding: AppStylesV2.page_padding}}>
        <ButtonV2
          {...getTestId('ButtonV2.02dfacad-4811-4f9a-824f-d833ee154491')}
          label={t('GetStarted.Button')}
          action={() => navigation.navigate(PRV_Routes.LOYALTY.ONBOARDING)}
          size={'large'}
        />
      </View>
    </View>
  );
}

export default LoyaltyLanding;
