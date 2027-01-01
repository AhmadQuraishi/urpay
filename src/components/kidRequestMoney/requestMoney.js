// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useRef, useState} from 'react';
import {MultiStepFlow} from '../MultiStepFlow/multiStepFlow';
import {SliderModalTitle, SliderModalV2} from '../SliderModalV2/sliderModalV2';
import {View} from 'react-native';
import Text from '../Text';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
import {Loader} from '../Loader';
import {RequestMoneyEnterAmount} from './requestMoneyEnterAmount';
import {RequestMoneyConfirmation} from './requestMoneyConfirmation';
import Button from '../ButtonV2';
import {RequestMoneyResult} from './requestMoneyResult';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  initialStep?: number,
  refresh?: () => {},
  onClose: () => {},
};

export const RequestMoney: * = React.memo(
  React.forwardRef(({initialStep = 0, ...props}: Props, ref): * => {
    const {AppStylesV2} = useTheme();
    const modalRef = React.useRef();
    const dispatch = useDispatch();
    const {t} = useTranslation();
    const isSucceded = React.useRef(false);
    const [activeStep, setActiveStep] = React.useState(initialStep);
    const [contextData, setContextData]: any = useState({
      amount: null,
      total: null,
    });
    const stepRefs = [useRef(), useRef()];

    //Access component open and close from the parent without any event;
    React.useImperativeHandle(ref, () => ({
      close: close,
      open: open,
    }));

    const updateContextData = (newInfo) => {
      setContextData({...contextData, ...newInfo});
    };

    const open = () => {
      modalRef.current.open('top');
    };

    const onClose = () => {
      setContextData({
        amount: null,
      });

      setActiveStep(initialStep);
      if (isSucceded.current === true) {
        if (typeof props.refresh === 'function') {
          props.refresh();
        }
      }
      if (typeof props.onClose === 'function') {
        props.onClose();
      }
    };

    const close = () => {
      if (typeof props.refresh === 'function') {
        props.refresh();
      }
      modalRef.current.close();
    };

    const setStep = (step: number): void => {
      setActiveStep(step);
      try {
        ref.current.scrollTop();
      } catch (e) {}
    };

    const getHeaderTitle = () => {
      switch (activeStep) {
        case 0:
          return t('kidDashboard.requestMoney.enterAmount');
          break;
        case 1:
          return t('sendMoney.confirmation');
          break;
        default:
          return '';
          break;
      }
    };

    const getHeaderMessage = () => {
      switch (activeStep) {
        case 0:
          return t('kidDashboard.requestMoney.enterAmountDesc');
        case 1:
          return t('kidDashboard.requestMoney.confirmationDesc');
        default:
          return '';
      }
    };

    const handleBack = () => {
      if (activeStep === 0) {
        close();
      } else {
        setActiveStep(activeStep - 1);
      }
    };

    const footerButton = () => {
      return (
        <View
          {...getTestId('View.135ac5f3-219e-4148-8752-1fe6bcb1c345')}
          style={{
            paddingBottom: 20,
            paddingHorizontal: AppStylesV2.page_padding,
          }}>
          <Button
            type={'primary'}
            disabled={activeStep == 0 && !Number.parseFloat(contextData.amount)}
            label={
              activeStep == 0
                ? t('splitBill.next')
                : activeStep == 1
                  ? t('general.confirm')
                  : t('general.done')
            }
            style={{marginBottom: 20}}
            action={() => {
              if (activeStep == 2) {
                close();
                return;
              }
              stepRefs[activeStep].current.nextStep();
            }}
          />
        </View>
      );
    };

    const showBackOption = () => {
      if (activeStep === 2) {
        return false;
      }
      return true;
    };

    return (
      <>
        <SliderModalV2
          {...getTestId('SliderModalV2.e93b83a5-76af-4950-9c36-962736c67e2d')}
          ref={modalRef}
          snapPoint={600}
          onOpened={() => {}}
          onClose={onClose}
          biggerHeader={true}
          avoidKeyboard={true}
          footerComponent={footerButton}
          style={{
            backgroundColor: AppStylesV2.background_light,
          }}
          withBack={true}
          backAction={handleBack}>
          <SliderModalTitle
            {...getTestId(
              'SliderModalTitle.9273b251-8d58-4b48-8e69-794a4716995f'
            )}
            title={getHeaderTitle()}
            icon={
              showBackOption()
                ? {
                    onPress: handleBack,
                    size: 15,
                    color: AppStylesV2.secondary_yellow,
                    name: 'Back',
                  }
                : null
            }
          />

          {activeStep != 4 ? (
            <View
              {...getTestId('View.bf8575f8-0275-4d12-bdaa-adf73c785530')}
              style={{
                marginHorizontal: 40,
                marginVertical: 20,
                marginBottom: activeStep == 0 ? 20 : 100,
              }}>
              <Text
                {...getTestId('Text.1fea63b7-d2d3-4fc1-9c0d-673f22139114')}
                size={8}
                style={{textAlign: 'center'}}
                color={AppStylesV2.content_paragraph}>
                {getHeaderMessage()}
              </Text>
            </View>
          ) : null}

          <MultiStepFlow
            {...getTestId('MultiStepFlow.5e486ed6-f205-4db2-a2eb-2b3476033bc2')}
            unmountComp={false}
            keepComponentIndex={[0]}
            activeStep={activeStep}
            states={{
              setActiveStep: setStep,
              close: close,
              setContextData: updateContextData,
              contextData,
              isSucceded,
            }}>
            <RequestMoneyEnterAmount
              {...getTestId(
                'RequestMoneyEnterAmount.f35cdf0a-d0e5-4ecc-9784-a649b585dc33'
              )}
              ref={stepRefs[0]}
            />

            <RequestMoneyConfirmation
              {...getTestId(
                'RequestMoneyConfirmation.f46d75a7-8c2d-4a9a-ae8d-59988df15c10'
              )}
              ref={stepRefs[1]}
            />

            <RequestMoneyResult
              {...getTestId(
                'RequestMoneyResult.a049bd1c-439a-478f-8616-135a69284567'
              )}
            />
          </MultiStepFlow>
        </SliderModalV2>
        <Loader
          {...getTestId('Loader.71bdee6e-1d0d-4818-86b3-5d2fd99b281f')}
          visible={false}
        />
      </>
    );
  }),
  () => true
);
