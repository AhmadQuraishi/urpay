// @flow
import getTestId from 'urpay/utils/getTestId';
import {Util} from 'urpay/utils';
import {Field} from 'formik';
import * as React from 'react';
import {KeyboardAvoidingView, Platform, View} from 'react-native';
import Button from '../../../components/ButtonV2';
import {CheckBox} from 'src/components/Checkbox';
import {Form} from 'src/components/Form';
import FormBody from '../../../components/FormBody';
import {Switcher} from '../../../components/InputFieldsV2';
import InputField from '../../../components/InputFieldsV2/textInput';
import Text from '../../../components/TextV2';
import {useTranslation} from 'react-i18next';
import style from '../style';

const ScanedCardForm = (props) => {
  const {t} = useTranslation();

  const expiryDateFormatter = React.useCallback((value, prevValue) => {
    //validate date format
    const checkNumber = new RegExp('^[0-9]*/*[0-9]{0,2}$', 'g');
    const isValidNumber = checkNumber.test(value.trim());
    if (isValidNumber === false) {
      return false;
    }
    const isRemoving = prevValue.length > value.length;
    const groupValues = value.split('/');
    // normal remove
    if (isRemoving) {
      return value;
    }
    //add character after removing '/'
    if (groupValues[0].length > 2) {
      return `${value.substring(0, 2)}/${value.substring(3, value.length - 1)}`;
    }
    // removing '/' after adding it
    if (prevValue.length === value.length) {
      return value;
    }
    //adding '/' after second char
    if (value.length === 2) {
      return `${value}/`;
    }

    return value;
  }, []);

  return (
    <Form
      {...getTestId('Form.912870d0-717b-4735-9416-6eb9908edc22')}
      initialValues={{
        cardHolderName: props?.cardInfo?.cardHolderName || '',
        cardNumber: props?.cardInfo?.cardNumber || '',
        expiry: props?.cardInfo?.expireDate || props?.cardInfo?.expiry || '',
        cardAlias: '',
        isPrimary: false,
        saveCard: props?.saveCard,
      }}
      onSubmit={props?.onSubmit}
      validateSchema={Util.FormValidations.addCardTopup}>
      {({handleSubmit, values, setFieldValue}) => {
        return (
          <FormBody
            {...getTestId('FormBody.cb7af700-cc44-4c94-920f-7ed5f853386a')}
            handleKeyboard={Platform.OS === 'ios'}
            backgroundColor={'transparent'}
            containerStyle={{padding: 0}}>
            <KeyboardAvoidingView
              {...getTestId(
                'KeyboardAvoidingView.6baf5149-e3a8-4dff-a57e-b2ea10da7219'
              )}
              enabled={false}
              keyboardVerticalOffset={0}>
              <View
                {...getTestId('View.78a57250-d369-4b68-b741-f55306fe93b2')}
                style={{
                  width: '100%',
                  alignItems: 'center',
                  height: Util.Functions.GetDeviceDimensions().height * 0.75,
                  justifyContent: 'space-between',
                }}>
                <View
                  {...getTestId('View.3945a108-2f34-469c-92aa-53de2127052a')}
                  style={{
                    width: '100%',
                    flex: 1,
                  }}>
                  <Field
                    {...getTestId('Field.9cd23a43-1269-407e-9585-86810d2acf4c')}
                    name={'cardHolderName'}
                    component={InputField}
                    autoFocus={false}
                    label={t('AddMoney.NewCard.Label1')}
                    placeholder={t('general.nameOnTheCard')}
                    style={style.field}
                  />

                  <Field
                    {...getTestId('Field.b07bba62-c2fe-453f-9846-5aa34f850ca7')}
                    name={'cardNumber'}
                    component={InputField}
                    onChange={(text) => {
                      let formattedText = text.split(' ').join('');
                      if (formattedText.length > 0) {
                        formattedText = formattedText
                          .match(new RegExp('.{1,4}', 'g'))
                          .join(' ');
                      }
                      setFieldValue('cardNumber', formattedText);
                    }}
                    label={t('AddMoney.NewCard.Label2')}
                    autoFocus={false}
                    placeholder={'XXXX XXXX XXXX XXXX'}
                    style={style.field}
                    keyboardType={'number-pad'}
                    maxLength={19}
                  />

                  <Field
                    {...getTestId('Field.a96802dd-693b-4884-865b-ae6df51849b8')}
                    name={'expiry'}
                    component={InputField}
                    label={t('AddMoney.NewCard.Label3')}
                    autoFocus={false}
                    fieldFormatter={expiryDateFormatter}
                    maxLength={5}
                    placeholder={'MM / YY'}
                    keyboardType={'numeric'}
                    style={style.field}
                  />
                  {props.saveCard && (
                    <Field
                      {...getTestId(
                        'Field.bc0cd6ed-26ec-4443-bbcd-c7e8f135ec8e'
                      )}
                      name={'cardAlias'}
                      component={InputField}
                      label={t('Nickname.Label')}
                      disabled={!props.saveCard}
                      blurOnSubmit={true}
                      autoFocus={false}
                      placeholder={t('topUp.nickName')}
                      style={style.field}
                      maxLength={30}
                    />
                  )}
                  {/*save card as primary when i don't have primary card*/}
                  {props.saveCard && (
                    <View
                      {...getTestId(
                        'View.3659fff5-6b2c-4c36-b8ad-75599488c372'
                      )}
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginVertical: 20,
                        paddingLeft: 10,
                      }}>
                      <Text
                        {...getTestId(
                          'Text.a3e0d209-fe03-407c-a054-a12ab3b2a622'
                        )}
                        size={'16'}
                        weight={'light'}
                        style={[style.label]}>
                        {t('AddMoney.NewCard.Toggle')}
                      </Text>

                      <Switcher
                        {...getTestId(
                          'Switcher.0ee5af6c-f2bc-42f1-8b95-9c1c2e7a9714'
                        )}
                        disabled={!props.saveCard}
                        value={values.isPrimary}
                        upperFunction={(value) => {
                          setFieldValue('isPrimary', value);
                        }}
                      />
                    </View>
                  )}
                </View>
                <View
                  {...getTestId('View.632d9613-1cf4-4372-aefa-11344a6a8aa2')}
                  style={{width: '100%'}}>
                  {props.showSavedCheckBox ? (
                    <View
                      {...getTestId(
                        'View.452169fc-baa6-4937-b906-da93a25c0fc8'
                      )}
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'center',
                        alignItems: 'center',
                        marginBottom: 25,
                      }}>
                      <CheckBox
                        onClick={() => {
                          props.setSaveCard(!props.saveCard);
                          setFieldValue('saveCard', !props.saveCard);
                        }}
                        isActive={props.saveCard}
                      />
                      <Text
                        {...getTestId(
                          'Text.7052dccf-63a7-4953-8ec8-49047c7f1e1e'
                        )}
                        size={'14'}
                        weight={'light'}
                        style={{marginLeft: 10}}>
                        {t('AddMoney.NewCard.Checkbox')}
                      </Text>
                    </View>
                  ) : null}
                  <Button
                    label={t('General.Next')}
                    action={handleSubmit}
                    type={'primary'}
                  />
                </View>
              </View>
            </KeyboardAvoidingView>
          </FormBody>
        );
      }}
    </Form>
  );
};

export default ScanedCardForm;
