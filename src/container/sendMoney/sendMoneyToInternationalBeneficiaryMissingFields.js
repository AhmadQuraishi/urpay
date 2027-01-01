// @flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {DeviceEventEmitter, View} from 'react-native';
import {useDispatch} from 'react-redux';
import {useTranslation} from 'react-i18next';

import {MultiStepFlow} from '../../components/MultiStepFlow/multiStepFlow';
import Button from '../../components/ButtonV2';
import {
  SliderModalTitle,
  SliderModalV2,
} from '../../components/SliderModalV2/sliderModalV2';
import Text from '../../components/Text';
import {SuccessNewContainer} from '../../components/SuccessNewContainer';
import {SendMoneyToInternationalBeneficiaryMissingFieldsForm} from './sendMoneyToInternationalBeneficiaryMissingFieldsForm';

import {Util} from 'urpay/utils';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  beneficiaryId: string,
  refreshBeneficiaries: () => void,
  initialStep: number,
};

const SendMoneyToInternationalBeneficiaryMissingFields = (
  props: Props,
  ref
): React.Node => {
  const {AppStylesV2} = useTheme();
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const [isEnabled, setIsEnabled] = React.useState(false);
  const [beneficiaryDetails, setBeneficiaryDetails] = React.useState(null);
  const [isSubmitting, setIsSubmitting] = React.useState(true);
  const [details, setDetails] = React.useState<{
    nickName: string,
    fullName: string,
    iban: string,
    bankName: string,
    bankCode: string,
    status: string,
    relationship: string,
    type: string,
  }>(null);
  const modalRef = React.useRef();
  const screenHeight = Util.Functions.GetDeviceDimensions().height;
  const [activeStep, setActiveStep] = React.useState(props.initialStep);
  const [beneficiaryId, setBeneficiaryId] = React.useState(null);

  React.useEffect(() => {
    if (props.initialStep === 0) {
      const eventListener = DeviceEventEmitter.addListener(
        Util.Constants.EVENTS_LIST.BENEFICIARY_MISSING_INFO,
        (data) => {
          setBeneficiaryId(data);
          open();
        }
      );
      return () => {
        eventListener.remove();
      };
    }
  }, []);

  const open = () => {
    modalRef.current.open('top');
  };
  const close = () => {
    setBeneficiaryId(null);
    props?.refreshBeneficiaries?.();

    modalRef.current.close();
  };

  //Access component open and close from the parent without any event
  React.useImperativeHandle(ref, () => ({
    close: close,
    open: open,
  }));

  const openForm = () => {
    setActiveStep(1);
  };
  const handleBack = () => {
    setActiveStep(0);
  };
  return (
    <>
      <SliderModalV2
        {...getTestId('SliderModalV2.6eed80e7-22e7-4832-a1fd-7c18a1d8c7d2')}
        ref={modalRef}
        //onClose={close}
        snapPoint={600}
        style={{backgroundColor: AppStylesV2.background_light}}
        biggerHeader={true}>
        {activeStep === 1 && (
          <>
            <SliderModalTitle
              {...getTestId(
                'SliderModalTitle.dd83f79c-9f60-4255-a986-57e0ac8f4e0c'
              )}
              title={t('beneficiaries.createBeneficiary')}
              icon={{
                onPress: handleBack,
                size: 15,
                color: AppStylesV2.secondary_yellow,
                name: 'Back',
              }}
            />
            <View
              {...getTestId('View.8b219237-1588-4de7-b78d-db9dea43d82f')}
              style={{marginVertical: 10}}>
              <Text
                {...getTestId('Text.d2297a75-f241-4bd4-b21b-f21b3913013c')}
                size={8}
                style={{textAlign: 'center'}}
                color={AppStylesV2.content_paragraph}>
                {t('beneficiaries.moreInfoMsg')}
              </Text>
            </View>
          </>
        )}
        <MultiStepFlow
          {...getTestId('MultiStepFlow.14c43ad6-f275-4bc8-ae2e-4eada12bd18d')}
          activeStep={activeStep}
          states={{
            activeStep: activeStep,
            beneficiaryId: props.beneficiaryId || beneficiaryId,
            close: close,
            //refreshBeneficiaries: props.refreshBeneficiaries,
          }}>
          <View
            displayName={'SendMoneyToInternationalBeneficiarySuccess'}
            {...getTestId('View.c0339dac-de37-49fc-81f0-993ee82b1a14')}
            style={{
              alignItems: 'center',
              justifyContent: 'space-between',
              height: screenHeight - screenHeight / 5,
              paddingHorizontal: 15,
            }}>
            <View
              {...getTestId('View.c14c031f-3204-4865-90f9-09cbd001a3a4')}
              style={{width: '100%', paddingTop: 100}}>
              <SuccessNewContainer
                {...getTestId(
                  'SuccessNewContainer.3160f10a-a5d4-495d-988f-f683faf6484b'
                )}
                title={t('beneficiaries.infoRequired')}
                message={t('beneficiaries.infoRequiredMsg')}
                iconName={'Alert2'}
                iconSize={{width: 87, height: 87}}
                iconFill={AppStylesV2.background_negative}
              />
            </View>
            <Button
              label={t('beneficiaries.provideDetails')}
              action={openForm}
              shape={'round'}
              type={'primary'}
              style={{alignSelf: 'center', marginHorizontal: 100}}
            />
          </View>
          <SendMoneyToInternationalBeneficiaryMissingFieldsForm
            {...getTestId(
              'SendMoneyToInternationalBeneficiaryMissingFieldsForm.f97832ae-a5b5-46f7-9f8e-8bca3faff077'
            )}
          />
        </MultiStepFlow>
      </SliderModalV2>
    </>
  );
};
export default React.forwardRef(
  SendMoneyToInternationalBeneficiaryMissingFields
);
