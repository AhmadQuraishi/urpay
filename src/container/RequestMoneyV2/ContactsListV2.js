// @flow
import getTestId from 'urpay/utils/getTestId';
import React, {useContext} from 'react';
import {View, StyleSheet} from 'react-native';
import Text from '../../components/TextV2/TextV2';
import Button from '../../components/ButtonV2';
import {useTranslation} from 'react-i18next';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import {Util} from 'urpay/utils';
import {AppHeader} from 'src/components/AppHeaderV2';
import {SearchableContactList} from 'src/components/SearchableContactList';
import {Dimensions} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {getUserMobile} from 'urpay/redux/redux.selectors';
import {SetToast} from 'urpay/redux/redux.actions';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

const MAX_LIMIT = 20;

const ContactsListV2 = () => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const multiStepContext = useContext(MultiStepFlowContext);
  const userMobile = useSelector(getUserMobile);
  const {setSelectedContacts, selectedContacts, localContactsList} =
    multiStepContext;
  const addItemToList = (item) => {
    if (item.mobile === userMobile) {
      dispatch(SetToast(t('MoneyReq.ContacNumber.ErrorMsg2'), 'danger'));
      return;
    }
    let newObj = {...selectedContacts, [item.mobile]: item};
    multiStepContext?.setSelectedContacts(newObj);
  };
  const removeItem = (item) => {
    let newObj = {...selectedContacts};
    delete newObj[item?.mobile];
    handleMultiContacts(item?.mobile);
    setSelectedContacts(newObj);
  };
  const updateList = () => {
    if (Object.keys(multiStepContext?.selectedContacts)?.length <= 1) {
      multiStepContext.setMultiContactData(null);
    }
    multiStepContext?.next();
  };

  const handleMultiContacts = (mobileVal) => {
    const updatedData = removeContactByMobile(
      multiStepContext?.multiContactData,
      mobileVal
    );
    multiStepContext.setMultiContactData(updatedData);
  };

  function removeContactByMobile(data, mobileNumber) {
    if (!data?.contacts) {
      return;
    }
    // Convert the amount to a number and calculate the total of remaining amounts
    let totalAmount = 0;
    // Filter out the contact with the matching mobile number
    data.contacts = data.contacts.filter(
      (contact) => contact.mobile !== mobileNumber
    );
    // Recalculate total by summing up the remaining contacts' amounts
    data.contacts.forEach((contact) => {
      totalAmount += Number(contact.amount);
    });
    // Update the total in the data object
    data.total = totalAmount;
    return data;
  }

  return (
    <View
      style={styles.container}
      {...getTestId('View.9e7bh090-8f93-4bea-x2i8-28ff39027513')}>
      <AppHeader
        bgColor={AppStylesV2.background_default}
        statusBarStyle={'dark-content'}
        headerText={t('Contacts.Header')}
        {...getTestId('AppHeader.9e7bh090-8f93-4bea-x2i8-28ff39027513')}
        leftIcon={{
          icon: 'ArrowLeft',
          action: () => multiStepContext?.prevStep(),
        }}
        rightIcon={[
          {
            icon: 'Cancel',
            fill: AppStylesV2.primary,
            action: () => multiStepContext.closeModel(),
          },
        ]}
        style={{paddingTop: 0}}
      />
      <SearchableContactList
        {...getTestId(
          'SearchableContactList.9e7bh090-8f93-4bea-x2i8-28ff39027513'
        )}
        renderAsScreen
        onAddItem={addItemToList}
        isNoLineSeperater
        onRemoveItem={removeItem}
        data={localContactsList}
        selectedContacts={selectedContacts}
        onAddContactsSuccess={updateList}
        roundedCheck={false}
        buttonLabel={t('General.Next')}
        maxLimit={MAX_LIMIT}
        showOnlyUrpayContacts={true}
        checkBoxColor={AppStylesV2.primary}
        listHeader={
          <View
            style={styles.row}
            {...getTestId('View.9e7bp090-8f93-4bea-22i8-28ff390975x3')}>
            <Text
              {...getTestId('Text.9e7bp090-8f93-4bea-22i8-28ff390975x3')}
              size={Util.Functions.IsIOS() ? 24 : 20}
              style={{fontWeight: '500', lineHeight: 24, letterSpacing: -1}}>
              {t('QattaN.Creation.Section')}
            </Text>
            <Button
              {...getTestId('Button.9e7bx090-8f93-4bla-22i8-28ff390955x3')}
              type={'secondary'}
              label={t('NewNumber.Button')}
              style={styles.button}
              icon={'Plus'}
              fontStyle={styles.fontStyle}
              disabled={
                selectedContacts &&
                Object.keys(selectedContacts)?.length >= MAX_LIMIT
              }
              action={() => {
                multiStepContext.setAddContact(true);
                multiStepContext.setActiveStep(5);
              }}
            />
          </View>
        }
      />
    </View>
  );
};

export default ContactsListV2;

const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      height: Dimensions.get('window').height,
      paddingBottom: Util.Functions.IsIOS()
        ? AppStylesV2.tabs_height * 1.5
        : AppStylesV2.tabs_height,
      backgroundColor: AppStylesV2.background_default,
    },
    headerStyle: {
      minHeight: Util.Functions.GetDeviceDimensions().height,
      marginBottom: 16,
    },
    row: {
      marginHorizontal: AppStylesV2.page_padding,
      marginTop: AppStylesV2.page_padding,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    button: {
      height: 44,
      paddingHorizontal: AppStylesV2.page_padding,
    },
    fontStyle: {fontWeight: '500', fontSize: 12},
  });
