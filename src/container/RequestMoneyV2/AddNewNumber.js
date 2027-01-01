// @flow
import getTestId from 'urpay/utils/getTestId';
import React, {useContext, useState} from 'react';

import {useDispatch, useSelector} from 'react-redux';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import {useTranslation} from 'react-i18next';
import {Dimensions, View, StyleSheet, TextInput} from 'react-native';
import {Util} from 'urpay/utils';
import PageContainer from '../../components/PageContainer';
import {getContactsList, getUserMobile} from 'urpay/redux/redux.selectors';
import {AppHeader} from 'src/components/AppHeaderV2';
import Text from 'src/components/TextV2/TextV2';
import {PageSpace} from 'urpay/components';
import Button from 'src/components/ButtonV2';
import KeyboardAvoidingView from 'src/components/KeyboardAvoidingView';
import {SetToast} from 'urpay/redux/redux.actions';
import API from '../../api';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

const AddNewNumber = () => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const dispatch = useDispatch();
  const userMobile = useSelector(getUserMobile);
  const multiStepContext = useContext(MultiStepFlowContext);
  const contactsListData = useSelector(getContactsList);
  const [notAllowed, setNotAllowed] = useState(false);
  const {t} = useTranslation();
  const [number, setNumber] = React.useState('');
  const onNext = async () => {
    let newMobile = `${Util.Constants.COUNTRY_CODE}${number.substring(1)}`;
    if (!Util.Functions.ValidateMobile(number, 'SA')) {
      dispatch(SetToast(t('MoneyReq.ContactName.ErrorMsg'), 'danger'));
      return;
    }
    const user = contactsListData.find(
      (element) => element.mobile === newMobile
    );
    if (newMobile === userMobile) {
      dispatch(SetToast(t('MoneyReq.ContacNumber.ErrorMsg2'), 'danger'));
      return;
    }
    if (user !== undefined) {
      multiStepContext?.setSelectedContacts((items) => ({
        ...items,
        [user.mobile]: user,
      }));
      multiStepContext.setContactName(user?.fullName);
      multiStepContext.setContactUser(user);
    }
    try {
      const response =
        await API.API_Calls.ConsumerMng.getConsumerProfileDisplayDetails({
          mobile: newMobile,
        });
      if (response?.withError === true) {
        Util.Functions.isRateLimitExceeded(response?.errorCode) &&
          setNotAllowed(true);
        dispatch(SetToast(t('MoneyReq.ContacNumber.ErrorMsg'), 'danger'));
        return;
      }
      const responseBody = response?.body;
      if (responseBody?.name) {
        if (!user) {
          const userName = Util.Functions.IsArabic()
            ? responseBody?.name?.ar
            : responseBody?.name?.en;
          multiStepContext.setContactUser({
            name: userName,
            isURPay: true,
          });
          multiStepContext.setContactName(userName || '');
        }
        multiStepContext.setNewContact(number);
        multiStepContext.setActiveStep(6);
        return;
      } else {
        dispatch(SetToast(t('MoneyReq.ContacNumber.ErrorMsg'), 'danger'));
      }
    } catch (e) {
      Util.Functions.isRateLimitExceeded(e.errorCode) && setNotAllowed(true);
      if (e?.withError && e?.errorCode === 'E430037') {
        dispatch(SetToast(t('MoneyReq.ContacNumber.ErrorMsg'), 'danger'));
      } else {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      }
    }
  };

  const isButtonDisabled = () => {
    return (
      number?.length !== 10 ||
      notAllowed ||
      (number.split('')[0] !== '0' && number.split('')[1] !== '5')
    );
  };
  return (
    <PageContainer
      bgColor={AppStylesV2.background_default}
      withPadding={false}
      withScroll={true}
      {...getTestId('PageContainer.9e7b5090-8f93-4bea-b278-28ff39027513')}
      style={styles.container}>
      <AppHeader
        bgColor={AppStylesV2.background_default}
        statusBarStyle={'dark-content'}
        headerText={t('MoneyReq.Newnumber.Header')}
        {...getTestId('AppHeader.9e7a5090-8f93-4kea-b278-28ff09027013')}
        rightIcon={[
          {
            icon: 'Cancel',
            fill: AppStylesV2.primary,
            action: () => multiStepContext.setActiveStep(0),
          },
        ]}
      />
      <KeyboardAvoidingView
        behavior="padding"
        keyboardVerticalOffset={Util.Functions.IsIOS() ? 20 : 33}>
        <View
          style={styles.mainContainer}
          {...getTestId('View.9e7a5090-8f93-4kea-b278-28ff09027013')}>
          <Text
            size="14"
            {...getTestId('Text.9e7a5090-8f93-4kea-b278-28ff09027013')}
            color={AppStylesV2.content_paragraph}
            weight="light"
            align="center">
            {t('MoneyReq.Newnumber.Title')}
          </Text>
          <PageSpace />
          <TextInput
            autoFocus
            style={styles.inputStyle}
            keyboardType="decimal-pad"
            placeholder="05XXXXXXXX"
            {...getTestId('TextInput.9e7x5090-8l93-4kea-b278-28wf09097013')}
            placeholderTextColor={AppStylesV2.content_paragraph}
            caretHidden={Util.Functions.IsIOS()}
            value={number}
            maxLength={10}
            onChangeText={(value) =>
              setNumber(Util.Functions.ConvertArabicNumberToEnglish(value))
            }
            contextMenuHidden={false}
            selectTextOnFocus={true}
          />
          <PageSpace size={40} />
          <Text
            size="14"
            color={AppStylesV2.content_heading}
            weight="light"
            {...getTestId('Text.9e7x5090-8l93-4kea-b278-28wf09097013')}
            align="center">
            {t('MoneyReq.Newnumber.Description')}
          </Text>
          <View
            style={styles.bottomContainer}
            {...getTestId('View.9e7x5090-8l93-4kea-b278-28wf09097013')}>
            <Button
              {...getTestId('Button.9e7x5090-8l93-4kea-b278-28wf09097013')}
              label={t('General.Next')}
              disabled={isButtonDisabled()}
              action={onNext}
            />
          </View>
        </View>
      </KeyboardAvoidingView>
    </PageContainer>
  );
};

export default AddNewNumber;

const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      height: Dimensions.get('window').height,
      paddingBottom: AppStylesV2.tabs_height,
      alignSelf: 'stretch',
    },
    mainContainer: {
      flex: 1,
      marginTop: 32,
      paddingHorizontal: AppStylesV2.page_padding,
    },
    headerStyle: {paddingTop: 0},
    inputStyle: {
      fontSize: 44,
      marginHorizontal: 10,
      alignSelf: 'center',
      color: AppStylesV2.content_heading,
    },
    bottomContainer: {
      flex: 1,
      justifyContent: 'flex-end',
    },
  });
