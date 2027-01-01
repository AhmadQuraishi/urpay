import getTestId from 'urpay/utils/getTestId';
import {useTranslation} from 'react-i18next';
import React, {useContext} from 'react';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import {DeviceEventEmitter, Dimensions, View, StyleSheet} from 'react-native';
import {Util} from 'urpay/utils';
import API from '../../api';
import {SetToast} from 'urpay/redux/redux.actions';
import PageContainer from '../../components/PageContainer';
import {useDispatch} from 'react-redux';
import {AppHeader} from 'src/components/AppHeaderV2';
import {PageSpace} from 'urpay/components';
import {TextInputField} from 'src/components/InputFieldsV2';
import Button from 'src/components/ButtonV2';
import Text from 'src/components/TextV2/TextV2';
import KeyboardAvoidingView from 'src/components/KeyboardAvoidingView';
import languageUtil from 'urpay/utils/languageUtil';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

const AddNewNumberName = (props) => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {t, i18n} = useTranslation();
  const dispatch = useDispatch();
  const multiStepContext = useContext(MultiStepFlowContext);
  const {contactName, setContactName, newContact, contactUser, setContactUser} =
    multiStepContext;
  const [invalidName, setInvalidName] = React.useState(false);
  React.useEffect(() => {
    getProfile();
  }, []);
  const onSubmit = () => {
    DeviceEventEmitter.emit(Util.Constants.EVENTS_LIST.ADD_NEW_NUMBER, {
      mobile: `${Util.Constants.COUNTRY_CODE}${newContact.substring(1)}`,
      name: contactName || contactUser?.name,
      isURPay: contactUser?.isURPay || true,
    });
    props.onSuccess();
  };

  const getProfile = async () => {
    const finalMobile = `${
      Util.Constants.COUNTRY_CODE
    }${newContact.substring(1)}`;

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
            name = languageUtil.translate({
              ar: response.body.consumers[0].nameAr,
              en: response.body.consumers[0].nameEn,
            });

            setContactUser({name: name, isUrpay: true});
          }
        }
      }
    } catch (e) {
      console.error(e);
    }
  };

  const disabled = React.useMemo(
    () => contactName?.trim()?.length === 0 || !contactName,
    [contactName]
  );

  const onFocusOut = React.useCallback((newName) => {
    const nameValidation = new RegExp(/^[a-zA-Z\u0621-\u064A]+$/);
    const validName = newName.split(' ')[0];
    setInvalidName(false);
    if (validName?.length === 0 || !nameValidation.test(validName)) {
      setInvalidName(true);
    }
  }, []);

  return (
    <PageContainer
      {...getTestId('PageContainer.581c680b-df75-4d8f-b4fe-3ce8759fafb6')}
      withBottomPadding={false}
      bgColor={AppStylesV2.background_default}
      withScroll={true}
      withPadding={false}
      style={styles.container}>
      <AppHeader
        bgColor={AppStylesV2.background_default}
        statusBarStyle={'dark-content'}
        headerText={t('MoneyReq.ContactNumber.Header')}
        {...getTestId('AppHeader.9e7a5090-8f93-4kea-b278-28ff09027013')}
        headercolor={AppStylesV2.content_heading}
        leftIcon={{
          icon: 'ArrowLeft',
          action: () => multiStepContext.prevStep(),
        }}
        rightIcon={[
          {
            icon: 'Cancel',
            fill: AppStylesV2.primary,
            action: () => multiStepContext.closeModel(),
          },
        ]}
      />
      <KeyboardAvoidingView
        behavior="padding"
        keyboardVerticalOffset={Util.Functions.IsIOS() ? 20 : 33}>
        <View style={styles.mainContainer}>
          <Text size="24" weight="regular" color={AppStylesV2.content_heading}>
            {t('MoneyReq.ContactNumber.Title')}
          </Text>
          <PageSpace size={8} />
          <Text
            size="14"
            weight={'light'}
            color={AppStylesV2.content_paragraph}>
            {t('MoneyReq.ContactNumber.Des')}
          </Text>
          <PageSpace />
          <TextInputField
            value={contactName}
            label={t('QattaN.ContactName.Title')}
            style={styles.inputStyle}
            // disabled={submitting}
            onChange={setContactName}
            onFocusOut={onFocusOut}
            withFocus
          />

          <View style={styles.bottomContainer}>
            <Button
              label={t('Add.Button')}
              // loading={submitting}
              disabled={disabled}
              action={onSubmit}
            />
          </View>
        </View>
      </KeyboardAvoidingView>
    </PageContainer>
  );
};

export default AddNewNumberName;

const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      height: Dimensions.get('window').height,
      paddingBottom: AppStylesV2.tabs_height,
    },
    mainContainer: {
      flex: 1,
      marginTop: 32,
      paddingHorizontal: AppStylesV2.page_padding,
      alignSelf: 'stretch',
    },
    inputStyle: {
      fontSize: 44,
      alignSelf: 'stretch',
    },
    bottomContainer: {
      flex: 1,
      justifyContent: 'flex-end',
    },
  });
