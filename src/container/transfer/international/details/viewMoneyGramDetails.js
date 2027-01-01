// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {ScrollView, View} from 'react-native';
import {useDispatch} from 'react-redux';
import {useTranslation} from 'react-i18next';
import Button from '../../../../components/ButtonV2';
import API from '../../../../api';
import _ from 'lodash';
import {useNavigation} from '@react-navigation/native';
import PageContainer from '../../../../components/PageContainer';
import {PageSpace} from 'src/components';
import {ActivityIndicator} from 'src/components/ActivityIndicator';
import {Util} from 'urpay/utils';
import {AppHeader} from 'src/components/AppHeaderV2';
import InputField from '../../../../components/InputFieldsV2/textInput';
import styles from '../../style';
import Text from '../../../../components/TextV2';
import {SetToast} from 'urpay/redux/redux.actions';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

type Props = {
  route: {
    params: {
      beneficiaryDetails: {},
    },
  },
};

export const ViewMoneyGramDetails = (props: Props): * => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const navigation = useNavigation();
  const {beneficiaryDetails} = props.route.params;
  const [loading, setLoading] = React.useState(true);
  const [dynamicFields, setDynamicFields] = React.useState([]);

  React.useEffect(() => {
    getDynamicFields().then();
  }, []);

  const labels = (label) => {
    switch (label) {
      case 'Bank Name':
        return t('beneficiaries.bankName');
      case 'Bank Account Number':
        return t('beneficiaries.bankAccNum');
      case 'Purpose of Transaction':
        return t('beneficiaries.PurposeOfTrans');
      default:
        return label;
    }
  };

  const getDynamicFields = (values) => {
    return new Promise(async (resolve, reject) => {
      try {
        resolve();
        const response =
          await API.API_Calls.MoneyGram.getMoneyGramBeneficiaryDynamicFields({
            deliveryOption: beneficiaryDetails.deliveryOption,
            receiveCountry: beneficiaryDetails.countryCode,
            receiveCurrency: beneficiaryDetails.receiverCurrency,
            receiveAgentID: beneficiaryDetails.moneyGram.agentId,
          });
        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          setLoading(false);
          closeModel();
          return;
        }
        const listToSet = response.body?.map((field) => {
          return {
            name: field.xmlTag,
            visibility: field.visibility,
            mandatory:
              field.visibility ===
              API.CONSTANTS.MONEYGRAM_FIELDS_VISIBILITY.REQUIRED,
            label: field.fieldLabel,
            order: field.displayOrder,
            maxLength: field.fieldMax,
            minLength: field.fieldMin,
            fieldType: field.dataType,
            isLov: field.enumerated === true,
            validation: field.validationRegEx,
            placeholder: field.exampleFormat,
            lov:
              field.enumerated === true
                ? field.enumeratedValues.enumeratedValueInfo.map((val) => ({
                    label: labels(val.label),
                    value:
                      ['BANKNAME', 'RECEIVERPURPOSEOFFUNDSMTSS'].indexOf(
                        field.xmlTag
                      ) > -1
                        ? `${val.value}-${val.label}`
                        : val.value,
                  }))
                : null,
          };
        });
        const requiredDynamicFields = _.filter(listToSet, {mandatory: true});
        //extract dynamic fields label to use them in confirmation page
        const dynamicFieldsLabels = {};
        for (let x = 0; x < requiredDynamicFields.length; x++) {
          dynamicFieldsLabels[requiredDynamicFields[x].name] =
            requiredDynamicFields[x].label;
        }
        const dynamicFieldsLabelValue = [];
        for (
          let x = 0;
          x < beneficiaryDetails.moneyGram?.dynamicFields?.length;
          x++
        ) {
          let key = Object.keys(beneficiaryDetails.moneyGram.dynamicFields[x]);
          const value = beneficiaryDetails.moneyGram.dynamicFields[x][key];
          const enumerated = requiredDynamicFields.find(
            (v) => v.name === key[0]
          )?.isLov;
          if (key[0] === 'BANKNAME') {
            dynamicFieldsLabelValue.push({
              label: t('beneficiaries.bankName'),
              value: value.split('-')[1],
            });
          } else if (enumerated) {
            dynamicFieldsLabelValue.push({
              label: dynamicFieldsLabels[key],
              value: requiredDynamicFields
                .find((v) => v.name === key[0])
                .lov.find((v) => v.value === value).label,
            });
          } else {
            dynamicFieldsLabelValue.push({
              label: dynamicFieldsLabels[key],
              value: value,
            });
          }
        }

        setDynamicFields(dynamicFieldsLabelValue);
        setLoading(false);
      } catch (e) {
        reject();
      }
    });
  };
  const closeModel = () => {
    navigation.goBack();
  };

  return (
    <View
      {...getTestId('View.4fab6622-d7a8-451e-82e8-ef35aa65b702')}
      style={{
        height: '100%',
        backgroundColor: AppStylesV2.background_default,
      }}>
      <AppHeader
        bgColor={AppStylesV2.background_default}
        statusBarStyle={'dark-content'}
        headerText={t('IntTransfer.TransferDet.Header1')}
        rightIcon={[
          {
            icon: 'Cancel',
            fill: AppStylesV2.primary,
            action: navigation.goBack,
          },
        ]}
      />
      <PageSpace
        {...getTestId('PageSpace.59d09fe9-1843-4d1b-a965-19b56fa43fe0')}
      />
      <PageContainer
        {...getTestId('PageContainer.9c6d8f2a-fff7-4e00-994b-3842fe82b2d3')}
        bgColor={AppStylesV2.background_default}
        withPadding={true}
        withScroll={true}
        withBottomPadding={true}
        style={{
          flex: 1,
          marginTop: 15,
          paddingBottom: 15,
        }}>
        {loading ? (
          <View
            {...getTestId('View.6d738a15-d71d-418d-97ed-f3e75f59cb55')}
            style={{paddingVertical: 50}}>
            <ActivityIndicator
              {...getTestId(
                'ActivityIndicator.eeb57184-3f22-4397-87b6-0630310ab70b'
              )}
            />
          </View>
        ) : (
          <ScrollView
            {...getTestId('ScrollView.cb7ce8c9-2d23-4d61-90d1-d4b29a82ed09')}>
            <Text
              {...getTestId('Text.880fbbb3-c6d7-4f85-93d8-b98adca8c62f')}
              size={20}>
              {t('IntTransfer.TransferDet.Section')}
            </Text>
            <InputField
              {...getTestId('InputField.2f07eac8-2f5b-4290-a982-17d926b8d0bc')}
              name="beneficiaries"
              label={t('beneficiaries.internationalCreation.deliveryOption')}
              value={Util.Functions.GetDeliveryOptionLabelValue(
                beneficiaryDetails.countryCode,
                beneficiaryDetails.deliveryOption,
                'MoneyGram'
              )}
              style={style.fieldStyle}
              disabled={true}
            />
            {dynamicFields?.map((field, index) => {
              return (
                <InputField
                  {...getTestId(
                    'InputField.78fb1d4f-425e-47ca-9c6b-14aea14b135b'
                  )}
                  name={index}
                  label={field.label}
                  value={field.value}
                  style={style.fieldStyle}
                  disabled={true}
                />
              );
            })}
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
          </ScrollView>
        )}
        <Button
          label={t('general.done')}
          action={closeModel}
          type={'primary'}
          style={{marginTop: 'auto', bottom: 30}}
        />
      </PageContainer>
    </View>
  );
};
