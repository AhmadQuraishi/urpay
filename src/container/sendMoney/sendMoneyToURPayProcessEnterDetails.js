// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View} from 'react-native';
import _ from 'lodash';
import {Form} from '../../components/Form';
import {Util} from 'urpay/utils';
import FormBody from '../../components/FormBody';
import {Field} from 'formik';
import InputField from '../../components/inputFields/TextInputField';
import Button from '../../components/ButtonV2';
import {useTranslation} from 'react-i18next';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import {SelectInput} from '../../components/inputFields/SelectInput';
import type {SendMoneyToURPayContextType} from './sendMoneyToURPayProcess';
import Card from '../../components/Card';
import Icon from '../../components/Icons';
import Text from '../../components/Text';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  nextStep(): void,
};
export const SendMoneyToURPayProcessEnterDetails = (
  props: Props
): React.Node => {
  const {AppStylesV2} = useTheme();
  const multiStepContext: SendMoneyToURPayContextType =
    React.useContext(MultiStepFlowContext);
  const {t} = useTranslation();
  const [submitting, setSubmitting] = React.useState(false);

  const onConfirm = async (values) => {
    setSubmitting(true);
    multiStepContext.setFlowDetails({
      reason: _.find(Util.Constants.PURPOSE_OF_TRANSFER, {
        value: values.senderIntendedUse,
      }).label,
      reasonCode: values.senderIntendedUse,
      note: values.description,
    });
    multiStepContext.setActiveStep(3);
    setSubmitting(false);
  };

  return (
    <View
      {...getTestId('View.70b2ffb7-d108-47af-83c7-b27d8757e4dc')}
      style={{
        height: '100%',
        paddingHorizontal: 20,
      }}>
      <Form
        {...getTestId('Form.3c5d3909-13b3-455b-bdbb-5f9a964f0921')}
        enableReinitialize={true}
        initialValues={{
          senderIntendedUse: '',
          description: '',
        }}
        onSubmit={onConfirm}>
        {({handleSubmit, isSubmitting}) => (
          <FormBody
            {...getTestId('FormBody.fec4535e-5cc3-4419-88fa-93bb07633534')}
            handleKeyboard={false}
            backgroundColor={'transparent'}
            containerStyle={{
              height: '100%',
              flexDirection: 'column',
              justifyContent: 'space-between',
              paddingVertical: 30,
            }}>
            <View {...getTestId('View.3424e0e0-c739-4724-bc6e-69af834950c5')}>
              <Field
                {...getTestId('Field.c82dd2fa-1da8-4137-9c11-0d3ae0685bb3')}
                name={'senderIntendedUse'}
                label={t('sendMoney.transferReason')}
                placeholder={t('general.pleaseSelect')}
                validate={Util.FormValidations.mandatoryValidation}
                component={SelectInput}
                style={{marginVertical: 10}}
                options={Util.Constants.PURPOSE_OF_TRANSFER}
              />
              <Field
                {...getTestId('Field.96426d2e-55aa-4d42-ae89-9ab3a7030dc3')}
                name={'description'}
                label={t('sendMoney.note')}
                placeholder={t('sendMoney.optional')}
                component={InputField}
                numberOfLines={4}
                //TODO check maxlen
                maxLength={100}
                inputFieldStyle={{height: 100}}
                showMaxLength={true}
                multiline={true}
              />
            </View>
            <View {...getTestId('View.179aa315-876c-433a-804f-c0022cff9a1d')}>
              {!multiStepContext.flowDetails.isURPay && (
                <Card
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'flex-start',
                    alignItems: 'flex-start',
                    width: '100%',
                    padding: 20,
                    marginBottom: 20,
                    borderWidth: 0.5,
                    borderColor: AppStylesV2.border_default,
                    borderRadius: 10,
                  }}>
                  <View
                    {...getTestId('View.d722c328-e24a-4c5d-a295-1353504afce1')}>
                    <Icon
                      {...getTestId(
                        'Icon.2da8314d-ac82-453d-86dc-6ca1da2760e9'
                      )}
                      name={'AlertMessage'}
                      width={22}
                      height={22}
                      style={{marginRight: 10, marginTop: 5}}
                    />
                  </View>
                  <View
                    {...getTestId('View.eeb75b3e-5e25-4e32-bf79-f2b378fd54fc')}
                    style={{paddingRight: 20}}>
                    <Text
                      {...getTestId(
                        'Text.d05ee7c6-1a0f-46bd-bab6-8c43e66bfbbe'
                      )}
                      weight={'regular'}
                      color={AppStylesV2.content_paragraph}
                      numberOfLines={5}
                      size={4}>
                      {t('transfer.messages.2')}
                    </Text>
                  </View>
                </Card>
              )}
              <Button
                label={t('sendMoney.next')}
                action={handleSubmit}
                loading={isSubmitting && submitting}
                shape={'round'}
                type={'primary'}
                disabled={isSubmitting && submitting}
              />
            </View>
          </FormBody>
        )}
      </Form>
    </View>
  );
};
