// @flow
import * as React from 'react';
import {View, TouchableOpacity} from 'react-native';
import style from './style';
import {SliderModal} from '../../components/SliderModal';
import {Form} from '../../components/Form';
import FormBody from '../../components/FormBody';
import {AppStyles} from '../../App.style';
import Text from '../../components/Text';
import Icon from '../../components/Icons';
import {Field} from 'formik';
import {SelectInput} from '../../components/inputFields/SelectInput';
import InputField from '../../components/inputFields/TextInputField';
import {useTranslation} from 'react-i18next';
import Button from '../../components/Button';
import {DatePicker} from '../../components/inputFields/DatePicker';
import {Util} from '../../util';
import {RadioButton} from '../../components/inputFields/RadioButton';
import moment from 'moment';
export type SearchValuesType = {
  dateFrom?: string,
  dateTo?: string,
  type?: string,
  cardNumber?: string,
  selectedDateType: 'today' | 'yesterday' | 'last7Dasy' | 'dateRange',
  sign: string,
  creditCardSearch: boolean, //to decide weather to show the transaction type search or searching by the credit card number
  cardList?: Array,
};
type Props = {
  initialValues: SearchValuesType,
  onClose: () => void,
  onSearch: () => void,
};
export const TransactionSearch = (props: Props) => {
  const {t} = useTranslation();
  const sliderRef = React.useRef(null);

  React.useEffect(() => {}, []);

  /**
   * Get transaction type based on the sign, all/credit/debit
   */
  const getCardsList = () => {
    let list = props.cardList.map((elm) => {
      return {
        label: elm.cardDetails.responseCardIdentifier.maskedPan,
        value: elm.cardDetails.responseCardIdentifier.vPan,
      };
    });
    return list;
  };
  const getCurrencyList = () => {
    let list = props.currencies.map((elm) => {
      return {
        label: elm.alphaCode,
        value: elm.alphaCode,
      };
    });
    return list;
  };

  const getCardsTransaction = () => {
    let list = [
      Util.Constants.CREDIT_TRANSACTION_REQUEST_TYPES.ALL,
      Util.Constants.CREDIT_TRANSACTION_REQUEST_TYPES.ECOM,
      Util.Constants.CREDIT_TRANSACTION_REQUEST_TYPES.ATM,
      Util.Constants.CREDIT_TRANSACTION_REQUEST_TYPES.POS,
    ];
    return list.map((x) => ({
      label: t(`cards.${x}`),
      value: x,
    }));
  };

  const getTransactionsListTypes = () => {
    let list;
    switch (props.initialValues.sign) {
      case Util.Constants.TRANSACTION_TYPES.CREDIT:
        list = [
          Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_APPLEPAY,
          Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_VISA,
          Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_MASTER,
          Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_MADA,
          Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MOBILE,
          Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_WALLET,
          Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MERCHANT_QR,
        ];
        break;
      case Util.Constants.TRANSACTION_TYPES.DEBIT:
        list = [
          Util.Constants.TRANSACTION_REQUEST_TYPES.SEND_MONEY,
          Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_WALLET,
          Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MOBILE,
          Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MERCHANT_QR,
          Util.Constants.TRANSACTION_REQUEST_TYPES.MERCHANT_PAYMENT_REQUEST,
        ];
        break;
      default:
        list = [
          Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_APPLEPAY,
          Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_VISA,
          Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_MASTER,
          Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_MADA,
          Util.Constants.TRANSACTION_REQUEST_TYPES.SEND_MONEY,
          Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_WALLET,
          Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MOBILE,
          Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MERCHANT_QR,
          Util.Constants.TRANSACTION_REQUEST_TYPES.MERCHANT_PAYMENT_REQUEST,
        ];
    }
    return list.map((x) => ({
      label: t(`general.transactionRequestType.${x}`),
      value: x,
    }));
  };

  const onClose = React.useCallback(() => {
    sliderRef.current.onClose();
  }, []);

  const onSubmit = React.useCallback((values, actions) => {
    actions.setSubmitting(false);
    props.onSearch(values);
    sliderRef.current.onClose();
  }, []);

  const clearAll = React.useCallback(() => {
    props.onSearch({});
    sliderRef.current.onClose();
  }, []);

  return (
    <SliderModal
      ref={sliderRef}
      isModal={true}
      heightSizes={[560]}
      selectedHeightIndex={1}
      onClose={props.onClose}
      bgColor={AppStyles.base_color_10}>
      <View style={style.searchHeaderContainer}>
        <Text size={7} style={{color: AppStyles.base_color_10}}>
          Filter
        </Text>
        <TouchableOpacity onPress={onClose} style={{padding: 10}}>
          <Icon
            fill={AppStyles.base_color_10}
            name={'Cancel'}
            width={15}
            height={15}
          />
        </TouchableOpacity>
      </View>

      <Form initialValues={props.initialValues} onSubmit={onSubmit}>
        {({handleSubmit, isSubmitting, resetForm, values}) => {
          Util.Functions.LayoutAnimation('easeInEaseOut');
          return (
            <FormBody
              backgroundColor={AppStyles.base_color_10}
              handleKeyboard={true}
              containerStyle={{
                paddingBottom:
                  Util.Functions.GetDeviceDimensions().height - 400,
              }}>
              <View
                style={{
                  flex: 1,
                  backgroundColor: AppStyles.base_color_10,
                }}>
                {props.creditCardSearch ? (
                  <>
                    <Field
                      name={'type'}
                      component={SelectInput}
                      label={t('cards.selectTansactionType')}
                      placeholder={t('transactions.select')}
                      options={getCardsTransaction()}
                      style={{marginBottom: 20}}
                    />
                    <Field
                      name={'cardNumber'}
                      component={SelectInput}
                      label={t('cards.cardNumber')}
                      placeholder={t('cards.selectCard')}
                      options={getCardsList()}
                      style={{marginBottom: 20}}
                    />
                    <Field
                      name={'currency'}
                      component={SelectInput}
                      label={t('cards.currency')}
                      placeholder={t('cards.selectCurrency')}
                      options={getCurrencyList()}
                      style={{marginBottom: 20}}
                    />
                  </>
                ) : (
                  <Field
                    name={'type'}
                    component={SelectInput}
                    keyboardType={'numeric'}
                    label={t('transactions.transactionType')}
                    placeholder={t('transactions.select')}
                    options={getTransactionsListTypes()}
                    style={{marginBottom: 20}}
                  />
                )}
                <View style={{paddingLeft: 2}}>
                  <Text
                    size={2}
                    style={{color: AppStyles.base_color_5, marginBottom: 10}}>
                    {t('transactions.dateRange')}
                  </Text>

                  <Field
                    name={'selectedDateType'}
                    component={RadioButton}
                    size={20}
                    options={[
                      {label: t('transfer.today'), value: 'today'},
                      {label: t('transfer.yesterday'), value: 'yesterday'},
                      {label: t('transfer.last7Days'), value: 'last7Dasy'},
                      {label: t('transfer.dateRange'), value: 'dateRange'},
                    ]}
                    style={{flex: 1, marginLeft: 5}}
                  />
                  {values.selectedDateType === 'dateRange' && (
                    <View
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: 20,
                      }}>
                      <Field
                        name={'dateFrom'}
                        component={DatePicker}
                        label={'From'}
                        placeholder={'dd-mm-yyyy'}
                        style={{flex: 1, marginRight: 5}}
                        maxAllowed={new Date(moment())}
                      />

                      <Field
                        name={'dateTo'}
                        component={DatePicker}
                        label={'To'}
                        placeholder={'dd-mm-yyyy'}
                        style={{flex: 1, marginLeft: 5}}
                        maxAllowed={new Date(moment())}
                      />
                      <View style={{marginTop: 20, marginLeft: 5}}>
                        <Icon
                          fill={AppStyles.base_color_4}
                          name={'Calender'}
                          width={20}
                          height={20}
                          style={{marginTop: 8}}
                        />
                      </View>
                    </View>
                  )}
                </View>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-around',
                    marginTop: 20,
                  }}>
                  <Button
                    label={t('transactions.clearAll')}
                    action={clearAll}
                    shape={'round'}
                    type={'tertiary'}
                    style={{flex: 1, marginRight: 5}}
                  />
                  <Button
                    label={t('transactions.search')}
                    action={handleSubmit}
                    shape={'round'}
                    type={'primary'}
                    loading={isSubmitting}
                    style={{flex: 1, marginLeft: 5}}
                  />
                </View>
              </View>
            </FormBody>
          );
        }}
      </Form>
    </SliderModal>
  );
};
