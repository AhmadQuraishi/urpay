//@flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {View} from 'react-native';
import {
  SliderModalV2,
  SliderModalTitle,
} from '../../components/SliderModalV2/sliderModalV2';
import {
  MultiStepFlow,
  MultiStepFlowContext,
} from '../../components/MultiStepFlow/multiStepFlow';
import type {
  FamilyMemberType,
  GetFamilyRequestItemType,
} from '../../api/family.types';
import {useDispatch, useSelector} from 'react-redux';
import API from '../../api';
import {SetToast} from 'urpay/redux/redux.actions';
import {Form} from '../../components/Form';
import {Util} from 'urpay/utils';
import {Field} from 'formik';
import {SelectInput} from '../../components/inputFields/SelectInput';
import style from '../../components/Pages.KYC/style';
import InputField from '../../components/inputFields/TextInputField';
import Switcher from '../../components/inputFields/Switcher';
import Text from '../../components/Text';
import Button from '../../components/ButtonV2';

import {useTranslation} from 'react-i18next';
import PageContainer from '../../components/PageContainer';
import {PageSpace} from '../../components/PageSpace/pageSpace';
import {SuccessNewContainer} from '../../components/SuccessNewContainer';
import type {DirectTopUPSliderContext} from './directTopUPSlider';
import {
  getUserIsPoliticallyRelated,
  getUserPoiNumber,
} from 'urpay/redux/redux.selectors';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  getCurrentRequest: () => FamilyMemberType,
  refreshAction: () => void,
};

type ApproveSliderContext = {
  activeStep: number,
  activeStepSetter: (num: number) => void,
  getCurrentBirthDayFun: () => () => void,
  setCurrentKidId: (id: string) => void,
  getCurrentKidId: () => string,
  setCurrentKycInfFun: () => () => void,
  setCurrentBirthDayFun: (newGet: GetFamilyRequestItemType) => void,
  getCurrentRequest: () => GetFamilyRequestItemType,
  setCurrentRequireUpdate: (status: boolean) => void,
};
export const ApproveSlider = React.forwardRef((props: Props, ref) => {
  const {AppStylesV2} = useTheme();
  const [activeStep, setActiveStep] = React.useState<number>(0);
  const {t} = useTranslation();
  const kycInfFunc = React.useRef();
  const currentKidId = React.useRef(props?.getCurrentRequest()?.consumerId);
  const currentBirthDayFun = React.useRef(null);
  const requireUpdate = React.useRef(false);
  const setCurrentKidId = (id: string) => {
    currentKidId.current = id;
  };

  const getCurrentKidId = () => {
    return currentKidId.current;
  };

  const setCurrentBirthDayFun = (newFunc: () => void) => {
    currentBirthDayFun.current = newFunc;
  };

  const getCurrentBirthDayFun = () => {
    return currentBirthDayFun.current();
  };

  const setCurrentKycInfFun = (newFunc: () => void) => {
    kycInfFunc.current = newFunc;
  };
  const activeStepSetter = (num: number) => {
    return setActiveStep(num);
  };
  const getCurrentKYCInfFun = () => {
    return kycInfFunc.current();
  };

  const setCurrentRequireUpdate = (status: boolean = false) => {
    requireUpdate.current = status;
  };

  const onClose = () => {
    if (requireUpdate.current) {
      props.refreshAction(true);
      requireUpdate.current = false;
    }

    setActiveStep(0);
  };

  return (
    <View {...getTestId('View.a844c09d-354e-42da-a77a-6bc19c1c5caa')}>
      <SliderModalV2
        {...getTestId('SliderModalV2.934e6d08-b9a3-4e93-a24a-2a69ac063f00')}
        ref={ref}
        bgColor={AppStylesV2.background_light}
        alwaysRendered={false}
        onClose={onClose}
        footerComponent={() => (
          <SliderFooter
            {...getTestId('SliderFooter.cac2c15b-1698-457f-87b5-011ffc0d7af6')}
            updateFamilyRequest={getCurrentBirthDayFun}
            updateKyc={getCurrentKYCInfFun}
            activeStep={activeStep}
            closeResult={() => ref.current.close()}
          />
        )}>
        <MultiStepFlow
          {...getTestId('MultiStepFlow.c31d13cd-a742-4ac6-af92-466badb529a7')}
          activeStep={activeStep}
          states={{
            getCurrentKidId: getCurrentKidId,
            setCurrentBirthDayFun: setCurrentBirthDayFun,
            getCurrentBirthDayFun: getCurrentBirthDayFun,
            setCurrentKidId: setCurrentKidId,
            setCurrentKycInfFun: setCurrentKycInfFun,
            activeStepSetter: activeStepSetter,
            getCurrentRequest: props.getCurrentRequest,
            setCurrentRequireUpdate: setCurrentRequireUpdate,
          }}>
          <EnterKYCUpdate
            {...getTestId(
              'EnterKYCUpdate.bef88b63-8188-4d7f-82ea-07cbb5dc7946'
            )}
          />
          <Result
            {...getTestId('Result.c8926deb-6031-45ab-b785-d20c07b4fb9e')}
          />
        </MultiStepFlow>
      </SliderModalV2>
    </View>
  );
});
const Result = (props) => {
  const {AppStylesV2} = useTheme();
  const {t, i18n} = useTranslation();
  const directTopUPSliderContext: DirectTopUPSliderContext =
    React.useContext(MultiStepFlowContext);
  const returnedMessage = () => {
    return t('family.messages.updateKYC');
  };
  return (
    <PageContainer
      {...getTestId('PageContainer.d1792c74-300e-4609-a3a9-47a58939724c')}
      bgColor={AppStylesV2.background_light}
      style={{justifyContent: 'center', alignItems: 'center', flex: 1}}>
      <SuccessNewContainer
        {...getTestId(
          'SuccessNewContainer.6b3b916d-bc52-4f59-a0fd-2155da68271b'
        )}
        message={returnedMessage()}
        title={t('family.thankYou')}>
        <PageSpace
          {...getTestId('PageSpace.5e7a91d0-882f-42e3-ac73-ad3ad33c0b0d')}
        />
      </SuccessNewContainer>
    </PageContainer>
  );
};
type EnterKYCUpdateTypes = {};

