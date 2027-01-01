//@flow

import getTestId from 'urpay/utils/getTestId';
import React, {useContext} from 'react';
import {Animated, DeviceEventEmitter, Platform, View} from 'react-native';
import {SliderModalV2} from '../../components/SliderModalV2/sliderModalV2';
import {useTranslation} from 'react-i18next';
import Button from '../../components/ButtonV2';
import {Form} from '../../components/Form';
import {Util} from 'urpay/utils';
import {
  MultiStepFlow,
  MultiStepFlowContext,
} from '../../components/MultiStepFlow/multiStepFlow';
import {ExpandGroupHeader} from '../groups/expandGroupHeader';
import API from '../../api';
import {SetToast} from 'urpay/redux/redux.actions';
import PageContainer from '../../components/PageContainer';
import InputField from '../../components/inputFields/TextInputField';
import Text from '../../components/Text';

import {useSelector, useDispatch} from 'react-redux';
import {CostumeKeyboard} from '../../components/CostumKeyboard';
import {Field, useFormikContext} from 'formik';
import {getContactsList, getUserMobile} from 'urpay/redux/redux.selectors';
import languageUtil from 'urpay/utils/languageUtil';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  onSuccess: (contact: newNumberType) => void,
};
export type AddNewNumberType = {
  titleSetter: (title: string) => void,
  title: string,
};
export type newNumberType = {
  name: string,
  mobile: string,
  isUrpay: boolean,
};
type ContextValuesType = {
  name?: string,
  title?: string,
  number?: string,
  isUrpay?: boolean,
  activeStep: 0,
  step2Submit: (values: ContextValuesType) => void,
  close: () => void,
  validName: boolean,
};
type MultiStepForm = {
  contextValues: ContextValuesType,
  contextValuesSetter: (values: ContextValuesType) => void,
};
let AddNewNumber = (props: Props, ref) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const ContactsList = useSelector(getContactsList);
  const userMobile = useSelector(getUserMobile);
  const dispatch = useDispatch();
  const titles = [t('expenses.enterTheNumber'), t('expenses.enterTheName')];
  const [contextValues, setContextValues] = React.useState<ContextValuesType>({
    name: '',
    title: titles[0],
    number: '',
    isUrpay: false,
    step2Submit: null,
    activeStep: 0,
    validName: false,
  });

  const contextValuesSetter = (values: ContextValuesType) => {
    setContextValues((pre) => ({...pre, ...values}));
  };

  const clearSlider = () => {
    setContextValues({
      name: '',
      title: titles[0],
      number: '',
      isUrpay: false,
      step2Submit: null,
      activeStep: 0,
      close: closeModel,
    });
  };
  const goBack = () => {
    if (contextValues.activeStep <= 0) {
      return;
    }
    setContextValues((pre) => ({
      ...pre,
      activeStep: pre.activeStep - 1,
      title: titles[pre.activeStep - 1],
    }));
  };
  const isButtonDisabled = () => {
    return (
      (contextValues.activeStep === 0 && contextValues.number?.length !== 10) ||
      (contextValues.validName === false && contextValues.activeStep === 1)
    );
  };

  const closeModel = () => {
    ref.current.close();
  };
  const step1Submit = () => {
    if (!Util.Functions.ValidateMobile(contextValues.number)) {
      return dispatch(SetToast(t('general.messages.14')));
    }

    let neMobile = `${
      Util.Constants.COUNTRY_CODE
    }${contextValues.number.substring(1)}`;
    const user = ContactsList.find((element) => element.mobile === neMobile);
    if (!!user) {
      // closeModel();

      Util.Functions.Alert(
        t('expenses.userExist'),
        t('expenses.messages.userExistInContacts'),
        'aa',
        t('expenses.closeAlert'),
        null,
        (id, isSuccess) => {
          if (isSuccess) {
            closeModel();
          }
        }
      );
    } else if (neMobile === userMobile) {
      Util.Functions.Alert(
        t('expenses.userIsMe'),
        t('expenses.messages.userIsMyNumber'),
        'aa',
        t('expenses.closeAlert'),
        null,
        (id, isSuccess) => {
          if (isSuccess) {
            closeModel();
          }
        }
      );
    } else {
      contextValuesSetter({title: t('expenses.enterTheName'), activeStep: 1});
    }
  };
  const footerButton = () => {
    return (
      <View
        {...getTestId('View.2178e739-3ba1-4553-8a53-cd04110757ef')}
        style={{
          paddingBottom: 20,
          paddingHorizontal: AppStylesV2.page_padding,
        }}>
        <Button
          label={
            contextValues.activeStep === 0
              ? t('expenses.continue')
              : t('expenses.add')
          }
          style={{marginBottom: 20}}
          disabled={isButtonDisabled()}
          action={
            contextValues.activeStep === 0
              ? step1Submit
              : contextValues.step2Submit
          }
        />
      </View>
    );
  };

  return (
    <SliderModalV2
      {...getTestId('SliderModalV2.b427a688-47fd-4513-bb7c-e3263ff09916')}
      ref={ref}
      withTopPadding={true}
      onClose={clearSlider}
      withPaddingBottom={false}
      footerComponent={footerButton}
      style={{backgroundColor: AppStylesV2.background_light}}>
      <ExpandGroupHeader
        {...getTestId('ExpandGroupHeader.b3c58989-1b20-4046-a764-61a2b3b8a23b')}
        title={contextValues.title}
        activeStep={contextValues.activeStep}
        goBack={goBack}
        listOfActiveStepTitle={[0, 1]}
      />
      <MultiStepFlow
        {...getTestId('MultiStepFlow.b8b2411a-e081-4d2f-a4c5-9dd028cd2a4f')}
        activeStep={contextValues.activeStep}
        keepComponentIndex={[0]}
        slideOnStart={false}
        states={{
          contextValues,
          contextValuesSetter,
        }}>
        <AddNewNumberEnterNumber
          {...getTestId(
            'AddNewNumberEnterNumber.d0d4cd84-ed82-438a-b280-dac267a8dd5f'
          )}
        />

        <AddNewNumberName
          {...getTestId(
            'AddNewNumberName.35f9d8b1-317c-4943-a181-584d0a3fe589'
          )}
          onSuccess={closeModel}
        />
      </MultiStepFlow>
    </SliderModalV2>
  );
};
AddNewNumber = React.forwardRef<Props>(AddNewNumber);
module.exports = {
  AddNonContact: AddNewNumber,
};

