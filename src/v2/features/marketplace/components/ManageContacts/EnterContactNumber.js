// @flow

import {useNavigation, useRoute} from '@react-navigation/core';
import Text from 'src/components/TextV2';
import React, {useMemo, useState, type Node, useRef} from 'react';
import {useTranslation} from 'react-i18next';
import {Dimensions, StyleSheet, TextInput, View} from 'react-native';
import {useDispatch} from 'react-redux';
import {PageSpace} from 'src/components/PageSpace/pageSpace';
import KeyboardAvoidingView from 'src/components/KeyboardAvoidingView';
import {Util} from 'src/util';
import {SetToast} from 'src/redux/redux.actions';
import API from 'src/api';
import MarketPlaceRoutesList from 'src/v2/features/marketplace/routes/RoutesList';
import BottomButton from 'src/v2/features/marketplace/digital/components/BottomButton';
import {Platform} from 'react-native';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import {ScreenContainer} from '../../digital/components/ScreenContainer';

const EnterContactNumber = (): Node => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const route = useRoute();
  const routeParams = route.params;
  const {t, i18n} = useTranslation();
  const dispatch = useDispatch();
  const navigation = useNavigation();

  const [contactNumber, setContactNumber] = useState('');
  const [contactName, setContactName] = useState('');
  const [isUrPayContact, setIsUrPayContact] = useState(false);
  const userImg = useRef('');
  const [submitting, setSubmitting] = useState(false);

  const clearContactState = () => {
    navigation.goBack();
    setTimeout(() => {
      setContactName('');
      setContactNumber('');
      userImg.current = '';
      setIsUrPayContact(false);
    }, 700);
  };

  const endActions = [
    {
      icon: 'CrossV4',
      onPress: clearContactState,
    },
  ];

  const onCheckContactNumber = async () => {
    try {
      setSubmitting(true);
      const phoneNumber = '+966' + contactNumber.substring(1);
      if (!Util.Functions.ValidateMobile(contactNumber, 'SA')) {
        dispatch(SetToast(t('QattaN.ContactName.ErrorMsg'), 'danger'));
        setSubmitting(false);
        return;
      }
      const response = await API.API_Calls.Store.dmpCheckEligibilityForEGift({
        mobileNumber: phoneNumber,
      });

      if (response?.withError === true) {
        throw {errorCode: response.errorCode};
      }

      try {
        const inquireUserMobile =
          await API.API_Calls.Store.getGiftUserDetailsByMobile({
            mobileNumber: phoneNumber,
          });
        if (inquireUserMobile?.withError === true) {
          setContactName('');
          userImg.current = '';
          setIsUrPayContact(false);
          throw {errorCode: inquireUserMobile.errorCode};
        }

        const recieverDetails = {
          isUrPayContact: isUrPayContact,
          receiverPartyId: inquireUserMobile?.body?.partyId,
          receiverPhoneNo: inquireUserMobile?.body?.mobile,
          receiverNameAr: inquireUserMobile?.body?.nameAr,
          receiverNameEn: inquireUserMobile?.body?.nameEn,
          receiverProfilePicture: inquireUserMobile?.body?.profilePicture,
          invitations: false,
        };

        navigation.navigate(
          MarketPlaceRoutesList.DIGITAL.GIFT_ENTER_CONTACT_NAME,
          {
            ...routeParams,
            recieverDetails,
          }
        );
      } catch (secondApiError) {
        console.log('Error in second API call:', secondApiError);
        handleApiError(secondApiError);
      }
    } catch (firstApiError) {
      console.log('Error in first API call:', firstApiError);
      handleApiError(firstApiError);
    } finally {
      setSubmitting(false);
    }
  };

  const handleApiError = (error) => {
    const errorCode = error.errorCode;

    console.log('Error code:', errorCode);

    if (['E430037', 'E430018'].includes(errorCode)) {
      // First API errors: Invite user
      // set an invitation flag to true
      const recieverDetails = {
        isUrPayContact: isUrPayContact,
        receiverPartyId: '',
        receiverPhoneNo: contactNumber,
        receiverNameAr: '',
        receiverNameEn: '',
        receiverProfilePicture: '',
        invitations: true,
      };

      navigation.navigate(
        MarketPlaceRoutesList.DIGITAL.GIFT_ENTER_CONTACT_NAME,
        {
          ...routeParams,
          recieverDetails,
        }
      );
    } else if (
      ['E430042', 'E430129', 'E430263', 'E430019'].includes(errorCode)
    ) {
      // Second API errors: User is not eligible for eGift
      dispatch(SetToast(t('EVoucher.Contacts.ErrorMsg'), 'danger'));
    } else {
      dispatch(SetToast(API.getErrorMessage(errorCode, error), 'danger'));
    }
  };

  const disabled = useMemo(
    () => contactNumber.length !== 10,
    [contactNumber.length]
  );

  return (
    <ScreenContainer
      
      title={t('Gifts.UnsavedNum.Header')}
      endActions={endActions}
      noHorizontalPadding>
      <KeyboardAvoidingView
        
        behavior={Platform.select({
          android: 'height',
          ios: 'padding',
          default: 'height',
        })}
        keyboardVerticalOffset={110}>
        <View
          
          style={styles.mainContainer}>
          <Text
            
            size={'14'}
            color={AppStylesV2.content_paragraph}
            weight={'light'}
            align={'center'}>
            {t('QattaN.NewNumber.Title')}
          </Text>
          <PageSpace
            
          />
          <TextInput
            
            autoFocus
            style={styles.inputStyle}
            keyboardType={'decimal-pad'}
            placeholder={'05-XXXXXXXX'}
            placeholderTextColor={AppStylesV2.content_paragraph}
            caretHidden={Util.Functions.IsIOS()}
            value={contactNumber}
            maxLength={10}
            onChangeText={(value) =>
              setContactNumber(
                Util.Functions.ConvertArabicNumberToEnglish(value)
              )
            }
            contextMenuHidden={false}
            selectTextOnFocus={true}
          />
          <PageSpace
            
            size={40}
          />
          <BottomButton
            
            type={'primary'}
            label={t('General.Next')}
            disabled={submitting || disabled}
            action={onCheckContactNumber}
            containerStyle={{
              paddingHorizontal: AppStylesV2.page_padding,
            }}
          />
        </View>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    button: {height: 44, paddingHorizontal: AppStylesV2.page_padding},
    row: {
      marginHorizontal: AppStylesV2.page_padding,
      marginTop: AppStylesV2.page_padding,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    iconContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      width: 100,
      height: 100,
      borderRadius: 100,
      alignSelf: 'center',
    },
    stepperText: {marginHorizontal: 10},
    container: {
      height: Dimensions.get('window').height,
      paddingBottom: AppStylesV2.tabs_height,
    },
    mainContainer: {
      flex: 1,
      marginTop: 52,
      paddingHorizontal: AppStylesV2.page_padding,
    },
    headerStyle: {paddingTop: 0},
    headerTextStyle: {
      color: AppStylesV2.content_heading,
      fontWeight: 'normal',
      fontSize: 16,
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
    inputStyle: {
      fontSize: 44,
      marginHorizontal: 10,
      alignSelf: 'center',
      color: AppStylesV2.content_paragraph,
    },
    bottomContainer: {flex: 1, justifyContent: 'flex-end'},
    editContainer: {
      borderRadius: 42,
      width: 42,
      height: 42,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 3,
      borderColor: AppStylesV2.background_default,
      position: 'absolute',
      bottom: -4,
      right: -4,
      zIndex: 5,
      backgroundColor: AppStylesV2.primary,
    },
  });

export default EnterContactNumber;