const EnterKYCUpdate = (props: EnterKYCUpdateTypes) => {
  const {AppStylesV2} = useTheme();
  const {t, i18n} = useTranslation();
  const MultiStepContext =
    React.useContext<ApproveSliderContext>(MultiStepFlowContext);
  const dispatch = useDispatch();

  const isPoliticallyRelated = useSelector(getUserIsPoliticallyRelated);

  const onSubmit = async (values, actions) => {
    try {
      const response = await API.API_Calls.Family.updateFamilyMemberKYC({
        incomeRange: values.incomeRange,
        basicIncomeSource: values.basicIncomeSource,
        employmentStatus: values.employmentStatus,
        familyMemberConsumerId: MultiStepContext.getCurrentKidId(),
        isPoliticallyRelated: values.isPolitically === 'true',
      });

      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      } else {
        dispatch(SetToast(t('KYC.messages.1'), 'success'));
        MultiStepContext.setCurrentRequireUpdate(true);
        MultiStepContext.activeStepSetter(1);
      }
    } catch (e) {
      console.error(e);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));

      return;
    }
  };

  return (
    <PageContainer
      {...getTestId('PageContainer.19fec12a-e9cc-4d0e-9fb5-00bd6adb8d6e')}
      bgColor={AppStylesV2.background_light}>
      <SliderModalTitle
        {...getTestId('SliderModalTitle.d475ed28-352e-4d4e-b182-0b2ffcdafc04')}
        title={t('family.updateKycHeader')}
        subTitle={t('family.messages.updateKycMessage')}
      />
      <PageSpace
        {...getTestId('PageSpace.4e396267-2de2-451a-a39f-2e57ee866715')}
        size={AppStylesV2.page_padding * 3}
      />
      <Form
        {...getTestId('Form.9de01ffb-810a-4367-b937-941f72df9ca3')}
        initialValues={{
          incomeRange: MultiStepContext.getCurrentRequest().incomeRange || '',
          basicIncomeSource: 'SALARY',
          employmentStatus: 'Student',
          isPolitically: isPoliticallyRelated === true ? 'true' : 'false',
        }}
        onSubmit={onSubmit}>
        {({handleSubmit, isSubmitting, values}) => {
          MultiStepContext.setCurrentKycInfFun(handleSubmit);
          return (
            <View {...getTestId('View.ff3ece82-0e10-49af-874a-ef7c69bcc56a')}>
              <Field
                {...getTestId('Field.3dc9f649-053d-45ee-bd34-773750f89f3c')}
                name={'employmentStatus'}
                label={t('KYC.employmentStatus')}
                component={SelectInput}
                options={Util.Constants.EMPLOYMENT_STATUS}
                style={style.inputContainer}
                disabled={isSubmitting}
                placeholder={t('KYC.pleaseSelect')}
              />

              <Field
                {...getTestId('Field.6fa99a5c-4742-46c3-934c-a71b6d39e58e')}
                name={'basicIncomeSource'}
                label={t('KYC.basicIncomeSource')}
                component={SelectInput}
                options={Util.Constants.BASIC_INCOME_SOURCE}
                style={style.inputContainer}
                disabled={isSubmitting}
                placeholder={t('KYC.pleaseSelect')}
              />

              <Field
                {...getTestId('Field.84bc4fee-a319-43d9-b81b-cfcf193f7661')}
                name={'incomeRange'}
                label={t('KYC.incomeRange')}
                component={SelectInput}
                options={Util.Constants.INCOME_RANGE}
                style={style.inputContainer}
                disabled={isSubmitting}
                placeholder={t('KYC.pleaseSelect')}
              />
              <View
                {...getTestId('View.db36968e-e6bd-4e01-ae25-537bf52854cb')}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                }}>
                <Field
                  {...getTestId('Field.ed97bfd3-969f-47b4-bffc-02f56ea265f0')}
                  name={'isPolitically'}
                  component={Switcher}
                />
                <Text
                  {...getTestId('Text.cec24bc8-46f8-4973-ba68-c5c8a96bf1d1')}
                  size={4}
                  weight={'light'}
                  style={{marginLeft: 15}}>
                  {t('KYC.aPoliticianOrRelated')}
                </Text>
              </View>
            </View>
          );
        }}
      </Form>
    </PageContainer>
  );
};

