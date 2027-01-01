// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {ScrollView, View} from 'react-native';
import {useTranslation} from 'react-i18next';
import styles from './style';
import Text from '../Text';
import Icon from '../Icons';
import {Amount} from '../Amount';
import {ConfirmSlider} from '../ConfirmSlider';
import type {
  TransferProcessContextTypes,
  TransferProcessPropsType,
} from './index';
import {TransferProcessContext} from './index';
import {useDispatch, useSelector} from 'react-redux';
import {ActivityIndicator} from '../ActivityIndicator';
import {Util} from 'urpay/utils';
import {SliderModal} from '../SliderModal';
import {Button_Icon} from '../Button.Icon';
import {
  getUserAvailableBalance,
  getUserConsumerName,
} from 'urpay/redux/redux.selectors';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  forwardRef: any,
  title: string,
  close: () => void,
  onConfirm: () => Promise<any>,
};
export const TransferProcess_Confirmation = (
  props: Props & TransferProcessPropsType
): any => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const consumerName = useSelector(getUserConsumerName);
  const availableBalance = useSelector(getUserAvailableBalance);
  const transferProcessContext: TransferProcessContextTypes = React.useContext(
    TransferProcessContext
  );
  const [enteredAmount, setEnteredAmount] = React.useState();
  const [enteredAmountcurr, setEnteredAmountcurr] = React.useState();

  const {t} = useTranslation();
  const {width, height} = Util.Functions.GetDeviceDimensions();
  const dispatch = useDispatch();
  const onClose = () => {
    props.forwardRef.current.onClose();
  };

  const renderHeader = () => {
    switch (props.transferType) {
      case 'requestMoney':
      case 'splitBill':
      case 'bulkRequest':
        return t('transfer.paymentRequest');
      case 'issueNewCard':
        return t('transfer.payment');
      default:
        return t('transfer.payment');
    }
  };

  const firstPart = React.useCallback(() => {
    switch (props.transferType) {
      case 'requestMoney':
      case 'splitBill':
        return t('transfer.splitBill');
      case 'bulkRequest':
        return '';
      case 'issueNewCard':
        return t('transfer.service');
      case 'cardReplacement':
        return t('transfer.service');
      case 'cardRenewal':
        return t('transfer.service');
      default:
        return t('transfer.sendMoneyTo');
    }
  }, [props.transferType]);

  const secondParticipator = React.useCallback(() => {
    switch (props.transferType) {
      case 'requestMoney':
        return t('transfer.to');
      case 'splitBill':
        return t('transfer.from');
      default:
        return t('transfer.from');
    }
  }, [props.transferType]);
  const modalHeightGenerator = React.useCallback(() => {
    if (height < 600) {
      return 560;
    }
    return 680;
  }, []);

  return (
    <SliderModal
      {...getTestId('SliderModal.87a1e258-0b35-4086-859a-7fb4d0dd07a7')}
      ref={props.forwardRef}
      onClose={props.close}
      bgColor={AppStylesV2.background_default}
      heightSizes={[height - (AppStylesV2.header_height + 50)]}
      selectedHeightIndex={1}
      isCurvyHeader={true}
      isModal={false}>
      <View
        {...getTestId('View.68b8438f-3b29-4ae0-9074-6712f5b48f26')}
        style={{
          width: width,
          height: height - (AppStylesV2.header_height + 50),
        }}>
        <View
          {...getTestId('View.a34be9d0-5c03-410e-b844-68b67f699640')}
          style={[style.row, style.padding, {borderBottomWidth: 0}]}>
          <View
            {...getTestId('View.14f948b0-3bc3-4c0c-8233-45f58135a3f2')}
            style={style.header}>
            <Text
              {...getTestId('Text.4f6c3d5b-b148-4f79-a928-d2e1101dfd21')}
              size={8}
              weight={'regular'}
              style={style.headerColor}>
              {t('transfer.confirm')}
            </Text>
            <View
              {...getTestId('View.2aa80459-b0a0-48df-8d61-bc11ebf48f53')}
              style={{marginHorizontal: 10}}>
              {props.transferType === 'internationalBenef' ? (
                <View
                  {...getTestId('View.8b314e8e-439a-499d-91e4-c3bb59db992e')}
                  style={{flexDirection: 'row', alignItems: 'center'}}>
                  {transferProcessContext.txnDetails?.estimatedAmount ===
                    true && (
                    <Text
                      {...getTestId(
                        'Text.b17eac85-1f17-4686-8d96-d0ecaa413dda'
                      )}
                      size={5}
                      weight={'bold'}
                      style={{color: AppStylesV2.content_action}}>
                      ≈
                    </Text>
                  )}
                  <Amount
                    {...getTestId(
                      'Amount.90076bd9-0f26-4849-a16a-6792dc45e5f2'
                    )}
                    amount={Util.Functions.MoneyFormat(
                      transferProcessContext.txnDetails?.txnAmt
                    )}
                    currency={transferProcessContext.txnDetails?.txnCurrency}
                    amountStyle={[style.headerColor, style.headerAmtStyle]}
                    currencyStyle={[
                      style.headerColor,
                      style.headerCurrencyStyle,
                    ]}
                  />
                </View>
              ) : props.transferType === 'betweenCards' ? (
                props.sendTo.type === 'load' ? (
                  <Amount
                    {...getTestId(
                      'Amount.d9be72b1-9096-4b5c-ba87-e2e9cc0dd0d5'
                    )}
                    amount={Util.Functions.MoneyFormat(
                      transferProcessContext.txnDetails?.toSendAmount
                    )}
                    currency={transferProcessContext.txnDetails?.toSendCurrency}
                    amountStyle={[style.headerColor, style.headerAmtStyle]}
                    currencyStyle={[
                      style.headerColor,
                      style.headerCurrencyStyle,
                    ]}
                  />
                ) : (
                  <Amount
                    {...getTestId(
                      'Amount.10dd83ec-03dc-47b2-b755-b09b348d3a77'
                    )}
                    amount={Util.Functions.MoneyFormat(
                      transferProcessContext.txnDetails?.txnAmt
                    )}
                    currency={transferProcessContext.txnDetails?.txnCurrency}
                    amountStyle={[style.headerColor, style.headerAmtStyle]}
                    currencyStyle={[
                      style.headerColor,
                      style.headerCurrencyStyle,
                    ]}
                  />
                )
              ) : (
                <Amount
                  {...getTestId('Amount.094346ed-4a45-4ccd-acb3-1ab697835017')}
                  amount={Util.Functions.MoneyFormat(
                    transferProcessContext.txnDetails?.total
                  )}
                  amountStyle={[style.headerColor, style.headerAmtStyle]}
                  currencyStyle={[style.headerColor, style.headerCurrencyStyle]}
                />
              )}
            </View>
            <Text
              {...getTestId('Text.4cf28370-5d53-46a8-a4d0-23c117a7e5a7')}
              size={8}
              weight={'regular'}
              style={style.headerColor}>
              {renderHeader()}
            </Text>
          </View>
          <Button_Icon
            icon={'Cancel'}
            color={AppStylesV2.background_default}
            size={15}
            onPress={onClose}
            style={style.closeIconContainer}
          />
        </View>
        <ScrollView
          {...getTestId('ScrollView.503c5504-2e23-4939-a591-0987b459f8ee')}
          showsVerticalScrollIndicator={false}>
          <View
            {...getTestId('View.f44a57dd-93fd-4302-a3ef-ee56d9806957')}
            style={style.padding}>
            {props.transferType === 'internationalBenef' &&
            transferProcessContext.txnDetails?.moneyGramBodyDetails ? (
              <View
                {...getTestId('View.aae984e3-23d0-45fc-a463-91b561d9ab4b')}
                style={{
                  borderRadius: 5,
                  backgroundColor: `rgba(${Util.Functions.HexToRgb(
                    AppStylesV2.primary_turquoise_500
                  )},0.2)`,
                  paddingVertical: 10,
                  paddingHorizontal: 5,
                }}>
                {transferProcessContext.txnDetails?.estimatedAmount === true ? (
                  <Text
                    {...getTestId('Text.262653a7-4394-4f1d-9342-6cdf2bb5c820')}
                    size={4}
                    weight={'regular'}
                    style={{textAlign: 'center'}}>
                    Please note due to regulations the recipient will receive
                    approximately ≈{' '}
                    {
                      transferProcessContext.txnDetails.moneyGramBodyDetails
                        .feeInfo.estimatedReceiveAmount
                    }{' '}
                    {
                      transferProcessContext.txnDetails.moneyGramBodyDetails
                        .feeInfo.estimatedReceiveCurrency
                    }
                    {'\n\n'}
                    <Text
                      {...getTestId(
                        'Text.d88a52ec-2b29-4f01-95a5-ebdd3e54263e'
                      )}
                      size={4}
                      weight={'bold'}
                      style={{textAlign: 'center'}}>
                      Exchange Rate
                    </Text>
                    {'\n'}
                    1SAR ={' '}
                    {
                      transferProcessContext.txnDetails.moneyGramBodyDetails
                        .feeInfo.estimatedExchangeRate
                    }{' '}
                    {
                      transferProcessContext.txnDetails.moneyGramBodyDetails
                        .feeInfo.estimatedReceiveCurrency
                    }
                  </Text>
                ) : (
                  <Text
                    {...getTestId('Text.e979e2ba-6c82-4890-a768-d2248d1a63c9')}
                    size={4}
                    weight={'regular'}
                    style={{textAlign: 'center'}}>
                    1SAR ={' '}
                    {
                      transferProcessContext.txnDetails.moneyGramBodyDetails
                        .feeInfo.exchangeRateApplied
                    }{' '}
                    {
                      transferProcessContext.txnDetails.moneyGramBodyDetails
                        .feeInfo.receiveAmounts.payoutCurrency
                    }
                  </Text>
                )}

                {transferProcessContext.txnDetails?.moneyGramBodyDetails
                  ?.feeInfo?.receiveAmounts?.totalReceiveTaxes > 0 && (
                  <>
                    <Text
                      {...getTestId(
                        'Text.773fe2cc-4e50-45d0-a8e4-d43f3f8a534d'
                      )}
                      size={4}
                      weight={'bold'}
                      style={{textAlign: 'center', marginTop: 10}}>
                      Tax deducted from recipient
                    </Text>
                    <Text
                      {...getTestId(
                        'Text.ce8a54c0-3015-4050-a23b-063ede6ba282'
                      )}
                      size={4}
                      weight={'regular'}
                      style={{textAlign: 'center'}}>
                      {
                        transferProcessContext.txnDetails.moneyGramBodyDetails
                          .feeInfo.receiveAmounts.totalReceiveTaxes
                      }{' '}
                      {
                        transferProcessContext.txnDetails.moneyGramBodyDetails
                          .feeInfo.receiveAmounts.payoutCurrency
                      }
                    </Text>
                  </>
                )}

                {transferProcessContext.txnDetails.moneyGramBodyDetails.feeInfo
                  .receiveAmounts.totalReceiveFees > 0 && (
                  <>
                    <Text
                      {...getTestId(
                        'Text.87d71b7b-bd88-4788-9228-ff09e0c8dc4d'
                      )}
                      size={4}
                      weight={'bold'}
                      style={{textAlign: 'center', marginTop: 10}}>
                      Fees deducted from recipient
                    </Text>
                    <Text
                      {...getTestId(
                        'Text.3ae09fec-f087-4459-9b7a-6e7ee5b183f6'
                      )}
                      size={4}
                      weight={'regular'}
                      style={{textAlign: 'center'}}>
                      {
                        transferProcessContext.txnDetails.moneyGramBodyDetails
                          .feeInfo.receiveAmounts.totalReceiveFees
                      }{' '}
                      {
                        transferProcessContext.txnDetails.moneyGramBodyDetails
                          .feeInfo.receiveAmounts.payoutCurrency
                      }
                    </Text>
                  </>
                )}
              </View>
            ) : null}
            {props.transferType === 'betweenCards' ? (
              <View
                {...getTestId('View.52c962af-3ce3-45a3-ac48-0502df54103c')}
                style={{
                  borderRadius: 5,
                  backgroundColor: `rgba(${Util.Functions.HexToRgb(
                    AppStylesV2.primary_turquoise_500
                  )},0.2)`,
                  paddingVertical: 10,
                  paddingHorizontal: 5,
                }}>
                {props.sendTo?.exchangeAmount === true ? (
                  <Text
                    {...getTestId('Text.c8571149-14ef-4759-ac07-5240e0eebaa9')}
                    size={4}
                    weight={'regular'}
                    style={{textAlign: 'center'}}>
                    Please note due to regulations the recipient will receive
                    approximately ≈ {props.sendTo.exchangeAmount}{' '}
                    {props.sendTo.from.currency}
                    {'\n\n'}
                    <Text
                      {...getTestId(
                        'Text.d8f5a74d-bad1-4893-aec8-39aadc7a5104'
                      )}
                      size={4}
                      weight={'bold'}
                      style={{textAlign: 'center'}}>
                      Exchange Rate
                    </Text>
                    {'\n'}
                    1SAR = {props.sendTo.exchangeAmount}{' '}
                    {props.sendTo.to.currency}
                  </Text>
                ) : (
                  <>
                    <Text
                      {...getTestId(
                        'Text.f38f83b5-03aa-40ab-901a-002d726343b7'
                      )}
                      size={4}
                      weight={'regular'}
                      style={{textAlign: 'center'}}>
                      {/*Please note due to regulations the recipient will receive*/}
                      {/*approximately*/}
                      {/*≈ {props.sendTo.amt} {props.sendTo.to.currency}*/}
                      {/*{'\n\n'}*/}
                      <Text
                        {...getTestId(
                          'Text.2e23a054-5ab0-4184-8b18-e3e13d033632'
                        )}
                        size={4}
                        weight={'bold'}
                        style={{textAlign: 'center'}}>
                        Exchange Rate
                      </Text>
                      {'\n'}
                      {/*1SAR*/}
                      {/*= {props.sendTo.exchangeAmount} {props.sendTo.to.currency}*/}
                    </Text>
                    <Text
                      {...getTestId(
                        'Text.fd62b57c-1535-4248-98d2-c9c00761f4da'
                      )}
                      size={4}
                      weight={'regular'}
                      style={{textAlign: 'center'}}>
                      1 SAR = {props.sendTo.exchangeRate}{' '}
                      {props.sendTo.type === 'load'
                        ? props.sendTo.to.currency
                        : props.sendTo.from.currency}
                    </Text>
                  </>
                )}
              </View>
            ) : null}
            <View
              {...getTestId('View.d0182cbe-fb8e-4c0e-b96a-3e42d02c902b')}
              style={[style.row, {marginBottom: 30}]}>
              <View {...getTestId('View.d17ed87d-75c5-4e86-ad74-bc95b5dac2ba')}>
                <Text
                  {...getTestId('Text.96fd3d4f-837f-4df8-a025-8a327350326e')}
                  size={2}
                  weight={'light'}
                  style={[style.rowSubHeaderColor]}>
                  {firstPart()}
                </Text>
                {transferProcessContext.sendToDetails === null ? (
                  <ActivityIndicator
                    {...getTestId(
                      'ActivityIndicator.2be26f3f-f8a3-442e-8fad-bc6367be91fa'
                    )}
                    size={'small'}
                  />
                ) : (
                  <Text
                    {...getTestId('Text.f3789c97-0a02-4f7d-8a0c-eb74d0b17617')}
                    size={5}
                    weight={'regular'}
                    style={[style.rowHeaderColor, {marginVertical: 5}]}>
                    {transferProcessContext.sendToDetails?.value1}
                  </Text>
                )}
                {transferProcessContext.sendToDetails?.value2 !== undefined && (
                  <Text
                    {...getTestId('Text.a742fe4a-eaf6-4301-8263-7669c2a78cc5')}
                    size={2}
                    weight={'regular'}
                    style={[style.rowSubHeaderColor]}>
                    {transferProcessContext.sendToDetails?.value2}
                  </Text>
                )}
                {transferProcessContext.sendToDetails?.value3 !== undefined ? (
                  <Text
                    {...getTestId('Text.9253e39b-7c0d-4a13-a164-9b4bd928644a')}
                    size={5}
                    weight={'regular'}
                    style={[style.rowHeaderColor, {marginVertical: 5}]}>
                    {transferProcessContext.sendToDetails?.value3}
                  </Text>
                ) : null}
                {transferProcessContext.sendToDetails?.value4 !== undefined ? (
                  <Text
                    {...getTestId('Text.03969d2e-7f18-4cad-bc61-5c83b6fe20f6')}
                    size={2}
                    weight={'regular'}
                    style={[style.rowSubHeaderColor]}>
                    {transferProcessContext.sendToDetails?.value4}
                  </Text>
                ) : null}
              </View>

              {props.transferType === 'toMobile' &&
                transferProcessContext.notURPayCustomer !== true && (
                  <Icon
                    {...getTestId('Icon.5c748fde-940c-4244-8b0b-0ea979be8710')}
                    name={'URPay'}
                    width={35}
                    height={35}
                    fill={AppStylesV2.content_action}
                  />
                )}
            </View>
            {['cardRenewal', 'cardReplacement', 'issueNewCard'].indexOf(
              props.transferType
            ) > -1 ? (
              <View
                {...getTestId('View.2583a494-7ea8-4970-86d2-64827170a0a2')}
                style={[style.row, {marginBottom: 30}]}>
                <View
                  {...getTestId('View.8b516add-c766-4c52-aec7-e241eba69f9c')}>
                  <Text
                    {...getTestId('Text.313d0edd-f98a-4561-9c00-c755e1ebc108')}
                    size={2}
                    weight={'light'}
                    style={[style.rowSubHeaderColor]}>
                    {t('cards.cardHolderName')}
                  </Text>
                  <Text
                    {...getTestId('Text.a196ca07-bf02-4713-bbfc-75c11a784465')}
                    size={5}
                    weight={'regular'}
                    style={[style.rowHeaderColor, {marginVertical: 5}]}>
                    {consumerName.en}
                  </Text>
                </View>
              </View>
            ) : null}
            {props.transferType === 'bulkRequest' ? (
              <View
                {...getTestId('View.14a8aa47-a2e5-438c-becd-1c7ab2cf9b06')}
                style={[style.row, {marginBottom: 30}]}>
                <View
                  {...getTestId('View.20a5b50f-5638-40d9-8d5d-0e0b0402a5b8')}>
                  <Text
                    {...getTestId('Text.8b73a843-f3a1-4dac-b7c6-3c651f533d30')}
                    size={2}
                    weight={'light'}
                    style={[style.rowSubHeaderColor]}>
                    {t('general.accountName')}
                  </Text>
                  <Text
                    {...getTestId('Text.30ccfa17-e5ec-4fa7-8ff8-3eb49a24c40b')}
                    size={5}
                    weight={'regular'}
                    style={[style.rowHeaderColor, {marginVertical: 5}]}>
                    {consumerName.en}
                  </Text>
                </View>
              </View>
            ) : null}
            <View {...getTestId('View.09180b00-239b-4264-a303-ca75fa7afe9e')}>
              {(props.transferType === 'cardReplacement' || 'issueNewCard') &&
              props.sendTo?.applicationAddress?.City ? (
                <View
                  {...getTestId('View.5d500df7-a790-427b-a3e5-ad28e29ea1d2')}
                  style={[style.row, {borderBottomWidth: 0.5}]}>
                  <View
                    {...getTestId('View.056f6f53-4448-4e31-a41e-1489e1294f3f')}>
                    <Text
                      {...getTestId(
                        'Text.056e818d-24f4-414b-b9e5-8a1104e5c06f'
                      )}
                      size={2}
                      weight={'light'}
                      style={[style.rowSubHeaderColor]}>
                      {t('cards.address')}
                    </Text>
                    <Text
                      {...getTestId(
                        'Text.2289cef3-5083-408b-aa3d-b1f52125e5a1'
                      )}
                      size={2}
                      weight={'regular'}
                      style={[style.rowHeaderColor]}>
                      {t('cards.city')}
                      {/*{props.sendTo.applicationAddress.city},*/}
                      {/*{props.sendTo.applicationAddress.street},*/}
                      {/*{props.sendTo.applicationAddress.district}.*/}
                    </Text>
                    <Text
                      {...getTestId(
                        'Text.8e90724c-b2ec-4486-b42f-734a63acf9e6'
                      )}
                      size={2}
                      weight={'regular'}
                      style={[style.rowHeaderColor]}>
                      {props.sendTo.applicationAddress.city},
                    </Text>
                  </View>
                </View>
              ) : null}
              {transferProcessContext?.txnDetails?.contactsList?.length > 0 ? (
                <View
                  {...getTestId('View.da6cac1f-ffb2-423a-8812-1b41270a6f13')}>
                  <Text
                    {...getTestId('Text.7da9f28e-032d-47cf-9826-e7c9cdc0e4ec')}
                    size={2}
                    weight={'light'}
                    style={[style.rowSubHeaderColor]}>
                    {secondParticipator()}
                  </Text>

                  {transferProcessContext.txnDetails.contactsList.map(
                    (contact, index) => {
                      return (
                        <View
                          {...getTestId(
                            'View.f6989a55-3c58-4c5e-9a2f-426236556b4b.' + index
                          )}
                          key={index}
                          style={style.row}>
                          <View
                            {...getTestId(
                              'View.97924755-8a91-4344-9311-cd94646d1963.' +
                                index
                            )}>
                            <Text
                              {...getTestId(
                                'Text.45a3edf9-6474-4c71-98bc-664ddf645b8e.' +
                                  index
                              )}
                              size={5}
                              weight={'regular'}
                              style={[
                                style.rowHeaderColor,
                                {marginVertical: 5},
                              ]}>
                              {contact.name}
                            </Text>
                            <Text
                              {...getTestId(
                                'Text.c7d97abb-adcc-4049-ba58-9d1b68d20fbd.' +
                                  index
                              )}
                              size={2}
                              weight={'regular'}
                              style={[style.rowSubHeaderColor]}>
                              {contact.mobile}
                            </Text>
                          </View>
                          <View
                            {...getTestId(
                              'View.ab61aabe-67fd-430a-89be-cdcfdb288b11.' +
                                index
                            )}>
                            <Amount
                              index={index}
                              {...getTestId(
                                'Amount.6ef45069-48d4-487f-ad9a-81107fc31996.' +
                                  index
                              )}
                              amount={Util.Functions.MoneyFormat(contact.amt)}
                              amountSize={4}
                              currencySize={0}
                              amountStyle={[style.rowHeaderColor]}
                              currencyStyle={[style.rowHeaderColor]}
                            />
                          </View>
                        </View>
                      );
                    }
                  )}
                </View>
              ) : (
                <View
                  {...getTestId('View.6fae97de-dcf2-4f7e-b46e-a03f16fbc08e')}>
                  <Text
                    {...getTestId('Text.3c2422a2-319d-4e8e-9d04-5b3cd9aa2190')}
                    size={2}
                    weight={'light'}
                    style={[style.rowSubHeaderColor]}>
                    {secondParticipator()}
                  </Text>
                  <View
                    {...getTestId('View.02b84563-0441-4c80-b71a-ea1f09bd146c')}
                    style={[style.row, {paddingTop: 5}]}>
                    <View
                      {...getTestId(
                        'View.d6225666-d019-44ec-aceb-21bc1072927a'
                      )}>
                      <Text
                        {...getTestId(
                          'Text.f517dbbd-83db-4636-9ddc-8ff247460f14'
                        )}
                        size={5}
                        weight={'regular'}
                        style={[style.rowHeaderColor, {marginVertical: 5}]}>
                        {transferProcessContext.sendFromDetails?.value1
                          ? transferProcessContext.sendFromDetails.value1
                          : t('transfer.account')}
                      </Text>
                      <Text
                        {...getTestId(
                          'Text.71ba9819-dc6e-40aa-9b7a-5db31c8f9a00'
                        )}
                        size={4}
                        weight={'regular'}
                        style={[style.rowHeaderColor, {marginVertical: 5}]}>
                        {transferProcessContext.sendFromDetails?.value2 ? (
                          transferProcessContext.sendFromDetails.value2
                        ) : availableBalance >= 0 ? (
                          <Amount
                            {...getTestId(
                              'Amount.27f642c1-7dcc-4bc6-8c10-e6cc16649def'
                            )}
                            amount={Util.Functions.MoneyFormat(
                              availableBalance
                            )}
                            amountSize={4}
                            currencySize={0}
                            amountStyle={[style.rowHeaderColor]}
                            currencyStyle={[style.rowHeaderColor]}
                          />
                        ) : (
                          <Text
                            {...getTestId(
                              'Text.61796579-1e23-45a3-a7a0-9b1de1dfa66a'
                            )}
                            size={5}
                            weight={'regular'}>
                            *****
                          </Text>
                        )}
                      </Text>
                    </View>
                    {
                      <Icon
                        {...getTestId(
                          'Icon.42952caa-0a73-4b05-af75-e8138a7a888c'
                        )}
                        name={'URPay'}
                        width={35}
                        height={35}
                        fill={AppStylesV2.content_action}
                      />
                    }
                  </View>
                </View>
              )}
            </View>
            {['cardRenewal', 'cardReplacement'].indexOf(
              props.transferType
            ) ? null : (
              <View
                {...getTestId('View.1d91243a-6896-4bf7-a73a-8bb3c4939908')}
                style={[style.row, {borderBottomWidth: 0}]}>
                <Text
                  {...getTestId('Text.50afc37e-21e1-4719-a6a0-8dae0d17df52')}
                  size={2}
                  weight={'light'}
                  style={[style.rowSubHeaderColor]}>
                  {t('transfer.availableIn')}
                </Text>
                <Text
                  {...getTestId('Text.74ad3cdb-0511-4671-9303-58c4490fb1df')}
                  size={5}
                  weight={'regular'}
                  style={[style.rowHeaderColor]}>
                  {t('transfer.instant')}
                </Text>
              </View>
            )}
          </View>
          <View
            {...getTestId('View.d6249864-e9fe-4f48-8f12-9c1077ab68b9')}
            style={[style.footerSection, style.padding]}>
            {transferProcessContext.txnDetails === null ? (
              <ActivityIndicator
                {...getTestId(
                  'ActivityIndicator.c601fb33-d460-41b9-a429-49fe59487e78'
                )}
              />
            ) : (
              <>
                <View
                  {...getTestId('View.345326f8-87aa-4a05-9142-16ba456d1ff9')}
                  style={style.row}>
                  <Text
                    {...getTestId('Text.96bd8312-9330-44a3-b269-5ea3a15fa322')}
                    size={2}
                    weight={'light'}
                    style={[style.rowSubHeaderColor]}>
                    {t('general.note')}
                  </Text>
                  <Text
                    {...getTestId('Text.1f16c1f8-a296-4bfc-b8b6-470d77f7bdaf')}
                    size={4}>
                    {transferProcessContext?.enterAmtScreenDetails
                      ?.description ||
                      transferProcessContext?.moneyGramDetails?.note ||
                      '---'}
                  </Text>
                </View>
                {transferProcessContext.txnDetails.txnAmt !== null && (
                  <View
                    {...getTestId('View.fd122190-9f80-4504-a0f6-bf9c3f2d60f3')}
                    style={style.row}>
                    <Text
                      {...getTestId(
                        'Text.dc498ab2-882c-40af-90c5-f7ad6cb349b4'
                      )}
                      size={2}
                      weight={'light'}
                      style={[style.rowSubHeaderColor]}>
                      {t('transfer.transferAmt')}
                    </Text>
                    {props.transferType === 'internationalBenef' ? (
                      <Amount
                        {...getTestId(
                          'Amount.b6fc34b4-6b2b-4836-84b6-8f5a63d78a30'
                        )}
                        currencyStyle={style.rowSubHeaderColor}
                        amount={Util.Functions.MoneyFormat(
                          transferProcessContext.txnDetails.sendAmt
                        )}
                        currency={
                          transferProcessContext.txnDetails?.txnCurrency
                        }
                        amountStyle={style.rowHeaderColor}
                        amountSize={4}
                        currencySize={1}
                      />
                    ) : props.transferType === 'betweenCards' ? (
                      props.sendTo.type === 'load' ? (
                        <Amount
                          {...getTestId(
                            'Amount.b0596d6c-0687-40a5-b5d6-49caad95c27b'
                          )}
                          currencyStyle={style.rowSubHeaderColor}
                          currency={
                            transferProcessContext.txnDetails?.txnCurrency
                          }
                          amount={
                            transferProcessContext.txnDetails
                              ? Util.Functions.MoneyFormat(
                                  transferProcessContext.txnDetails.txnAmt
                                )
                              : null
                          }
                          amountStyle={style.rowHeaderColor}
                          amountSize={4}
                          currencySize={1}
                        />
                      ) : (
                        <Amount
                          {...getTestId(
                            'Amount.b9cb81a5-96d7-41f5-948e-d6347378dd85'
                          )}
                          currencyStyle={style.rowSubHeaderColor}
                          currency={
                            transferProcessContext.txnDetails?.toSendCurrency
                          }
                          amount={
                            transferProcessContext.txnDetails
                              ? Util.Functions.MoneyFormat(
                                  transferProcessContext.txnDetails.toSendAmount
                                )
                              : null
                          }
                          amountStyle={style.rowHeaderColor}
                          amountSize={4}
                          currencySize={1}
                        />
                      )
                    ) : (
                      <Amount
                        {...getTestId(
                          'Amount.56127b52-0778-4799-978d-78595e82b464'
                        )}
                        currencyStyle={style.rowSubHeaderColor}
                        currency={
                          transferProcessContext.txnDetails?.txnCurrency
                        }
                        amount={
                          transferProcessContext.txnDetails
                            ? Util.Functions.MoneyFormat(
                                transferProcessContext.txnDetails.txnAmt
                              )
                            : null
                        }
                        amountStyle={style.rowHeaderColor}
                        amountSize={4}
                        currencySize={1}
                      />
                    )}
                  </View>
                )}
                {props.transferType === 'betweenCards' ? null : (
                  <>
                    <View
                      {...getTestId(
                        'View.0e8a6793-1cb4-4a17-91a6-1847e9c45233'
                      )}
                      style={style.row}>
                      <Text
                        {...getTestId(
                          'Text.f39209cd-8cdf-45b1-89c8-d00f220ef1e9'
                        )}
                        size={2}
                        weight={'light'}
                        style={[style.rowSubHeaderColor]}>
                        {t('transfer.fee')}
                      </Text>
                      <Amount
                        {...getTestId(
                          'Amount.0496529f-2061-4db0-b7fd-aba06353c6f7'
                        )}
                        currencyStyle={style.rowSubHeaderColor}
                        currency={transferProcessContext.txnDetails?.feeAmtc}
                        amount={Util.Functions.MoneyFormat(
                          transferProcessContext.txnDetails.feeAmt
                        )}
                        amountStyle={style.rowHeaderColor}
                        amountSize={4}
                        currencySize={1}
                      />
                    </View>
                    <View
                      {...getTestId(
                        'View.1bf4b6d9-caf2-43aa-b0e4-3e2603be2d34'
                      )}
                      style={style.row}>
                      <Text
                        {...getTestId(
                          'Text.af331145-ca66-41cd-b1ff-0717db1b8ef4'
                        )}
                        size={2}
                        weight={'light'}
                        style={[style.rowSubHeaderColor]}>
                        {t('transfer.vat')}
                      </Text>
                      <Amount
                        {...getTestId(
                          'Amount.3f502e8c-dfe5-490e-bd17-e334ef74b106'
                        )}
                        currencyStyle={style.rowSubHeaderColor}
                        currency={transferProcessContext.txnDetails?.vatAmtc}
                        amount={Util.Functions.MoneyFormat(
                          transferProcessContext.txnDetails.vatAmt
                        )}
                        amountStyle={style.rowHeaderColor}
                        amountSize={4}
                        currencySize={1}
                      />
                    </View>
                  </>
                )}
                {props.transferType === 'internationalBenef' &&
                  transferProcessContext.txnDetails.discount > 0 && (
                    <View
                      {...getTestId(
                        'View.fd4679f6-d81d-48c6-b178-69717620e062'
                      )}
                      style={style.row}>
                      <Text
                        {...getTestId(
                          'Text.3add3b1d-d302-4f7b-8d51-fd0f5a580936'
                        )}
                        size={2}
                        weight={'light'}
                        style={[style.rowSubHeaderColor]}>
                        Discount
                      </Text>
                      <Amount
                        {...getTestId(
                          'Amount.b22f6d5c-3666-4e24-952f-944370453c54'
                        )}
                        currencyStyle={style.rowSubHeaderColor}
                        amount={Util.Functions.MoneyFormat(
                          transferProcessContext.txnDetails.discount
                        )}
                        amountStyle={style.rowHeaderColor}
                        amountSize={4}
                        currencySize={1}
                      />
                    </View>
                  )}
                <View
                  {...getTestId('View.1d201204-a08d-4f9d-abd4-6fb73e2ff4f4')}
                  style={[style.row]}>
                  <View
                    {...getTestId('View.db9e77a7-e369-4b41-a07a-8707a538447e')}
                  />
                  <View
                    {...getTestId('View.6cb2cc06-d43a-4cc1-9bee-8d293d1a9412')}
                    style={{flexDirection: 'column', alignItems: 'flex-end'}}>
                    <Text
                      {...getTestId(
                        'Text.b02eb58a-22a4-41a2-8c0f-52793d4c4644'
                      )}
                      size={5}
                      weight={'regular'}
                      style={{
                        color: AppStylesV2.content_paragraph,
                        marginBottom: 5,
                      }}>
                      {t('transfer.totalAmt')}
                    </Text>
                    {props.transferType === 'betweenCards' ? (
                      <Amount
                        {...getTestId(
                          'Amount.ba9a57dd-d3ec-4afa-9541-d345f62f88cf'
                        )}
                        amount={Util.Functions.MoneyFormat(
                          transferProcessContext.txnDetails.total
                        )}
                        currency={transferProcessContext.txnDetails?.totalCur}
                        amountStyle={style.amount}
                        currencyStyle={style.currency}
                      />
                    ) : (
                      <Amount
                        {...getTestId(
                          'Amount.f823fc94-a7b5-41a0-bdab-1d2938b33b7b'
                        )}
                        amount={Util.Functions.MoneyFormat(
                          transferProcessContext.txnDetails.total
                        )}
                        currency={
                          transferProcessContext.txnDetails?.toSendCurrency
                        }
                        amountStyle={style.amount}
                        currencyStyle={style.currency}
                      />
                    )}
                  </View>
                </View>
                <View
                  {...getTestId('View.37f704fc-51b7-4ca8-a4f1-d2e57475b0bc')}
                  style={{width: '90%', alignSelf: 'center'}}>
                  <ConfirmSlider
                    {...getTestId(
                      'ConfirmSlider.bc6da0b4-dfbe-4333-9df1-6b2d7c23fe85'
                    )}
                    onConfirm={props.onConfirm}
                    isDisabled={props.isConfirmDisabled === true}
                  />
                </View>
              </>
            )}
          </View>
        </ScrollView>
      </View>
    </SliderModal>
  );
};
