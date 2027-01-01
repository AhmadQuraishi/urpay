// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {ScrollView, View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {Util} from 'urpay/utils';
import {useNavigation} from '@react-navigation/native';
import {AppHeader} from '../../../../components/AppHeaderV2';
import Text from '../../../../components/TextV2';
import styles from '../../style';
import InputField from '../../../../components/InputFieldsV2/textInput';
import Button from 'src/components/ButtonV2';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

type Props = {
  route: {
    params: {
      beneficiaryDetails: {},
    },
  },
};

export const ViewWesternUnionDetails = (props: Props): * => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const {t} = useTranslation();
  const navigation = useNavigation();
  const beneficiaryDetails = props.route.params.beneficiaryDetails;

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
        headerText={t('IntTransfer.Providers.Header3')}
        rightIcon={[
          {
            icon: 'Cancel',
            fill: AppStylesV2.primary,
            action: navigation.goBack,
          },
        ]}
      />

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
          <InputField
            label={t('beneficiaries.deliveryOption')}
            value={t(`beneficiaries.${beneficiaryDetails.deliveryOption}`)}
            style={style.fieldStyle}
            disabled={true}
          />
          {beneficiaryDetails.westernUnion?.bankName && (
            <InputField
              {...getTestId('InputField.13362a4d-9d4a-49c3-a08c-4a9f92f34588')}
              label={t('beneficiaries.bank')}
              value={beneficiaryDetails.westernUnion.bankName}
              style={style.fieldStyle}
              disabled={true}
            />
          )}
          {beneficiaryDetails.westernUnion?.accountNumber && (
            <InputField
              {...getTestId('InputField.13362a4d-9d4a-49c3-a08c-4a9f92f34588')}
              label={
                t('beneficiaries.accountNumber') +
                ' / ' +
                t('beneficiaries.iban')
              }
              value={beneficiaryDetails.westernUnion.accountNumber}
              style={style.fieldStyle}
              disabled={true}
            />
          )}
          {beneficiaryDetails.city && (
            <InputField
              {...getTestId('InputField.d46e205a-76cd-47af-8211-5edeb9546d04')}
              label={t('H2H.City')}
              value={beneficiaryDetails.city}
              style={style.fieldStyle}
              disabled={true}
            />
          )}
          {beneficiaryDetails.westernUnion?.walletFullName && (
            <InputField
              {...getTestId('InputField.d46e205a-76cd-47af-8211-5edeb9546d04')}
              label={t('InTransfer.PDFW.Label3')}
              value={beneficiaryDetails.westernUnion?.walletFullName}
              style={style.fieldStyle}
              disabled={true}
            />
          )}
          {beneficiaryDetails.westernUnion?.walletAccountNumber && (
            <InputField
              {...getTestId('InputField.d46e205a-76cd-47af-8211-5edeb9546d04')}
              label={t('InTransfer.PDFW.Label1')}
              value={beneficiaryDetails.westernUnion.walletAccountNumber}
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
    </View>
  );
};