type EnterDateOFBirthTypes = {};

const EnterDateOFBirth = (props: EnterDateOFBirthTypes) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const MultiStepContext =
    React.useContext<ApproveSliderContext>(MultiStepFlowContext);

  const poiNumber = useSelector(getUserPoiNumber);

  const dispatch = useDispatch();
  const idType = Util.Functions.GetIDType(poiNumber);
  const DateFormatting = React.useCallback((value) => {
    const year = value.substring(6);
    const month = value.substring(3, 5);
    const day = value.substring(0, 2);
    return `${year}-${month}-${day}`;
  }, []);
  const onSubmit = async (values, actions) => {
    try {
      const response = await API.API_Calls.Family.updateFamilyRequest({
        familyMemberDateOfBirth: DateFormatting(values.dateOfBirth),
        familyRequestId: MultiStepContext.getCurrentRequest().id,
        action: 'APPROVE',
      });
      if (response.withError === true) {
        return dispatch(
          SetToast(API.getErrorMessage(response.errorCode), 'danger')
        );
      }
      return MultiStepContext.activeStepSetter(1);
    } catch (e) {
      console.error(e);
      return dispatch(SetToast(API.getErrorMessage(e), 'danger'));
    }
  };
  const expiryDateFormatter = (value, prevValue) => {
    const removedFormatValue = value.trim().replace(/\//g, '');
    // validate date format
    const checkNumber = new RegExp('^[0-9]*$', 'g');
    const isValidNumber = checkNumber.test(removedFormatValue);

    if (isValidNumber === false) {
      return false;
    }

    if (removedFormatValue.length > 4) {
      return `${removedFormatValue.substring(
        0,
        2
      )}/${removedFormatValue.substring(2, 4)}/${removedFormatValue.substring(
        4
      )}`;
    } else if (removedFormatValue.length > 2) {
      return `${removedFormatValue.substring(
        0,
        2
      )}/${removedFormatValue.substring(2)}`;
    } else {
      return `${removedFormatValue.substring(0)}`;
    }
  };

  const mapDateOfBirthLabel = React.useCallback(() => {
    if (idType !== Util.Constants.POI_TYPES.NATION_ID) {
      return t('general.dateOfBirth');
    }

    return t('general.dateOfBirthInHijri');
  });

  return (
    <PageContainer
      {...getTestId('PageContainer.87e181a6-84e5-446a-b954-d807e101e11c')}
      bgColor={AppStylesV2.background_light}>
      <SliderModalTitle
        {...getTestId('SliderModalTitle.3b76c47f-8690-4af7-8723-79bc33d1842f')}
        title={t('family.enterDateOfBirth')}
      />
      <PageSpace
        {...getTestId('PageSpace.fa97e41f-dbb9-47af-ac06-055c0248521a')}
        size={60}
      />
      <Form
        {...getTestId('Form.bebe642a-304c-4fee-bca5-3eebb59dff61')}
        initialValues={{
          dateOfBirth: '',
        }}
        onSubmit={onSubmit}>
        {({handleSubmit, isSubmitting, values, setFieldValue}) => {
          MultiStepContext.setCurrentBirthDayFun(handleSubmit);
          return (
            <View {...getTestId('View.78119ba0-ce4e-40b8-861c-9be64bfda1c9')}>
              <Field
                {...getTestId('Field.67ec156a-5270-4913-b08d-798262f0204b')}
                component={InputField}
                name={'dateOfBirth'}
                keyboardType={'numeric'}
                styleType={2}
                label={mapDateOfBirthLabel()}
                placeholder={'DD/MM/YYYY'}
                maxLength={10}
                fieldFormatter={expiryDateFormatter}
                type={'number'}
                style={{marginBottom: 10}}
              />
            </View>
          );
        }}
      </Form>
    </PageContainer>
  );
};

type SliderFooterType = {
  updateKyc: () => void,
  updateFamilyRequest: () => void,
  activeStep: number,
  closeResult: () => void,
};

const SliderFooter = (props: SliderFooterType) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  if (props.activeStep == 0) {
    return (
      <View
        {...getTestId('View.752918ee-0cd7-48aa-a15a-ab7226bedf80')}
        style={{
          paddingBottom: 20,
          paddingHorizontal: AppStylesV2.page_padding,
        }}>
        <Button
          type={'primary'}
          label={t('family.next')}
          style={{marginBottom: 20}}
          action={() => {
            props.updateKyc();
          }}
        />
      </View>
    );
  }
  return (
    <View
      {...getTestId('View.86ebf0f3-7c80-46c3-a43d-8b4d89323ed2')}
      style={{
        paddingBottom: 20,
        paddingHorizontal: AppStylesV2.page_padding,
      }}>
      <Button
        type={'primary'}
        label={t('family.done')}
        style={{marginBottom: 20}}
        action={() => {
          props.closeResult();
        }}
      />
    </View>
  );
};