type AddNewNumberNameProps = {
  onSuccess: () => void,
};
const AddNewNumberName = (props: AddNewNumberNameProps) => {
  const {AppStylesV2} = useTheme();
  const {dispatch} = useDispatch();
  const {t, i18n} = useTranslation();
  const MultiStepContextState =
    React.useContext<MultiStepForm>(MultiStepFlowContext);
  const [user, setUser] = React.useState({name: '', isUrpay: false});
  React.useEffect(() => {
    getProfile();
  }, []);
  const onSubmit = (values) => {
    DeviceEventEmitter.emit(Util.Constants.EVENTS_LIST.ADD_NEW_NUMBER, {
      mobile: `${
        Util.Constants.COUNTRY_CODE
      }${MultiStepContextState.contextValues.number.substring(1)}`,
      name: values.name,
      isUrpay: values.isUrpay,
    });
    props.onSuccess();
  };

  const getProfile = async () => {
    const finalMobile = `${
      Util.Constants.COUNTRY_CODE
    }${MultiStepContextState.contextValues.number.substring(1)}`;

    try {
      //check if the user has URPay account
      const response = await API.API_Calls.Ediyah.getPartyIdsListByMobiles({
        mobileList: finalMobile,
      });
      if (response.withError) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      } else {
        let name;

        if (response.body.consumers.length > 0) {
          if (response.body.consumers[0]?.partyId !== undefined) {
            // if (i18n.language === 'en') {
            //   name = response.body.consumers[0].nameEn;
            // } else {
            //   name = response.body.consumers[0].nameAr;
            // }
            name = languageUtil.translate({
              ar: response.body.consumers[0].nameAr,
              en: response.body.consumers[0].nameEn,
            });

            setUser({name: name, isUrpay: true});
          }
        }
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <PageContainer
      {...getTestId('PageContainer.ffafe24f-0814-4eca-a524-21f6b94cd5d1')}
      withBottomPadding={false}
      bgColor={AppStylesV2.background_light}>
      <Text
        {...getTestId('Text.937526f0-90da-4c58-9c91-423e73b62c0f')}
        size={6}
        color={AppStylesV2.content_paragraph}
        style={{paddingVertical: AppStylesV2.page_padding}}
        align={'center'}>
        {t('expenses.messages.enterName')}
      </Text>
      <Form
        {...getTestId('Form.7e5a0634-514f-4dbd-946c-dd714063f74a')}
        validateSchema={Util.FormValidations.addNewNumberName}
        enableReinitialize={true}
        initialValues={user}
        onSubmit={onSubmit}>
        {({values}) => (
          <>
            <Field
              {...getTestId('Field.4c65bdb6-45d3-467c-8123-aad2d8d90714')}
              component={InputField}
              name={'name'}
              editable={user.isUrpay}
              disabled={user.isUrpay}
              label={t('expenses.name')}
              placeholder={t('expenses.enterTheName')}
              style={{marginBottom: 20}}
            />
            <ValidateForm
              {...getTestId(
                'ValidateForm.3b1550fb-f358-45e4-a42a-5eb9edebd9e6'
              )}
            />
          </>
        )}
      </Form>
    </PageContainer>
  );
};

type AddNewNumberEnterNumberProps = {
  onPress(): void,
};
const AddNewNumberEnterNumber = (props: AddNewNumberEnterNumberProps) => {
  const {AppStylesV2} = useTheme();
  const MultiStepContextState =
    React.useContext<MultiStepForm>(MultiStepFlowContext);

  const {t} = useTranslation();
  const inputRef = React.useRef();
  const shakeAnimation = React.useRef(new Animated.Value(0)).current;
  const [number, setNumber] = React.useState('');
  const costumeKeyboardRef = React.useRef();
  const shake = () => {
    Util.Functions.ShakeAnimation(shakeAnimation);
  };
  const onInputChange = (number) => {
    setNumber(number);
    MultiStepContextState.contextValuesSetter({
      number: number,
    });
  };
  return (
    <PageContainer
      {...getTestId('PageContainer.cf0fca7e-c32d-4e6e-a556-c7cddc492c21')}
      style={{
        height: AppStylesV2.modalHeight * 0.81,
        backgroundColor: AppStylesV2.background_light,
        alignItems: 'center',
      }}>
      <Text
        {...getTestId('Text.594a08d8-337e-4de2-839e-c34044b2bc3b')}
        size={6}
        color={AppStylesV2.content_paragraph}
        style={{paddingVertical: AppStylesV2.page_padding}}
        align={'center'}>
        {t('expenses.messages.enterNumber')}
      </Text>
      <View
        {...getTestId('View.0202abd3-b835-492e-b45b-e3532c3db6c1')}
        style={{
          flex: 1,
          alignItems: 'center',
          flexDirection: 'row',
        }}>
        <View
          {...getTestId('View.c1b684d9-25e0-44d3-85b3-006765ca9420')}
          pointerEvents="none">
          <InputField
            {...getTestId('InputField.70373c70-38ac-400b-98c7-3abcb6b1e848')}
            name={'mobile'}
            editable={false}
            showSoftInputOnFocus={false}
            forwardRef={inputRef}
            placeholder={'05########'}
            type={'number'}
            returnKeyType={'done'}
            keyboardType={'numeric'}
            value={number}
            maxLength={30}
            inputFieldStyle={{
              padding: 0,
              borderWidth: 0,
              shadowOpacity: 0,
              borderBottomWidth: 0,
              backgroundColor: 'transparent',
              color: AppStylesV2.content_heading,
              fontSize: Util.Functions.FontSize(30),
              elevation: 0,
              fontWeight: 'bold',
              minWidth: Platform.OS !== 'ios' ? 75 : null,
            }}
          />
        </View>
      </View>
      <View
        {...getTestId('View.0c288ec2-8214-4a38-ae2c-4fe88a052647')}
        style={{
          width: '100%',
          alignItems: 'center',
        }}>
        <View
          {...getTestId('View.f289bf9c-c654-4c8e-b629-6fe9c2ba71e0')}
          style={{
            marginHorizontal: 10,
            width: '90%',
            marginBottom: 20,
          }}
        />
        <View
          {...getTestId('View.046afa22-738b-4726-ad46-8b9845a421ec')}
          style={{
            width: '100%',
            alignItems: 'center',
          }}>
          <CostumeKeyboard
            {...getTestId(
              'CostumeKeyboard.27e8436a-1cd5-4fbe-8ae7-570bbd88c1a8'
            )}
            ref={costumeKeyboardRef}
            onTextChange={onInputChange}
          />
        </View>
      </View>
    </PageContainer>
  );
};
const ValidateForm = () => {
  const multiStepContext: MultiStepForm = useContext(MultiStepFlowContext);
  const {isValid, handleSubmit} = useFormikContext();
  React.useEffect(() => {
    let object = {};

    if (multiStepContext.contextValues.step2Submit !== handleSubmit) {
      object.step2Submit = handleSubmit;
    }
    if (multiStepContext.contextValues.validName !== isValid) {
      object.validName = isValid;
    }
    multiStepContext.contextValuesSetter(object);
  }, [isValid]);
  return null;
};
