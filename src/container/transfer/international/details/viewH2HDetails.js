// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {ScrollView, View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {Util} from 'urpay/utils';
import {useNavigation} from '@react-navigation/native';
import {ActivityIndicator} from '../../../../components/ActivityIndicator';
import {AppHeader} from '../../../../components/AppHeaderV2';
import Text from '../../../../components/TextV2';
import styles from '../../style';
import InputField from '../../../../components/InputFieldsV2/textInput';
import Button from 'src/components/ButtonV2';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  route: {
    params: {
      beneficiaryDetails: {},
    },
  },
};

export const ViewH2HDetails = (props: Props): * => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const {t} = useTranslation();
  const navigation = useNavigation();
  const beneficiaryDetails = props.route.params.beneficiaryDetails;
  const [loading, setLoading] = React.useState(false);

  return (
    <View
      {...getTestId('View.3b470d83-f172-4a6d-b7d7-5e6306518b36')}
      style={{
        height: Util.Functions.GetDeviceDimensions().height,
        backgroundColor: AppStylesV2.background_default,
      }}>
      <AppHeader
        bgColor={AppStylesV2.background_default}
        statusBarStyle={'dark-content'}
        headerText={t('IntTransfer.TransferDet.Header2')}
        rightIcon={[
          {
            icon: 'Cancel',
            fill: AppStylesV2.primary,
            action: navigation.goBack,
          },
        ]}
      />
      {loading ? (
        <View
          {...getTestId('View.07e9bb7f-3ca4-409f-ada6-ce9f80e6ddd9')}
          style={{paddingVertical: 50}}>
          <ActivityIndicator
            {...getTestId(
              'ActivityIndicator.c05c2950-0b8f-4ecd-8881-3bc19776c096'
            )}
          />
        </View>
      ) : (
        <View
          {...getTestId('View.4a340840-15db-4857-9f65-ca76e0f19493')}
          style={{
            height: Util.Functions.GetDeviceDimensions().height - 200,
            justifyContent: 'space-between',
            paddingHorizontal: 15,
            marginTop: 30,
          }}>
          <ScrollView
            {...getTestId('ScrollView.88ba608f-423d-46f4-89e5-723841ef5c98')}>
            <Text
              {...getTestId('Text.7f3b0394-60a9-41b2-9722-d3547cc1a221')}
              size={20}>
              {t('IntTransfer.TransferDet.Section')}
            </Text>
            {beneficiaryDetails.deliveryOption && (
              <InputField
                {...getTestId(
                  'InputField.h2h-delivery-option'
                )}
                label={t('beneficiaries.deliveryOption')}
                value={t(
                  `beneficiaries.${beneficiaryDetails.deliveryOption}`
                )}
                style={style.fieldStyle}
                disabled={true}
              />
            )}
            {beneficiaryDetails.hostToHost?.bank?.bankNameEn && (
              <InputField
                {...getTestId('InputField.b4fdca0e-2b50-47fd-9d71-fada30eb65b5')}
                label={t('beneficiaries.bank')}
                value={beneficiaryDetails.hostToHost.bank.bankNameEn}
                style={style.fieldStyle}
                disabled={true}
              />
            )}
            {beneficiaryDetails.deliveryOption ===
              Util.Constants.MONEY_GRAM_DELIVRY_OPTIONS_CONSTANT
                .WALLET_TRANSFER &&
              beneficiaryDetails.hostToHost?.wallet?.walletName && (
                <InputField
                  {...getTestId(
                    'InputField.wallet-operator-name'
                  )}
                  label={t('IntTransfer.Confirmation.Label9')}
                  value={beneficiaryDetails.hostToHost.wallet.walletName}
                  style={style.fieldStyle}
                  disabled={true}
                />
              )}
            {beneficiaryDetails.deliveryOption ===
              Util.Constants.MONEY_GRAM_DELIVRY_OPTIONS_CONSTANT
                .WALLET_TRANSFER &&
              beneficiaryDetails.hostToHost?.wallet?.walletNumber && (
                <InputField
                  {...getTestId(
                    'InputField.wallet-mobile-number'
                  )}
                  label={t('dashboard.mobileNumber')}
                  value={
                    (beneficiaryDetails.hostToHost.wallet.mobileCountryCode
                      ? '+' + beneficiaryDetails.hostToHost.wallet.mobileCountryCode
                      : '') + beneficiaryDetails.hostToHost.wallet.walletNumber
                  }
                  style={style.fieldStyle}
                  disabled={true}
                />
              )}
            {/* <InputField
{...getTestId('InputField.a595f47e-701d-448d-975e-d5a891b15bc5')}
              label={t('beneficiaries.bankBranch')}
              value={beneficiaryDetails.hostToHost.bank.branchName}
              style={style.fieldStyle}
              disabled={true}
            />*/}
            {beneficiaryDetails.deliveryOption === 'BANK_DEPOSIT' &&
              beneficiaryDetails.hostToHost?.accountNumber && (
                <InputField
                  {...getTestId(
                    'InputField.13362a4d-9d4a-49c3-a08c-4a9f92f34588'
                  )}
                  label={
                    t('beneficiaries.accountNumber') +
                    ' / ' +
                    t('beneficiaries.iban')
                  }
                  value={beneficiaryDetails.hostToHost.accountNumber}
                  style={style.fieldStyle}
                  disabled={true}
                />
              )}
            {beneficiaryDetails.mobile &&
              beneficiaryDetails.deliveryOption !==
                Util.Constants.MONEY_GRAM_DELIVRY_OPTIONS_CONSTANT
                  .WALLET_TRANSFER && (
              <InputField
                {...getTestId(
                  'InputField.f6483421-ed1f-40c7-8496-bdf131742fcc'
                )}
                label={t('beneficiaries.mobile')}
                value={beneficiaryDetails.mobile}
                style={style.fieldStyle}
                disabled={true}
              />
            )}
            {beneficiaryDetails.identity?.idNumber && (
              <InputField
                {...getTestId(
                  'InputField.f0f17194-3107-43d6-bbfa-0c3f9ecfe568'
                )}
                label={t('IntTransfer.TransferDet.Label6')}
                value={beneficiaryDetails.identity.idNumber}
                style={style.fieldStyle}
                disabled={true}
              />
            )}
            {beneficiaryDetails.identity?.idType && (
              <InputField
                {...getTestId(
                  'InputField.8b5d4a08-4cc3-433d-a48e-04b09c20842a'
                )}
                label={t('beneficiaries.idType')}
                value={beneficiaryDetails.identity.idType}
                style={style.fieldStyle}
                disabled={true}
              />
            )}
            {beneficiaryDetails.address && (
              <InputField
                {...getTestId(
                  'InputField.f60c4795-54b8-42b0-8884-af958d4593e6'
                )}
                label={t('H2H.Address')}
                value={beneficiaryDetails.address}
                style={style.fieldStyle}
                disabled={true}
              />
            )}
            {beneficiaryDetails.city && (
              <InputField
                {...getTestId(
                  'InputField.d46e205a-76cd-47af-8211-5edeb9546d04'
                )}
                label={t('H2H.City')}
                value={beneficiaryDetails.city}
                style={style.fieldStyle}
                disabled={true}
              />
            )}
            {beneficiaryDetails.hostToHost?.buildingNumber && (
              <InputField
                {...getTestId(
                  'InputField.eb61a207-4d3d-47e8-b78a-3bcb6ad077c4'
                )}
                label={t('H2H.BuildingNumber')}
                value={beneficiaryDetails.hostToHost?.buildingNumber}
                style={style.fieldStyle}
                disabled={true}
              />
            )}
            {beneficiaryDetails.hostToHost?.ifscCode && (
              <InputField
                {...getTestId(
                  'InputField.8482c696-d2b0-4e2f-9508-2fb62bc52533'
                )}
                label={t('H2H.IfscCode')}
                value={beneficiaryDetails.hostToHost?.ifscCode}
                style={style.fieldStyle}
                disabled={true}
              />
            )}
            {beneficiaryDetails.hostToHost?.email && (
              <InputField
                {...getTestId(
                  'InputField.a7e2a41c-3432-48ab-87b0-727a45b8ab99'
                )}
                label={t('H2H.Email')}
                value={beneficiaryDetails.hostToHost?.email}
                style={style.fieldStyle}
                disabled={true}
              />
            )}
            {beneficiaryDetails.hostToHost?.state && (
              <InputField
                {...getTestId(
                  'InputField.19c3771e-76b9-46e2-a544-7a997108962d'
                )}
                label={t('H2H.State')}
                value={beneficiaryDetails.hostToHost?.state}
                style={style.fieldStyle}
                disabled={true}
              />
            )}
            {beneficiaryDetails.hostToHost?.streetName && (
              <InputField
                {...getTestId(
                  'InputField.ef0a47ed-2783-455c-819c-b23f8e1c3c33'
                )}
                label={t('H2H.StreetName')}
                value={beneficiaryDetails.hostToHost?.streetName}
                style={style.fieldStyle}
                disabled={true}
              />
            )}
            {beneficiaryDetails.hostToHost?.zipCode && (
              <InputField
                {...getTestId(
                  'InputField.a31d2835-473b-420e-89b5-d0090cf4bd31'
                )}
                label={t('H2H.XipCode')}
                value={beneficiaryDetails.hostToHost?.zipCode}
                style={style.fieldStyle}
                disabled={true}
              />
            )}
          </ScrollView>
          <Button
            label={t('general.done')}
            action={() => {
              navigation.goBack();
            }}
            type={'primary'}
            style={{marginTop: 20}}
          />
        </View>
      )}
    </View>
  );
};
