// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {TouchableOpacity, View} from 'react-native';
import styles from './sendMoney.style';
import Icon from '../../components/Icons';
import Text from '../../components/Text';
import {useTranslation} from 'react-i18next';
import {MultiStepFlow} from '../../components/MultiStepFlow/multiStepFlow';
import {Util} from 'urpay/utils';
import {SendMoneyToLocalBeneficiaryCreateNewStep1} from './SendMoneyToLocalBeneficiaryCreateNewStep1';
import {SendMoneyToLocalBeneficiaryCreateNewConfirmation} from './sendMoneyToLocalBeneficiaryCreateNewConfirm';
import {PageSpace} from '../../components/PageSpace/pageSpace';
import {SendMoneyToLocalBeneficiaryCreateNewOTP} from './sendMoneyToLocalBeneficiaryCreateNewOTP';
import {SliderModalV2} from '../../components/SliderModalV2/sliderModalV2';
import {SendMoneyToBeneficiaryIVR} from './sendMoneyToBeneficiaryIVR';
import {SendMoneyToBeneficiaryIVR_Result} from './sendMoneyToBeneficiaryIVR_Result';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

type Props = {
  onRefresh: () => void,
  listRef: {current: any},
};
export type SendMoneyToLocalBeneficiaryCreateNewNewContextType = {
  values: {details: Object[], dataToSend: Object, txnId?: string},
  listViewRef: {current: any},
  setFormValues(data: any): void,
  setActiveStep(step: number): void,
};

export const SendMoneyToLocalBeneficiaryCreateNew = (
  props: Props
): React.Node => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const {t} = useTranslation();
  const [activeStep, setActiveStep] = React.useState(0);
  const [isFormOpen, setIsFormOpen] = React.useState(false);
  const [containerWidth, setContainerWidth] = React.useState<number>(0);
  const [values, setValues] = React.useState<any>({});
  const modelRef = React.useRef();

  const setFormValues = (newValues: Object) => {
    setValues({...values, ...newValues});
  };

  const setStep = (step: number) => {
    /*check if the user reached to result page and closed the form which
      means beneficiary creation finished and we have to get the list of beneficiaries again*/
    if (step === 2 && typeof props.onRefresh === 'function') {
      props.onRefresh();
    }
    setActiveStep(step);
  };

  const closeCreateAndUpdate = () => {
    props.onRefresh();
  };

  const onContentSizeReady = ({nativeEvent}) => {
    setContainerWidth(nativeEvent?.layout.width);
  };

  const onSuccess = () => {
    modelRef.current.close();
  };

  return (
    <>
      <TouchableOpacity
        {...getTestId('TouchableOpacity.30a1703d-13da-4cb3-aae5-7b754fc9f019')}
        onPress={() => {
          setActiveStep(0);
          modelRef.current.open('top');
        }}
        hitSlop={{top: 15, left: 15, bottom: 15, right: 15}}
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          borderBottomColor: AppStylesV2.border_default,
          borderBottomWidth: 1,
          paddingBottom: 20,
          paddingHorizontal: 15,
          width: '100%',
        }}>
        <Icon
          {...getTestId('Icon.2c27aefe-670f-4c03-b662-867ebcda8c3c')}
          name={'AddCircle'}
          width={28}
          height={28}
          style={{marginRight: 5}}
          fill={AppStylesV2.secondary_yellow}
        />
        <Text
          {...getTestId('Text.7d7bfcdf-d73e-4452-ac26-115aee3f0c56')}
          size={6}
          weight={'regular'}
          style={{
            color: AppStylesV2.secondary_yellow,
          }}>
          {t('beneficiaries.createBeneficiary')}
        </Text>
      </TouchableOpacity>
      <SliderModalV2
        {...getTestId('SliderModalV2.1a9fde89-4075-4f83-9069-dfdb6f584920')}
        ref={modelRef}
        onClose={closeCreateAndUpdate}
        snapPoint={600}
        biggerHeader={true}
        style={{backgroundColor: AppStylesV2.background_light}}
        withBack={true}>
        <View
          {...getTestId('View.5f2e2868-8eb4-4f47-88fe-8b39a3811a2f')}
          style={[style.addBeneficiaryCard]}>
          <View
            {...getTestId('View.aaf089e8-40c2-4326-9fa2-181422b6ba13')}
            style={{
              width: '100%',
              alignItems: 'flex-start',
              justifyContent: 'center',
            }}
            onLayout={onContentSizeReady}>
            <MultiStepFlow
              {...getTestId(
                'MultiStepFlow.50a0778a-40d8-434c-85c0-5769dd1d6996'
              )}
              activeStep={activeStep}
              states={{
                values: values,
                setFormValues: setFormValues,
                setActiveStep: setStep,
                // TODO: fix this after local revamp
                close: onSuccess,
                type: 'LOCAL',
                onSuccess: onSuccess,
              }}
              mainWidth={containerWidth}>
              <SendMoneyToLocalBeneficiaryCreateNewStep1
                {...getTestId(
                  'SendMoneyToLocalBeneficiaryCreateNewStep1.9e2843e0-ad7e-4eac-86c1-1dce3d65ec63'
                )}
              />
              <SendMoneyToLocalBeneficiaryCreateNewConfirmation
                {...getTestId(
                  'SendMoneyToLocalBeneficiaryCreateNewConfirmation.fadfb548-8bc9-4d78-b86e-5e3b3b2db128'
                )}
              />
              <SendMoneyToLocalBeneficiaryCreateNewOTP
                {...getTestId(
                  'SendMoneyToLocalBeneficiaryCreateNewOTP.72fe1ec5-360b-46c9-a8b4-855dcee5f23d'
                )}
              />
              <SendMoneyToBeneficiaryIVR
                {...getTestId(
                  'SendMoneyToBeneficiaryIVR.bb029672-64a7-4e98-a309-2125d8fef479'
                )}
              />
              <SendMoneyToBeneficiaryIVR_Result
                {...getTestId(
                  'SendMoneyToBeneficiaryIVR_Result.17c2ab7e-7d25-4033-b9b9-b387d9a3dfb8'
                )}
              />
            </MultiStepFlow>
          </View>
        </View>
        <PageSpace
          {...getTestId('PageSpace.9bba4c7b-135a-43a0-94d7-fe37fede6da4')}
        />
      </SliderModalV2>
    </>
  );
};
