// @flow

import * as React from 'react';
import {useMemo, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {Dimensions, StyleSheet, View} from 'react-native';
import {useSelector} from 'react-redux';
import {TextInputField} from 'src/components/InputFieldsV2';
import KeyboardAvoidingView from 'src/components/KeyboardAvoidingView';
import {Util} from 'src/util';
import Text from 'src/components/TextV2';
import {PageSpace} from 'src/components/PageSpace/pageSpace';
import {useNavigation, useRoute} from '@react-navigation/core';
import MarketPlaceRoutesList from 'src/v2/features/marketplace/routes/RoutesList';
import {InviteFriend} from 'src/v2/features/marketplace/digital/components/InviteFriend';
import {getContactsList, getDMPGiftModeProps} from 'src/redux/redux.selectors';
import BottomButton from 'src/v2/features/marketplace/digital/components/BottomButton';
import languageUtil from 'urpay/utils/languageUtil';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import {ScreenContainer} from '../../digital/components/ScreenContainer';
import {navigateFromContactInGift} from '../../util';

const EnterContactName = (): React.Node => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {t, i18n} = useTranslation();
  const navigation = useNavigation();
  const route = useRoute();
  const giftMode = useSelector(getDMPGiftModeProps);
  const contacts = useSelector(getContactsList);
  const {
    recieverDetails,
    isGiftLandingPage = false,
    editFromCheckOut = false,
  } = route.params || {};
  const routeParams = useMemo(
    () => ({isGiftLandingPage, editFromCheckOut}),
    [route]
  );

  const [contactNameInput, setContactNameInput] = useState(
    languageUtil.translate({
      ar: recieverDetails?.receiverNameAr,
      en: recieverDetails?.receiverNameEn,
    })
  );

  const [invalidName, setInvalidName] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);
  const shareContactModal = React.useRef(null);

  React.useEffect(() => {
    const storedPhoneNumber = contacts.find(
      (v) => v.mobile === recieverDetails?.receiverPhoneNo
    );

    if (storedPhoneNumber) {
      setContactNameInput(storedPhoneNumber.fullName);
    }
  }, [contacts, recieverDetails?.receiverPhoneNo]);

  const onFocusOut = React.useCallback((newName: string) => {
    const nameValidation = new RegExp(/^[a-zA-Z\u0621-\u064A]+$/);
    const validName = newName.split(' ')[0];
    setInvalidName(false);
    if (validName?.length === 0 || !nameValidation.test(validName)) {
      setInvalidName(true);
    }
  }, []);

  const onEnterContactName = React.useCallback(() => {
    setSubmitting(true);

    const updatedGiftDetails = {
      ...recieverDetails,
      contactName: contactNameInput,
      contactNumber: recieverDetails?.receiverPhoneNo,
      receiverNameAr:
        i18n.language === 'ar'
          ? contactNameInput
          : recieverDetails?.receiverNameAr,
      receiverNameEn:
        i18n.language === 'en'
          ? contactNameInput
          : recieverDetails?.receiverNameEn,
    };

    navigateFromContactInGift(navigation, routeParams, recieverDetails);
    setSubmitting(false);
  }, [recieverDetails, contactNameInput, i18n.language, navigation, route]);

  const endActions = [
    {
      icon: 'CrossV4',
      onPress: () => {
        navigation.navigate(MarketPlaceRoutesList.DIGITAL.GIFT_CONTACTS_LIST);
      },
      size: 28,
      padding: 2,
    },
  ];

  const disabled = React.useMemo(
    () =>
      submitting ||
      !contactNameInput ||
      contactNameInput?.trim?.().length === 0,
    [submitting, contactNameInput]
  );

  React.useEffect(() => {
    if (!disabled) {
      setInvalidName(false);
    }
  }, [disabled]);

  const inviteContact = () => {
    shareContactModal.current?.open();
  };

  const handleInviteComplete = () => {
    navigation.navigate(MarketPlaceRoutesList.DIGITAL.GIFT_CONTACTS_LIST, {
      isGiftLandingPage: !giftMode?.enteredFromNormalStore,
    });
  };

  const addAction = React.useCallback(() => {
    if (recieverDetails?.invitations === true) {
      inviteContact();
    } else {
      onEnterContactName();
    }
  }, [recieverDetails, onEnterContactName]);

  const onCloseInviteFriend = React.useCallback(() => {
    navigation.navigate(MarketPlaceRoutesList.DIGITAL.GIFT_CONTACTS_LIST);
  }, []);
  return (
    <ScreenContainer
      
      title={t('Gifts.UnsavedNum.Header')}
      withBack
      endActions={endActions}
      noHorizontalPadding
      noBottomSafeArea>
      <KeyboardAvoidingView
        
        behavior="padding"
        keyboardVerticalOffset={Util.Functions.IsIOS() ? 20 : 33}>
        <View
          
          style={styles.mainContainer}>
          <Text
            
            size={'24'}
            weight={'regular'}
            color={AppStylesV2.content_heading}>
            {t('QattaN.ContactName.Section')}
          </Text>
          <PageSpace
            
            size={4}
          />
          <Text
            
            size={'14'}
            color={AppStylesV2.content_paragraph}>
            {t('Gifts.UnsavedName.Description')}
          </Text>
          <PageSpace
            
          />
          <TextInputField
            
            value={contactNameInput}
            label={t('QattaN.ContactName.Title')}
            style={styles.inputStyle}
            disabled={submitting}
            onChange={(value) => setContactNameInput(value)}
            onFocusOut={onFocusOut}
            withFocus
          />
        </View>
      </KeyboardAvoidingView>
      <BottomButton
        
        type={'primary'}
        label={t('Add.Button')}
        loading={submitting}
        disabled={disabled}
        action={addAction}
        containerStyle={styles.containerStyle}
      />
      <InviteFriend
        
        height={480}
        ref={shareContactModal}
        onInviteComplete={handleInviteComplete}
        onClose={onCloseInviteFriend}
      />
    </ScreenContainer>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    stepperText: {marginHorizontal: 10},
    container: {
      height: Dimensions.get('window').height,
      paddingBottom: AppStylesV2.tabs_height,
    },
    containerStyle: {
      bottom: 58,
      paddingHorizontal: AppStylesV2.page_padding,
    },
    mainContainer: {
      flex: 1,
      marginTop: 32,
      marginHorizontal: AppStylesV2.page_padding,
    },
    headerStyle: {paddingTop: 0},
    headerTextStyle: {
      color: AppStylesV2.content_heading,
      fontWeight: 'normal',
      fontSize: 16,
    },
    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: AppStylesV2.page_padding,
    },
    errorRow: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: AppStylesV2.page_padding,
      marginTop: 8,
    },
    stepperContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    description: {padding: AppStylesV2.page_padding},
    inputStyle: {marginTop: 10, color: AppStylesV2.content_heading},
    bottomContainer: {flex: 1, justifyContent: 'flex-end'},
  });

export default EnterContactName;
