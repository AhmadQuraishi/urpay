// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {TouchableOpacity, View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useNavigation} from '@react-navigation/core';

import Text from '../../components/Text';
import type {SendMoneyToInternationalBeneficiaryProcessContextType} from './sendMoneyToInternationalBeneficiaryProcess';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import {useDispatch, useSelector} from 'react-redux';
import Icon from '../../components/Icons';
import styles from './sendMoney.style';
import {ActivityIndicator} from '../../components/ActivityIndicator';
import {ModalRoutes} from '../../routes/RoutesList';
import {CheckBox} from '../../components/Checkbox';
import {EntitlementWrapper} from '../../components/entitlementWrapper';
import Button from '../../components/ButtonV2';

import API from 'urpay/api';
import {Util} from 'urpay/utils';
import {SetToast} from 'urpay/redux/redux.actions';
import {getUserWallets} from 'urpay/redux/redux.selectors';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import {getBankIdFromBeneficiaryDetails} from 'src/container/transfer/international/transfer/utils';

type Props = {};

export const SendMoneyToInternationalBeneficiaryProcessTransferOptions = (
  props: Props
): React.Node => {
  const {AppStylesV2} = useTheme();
  const multiStepContext: SendMoneyToInternationalBeneficiaryProcessContextType =
    React.useContext(MultiStepFlowContext);
  const {t} = useTranslation();
  const navigation = useNavigation();
  const [loading, setLoading] = React.useState(true);
  const [TransferOptions, setTransferOptions] = React.useState([]);
  const dispatch = useDispatch();
  const [includeFees, setIncludeFees] = React.useState(false);
  const [selectedMTO, setSelectedMTO] = React.useState({
    MTOName: '',
    MTOFees: 0,
    exchangeRate: 1,
    convertedAmount: 0,
    convertedAmountWithFees: 0,
  });

  React.useEffect(() => {
    getSupportedMTOs().then();
  }, []);

  const getSupportedMTOs = async () => {
    try {
      const response = await API.API_Calls.Beneficiaries.getSupportedMTOs({
        countryCode: multiStepContext.values.beneficiaryDetails.countryCode,
        // in prev currency
        currency: multiStepContext.values.beneficiaryDetails.receiverCurrency,
        deliveryOption:
          multiStepContext.values.beneficiaryDetails?.deliveryOption,
        bankCode: getBankIdFromBeneficiaryDetails(
          multiStepContext.values.beneficiaryDetails
        ),
      });
      if (response.withError === true) {
        setLoading(false);
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }
      setTransferOptions(response.body.mtos);
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
    setLoading(false);
  };

  const calculateAmount = () => {
    if (includeFees === true) {
      return (
        Number(multiStepContext.values.amount) - Number(selectedMTO.MTOFees)
      );
    } else {
      return (
        Number(multiStepContext.values.amount) + Number(selectedMTO.MTOFees)
      );
    }
  };

  const checkMissingDetails = () => {
    multiStepContext.setFormValues({includeFees: includeFees});
    switch (selectedMTO.MTOName) {
      case 'MoneyGram':
        // to check not exists in old one
        if (
          multiStepContext.values.beneficiaryDetails.updatesNeeded?.length >
            1 &&
          multiStepContext.values.beneficiaryDetails.updatesNeeded !== 'h2h'
        ) {
          navigation.navigate(
            ModalRoutes.REMITTANCE.INTERNATIONAL_BENEFICIARY_REQUIRED_UPDATE_MG,
            {
              beneficiaryDetails: multiStepContext.values.beneficiaryDetails,
              onSuccess: multiStepContext.getBeneficiaryDetails,
            }
          );
          return;
        }
        break;
      case 'H2H':
        if (
          multiStepContext.values.beneficiaryDetails.deliveryOption ===
            Util.Constants.MONEY_GRAM_DELIVRY_OPTIONS_CONSTANT.WALLET_TRANSFER &&
          multiStepContext.values.beneficiaryDetails.hostToHost?.wallet?.walletName === undefined
        ) {
          navigation.navigate(
            ModalRoutes.REMITTANCE.H2H_WALLET_BENEFICIARY_DETAILS_FORM,
            {
              beneficiaryDetails: multiStepContext.values.beneficiaryDetails,
              onSuccess: multiStepContext.getBeneficiaryDetails,
            }
          );
          return;
        }
        if (
          multiStepContext.values.beneficiaryDetails.hostToHost === null ||
          multiStepContext.values.beneficiaryDetails.updatesNeeded === 'h2h'
        ) {
          navigation.navigate(
            ModalRoutes.REMITTANCE.H2H_BENEFICIARY_DETAILS_FORM,
            {
              beneficiaryDetails: multiStepContext.values.beneficiaryDetails,
              // check merge conflict
              //firstTime: true,
              onSuccess: multiStepContext.getBeneficiaryDetails,
            }
          );
          return;
        }
        break;
      default:
        return;
    }
    multiStepContext.setActiveStep(2);
  };

  return (
    <View
      {...getTestId('View.8434b16e-f068-4c7d-8e45-7bd7234dd8dc')}
      style={{
        height: Util.Functions.GetDeviceDimensions().height - 200,
        marginTop: 20,
        marginHorizontal: 20,
      }}>
      {TransferOptions === [] ? (
        <ActivityIndicator
          {...getTestId(
            'ActivityIndicator.6d172592-e05b-431a-8cf9-d1748a91d1bd'
          )}
        />
      ) : (
        <>
          {TransferOptions.map((MTO, index) => {
            return (
              <EntitlementWrapper
                {...getTestId(
                  'EntitlementWrapper.dd07b1ed-74ab-4d22-8d9e-fe1fe113fa90'
                )}
                key={`EntitlementWrapper-${index}`}
                pageKey={`${Util.Constants.ITEM_ENTITLEMENTS[MTO.toUpperCase()]}`}
                action={'hide'}>
                <TransferOption
                  {...getTestId(
                    'TransferOption.df096753-c25d-4cdb-aa62-894797825d50'
                  )}
                  option={MTO}
                  isSelected={selectedMTO.MTOName === MTO}
                  setSelectedMTO={setSelectedMTO}
                  includeFees={includeFees}
                />
              </EntitlementWrapper>
            );
          })}
          <View
            {...getTestId('View.aa659255-51f7-4365-9fdf-c1381321a0c1')}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginTop: 20,
            }}>
            <CheckBox
              isActive={includeFees}
              style={{borderRadius: 5}}
              color={AppStylesV2.secondary_yellow}
              size={20}
              onClick={() => setIncludeFees(!includeFees)}
            />
            <Text
              {...getTestId('Text.95b69aa4-7a87-4ac9-b865-ab96db86fd40')}
              size={4}
              style={{marginLeft: 10}}>
              {' '}
              {t('topUp.includeFees')}
            </Text>
          </View>
          {includeFees === true && (
            <Text
              {...getTestId('Text.929f8a91-0e6d-4fb0-b95e-33514ff45f2b')}
              size={2}
              style={{marginLeft: 35}}
              color={AppStylesV2.content_paragraph}>
              {t('beneficiaries.messages.feesMsg2')}{' '}
            </Text>
          )}
        </>
      )}
      <Button
        label={t('beneficiaries.next')}
        action={checkMissingDetails}
        disabled={selectedMTO.MTOName === ''}
        style={{marginTop: 'auto', marginBottom: 50}}
      />
    </View>
  );
};

