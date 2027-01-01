import getTestId from 'urpay/utils/getTestId';
import React, { useState } from 'react';
import { Platform, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { useNavigation } from '@react-navigation/native';
import { AppHeader } from '../../../../components/AppHeaderV2';
import PageContainer from '../../../../components/PageContainer';
import Button from '../../../../components/ButtonV2';
import TextV2 from '../../../../components/TextV2';
import API from '../../../../api';
import { SetToast } from '../../../../redux/redux.actions/setToast';
import { useDispatch } from 'react-redux';
import { ActivityIndicator } from '../../../../components/ActivityIndicator';
import { RadioButton } from '../../../../components/InputFieldsV2';
import { Util } from 'urpay/utils';
import { Loader } from '../../../../components/Loader';
import { useTheme } from 'src/Theme/useTheme';

type Props = {
  route: {
    params: {
      transactionDetails: {},
    },
  },
};
const CancelTransFastTransaction = (props: Props) => {
  const { AppStylesV2 } = useTheme();
  const { t } = useTranslation();
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [selectedItem, setSelectedItem] = React.useState(null);

  const cancelTransaction = async () => {
    setLoading(true);
    try {
      const response = await API.API_Calls.Transfast.cancelTransFastTransfer({
        externalTransactionReferenceId:
          props.route.params.transactionDetails.externalTransactionId,
        reversalReason: selectedItem,
        transactionReferenceId:
          props.route.params.transactionDetails.transactionReferenceId,
      });
      if (response.withError === true) {
        setLoading(false);
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }
      dispatch(SetToast(t('IntTransfer.CancelTran.SuccessMsg'), 'success'));
      if (props.route.params?.onSuccess) {
        props.route.params.onSuccess();
      }
      navigation.goBack();
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
    }
    setLoading(false);
  };

  return (
    <>
      <SafeAreaView
        {...getTestId('SafeAreaView.32c53236-1507-45b2-b061-5b18b5c22a32')}
        style={{
          height: '100%',
          backgroundColor: AppStylesV2.background_default,
        }}
      >
        <AppHeader disableSafeArea 
          bgColor={AppStylesV2.background_default}
          statusBarStyle={'dark-content'}
          headerText={t('InTransfer.CancelTra2.Header')}
          rightIcon={[
            {
              icon: 'Cancel',
              fill: AppStylesV2.primary,
              action: navigation.goBack,
            },
          ]}
        />
        <PageContainer
          {...getTestId('PageContainer.d9d5fa6c-1f02-4964-9902-c96443464735')}
          style={{
            paddingBottom: Platform.select({
              ios: 48,
              android: 60,
            }),
          }}
          bgColor={AppStylesV2.background_default}
          withBottomPadding={false}
        >
          <TextV2
            {...getTestId('TextV2.d461af0a-077a-4fdf-8b8a-32fbbdcc0a46')}
            size={24}
            weight={500}
            align={'left'}
            style={{
              marginTop: 32,
            }}
          >
            {t('InTransfer.CancelTra2.Section')}
          </TextV2>
          <View
            {...getTestId('View.4d2d81c6-03e2-4fbe-958f-ad48e15671f2')}
            style={{ marginTop: 24, flex: 1 }}
          >
            {loading ? (
              <View
                {...getTestId('View.07f16d1d-7c95-49cb-9f1c-c2818f4bd661')}
                style={{
                  flex: 1,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <ActivityIndicator
                  {...getTestId(
                    'ActivityIndicator.0dfd5537-28dc-4e5d-a43f-75e31adc7866'
                  )}
                  size={'small'}
                />
              </View>
            ) : (
              <RadioButton
                {...getTestId(
                  'RadioButton.fb5f15a6-d8f5-4277-87d5-ea59ac8ca56a'
                )}
                type={'filled'}
                value={selectedItem}
                onChange={(value) => {
                  setSelectedItem(value);
                }}
                options={Util.Constants.MONEY_GRAM_CANCEL_REASON}
              />
            )}
          </View>
        </PageContainer>
        <View
          {...getTestId('View.f2d2e7f0-0899-4d6a-bf14-8b20046e6c29')}
          style={{
            width: '100%',
            alignItems: 'center',
            flex: 0,
            backgroundColor: 'transparent',
            position: 'absolute',
            bottom: Platform.select({
              ios: 24,
              android: 0,
            }),
            paddingHorizontal: 16,
            paddingVertical: 10,
          }}
        >
          <Button
            label={t('Confirm.Button')}
            action={cancelTransaction}
            disabled={!selectedItem}
            containerStyle={{ width: '100%' }}
          />
        </View>
      </SafeAreaView>
      <Loader
        {...getTestId('Loader.f5a182e9-95fb-45d3-ab44-2446563536d2')}
        visible={loading}
      />
    </>
  );
};

export default CancelTransFastTransaction;
