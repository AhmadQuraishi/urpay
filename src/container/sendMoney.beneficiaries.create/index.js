// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View} from 'react-native';
import {AppHeader} from '../../components/AppHeader';
import {useTranslation} from 'react-i18next';
import {Tabs} from '../../components/Tabs';
import {LocalTransfer_URPay} from './local.urPay';
import {LocalTransfer_OtherBanks} from './local.otherBanks';
import {useDispatch} from 'react-redux';
import {SetIsTabsShowing} from 'urpay/redux/redux.actions';
import {InternationalTransfer} from './international';
import {useTheme} from 'src/Theme/useTheme';

type Props = {};
export type Beneficiaries_SendMoney_Context_Type = {
  selectedTransferType: number,
  selectedLocalTransferType: number,
};
export const Beneficiaries_SendMoney_Context: Beneficiaries_SendMoney_Context_Type =
  React.createContext(null);
export const Beneficiaries_SendMoney = (props: Props) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const [selectedTransferType, setSelectedTransferType] = React.useState(0);
  const [selectedLocalTransferType, setSelectedLocalTransferType] =
    React.useState(0);

  React.useEffect(() => {
    dispatch(SetIsTabsShowing(false));
    return () => {
      dispatch(SetIsTabsShowing(true));
    };
  }, []);

  const goBack = React.useCallback(() => {
    props.navigation.goBack();
  }, []);

  const changeSelectedTransferType = React.useCallback((itemIndex) => {
    setSelectedTransferType(itemIndex);
  }, []);

  const changeSelectedLocalTransferType = React.useCallback((itemIndex) => {
    setSelectedLocalTransferType(itemIndex);
  }, []);

  return (
    <View
      {...getTestId('View.6b22fb14-db0b-4412-ab8b-a72164601498')}
      style={{flex: 1, backgroundColor: AppStylesV2.background_light}}>
      <AppHeader
        leftIcon={{icon: 'Back', action: goBack}}
        headerText={t('beneficiaries.newTrans')}>
        <View
          {...getTestId('View.604fdde6-f825-4980-b97a-d814378fdeda')}
          style={{flex: 1}}>
          <Tabs
            {...getTestId('Tabs.f37c3001-360f-4430-80d7-e0ee85b0ad6f')}
            type={1}
            activeTab={selectedTransferType}
            onPress={changeSelectedTransferType}
            items={[t('beneficiaries.local'), t('beneficiaries.international')]}
            color={AppStylesV2.content_inverted}
          />
        </View>
      </AppHeader>
      {selectedTransferType === 0 && (
        <>
          <Tabs
            {...getTestId('Tabs.a7e506d2-42cc-4134-a1a6-6374b309db40')}
            type={0}
            activeTab={selectedLocalTransferType}
            onPress={changeSelectedLocalTransferType}
            items={[t('general.urPay'), t('beneficiaries.otherBanks')]}
            style={{marginTop: 40, marginHorizontal: 20, marginBottom: 10}}
          />
        </>
      )}

      <Beneficiaries_SendMoney_Context.Provider
        {...getTestId(
          'Beneficiaries_SendMoney_Context.Provider.2ee4b9c0-df9f-4abe-9c28-0a07d27d9baf'
        )}
        value={{
          selectedTransferType: selectedTransferType,
          selectedLocalTransferType: selectedLocalTransferType,
        }}>
        <LocalTransfer_URPay
          {...getTestId(
            'LocalTransfer_URPay.b32f7fab-4f8e-4a16-a23e-ee13d09b2a29'
          )}
        />
        <LocalTransfer_OtherBanks
          {...getTestId(
            'LocalTransfer_OtherBanks.c5cabfdb-b5cd-479b-b1df-8fbef1e10461'
          )}
        />
        <InternationalTransfer
          {...getTestId(
            'InternationalTransfer.f038b598-7323-4ace-8cba-fd5bf8b1075c'
          )}
        />
      </Beneficiaries_SendMoney_Context.Provider>
    </View>
  );
};
