//@flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {useSelector} from 'react-redux';
import {MultiStepFlow} from '../../components/MultiStepFlow/multiStepFlow';
import ContactsListV2 from './ContactsListV2';
import {RequestMoneyEnterAmount} from './RequestMoneyAmount';
import RequestMoneyAddNote from './RequestMoneyAddNote';
import MoneyRequestConfirmation from './MoneyRequestConfirmation';
import RequestMoneySuccess from './RequestMoneySuccess';
import AddNewNumber from './AddNewNumber';
import SplitAmount from './SplitAmount';
import AddNewNumberName from './AddNewNumberName';
import {getContactsList} from 'urpay/redux/redux.selectors';
import {Util} from 'urpay/utils/index';
import _ from 'lodash';

const RequestMoneyV2 = () => {
  const [activeStep, setActiveStep] = React.useState(0);
  const navigation = useNavigation();
  const [totalAmount, setTotalAmount] = React.useState(0);
  const [selectedContacts, setSelectedContacts] = React.useState({});
  const [note, setNote] = React.useState('');
  const [addContact, setAddContact] = React.useState(false);
  const [newContact, setNewContact] = React.useState(null);
  const [contactName, setContactName] = React.useState('');
  const [contactUser, setContactUser] = React.useState(null);
  const [multiContactData, setMultiContactData] = React.useState(null);
  const contactsListData = useSelector(getContactsList);
  const [localContactsList, setLocalContactsList] = React.useState([]);

  React.useEffect(() => {
    checkAuthorization();
  }, [contactsListData]);

  const checkAuthorization = async () => {
    const isAuthorized = await Util.Functions.CheckContactsPermission(false);
    if (isAuthorized === false) {
      setTimeout(async () => {
        const isPermissionAuthorized =
          await Util.Functions.CheckContactsPermission(true);
        if (isPermissionAuthorized === true) {
          await Util.SharedProcess.GetContactsList();
          // permission granted
        }
      }, 1000);
    } else {
      // permission granted
    }
  };

  const closeModel = () => {
    navigation.goBack();
  };
  const nextStep = () => {
    setActiveStep((previous) => previous + 1);
  };

  const prevStep = () => {
    if (activeStep === 0) {
      navigation.goBack();
    } else {
      setActiveStep((previous) => previous - 1);
    }
  };

  const onAddingContactSuccess = () => {
    const firstName = contactName.split(' ').slice(0, -1).join(' ');
    const lastName = contactName.split(' ').slice(-1).join(' ');
    const phoneNumber = '+966' + newContact.substring(1);
    const contactData = {
      fullName: contactName,
      firstName,
      lastName,
      letterThum: '',
      mobile: phoneNumber,
      mobileLabel: '',
      email: [],
      img: '',
      isURPay: true,
      tier: '',
      nationality: '',
    };
    const find = contactsListData.find((item) => item.mobile === phoneNumber);
    if (find) {
      setSelectedContacts((items) => ({...items, [find.mobile]: find}));
    } else {
      setLocalContactsList((items) =>
        _.uniqBy([...items, contactData], 'mobile')
      );
      setSelectedContacts((items) => ({
        ...items,
        [phoneNumber]: contactData,
      }));
    }
    setAddContact(false);
    clearContactState();
  };

  const clearContactState = () => {
    setActiveStep(0);
    setTimeout(() => {
      setContactName('');
      setNewContact('');
      // userImg.current = '';
    }, 700);
  };

  return (
    <View {...getTestId('View.c2fc921c-ad14-42c6-8979-c31efa6e652f')}>
      <MultiStepFlow
        {...getTestId('MultiStepFlow.45c9cb11-bca5-4174-a829-d361a158cb5c')}
        activeStep={activeStep}
        states={{
          next: nextStep,
          totalAmount: totalAmount,
          setTotalAmount: setTotalAmount,
          selectedContacts: selectedContacts,
          setSelectedContacts: setSelectedContacts,
          note: note,
          setNote: setNote,
          setAddContact: setAddContact,
          multiContactData: multiContactData,
          setMultiContactData: setMultiContactData,
          prevStep: prevStep,
          closeModel: closeModel,
          setActiveStep: setActiveStep,
          setNewContact: setNewContact,
          addContact: addContact,
          newContact: newContact,
          contactUser: contactUser,
          setContactName: setContactName,
          setContactUser: setContactUser,
          contactName: contactName,
          localContactsList: localContactsList,
          setLocalContactsList: setLocalContactsList,
        }}>
        <ContactsListV2
          {...getTestId('ContactsListV2.6c6e3b6c-7ab1-47fd-b261-25a91a827645')}
        />
        {/* CHECK if user click add new number show addNewNumber check if single or multi contact then use same flow.*/}
        {selectedContacts && Object.keys(selectedContacts)?.length <= 1 ? (
          <RequestMoneyEnterAmount
            {...getTestId(
              'RequestMoneyEnterAmount.33125a42-2434-443c-b0a6-db00ef76065b'
            )}
          />
        ) : (
          <SplitAmount
            {...getTestId('SplitAmount.14eb6197-93ca-43ea-a6cc-9bdb6cfbacf1')}
          />
        )}
        <RequestMoneyAddNote
          {...getTestId(
            'RequestMoneyAddNote.9e7b5090-8f93-4bea-b278-28ff39027513'
          )}
        />
        <MoneyRequestConfirmation
          {...getTestId(
            'MoneyRequestConfirmation.5bf10790-86c6-4640-ab2a-d12f5d8ae48b'
          )}
        />
        <RequestMoneySuccess
          {...getTestId(
            'RequestMoneySuccess.9c79209e-382e-40df-8966-593cc6f97ec6'
          )}
        />
        <AddNewNumber
          {...getTestId('AddNewNumber.5bf10790-86c6-4640-ab2a-d12f5d8ae48b')}
        />
        <AddNewNumberName
          onSuccess={onAddingContactSuccess}
          {...getTestId(
            'AddNewNumberName.5bf10790-86c6-4640-ab2a-d12f5d8ae48b'
          )}
        />
      </MultiStepFlow>
    </View>
  );
};

export default RequestMoneyV2;
