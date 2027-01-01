import getTestId from 'urpay/utils/getTestId';
import React, {useContext, useMemo} from 'react';
import {ScrollView, View} from 'react-native';
import {AppHeader} from '../../../components/AppHeaderV2';
import {MultiStepFlowContext} from '../../../components/MultiStepFlow/multiStepFlow';
import {useTranslation} from 'react-i18next';
import {CircleIconView} from '../../../components/CircleIconView';
import {Util} from 'urpay/utils';
import Text from '../../../components/TextV2';
import Button from '../../../components/ButtonV2';
import {SendMoneyToLocalBeneficiary} from './SendMoneyToLocalBeneficiary.types';
import {SummeryPageWrapper} from '../../../components/summaryWrapper';
import LabelValueColumn from '../../../components/LabelValueV2/LabelValueColumn';
import {usePreloadAd} from 'src/features/Advertisements/hooks/useAdController';
import {InfoCard} from 'src/components/InfoCard';
import CardV2 from 'src/components/CardV2';
import {ModalRoutes} from 'src/routes/RoutesList';
import {useTheme} from 'src/Theme/useTheme';
import {ARB_BANK_NAME} from 'src/container/transfer/utils/constants';

const Confirmation = (props) => {

  const {AppStylesV2} = useTheme();
  const multiStepContext: SendMoneyToLocalBeneficiary =
    useContext(MultiStepFlowContext);
  const {t} = useTranslation();
  const prevStep = () => {
    multiStepContext.setState((prev) => {
      return {
        ...prev,
        activeStep: prev.activeStep - 1,
      };
    });
  };
  usePreloadAd(ModalRoutes.TRANSFERS.SEND_MONEY_LOCAL_PROCESS);
  const purposeOfTransferEditHandler = (type) => {
    multiStepContext.setState((prev) => {
      return {
        ...prev,
        editNote: type === 'notes',
        activeStep: prev.activeStep - 1,
      };
    });
  };

  const nextStep = () => {
    multiStepContext.setState((prev) => {
      return {
        ...prev,
        activeStep: prev.activeStep + 1,
      };
    });
  };
  const isArb = useMemo(() => multiStepContext.state.selectedContact?.bank?.bankCode === ARB_BANK_NAME, [multiStepContext.state.selectedContact?.bank?.bankCode]);
  const [integerPart, fractionalPart] = Util.Functions.MoneyFormat(multiStepContext?.state.total).split('.');

  return (
    <View
      {...getTestId('View.0f576593-f01c-45bc-88c5-8d6b08ac1c47')}
      style={{height: '100%'}}>
      <SummeryPageWrapper
        {...getTestId(
          'SummeryPageWrapper.9d371036-5440-46bf-832b-b094a34016c0',
        )}
        isScrollable={true}>
        <View {...getTestId('View.29a80c65-8ef8-46f1-bbfa-39960ef02db5')}>
          <AppHeader
            type='ACTION'
            bgColor={'transparent'}
            statusBarStyle={'light-content'}
            headerText={props.headerText ?? t('Confirmation.Header')}
            headerColor={AppStylesV2.content_inverted}
            leftIcon={{
              icon: 'ArrowLeft',
              iconBgColor: AppStylesV2.background_light_10,
              fill: AppStylesV2.content_inverted,
              action: prevStep,
            }}
          />
          <View
            {...getTestId('View.985ea4ef-5677-472e-88c7-7100974caeb3')}
            style={{
              marginTop: 24,
              flexDirection: 'row',
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <CircleIconView
              {...getTestId(
                'CircleIconView.b9e51cea-8b0c-4aab-bcf0-4927fe09eb41',
              )}
              type={'text'}
              icon={{color: AppStylesV2.content_inverted}}
              size={42}
              bg={Util.Functions.GetNameBgColor(
                multiStepContext.state.selectedContact.accountHolderName,
              )}
              label={multiStepContext.state.selectedContact.accountHolderName}
              withShadow={false}
            />
            <View
              {...getTestId('View.3c98af45-0b8c-4b86-af08-dc49f8aa4f8b')}
              style={{marginStart: 8}}>
              <Text
                {...getTestId('Text.139758b0-0850-45d7-8aee-195235489422')}
                align={'left'}
                weight={'bold'}
                size={'24'}
                color={AppStylesV2.content_inverted}>
                {multiStepContext.state.selectedContact.accountHolderName}
              </Text>
            </View>
          </View>
          <View
            {...getTestId('View.453929de-3d97-4661-a3db-f92e2590c586')}
            style={{
              marginTop: 16,
              paddingHorizontal: 16,
              width: '100%',
            }}>
            <View
              {...getTestId('View.e1e1487d-4ea3-48c0-9f08-b09b5ec905e8')}
              style={{
                borderTopWidth: 1,
                borderTopColor: AppStylesV2.background_light_20,
              }}
            />
          </View>
          <Text
            {...getTestId('Text.e8339818-26aa-499b-b8d5-4814418fe6ab')}
            align={'center'}
            weight={'bold'}
            size={'12'}
            color={AppStylesV2.content_inverted}
            style={{
              marginTop: 16,
              alignItems: 'center',
            }}>
            {t('Confirmation.Title')}
          </Text>
          <View
            {...getTestId('View.4ee10a30-ef61-4103-bcde-884329524c03')}
            style={{
              marginTop: 8,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <View
              {...getTestId('View.e6564b52-5dbb-463a-aa80-5baa0d72fa35')}
              style={{
                flexDirection: 'row',
                alignItems: 'baseline',
              }}>
              <Text
                {...getTestId('Text.ec5eb2c6-f739-490f-9c93-9be3e2f28fd2')}
                align={'left'}
                weight={'bold'}
                size={'46'}
                color={AppStylesV2.content_inverted}
                style={{}}>
                {integerPart}
                <Text
                  {...getTestId('Text.4aca833f-cb0a-4c73-883a-62716f3761bf')}
                  align={'left'}
                  weight={'bold'}
                  size={'24'}
                  color={AppStylesV2.content_inverted}>
                  {`.${fractionalPart} ${
                    multiStepContext.state.txnCurrency === 'SAR'
                      ? t('general.sar')
                      : multiStepContext.state.txnCurrency
                  }`}
                </Text>
              </Text>
            </View>
          </View>
        </View>
        <ScrollView
          style={{
            marginVertical: 16,
            marginHorizontal: 16,
          }}
          {...getTestId('ScrollView.f152113c-a65a-4ba5-a9bd-5842f3576a18')}
        >
          <InfoCard
            {...getTestId('InfoCard.f82105b3-8292-4a47-b90b-6db09612bf0e')}
            containerStyle={{marginBottom: 16}}
            message={isArb ? t('IntTransfer.Days.Hint2') : t('IntTransfer.Days.Hint1')}
            iconName={isArb ? 'flash-arb' : 'money-pending'}
            withIcon={true}
          />
          <CardV2
            {...getTestId('CardV2.f82105b3-8292-4a47-b90b-6db09612bf0d')}
            style={{marginBottom: 10}}
          >
            <LabelValueColumn
              {...getTestId(
                'LabelValueColumn.28b2acb1-eecc-4740-b1aa-341f164e4c3c',
              )}
              data={[
                {
                  label: t('LocalTransfer.Confirmation.Label1'),
                  value: Util.Constants.PURPOSE_OF_TRANSFER.find(
                    (item) =>
                      item.value === multiStepContext.state.selectedPurpose,
                  ).label,
                  rightBtn: {
                    label: t('Edit.Button'),
                    icon: 'Edit',
                    action: purposeOfTransferEditHandler.bind(this, 'purpose'),
                  },
                },
                {
                  label: 'line',
                  value: '',
                },
                {
                  label: t('Confirmation.Label2'),
                  value: multiStepContext.state.additionalNotes ?? '-',
                  rightBtn: {
                    label: t('Edit.Button'),
                    icon: 'Edit',
                    action: purposeOfTransferEditHandler.bind(this, 'notes'),
                  },
                },
                {
                  label: 'line',
                  value: '',
                },
                {
                  label: t('LocalTransfer.Confirmation.Label3'),
                  value: multiStepContext.state.selectedContact.bankName,
                },
                {
                  label: 'line',
                  value: '',
                },
                {
                  label: t('LocalTransfer.Confirmation.Label4'),
                  value: multiStepContext.state.selectedContact.iban,
                },
                {
                  label: 'line',
                  value: '',
                },
                {
                  label: t('LocalTransfer.Confirmation.Label12'),
                  value: Util.Functions.MoneyFormat(multiStepContext.state.includeFees
                    ? multiStepContext.state.amount -
                    (multiStepContext.state.feeAmt +
                      multiStepContext.state.vatAmt)
                    : multiStepContext.state.amount),
                  type: 'amount',
                  currency: multiStepContext.state.txnCurrency === 'SAR'
                    ? t('general.sar')
                    : multiStepContext.state.txnCurrency,
                },
                {
                  label: 'line',
                  value: '',
                },
                {
                  label: t('LocalTransfer.Confirmation.Label5'),
                  value: `${Util.Functions.MoneyFormat(multiStepContext.state.feeAmt)}`,
                  currency: multiStepContext.state.txnCurrency === 'SAR'
                    ? t('general.sar')
                    : multiStepContext.state.txnCurrency,
                  type: 'amount',
                },
                {
                  label: 'line',
                  value: '',
                },
                {
                  label: t('LocalTransfer.Confirmation.Label6'),
                  value: `${Util.Functions.MoneyFormat(multiStepContext.state.vatAmt)}`,
                  currency: multiStepContext.state.txnCurrency === 'SAR'
                    ? t('general.sar')
                    : multiStepContext.state.txnCurrency,
                  type: 'amount',
                },
              ]}
            />
          </CardV2>
          <Button
            label={t('Confirmation.Button')}
            action={nextStep}
            containerStyle={{marginVertical: 16}}
          />
        </ScrollView>
      </SummeryPageWrapper>
    </View>
  );
};

export default Confirmation;
