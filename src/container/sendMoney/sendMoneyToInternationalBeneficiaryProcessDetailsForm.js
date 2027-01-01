// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {Field} from 'formik';
import Text from '../../components/Text';
import {Util} from 'urpay/utils';
import {SelectInput} from '../../components/inputFields/SelectInput';
import {ConfirmSlider} from '../../components/ConfirmSlider';
import {SendMoneyToIntBenProcessEnterAmountTnCs} from './SendMoneyToIntBenProcessEnterAmountTnCs';
import FormBody from '../../components/FormBody';
import {Form} from '../../components/Form';
import {CircleIconView} from '../../components/CircleIconView';
import type {SendMoneyToInternationalBeneficiaryProcessContextType} from './sendMoneyToInternationalBeneficiaryProcess';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import Card from '../../components/Card';
import {PageSpace} from '../../components/PageSpace/pageSpace';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  onSubmit: () => {},
  purposeOfTransferList: [],
};
export const SendMoneyToInternationalBeneficiaryProcessDetailsForm = (
  props: Props
): React.Node => {
  const {AppStylesV2} = useTheme();
  const multiStepContext: SendMoneyToInternationalBeneficiaryProcessContextType =
    React.useContext(MultiStepFlowContext);
  const {t} = useTranslation();

  const mandatoryValidation = (value) => {
    if (!value || !value?.trim()) {
      return t('general.messages.62');
    }
  };

  const onConfirm = async (values: any) => {
    return props.onSubmit(values);
  };

  const getIBANDetails = () => {
    switch (multiStepContext.values.transferOption) {
      // TODO check bank name case for MG
      case 'MoneyGram':
        return multiStepContext.values.beneficiaryDetails?.moneyGram?.iban;
      case 'H2H':
        return (
          multiStepContext.values.beneficiaryDetails?.hostToHost?.bank
            ?.bankNameEn +
          ' | ' +
          multiStepContext.values.beneficiaryDetails?.hostToHost?.accountNumber
        );
    }
  };

  return (
    <View
      {...getTestId('View.28ff5228-8f5d-4f1d-b8fa-8ed0b910a7ad')}
      style={{height: '100%'}}>
      <View
        {...getTestId('View.e1b60dde-b192-47e4-acff-b55b4821d385')}
        style={{
          flex: 1,
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          marginTop: 30,
        }}>
        <CircleIconView
          {...getTestId('CircleIconView.eb49eec7-f474-4c47-823d-d7128def7423')}
          type={props.img ? 'img' : 'text'}
          icon={
            props.img
              ? {name: props.img}
              : {color: AppStylesV2.content_inverted}
          }
          size={70}
          bg={Util.Functions.GetNameBgColor(
            multiStepContext.values.beneficiaryDetails?.accountHolderName
          )}
          label={multiStepContext.values.beneficiaryDetails?.accountHolderName}
        />
        <Text
          {...getTestId('Text.b69ec62d-0993-44fd-87f7-089b27994040')}
          weight={'regular'}
          size={8}
          color={AppStylesV2.content_heading}>
          {multiStepContext.values.beneficiaryDetails?.accountHolderName?.trim()}
        </Text>
        <Text
          {...getTestId('Text.9869dc43-7e9f-402f-b78c-d075f32ed447')}
          weight={'regular'}
          size={3}
          color={AppStylesV2.content_paragraph}>
          {t(`beneficiaries.${multiStepContext.values.transferOption}`)}
          {' - '}
          {Util.Functions.GetDeliveryOptionLabelValue(
            multiStepContext.values.beneficiaryDetails?.countryCode,
            multiStepContext.values.deliveryOption,
            multiStepContext.values.transferOption
          )}
        </Text>
      </View>
      {multiStepContext.values.deliveryOption === 'BANK_DEPOSIT' && (
        <Text
          {...getTestId('Text.e31ce2aa-51ff-48fd-9a39-5c822ef67a7b')}
          size={3}
          weight={'light'}
          color={AppStylesV2.content_paragraph}
          style={{marginVertical: 20, paddingHorizontal: 15}}
          align={'center'}>
          {/* TODO: handle dynamic fields mapping */}
          {getIBANDetails()}
        </Text>
      )}
      <Form
        {...getTestId('Form.ea6e713e-aee5-4ce7-b666-a31dc1689a3d')}
        enableReinitialize={true}
        initialValues={multiStepContext.values}
        onSubmit={onConfirm}>
        {({handleSubmit, isSubmitting, setFieldValue, values}) => {
          return (
            <FormBody
              {...getTestId('FormBody.6d54adcb-6f8e-4282-b39a-4c65ba33271b')}
              withScroll={false}
              handleKeyboard={false}
              withHeaderOffset={false}
              backgroundColor={'transparent'}>
              <View {...getTestId('View.2dbaec56-7a3b-4e2b-9e6e-141fedc76775')}>
                <Card>
                  <PageSpace />
                  <Field
                    name={'purposeOfTransfer'}
                    label={t('general.purposeOfTransfer')}
                    placeholder={t('beneficiaries.pleaseSelect')}
                    validate={mandatoryValidation}
                    component={SelectInput}
                    style={{marginVertical: 10}}
                    options={props.purposeOfTransferList}
                  />
                  {/*<PageSpace />*/}
                  {/*<View*/}
                  {/*  style={{*/}
                  {/*    flexDirection: 'row',*/}
                  {/*    alignItems: 'center',*/}
                  {/*  }}>*/}
                  {/*  <Field*/}
                  {/*    name={'includeFees'}*/}
                  {/*    style={{borderRadius: 5}}*/}
                  {/*    color={AppStylesV2.secondary_yellow}*/}
                  {/*    size={20}*/}
                  {/*    component={CheckBox}*/}
                  {/*  />*/}
                  {/*  <Text size={4} style={{marginLeft: 10}}>*/}
                  {/*    {' '}*/}
                  {/*    {t('topUp.includeFees')}{' '}*/}
                  {/*  </Text>*/}
                  {/*</View>*/}
                  <SendMoneyToIntBenProcessEnterAmountTnCs
                    {...getTestId(
                      'SendMoneyToIntBenProcessEnterAmountTnCs.9315eb5e-a5aa-489c-ac42-eb85191fc73f'
                    )}
                    setValue={setFieldValue}
                    type={multiStepContext.values.transferOption}
                  />
                  <ConfirmSlider
                    {...getTestId(
                      'ConfirmSlider.cca53e5e-4dd1-4c94-b725-5a70be8bdf73'
                    )}
                    placeholder={t('beneficiaries.next')}
                    loading={isSubmitting}
                    onConfirm={handleSubmit}
                    isDisabled={
                      isSubmitting || values.termsAndConditions !== 'true'
                    }
                  />
                </Card>
              </View>
            </FormBody>
          );
        }}
      </Form>
    </View>
  );
};