type TransferOptionType = {
  label: string,
  iconName: string,
  exchangeRate: number,
  fees: number,
  convertedAmount: number,
  isFirstTime: boolean,
  onClick: () => {},
};

type TransferOptionPropsType = {
  option: TransferOptionType,
  isSelected: string,
  setSelectedMTO: () => {},
};
const TransferOption = (props: TransferOptionPropsType) => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);

  const multiStepContext: SendMoneyToInternationalBeneficiaryProcessContextType =
    React.useContext(MultiStepFlowContext);
  const {t} = useTranslation();
  const navigation = useNavigation();
  const [status, setStatus] = React.useState('loading');

  const userWallets = useSelector(getUserWallets);

  const [transferDetails, setTransferDetails] = React.useState({
    moreInfoNeeded: false,
    transferOption: '',
    convertedAmount: 0,
    exchangeRate: 0,
    fees: 0,
    vat: 0,
  });
  const dispatch = useDispatch();

  React.useEffect(() => {
    if (props.option === 'MoneyGram') {
      getMoneyGramPriceEstimate().then();
    } else if (props.option === 'H2H') {
      getH2HPriceEstimate().then();
    }
  }, []);

  const getMoneyGramPriceEstimate = async () => {
    try {
      const response = await API.API_Calls.MoneyGram.estimatePriceV2({
        receiveCountry: multiStepContext.values.beneficiaryDetails?.countryCode,
        deliveryOption:
          multiStepContext.values.beneficiaryDetails?.moneyGram?.deliveryOption,
        receiveCurrency:
          multiStepContext.values.beneficiaryDetails?.receiverCurrency,
        sendAmount: 1,
        promoCode: '',
      });
      if (response.withError === true) {
        setStatus('failed');
        dispatch(SetToast(t('beneficiaries.messages.MTOFail'), 'danger'));
        return;
      }
      let amount = multiStepContext.values.fromSAR
        ? multiStepContext.values.amount * response.body.validExchangeRate
        : multiStepContext.values.amount / response.body.validExchangeRate;
      let fees = multiStepContext.values.fromSAR
        ? (response.body.sendAmounts.totalSendFees + response.body.vat) *
          response.body.validExchangeRate
        : response.body.sendAmounts.totalSendFees + response.body.vat;

      setTransferDetails({
        transferOption: props.option,
        sarAmount:
          multiStepContext.values.fromSAR === true
            ? multiStepContext.values.amount
            : multiStepContext.values.amount / response.body.validExchangeRate,
        convertedAmount: amount + '',
        convertedAmountWithFees: amount - fees + '',
        exchangeRate: response.body.validExchangeRate + '',
        fees: response.body.sendAmounts.totalSendFees,
        vat: response.body.vat,
        deliveryOption:
          multiStepContext.values.beneficiaryDetails.moneyGram.deliveryOption,
      });
    } catch (e) {
      setStatus('failed');
      dispatch(SetToast(t('beneficiaries.messages.MTOFail'), 'danger'));
      return;
    }
    setStatus('success');
  };

  const getH2HPriceEstimate = async () => {
    try {
      const response = await API.API_Calls.TahweelAlrajhi.getH2HPriceEstimate({
        targetCountry: multiStepContext.values.beneficiaryDetails?.countryCode,
        targetCurrency:
          multiStepContext.values.beneficiaryDetails?.receiverCurrency,
        SourceAmount: 1,
        transactionRequestType:
          multiStepContext.values.beneficiaryDetails.hostToHost === null
            ? undefined
            : multiStepContext.values.beneficiaryDetails.hostToHost
                .transactionRequestType ||
              (multiStepContext.values.beneficiaryDetails.deliveryOption ===
              Util.Constants.MONEY_GRAM_DELIVRY_OPTIONS_CONSTANT.WALLET_TRANSFER
                ? Util.Constants.H2H_WALLET_TRANSFER
                : multiStepContext.values.beneficiaryDetails.deliveryOption ===
                  Util.Constants.MONEY_GRAM_DELIVRY_OPTIONS_CONSTANT.CASH_PICKUP
                ? Util.Constants.H2H_CASH
                : Util.Constants.H2H_ACCOUNT_DEPOSIT),
        walletNumber: userWallets[0].id,
      });
      if (response.withError === true) {
        setStatus('failed');
        dispatch(SetToast(t('beneficiaries.messages.MTOFail'), 'danger'));
        return;
      }
      let amount = multiStepContext.values.fromSAR
        ? multiStepContext.values.amount * response.body.fxRate
        : multiStepContext.values.amount / response.body.fxRate;
      // let fees = multiStepContext.values.fromSAR
      //   ? response.body?.fees[0]?.feeAmount?.value * response.body.fxRate
      //   : response.body.sendAmounts.totalSendFees;
      const feeAmount = response.body?.fees[0]?.feeAmount?.value || 0;
      const vatAmount = response.body?.fees[0]?.vatAmount?.value || 0;
      let fees = multiStepContext.values.fromSAR
        ? (feeAmount + vatAmount) * response.body.fxRate
        : feeAmount + vatAmount;
      setTransferDetails({
        moreInfoNeeded:
          multiStepContext.values.beneficiaryDetails.hostToHost === null,
        transferOption: props.option,
        sarAmount:
          multiStepContext.values.fromSAR === true
            ? multiStepContext.values.amount
            : multiStepContext.values.amount / response.body.fxRate,
        convertedAmount: amount + '',
        convertedAmountWithFees: amount - (fees || 0) + '',
        exchangeRate: response.body.fxRate + '',
        fees: response.body?.fees[0]?.feeAmount?.value || 0,
        vat: response.body?.fees[0]?.vatAmount?.value || 0,
        deliveryOption:
          multiStepContext.values.beneficiaryDetails?.hostToHost
            ?.deliveryOption,
      });
    } catch (e) {
      setStatus('failed');
      dispatch(SetToast(t('beneficiaries.messages.MTOFail'), 'danger'));
      return;
    }
    setStatus('success');
  };

  const setSelectedMTO = () => {
    multiStepContext.setFormValues(transferDetails);
    props.setSelectedMTO({
      MTOName: props.option,
      MTOFees:
        (transferDetails.fees + transferDetails.vat) *
        (multiStepContext.values.fromSAR ? 1 : transferDetails.exchangeRate),
      exchangeRate: transferDetails.exchangeRate,
      convertedAmount: transferDetails.convertedAmount,
      convertedAmountWithFees: transferDetails.convertedAmountWithFees,
    });
  };

  const getHintMessage = () => {
    if (status === 'failed') {
      return t('beneficiaries.messages.serviceUnavailable');
    } else if (transferDetails.convertedAmountWithFees <= 0) {
      return t('IntTransfer.Toggle.Hint');
    } else if (transferDetails.moreInfoNeeded) {
      return t('beneficiaries.messages.fillInfo');
    }
  };

  const checkMissingDetails = () => {
    // TODO check merge conflict with priceEstimate
    // let amount =
    //   Number(transferDetails.sarAmount) +
    //   Number(transferDetails.fees) +
    //   Number(transferDetails.vat);
    // if (
    //   parseFloat(amount).toFixed(2) > reduxState.UserDetails.availableBalance
    // ) {
    //   Util.Functions.Alert(
    //     t('general.insufficient'),
    //     t('general.messages.32', {
    //       amt1: Number(
    //         parseFloat(amount).toFixed(2) -
    //           reduxState.UserDetails.availableBalance,
    //       ).toFixed(2),
    //     }),
    //     'funds',
    //     t('general.yes'),
    //     t('general.cancel'),
    //     (id, isSuccess) => {
    //       if (isSuccess === true) {
    //         DeviceEventEmitter.emit(Util.Constants.EVENTS_LIST.TOPUP_OPTIONS);
    //       }
    //     },
    //   );
    //   return Promise.resolve();
    // }

    if (status === 'failed') {
      return;
    }
    switch (props.option) {
      case 'MoneyGram':
        break;
      case 'H2H':
        if (
          multiStepContext.values.beneficiaryDetails.deliveryOption ===
            Util.Constants.MONEY_GRAM_DELIVRY_OPTIONS_CONSTANT.WALLET_TRANSFER &&
          multiStepContext.values.beneficiaryDetails.hostToHost?.wallet?.walletName === undefined
        ) {
          navigation.navigate(
            ModalRoutes.REMITTANCE.H2H_WALLET_BENEFICIARY_DETAILS_FORM,
            {
              beneficiaryDetails: multiStepContext.values.beneficiaryDetails,
              onSuccess: multiStepContext.getBeneficiaryDetails,
            }
          );
          return;
        }
        if (multiStepContext.values.beneficiaryDetails.hostToHost === null) {
          navigation.navigate(
            ModalRoutes.REMITTANCE.H2H_BENEFICIARY_DETAILS_FORM,
            {
              beneficiaryDetails: multiStepContext.values.beneficiaryDetails,
              // TODO check merge conflict with priceEstimate
              // firstTime: true,
              onSuccess: multiStepContext.getBeneficiaryDetails,
            }
          );
          return;
        }
        break;
      default:
        return;
    }
    navigateToTransfer();
  };

  const reFresh = () => {
    switch (props.option) {
      case 'MoneyGram':
        getMoneyGramPriceEstimate().then();
        break;
      case 'H2H':
        getH2HPriceEstimate().then();
        break;
      default:
        return;
    }
  };

  const navigateToTransfer = () => {
    multiStepContext.setFormValues(transferDetails);
    multiStepContext.setActiveStep(2);
  };

  const getIconName = () => {
    if (props.option === 'MoneyGram') {
      return 'MoneyGramLogo1';
    } else if (props.option === 'H2H') {
      return 'RajihiTahweel';
    }
  };

  const amountTransferTotal = React.useMemo(() => {
    const amountToReturn =
      props.includeFees & (transferDetails.convertedAmountWithFees > 0)
        ? transferDetails.convertedAmountWithFees + ''
        : transferDetails.convertedAmount + '';

    if (amountToReturn.split('.')[1]?.length >= 5) {
      return Number(amountToReturn).toFixed(5);
    } else {
      return amountToReturn;
    }
  }, [
    props.includeFees,
    transferDetails.convertedAmountWithFees,
    transferDetails.convertedAmount,
  ]);

  return (
    <View {...getTestId('View.4274e578-5249-4083-9b2b-8570a376bef7')}>
      {status === 'loading' ? (
        <View
          {...getTestId('View.9f3a3acc-25f9-4346-a145-2b48096ab3b8')}
          style={{paddingVertical: 20}}>
          <ActivityIndicator
            {...getTestId(
              'ActivityIndicator.8ec025e3-e80d-4f26-8aa6-0651a10ec5e8'
            )}
          />
        </View>
      ) : (
        <View {...getTestId('View.e2f9379e-9e9b-46a4-9d49-d40c268efb0c')}>
          <TouchableOpacity
            {...getTestId(
              'TouchableOpacity.59e47eed-d29c-4c9f-b0d5-bc7d623a8ecc'
            )}
            style={[
              style.transferOptionsContainer,
              {
                borderColor:
                  props.isSelected === true
                    ? AppStylesV2.secondary_yellow
                    : AppStylesV2.border_default,
              },
            ]}
            onPress={setSelectedMTO}
            disabled={
              status === 'failed' ||
              (props.includeFees === true &&
                transferDetails.convertedAmountWithFees <= 0)
            }>
            <View
              {...getTestId('View.2112a5df-248d-4cee-9528-6b941d157e90')}
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                width: '100%',
                opacity:
                  // to not double the opacity
                  status !== 'failed' &&
                  props.includeFees === true &&
                  transferDetails.convertedAmountWithFees <= 0
                    ? 0.2
                    : 1,
              }}>
              <View
                {...getTestId('View.d2ed7d10-80e8-4974-a078-531eacc5c7f5')}
                style={
                  {
                    // justifyContent: 'center',
                    // alignItems: 'center',
                  }
                }>
                <Icon
                  {...getTestId('Icon.b7bfa280-8202-483f-98c1-f494f7458a1f')}
                  name={getIconName()}
                  width={120}
                  height={120}
                  style={{
                    opacity: status === 'failed' ? 0.2 : 1,
                  }}
                />
              </View>
              <View
                {...getTestId('View.c0006824-aca1-4872-a3c1-9dcde6fc90f0')}
                style={{alignItems: 'flex-end', justifyContent: 'center'}}>
                {status === 'failed' ? (
                  <TouchableOpacity
                    {...getTestId(
                      'TouchableOpacity.40bc46c3-497b-44a9-905e-d6cfeb927e53'
                    )}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                    }}
                    onPress={reFresh}
                    disabled={status === 'loading'}>
                    <Icon
                      {...getTestId(
                        'Icon.cac4c81c-a3b3-43a2-9ca7-056f097aed56'
                      )}
                      name={'Reload'}
                      width={15}
                      height={15}
                      style={{
                        marginEnd: 10,
                      }}
                    />
                    <Text
                      {...getTestId(
                        'Text.0e8c63c9-bcdf-4835-b313-94d16e251196'
                      )}
                      size={5}
                      color={AppStylesV2.secondary_yellow}>
                      {t('beneficiaries.refresh')}
                    </Text>
                  </TouchableOpacity>
                ) : (
                  <View
                    {...getTestId('View.f80b16bc-bed9-41e7-97b0-e10392609b91')}
                    style={{alignItems: 'flex-end', justifyContent: 'center'}}>
                    <Text
                      {...getTestId(
                        'Text.85761e16-cf0f-4726-a078-1fb58dbfee1e'
                      )}
                      size={7}>
                      {amountTransferTotal}{' '}
                      {multiStepContext.values.fromSAR
                        ? // was  multiStepContext?.beneficiaryDetails?.receiverCurrency in prev
                          multiStepContext?.values.beneficiaryDetails
                            ?.receiverCurrency
                        : t('general.sar')}
                    </Text>
                    <Text
                      {...getTestId(
                        'Text.d8b4cc52-dc84-4548-9ef7-755d6c1ab735'
                      )}
                      size={4}
                      color={AppStylesV2.content_paragraph}>
                      {t('transfer.fee')}
                      {': '}
                      {transferDetails.moreInfoNeeded
                        ? t('beneficiaries.unknown')
                        : transferDetails.fees + ' ' + t('general.sar')}
                    </Text>
                    <Text
                      {...getTestId(
                        'Text.65cf13c7-f7ba-49b0-ad5f-752568ee1eac'
                      )}
                      size={4}
                      color={AppStylesV2.content_paragraph}>
                      {t('transfer.vat')}
                      {': '}
                      {transferDetails.vat} {t('general.sar')}
                    </Text>
                    <Text
                      {...getTestId(
                        'Text.363ca31a-6740-4132-bb2c-f3d2b45e3a6b'
                      )}
                      size={4}
                      color={AppStylesV2.content_paragraph}>
                      {t('moneyGram.conversionRate3', {
                        exchange: transferDetails.exchangeRate,
                        currency:
                          multiStepContext?.values.beneficiaryDetails
                            ?.receiverCurrency,
                      })}
                    </Text>
                  </View>
                )}
              </View>
            </View>
          </TouchableOpacity>
          {status === 'failed' ||
          transferDetails.moreInfoNeeded ||
          (props.includeFees === true &&
            transferDetails.convertedAmountWithFees <= 0) ? (
            <View
              {...getTestId('View.6af1c3d0-b21d-4a9d-a2bc-8d625f8dc233')}
              style={{
                flexDirection: 'row',
                justifyContent: 'flex-start',
                alignItems: 'center',
                marginTop: 10,
              }}>
              <Icon
                {...getTestId('Icon.83ee217d-83d9-4fa5-8145-e664fdf41e41')}
                name={'Info'}
                width={15}
                height={15}
                fill={AppStylesV2.secondary_yellow}
                style={{marginEnd: 5}}
              />
              <Text
                {...getTestId('Text.3b98b458-a944-466d-a66f-cec7437b9e48')}
                color={AppStylesV2.content_paragraph}
                size={2}>
                {getHintMessage()}
              </Text>
            </View>
          ) : null}
        </View>
      )}
    </View>
  );
};
