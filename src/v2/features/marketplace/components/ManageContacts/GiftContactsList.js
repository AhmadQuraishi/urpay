// @flow

import Button from 'src/components/ButtonV2';
import {PageSpace} from 'urpay/components';
import Text from 'src/components/TextV2';
import {SetToast} from 'src/redux/redux.actions';
import {useFocusEffect, useNavigation, useRoute} from '@react-navigation/core';
import _ from 'lodash';
import React, {type Node, useCallback, useRef} from 'react';
import {useTranslation} from 'react-i18next';
import {StyleSheet, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import API from 'urpay/api';
import {ContactList} from 'src/components/contactsList';
import {getContactsList, getDMPGiftModeProps} from 'src/redux/redux.selectors';
import {SearchInputV2} from 'src/components/SearchInputV2';
import MarketPlaceRoutesList from 'src/v2/features/marketplace/routes/RoutesList';
import {InviteFriend} from 'src/v2/features/marketplace/digital/components/InviteFriend';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import {ScreenContainer} from '../../digital/components/ScreenContainer';
import {navigateFromContactInGift} from '../../util';

const GiftContactsList = (): Node => {
  const route = useRoute();
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const [contactsList, setContactsList] = React.useState([]);
  const contactsListData = useSelector(getContactsList);
  const [search, setSearch] = React.useState('');
  //const windowWidth = Dimensions.get('window').width;
  const shareContactModal = React.useRef(null);
  const [submitting, setSubmitting] = React.useState(false);
  const [isContactListReady, setIsContactListReady] = React.useState(false);

  const routeParams = useRef({
    isGiftLandingPage: false,
    editFromCheckOut: false,
  });
  React.useEffect(() => {
    if (contactsListData?.length > 0) {
      setContactsList(contactsListData);
      setIsContactListReady(true);
    }
  }, [contactsListData]);

  React.useEffect(() => {
    setContactsList(contactsListData);
  }, [contactsListData]);
  const memoizedFindContact = React.useCallback(
    (mobile) => contactsList.find((contact) => contact.mobile === mobile),
    [contactsList]
  );
  React.useEffect(
    useCallback(() => {
      if (route.params) {
        routeParams.current = route.params;
      }
    }),
    [navigation, route.params]
  );
  useFocusEffect(() => {
    if (route.params) {
      routeParams.current = route.params;
    }
  });
  const onCheckSelectedContact = useCallback(
    async (selectedContact) => {
      setSubmitting(true);

      try {
        const response = await API.API_Calls.Store.dmpCheckEligibilityForEGift({
          mobileNumber: selectedContact?.mobile,
        });

        if (response?.withError === true) {
          throw {errorCode: response.errorCode};
        }

        try {
          const inquireUserMobile =
            await API.API_Calls.Store.getGiftUserDetailsByMobile({
              mobileNumber: selectedContact?.mobile,
            });

          if (inquireUserMobile?.withError === true) {
            throw {errorCode: inquireUserMobile.errorCode};
          }
          const recieverDetails = {
            receiverPartyId: inquireUserMobile?.body?.partyId,
            receiverPhoneNo: inquireUserMobile?.body?.mobile,
            receiverNameAr:
              memoizedFindContact(selectedContact?.mobile)?.fullName ||
              inquireUserMobile?.body?.nameAr,
            receiverNameEn:
              memoizedFindContact(selectedContact?.mobile)?.fullName ||
              inquireUserMobile?.body?.nameEn,
            receiverProfilePicture: inquireUserMobile?.body?.profilePicture,
          };
          navigateFromContactInGift(
            navigation,
            routeParams.current,
            recieverDetails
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
    },
    [routeParams]
  );

  const handleApiError = (error) => {
    const errorCode = error.errorCode;

    if (['E430037', 'E430018'].includes(errorCode)) {
      // First API errors: Invite user
      inviteContact();
    } else if (
      ['E430042', 'E430129', 'E430263', 'E430019'].includes(errorCode)
    ) {
      // Second API errors: User is not eligible for eGift
      dispatch(SetToast(t('EVoucher.Contacts.ErrorMsg'), 'danger'));
    } else {
      dispatch(SetToast(API.getErrorMessage(errorCode, error), 'danger'));
    }
  };

  const onSearch = (searchKey: string) => {
    setSearch(searchKey);
  };

  const inviteContact = () => {
    shareContactModal.current?.open();
  };

  const startAction = {
    size: 16,
    icon: 'ArrowLeft',
    action: () => navigation.goBack(),
  };

  return (
    <ScreenContainer
      
      title={t('Contacts.Header')}
      leftIcon={startAction}
      noBottomSafeArea>
      <View
        
        style={styles.contentContainer}>
        <PageSpace
          
          size={20}
        />
        <View >
          <Text
            
            size={24}
            color={AppStylesV2.content_heading}>
            {t('Contacts.SubTitle')}
          </Text>
          <PageSpace
            
            size={20}
          />
          <SearchInputV2
            
            onChange={onSearch}
            placeholder={t('SearchContacts.Placeholder')}
            withBorder={false}
          />
        </View>
        <PageSpace
          
          size={10}
        />
        <View
          
          style={styles.row}>
          <Text
            
            size={'20'}
            style={styles.flexFill}>
            {t('QattaN.Creation.Section')}
          </Text>
          <Button
            type={'secondary'}
            label={t('NewNumber.Button')}
            style={styles.button}
            icon={'Plus'}
            fontStyle={styles.fontStyle}
            action={() => {
              navigation.navigate(
                MarketPlaceRoutesList.DIGITAL.GIFT_ENTER_CONTACT_NUMBER,
                routeParams.current
              );
            }}
            cornerRadius={8}
            iconSize={16}
          />
        </View>
        <PageSpace
          
          size={10}
        />
        <View
          
          style={styles.contactListContainer}>
          <ContactList
            
            type={'default'}
            contactList={contactsList}
            search={search}
            onPress={(selectedContact) =>
              onCheckSelectedContact(selectedContact)
            }
          />
        </View>
      </View>
      <InviteFriend
        
        height={480}
        ref={shareContactModal}
      />
    </ScreenContainer>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    fontStyle: {fontWeight: 'light', fontSize: 12},
    button: {
      height: 34,
      paddingHorizontal: AppStylesV2.page_padding,
      borderRadius: 8,
    },
    row: {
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
      flex: 1,
      backgroundColor: AppStylesV2.background_default,
    },
    pageContainer: {
      flex: 1,
    },
    contentContainer: {
      flex: 1,
    },
    contactListContainer: {
      flex: 1,
    },
    mainContainer: {flex: 1},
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
    inputStyle: {marginTop: 10},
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
    flexFill: {
      flex: 1,
    },
  });

export default GiftContactsList;
