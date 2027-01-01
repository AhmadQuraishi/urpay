// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useEffect, useMemo, useState} from 'react';
import {useTranslation} from 'react-i18next';
import Button from '../../../../components/ButtonV2';
import {ScrollView, View} from 'react-native';
import {AppHeader} from '../../../../components/AppHeaderV2';
import PageContainer from '../../../../components/PageContainer';
import {useNavigation} from '@react-navigation/native';
import styles from '../../style';
import Text from '../../../../components/TextV2';
import InputField from '../../../../components/InputFieldsV2/textInput';
import {PageSpace} from 'urpay/components';
import API from 'urpay/api';
import {useDispatch} from 'react-redux';
import {Loader} from '../../../../components/Loader';
import {SetToast} from 'urpay/redux/redux.actions';
import _ from 'lodash';
import i18n from 'src/i18next/i18n';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import {Util} from 'urpay/utils/index';

type Props = {
  route: {
    params: {
      beneficiaryId: string,
      beneficiaryDetails: {},
      firstTime?: boolean,
      onSuccess?: () => {},
    },
  },
};

export const ViewTransFastDetails = (props: Props): * => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const {t} = useTranslation();
  const navigation = useNavigation();

  // Suppressing this code as per Salama we need to fetch the details from beneficiary details directly not from required fields.
  const [loading, setLoading] = React.useState(false);
  const dispatch = useDispatch();
  const [requiredFields, setRequiredFields] = useState([]);

  const getFields = async (bankId) => {
    setLoading(true);
    try {
      const response = await API.API_Calls.Transfast.getTransFastRequiredFields(
        {
          receiverCountryIsoCode: details.countryCode,
          receiverCurrencyIsoCode: details.receiverCurrency,
          deliveryOption: details.deliveryOption,
          receiverBankId: bankId,
          payerId: details.transfast?.PayerId,
        }
      );
      if (_.isEmpty(response.body)) {
        setLoading(false);
        return;
      }

      if (response.withError === true) {
        setLoading(false);
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }

      const filtered = response.body?.filter(
        (v) => !['city', 'bankId', 'branchId'].includes(v.fieldName)
      );
      setRequiredFields(
        filtered
          ?.map((v) => ({
            key: v.fieldName,
            value:
              v.fieldName === 'citizenship'
                ? Util.Functions.getCountryNameFromCode(
                    details.transfast?.[v.fieldName] || details?.[v.fieldName]
                  )
                : details.transfast?.[v.fieldName] || details?.[v.fieldName],
            label:
              i18n.language === 'ar'
                ? v.fieldDescriptionAr
                : v.fieldDescriptionEn,
          }))
          .sort((a, b) => a.displayOrder - b.displayOrder)
      );
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
    setLoading(false);
  };

  const prevStep = () => {
    navigation.goBack();
  };

  const details = useMemo(
    () => props.route?.params?.beneficiaryDetails,
    [props.route?.params?.beneficiaryDetails]
  );

  useEffect(() => {
    if (details) {
      getFields(details.transfast?.bankId).then();
    }
  }, [details]);

  const keyValuesPairs = useMemo(() => {
    if (!props.route?.params?.beneficiaryDetails.transfast) {
      return [];
    }
    const ret = [];
    const getLabel = (key) => {
      switch (key) {
        case 'bankName':
          return t('beneficiaries.bankCode');
        case 'cityName':
          return t('beneficiaries.city');
        case 'branchName':
          return t('beneficiaries.bankBranch');
        default:
          return '';
      }
    };
    for (const [key, value] of Object.entries(
      props.route?.params?.beneficiaryDetails.transfast
    )) {
      ret.push({
        key,
        value,
        label: getLabel(key),
      });
    }
    return ret
      .filter((v) => ['bankName', 'cityName', 'branchName'].includes(v.key))
      .reverse();
  }, [props.route?.params?.beneficiaryDetails]);

  return (
    <View
      {...getTestId('View.e271a861-c490-4e27-9eb2-93c2fa21a8a1')}
      style={{
        height: '100%',
        backgroundColor: AppStylesV2.background_default,
      }}>
      <AppHeader
        statusBarStyle={'dark-content'}
        headerText={t('TransFast.Header')}
        leftIcon={{
          icon: 'ArrowLeft',
          action: prevStep,
        }}
        rightIcon={[
          {
            icon: 'Cancel',
            fill: AppStylesV2.primary,
            action: navigation.goBack,
          },
        ]}
      />
      <PageContainer
        {...getTestId('PageContainer.d8647c8a-90c8-4eb9-8025-54bfad26fd21')}
        bgColor={AppStylesV2.background_default}
        withPadding={true}
        withScroll={false}
        withBottomPadding={false}
        style={{padding: 15}}>
        <Text
          {...getTestId('Text.d4abbc00-e3c9-4e05-ab59-00ba3b2f9f93')}
          size={24}
          weight={500}
          align={'left'}
          style={{
            marginTop: 32,
          }}>
          {t('IntTransfer.TransferDet.Section')}
        </Text>
        <ScrollView
          {...getTestId('ScrollView.c10cc3fa-8fa9-4707-ac61-633a962b51a1')}
          style={{paddingBottom: 40}}>
          <InputField
            {...getTestId('InputField.be955cad-42f8-4ae9-97b3-79b1ee49ea2c')}
            label={t('beneficiaries.internationalCreation.deliveryOption')}
            value={t(`beneficiaries.${details?.deliveryOption}`)}
            style={style.fieldStyle}
            disabled={true}
          />
          {[...keyValuesPairs, ...requiredFields].map((obj) => (
            <InputField
              {...getTestId('InputField.32283e6e-bd7b-4676-a112-76c06afe2c90')}
              key={obj.key}
              label={obj.label}
              value={obj.value}
              style={style.fieldStyle}
              disabled={true}
            />
          ))}
          {details.city && (
            <InputField
              {...getTestId('InputField.d46e205a-76cd-47af-8211-5edeb9546d04')}
              label={t('H2H.City')}
              value={details.city}
              style={style.fieldStyle}
              disabled={true}
            />
          )}
          <PageSpace
            {...getTestId('PageSpace.2cf937ae-80b3-449b-af51-e395d3e534d5')}
          />
        </ScrollView>
        <View
          {...getTestId('View.cf947781-06f1-492e-956f-3af97e42c481')}
          style={{paddingBottom: 20}}>
          <Button label={t('General.Done')} action={navigation.goBack} />
        </View>
      </PageContainer>
      <Loader
        {...getTestId('Loader.4d8882cb-8d99-4af5-b925-1cf305b602c4')}
        visible={loading}
      />
    </View>
  );
};
