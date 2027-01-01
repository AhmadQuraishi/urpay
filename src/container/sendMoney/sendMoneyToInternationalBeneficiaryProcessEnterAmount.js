// @flow

import getTestId from 'urpay/utils/getTestId';
import CountriesISO from 'country-iso-3-to-2';
import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {TouchableOpacity, View} from 'react-native';
import {useSelector} from 'react-redux';
import {getUserAvailableBalance} from 'urpay/redux/redux.selectors';
import {Util} from 'urpay/utils';
import Button from '../../components/ButtonV2';
import {CostumeKeyboard} from '../../components/CostumKeyboard';
import Icon from '../../components/Icons';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import PageContainer from '../../components/PageContainer';
import {PageSpace} from '../../components/PageSpace/pageSpace';
import {SliderModalV2} from '../../components/SliderModalV2/sliderModalV2';
import Text from '../../components/Text';
import {RewardProgressBar} from '../rewardsGameMG/components/rewardProgressBar';
import {RewardsGameInfo} from '../rewardsGameMG/rewardsGameInfoModal';
import styles from './sendMoney.style';
import type {SendMoneyToInternationalBeneficiaryProcessContextType} from './sendMoneyToInternationalBeneficiaryProcess';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import Flag from 'src/components/Flag';

type Props = {};
export const SendMoneyToInternationalBeneficiaryProcessEnterAmount = (
  props: Props
): React.Node => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const multiStepContext: SendMoneyToInternationalBeneficiaryProcessContextType =
    React.useContext(MultiStepFlowContext);
  const [fromCurrency, setFromCurrency] = React.useState('SAR');
  const [amount, setAmount] = React.useState('');
  const rewardsInfoModal = React.useRef();
  const currenciesModalRef = React.useRef();
  const keyboardRef = React.useRef();
  const {t} = useTranslation();

  const onConfirm = () => {
    // const hasRewards =  amount >= multiStepContext.rewardsDetails?.whiteCollarMin ? 'WhiteCollar' : amount >= multiStepContext.rewardsDetails?.blueCollarMin ? 'BlueCollar' : undefined
    multiStepContext.setFormValues({
      amount: amount,
      fromSAR: fromCurrency === 'SAR',
      //rewardTier:hasRewards,
    });
    multiStepContext.setActiveStep(1);
  };

  const openCurrenciesModal = () => {
    currenciesModalRef.current.open('top');
  };

  const openRewardsInfoModal = () => {
    rewardsInfoModal.current.open('top');
  };
  const changeCurrency = (currency) => {
    currenciesModalRef.current.close();
    setFromCurrency(currency);
  };

  return (
    <View
      {...getTestId('View.ced1a3d5-00cf-4669-b808-512ffff5bb4f')}
      style={{
        height: Util.Functions.GetDeviceDimensions().height - 100,
      }}>
      <PageContainer
        {...getTestId('PageContainer.6f5219d2-edd9-4ab7-9ec6-6bde41ad1087')}
        withPadding={true}
        withScroll={false}
        bgColor={AppStylesV2.background_light}
        style={{
          flex: 1,
          justifyContent: 'space-between',
        }}>
        <View
          {...getTestId('View.230e22e7-e805-48e2-b7a1-9b9b87a37129')}
          style={{
            flex: 1,
            justifyContent: 'space-evenly',
            alignItems: 'center',
          }}>
          <View
            {...getTestId('View.4fd865b8-c485-4611-8005-c16d02ebb2b0')}
            style={{
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <View
              {...getTestId('View.f97be944-567d-44a5-9505-2f9dae8e1ce0')}
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              {amount === '' ? (
                <Text
                  {...getTestId('Text.53c9f24b-afb9-48e2-8bbc-9bea6eba749e')}
                  size={30}
                  color={AppStylesV2.content_paragraph}>
                  {'00.00'}
                </Text>
              ) : (
                <Text
                  {...getTestId('Text.4b253125-1a8b-4457-a6ac-f574e358d3b7')}
                  size={30}>
                  {amount}
                </Text>
              )}

              <TouchableOpacity
                {...getTestId(
                  'TouchableOpacity.aa60ea5f-7e70-4f84-bc57-91ba32fa241b'
                )}
                onPress={openCurrenciesModal}
                style={{
                  flexDirection: 'row',
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginStart: 10,
                }}>
                <Text
                  {...getTestId('Text.030fd102-858d-42de-a1cb-29b0c60a4e35')}
                  size={6}>
                  {fromCurrency}
                </Text>
                <Icon
                  {...getTestId('Icon.dced020f-63b2-45cb-97b1-30f8eb9ca942')}
                  name={'MenuArrowDown'}
                  width={15}
                  height={15}
                  style={{marginLeft: 6}}
                />
              </TouchableOpacity>
            </View>
            <View
              {...getTestId('View.df06c6b2-2602-4a0a-99a6-c6b9b70d634f')}
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <Icon
                {...getTestId('Icon.5d506edd-7111-4b6c-9b80-faafa6f60ed1')}
                name={'Info'}
                width={15}
                height={15}
                fill={AppStylesV2.secondary_yellow}
                style={{marginEnd: 5}}
              />
              <Text
                {...getTestId('Text.b4699e4a-8647-4cb4-9608-f0e43c08d7c6')}
                color={AppStylesV2.content_paragraph}
                size={4}>
                {t('beneficiaries.messages.feesMsg')}
              </Text>
            </View>
          </View>
          {multiStepContext.rewardsDetails?.campaignId && (
            <View
              {...getTestId('View.d83e2872-fb3c-4821-9269-dbf3e8602aa4')}
              style={{paddingHorizontal: AppStylesV2.page_padding}}>
              <PageSpace
                {...getTestId('PageSpace.02bae1d5-a430-4d65-9e11-ee6b022a2c6f')}
                size={24}
              />
              <RewardProgressBar
                {...getTestId(
                  'RewardProgressBar.73436039-893d-449c-875a-5fc0fa75fe21'
                )}
                amount={amount}
                openInfoModal={openRewardsInfoModal}
                fromCurrency={fromCurrency}
              />
            </View>
          )}
        </View>
        <View
          {...getTestId('View.8c103afa-6c1b-4136-a3c7-2d78b03e46a5')}
          style={{
            flex: 1,
            alignItems: 'center',
            justifyContent: 'space-between',
          }}>
          <CostumeKeyboard
            {...getTestId(
              'CostumeKeyboard.55e56f50-c876-4cfe-b34e-15e7f8ae5af7'
            )}
            ref={keyboardRef}
            onTextChange={(val) => {
              setAmount(val);
            }}
            forceDeleteTrigger={true}
            initialValue={''}
          />
          <Button
            label={t('beneficiaries.next')}
            action={onConfirm}
            disabled={Number(amount) < 1}
            style={[style.footerContainer, {marginTop: 20}]}
          />
        </View>
      </PageContainer>
      <SliderModalV2
        {...getTestId('SliderModalV2.08b206cf-c519-4510-a161-a80e0e00535e')}
        ref={currenciesModalRef}
        header={t('beneficiaries.changeCurrency')}
        biggerHeader={true}
        withPaddingBottom={false}
        bgColor={AppStylesV2.background_light}
        maxHeight={450}>
        <View
          {...getTestId('View.a0f6a445-a2aa-4313-bc52-4caf5069c0f1')}
          style={{marginHorizontal: 30}}>
          <CurrencyOption
            {...getTestId(
              'CurrencyOption.18f4892b-eadc-4b9a-9d64-c44735132cc7'
            )}
            countryCode={'SA'}
            currency={'SAR'}
            isSelected={fromCurrency === 'SAR'}
            onClick={changeCurrency}
          />
          <CurrencyOption
            {...getTestId(
              'CurrencyOption.f67c4044-2523-445e-b9f1-25c8e844b966'
            )}
            countryCode={
              multiStepContext.values.beneficiaryDetails?.countryCode
            }
            currency={
              multiStepContext.values.beneficiaryDetails?.receiverCurrency
            }
            isSelected={
              fromCurrency ===
              multiStepContext.values.beneficiaryDetails?.receiverCurrency
            }
            onClick={changeCurrency}
          />
        </View>
      </SliderModalV2>
      <RewardsGameInfo
        {...getTestId('RewardsGameInfo.fe16f15a-8791-4c1e-b19a-22a0e81fcdc3')}
        ref={rewardsInfoModal}
      />
    </View>
  );
};

const CurrencyOption = (props: {
  countryCode: string,
  currency: string,
  isSelected: boolean,
  onClick: () => void,
}) => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const onPress = () => {
    props.onClick(props.currency);
  };
  return (
    <TouchableOpacity
      {...getTestId('TouchableOpacity.ed56d9ac-fdf1-4d82-a2df-c6c4dd3ce100')}
      style={[
        style.currencyOptionsContainer,
        props.isSelected && {borderColor: AppStylesV2.secondary_yellow},
      ]}
      onPress={onPress}>
      <Flag
        {...getTestId('Flag.c19e6f33-71b6-4215-99c5-6a824a13cd43')}
        size={24}
        countryIsoCode={props.countryCode}
        type={'flat'}
        style={{marginRight: 5}}
      />
      <View
        {...getTestId('View.cb09dc37-91fa-425c-9c1c-cf2d4c2b7929')}
        style={{marginRight: 75}}>
        <Text
          {...getTestId('Text.79cb6aee-8ca8-4d8b-b666-6d28ac5f9719')}
          size={7}
          style={style.optionsTitle}>
          {props.currency}
        </Text>
      </View>
    </TouchableOpacity>
  );
};
