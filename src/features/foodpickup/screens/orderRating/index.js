// @flow
import getTestId from 'urpay/utils/getTestId';
import React, {useState} from 'react';
import {View} from 'react-native';
import {SliderModalV2} from 'src/components/SliderModalV2/sliderModalV2';
import TextV2 from 'src/components/TextV2';
import ButtonV2 from 'src/components/ButtonV2';
import {AppStylesV2} from 'src/AppV2.style';
import StarRating from 'src/components/NGO/StarRating';
import {useTranslation} from 'react-i18next';
import {Avatar} from 'src/components/Avatar';
import API from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions/setToast';
import {useDispatch} from 'react-redux';
import PillButton from 'src/components/NGO/PillButton';
import {MultiStepFlow} from 'urpay/components';
import LottieView from 'src/components/LottieView';

type OrderRatingProps = {
  handleNewOrderStatus: () => void,
  merchantName: string,
  merchantNameAr: string,
  merchantLogo: string,
  orderId: number,
  isModalOpen?: boolean,
};

export const OrderRating = ({
  handleNewOrderStatus,
  merchantName,
  merchantNameAr,
  merchantLogo,
  orderId,
  isModalOpen,
}: OrderRatingProps) => {
  const {t, i18n} = useTranslation();
  const [selectedRating, setSelectedRating] = useState(0);
  const [linkedReasonsObject, setLinkedReasonsObject] = React.useState({});
  const [rates, setRates] = useState([]);
  const rateModalRef = React.useRef();
  const dispatch = useDispatch();
  const [selectedReasonIds, setSelectedReasonIds] = useState([]);
  const [activeStep, setActiveStep] = React.useState(0);
  const [submitting, setSubmitting] = React.useState(false);
  const [hasRated, setHasRated] = React.useState(false);

  React.useEffect(() => {
    getRateReasons().then();
  }, []);

  React.useEffect(() => {
    if (isModalOpen) {
      open();
    }
  }, [isModalOpen]);

  const open = () => rateModalRef?.current?.open('top');

  const close = () => {
    closeSlider();
    rateModalRef?.current?.close();
  };

  const closeSlider = () => {
    setSelectedRating(0);
    setLinkedReasonsObject({});
    handleNewOrderStatus();
  };

  const closeSuccessModal = () => {
    setHasRated(true);
    setLinkedReasonsObject({});
    setActiveStep(1);
    setTimeout(() => {
      close();
    }, 3000);
  };

  const handleRatingSelect = (rating) => {
    if (!Array.isArray(rates?.body)) {
      return;
    }

    setSelectedRating(rating);
    setSelectedReasonIds([]);
    const rateObject = rates?.body?.find((rate) => rate.weight === rating);
    setLinkedReasonsObject(rateObject || {});
  };

  const getRateReasons = async () => {
    try {
      const response = await API.API_Calls.NGO.getRateReasons();
      if (response?.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      } else {
        setRates(response);
      }
    } catch (e) {
      console.log('error in get rate reasons:', e);
      if (e?.header?.status) {
        dispatch(SetToast(API.getErrorMessage(e?.header?.status), 'danger'));
      } else {
        dispatch(SetToast(API.getErrorMessage(e?.errorCode), 'danger'));
      }
    }
  };

  const isEmpty = (obj) => {
    return Object.keys(obj).length === 0;
  };

  const handleSelectReason = (id) => {
    setSelectedReasonIds((prevSelectedIds) => {
      if (prevSelectedIds.includes(id)) {
        return prevSelectedIds.filter((selectedId) => selectedId !== id);
      } else {
        return [...prevSelectedIds, id];
      }
    });
  };

  const handleSubmit = async () => {
    try {
      setSubmitting(true);
      const rate = await API.API_Calls.NGO.rateOrder({
        orderId: orderId,
        orderRate: selectedRating,
        ratingReasons: selectedReasonIds,
      });
      if (rate.withError === true) {
        dispatch(SetToast(API.getErrorMessage(rate.errorCode), 'danger'));
      } else {
        closeSuccessModal();
      }
    } catch (e) {
      console.log('error in rate order:', e);
      if (e?.header?.status) {
        dispatch(SetToast(API.getErrorMessage(e?.header?.status), 'danger'));
      } else {
        dispatch(SetToast(API.getErrorMessage(e?.errorCode), 'danger'));
      }
      close();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <View {...getTestId('View.a8fa69ef-8d86-4577-a55a-01cb4dbe237c')}>
      {!hasRated ? (
        <View
          {...getTestId('View.f9646647-d507-40ac-b53d-d32b02d31ecc')}
          style={{
            position: 'absolute',
            elevation: 700,
            bottom: 110,
            width: '100%',
            zIndex: 4,
            paddingHorizontal: 16,
          }}>
          <ButtonV2
            {...getTestId('ButtonV2.d1b0c9ce-e9c5-477b-b055-35a661ab02ec')}
            label={t('Rate.Button')}
            action={() => open()}
            type={'secondary'}
            cornerRadius={16}
            fontStyle={{fontSize: 16}}
            size={'large'}
            style={{height: 56, padding: 10}}
          />
        </View>
      ) : null}
      <View {...getTestId('View.f4fcdeeb-3a4c-4eab-b186-0807a2169042')}>
        <SliderModalV2
          {...getTestId('SliderModalV2.3d464443-132c-45e3-845c-47b1ffe5188b')}
          ref={rateModalRef}
          snapPoint={600}
          maxHeight={selectedRating ? 522 : 330}
          onClose={closeSlider}
          footerComponent={() => {
            return (
              <View
                {...getTestId('View.8c3d5ae5-5a7f-4ca9-9f55-fe096edd8cbf')}
                style={{
                  position: 'absolute',
                  elevation: 700,
                  bottom: !isEmpty(linkedReasonsObject) ? 30 : -1000,
                  width: '100%',
                  zIndex: 4,
                  paddingHorizontal: 16,
                }}>
                <ButtonV2
                  {...getTestId(
                    'ButtonV2.1b6017a9-a5ef-4ed1-bc9a-3ae36baeef72'
                  )}
                  label={t('Submit.Button', 'Submit')}
                  action={handleSubmit}
                  type={'primary'}
                  cornerRadius={16}
                  fontStyle={{fontSize: 16}}
                  size={'large'}
                  disabled={submitting}
                  style={{height: 56, padding: 10}}
                />
              </View>
            );
          }}
          style={{backgroundColor: 'rgba(255, 255, 255, 0.95)'}}>
          <MultiStepFlow
            {...getTestId('MultiStepFlow.1c30f7ec-1b28-4ce0-ba8f-c19c88843d0e')}
            activeStep={activeStep}
            keepComponentIndex={[0]}
            slideOnStart={false}
            states={{
              setActiveStep: setActiveStep,
              closeSlider: closeSlider,
            }}>
            <View
              displayName={'OrderRating'}
              {...getTestId('View.f2c71357-53e2-4b21-ad35-a5da153d1f83')}
              style={[
                {
                  paddingHorizontal: 10,
                  justifyContent: 'center',
                  alignItems: 'center',
                },
              ]}>
              <Avatar
                name={merchantLogo}
                type={'img'}
                size={82}
                handleError={true}
                style={{marginBottom: 24, marginTop: 16}}
              />
              <View
                {...getTestId('View.f7fcec53-7aa1-4b7e-a90a-03c1fe49591a')}
                style={{
                  justifyContent: 'center',
                  alignItems: 'center',
                  paddingVertical: 0,
                  marginBottom: 24,
                }}>
                <TextV2
                  {...getTestId('TextV2.bf6191a7-2f7c-444a-b8c5-3db070b5e396')}
                  color={AppStylesV2.content_heading}
                  size={'16'}
                  weight={'400'}
                  style={{textAlign: 'center'}}>
                  {t('FP.RateFOrder.Question', {
                    restName:
                      i18n.language === 'ar' ? merchantNameAr : merchantName,
                  })}
                </TextV2>
              </View>
              <StarRating
                {...getTestId(
                  'StarRating.a254ece6-8bf7-4f14-9729-5fd362ecd1f8'
                )}
                onRatingSelect={handleRatingSelect}
                containerStyle={{marginBottom: 16}}
              />
              {!isEmpty(linkedReasonsObject) ? (
                <View
                  {...getTestId('View.51f2404a-c5d4-4626-ab78-c263d0d6fcce')}
                  style={{
                    flex: 1,
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}>
                  <TextV2
                    {...getTestId(
                      'TextV2.731f8eee-cc14-4986-960d-0cd342a8fd77'
                    )}
                    color={AppStylesV2.content_paragraph}
                    size={'16'}
                    weight={'400'}
                    style={{textAlign: 'center', marginBottom: 20}}>
                    {i18n.language === 'ar'
                      ? linkedReasonsObject.description_ar
                      : linkedReasonsObject.description_en}
                  </TextV2>
                  <View
                    {...getTestId('View.581aa23c-e03c-4f58-bd8b-5e4b1cffe95f')}
                    style={{
                      flex: 1,
                      flexDirection: 'row',
                      flexWrap: 'wrap',
                      justifyContent: 'center',
                      alignItems: 'flex-start',
                    }}>
                    {linkedReasonsObject?.linked_reasons?.map((reason) => (
                      <PillButton
                        {...getTestId(
                          'PillButton.3f525fb4-4251-4405-a4c3-2113fa5a20d3'
                        )}
                        key={reason.id}
                        id={reason.id}
                        title={
                          i18n.language === 'ar'
                            ? reason.reason_des_ar
                            : reason.reason_des_en
                        }
                        onSelect={handleSelectReason}
                        isSelected={selectedReasonIds.includes(reason.id)}
                      />
                    ))}
                  </View>
                </View>
              ) : null}
            </View>
            <View
              {...getTestId('View.1d88b4ec-51b7-495b-baf2-8b53e9fb3e33')}
              style={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
                paddingTop: 50,
              }}>
              <LottieView
                {...getTestId(
                  'LottieView.7fe814b6-47d3-4bd7-a47b-f81a0498a8ab'
                )}
                name="SuccessAnimation"
                style={{
                  height: 180,
                  width: 180,
                }}
              />
              <View
                {...getTestId('View.8d0e449c-379c-454e-9988-ce7e19ed19ed')}
                style={{
                  flex: 1,
                  justifyContent: 'center',
                  alignItems: 'center',
                  paddingHorizontal: 20,
                }}>
                <TextV2
                  {...getTestId('TextV2.e1bcc408-f7ee-4156-a90c-e3a8263d975e')}
                  style={{marginTop: 20, marginBottom: 8}}
                  size={'20'}
                  weight={'510'}
                  color={AppStylesV2.content_heading}>
                  {t('FPRateSuccessMsg.Title')}
                </TextV2>
                <TextV2
                  {...getTestId('TextV2.c398cb0b-9f7b-4b6b-8ffd-9147f08ce4d0')}
                  style={{
                    marginBottom: 20,
                    justifyContent: 'center',
                    textAlign: 'center',
                  }}
                  size={'14'}
                  weight={'400'}
                  color={AppStylesV2.content_paragraph}>
                  {t('FPRateSuccessMsg.Des')}
                </TextV2>
              </View>
            </View>
          </MultiStepFlow>
        </SliderModalV2>
      </View>
    </View>
  );
};

export default OrderRating;
