import {RootReducer} from '../../../App';

export const searchSavedContacts = (mobileNumber) => {
  let optimizedContacts = RootReducer.getState().OptimizedContacts;

  let contact =
    optimizedContacts !== undefined && optimizedContacts !== null
      ? optimizedContacts[mobileNumber]
      : undefined;

  return contact;
};

export const splitContactsIntoSections = (
  list,
  field = 'isURPay',
  t = () => ''
) => {
  const urpayContacts = list && list?.filter((item) => item[field]);
  const otherContacts = list && list?.filter((item) => !item[field]);

  let sections = [];

  if (urpayContacts && urpayContacts?.length > 0) {
    sections.push({title: t('Urpay.Contacts'), data: urpayContacts});
  }
  if (otherContacts && otherContacts?.length > 0) {
    sections.push({title: t('Urpay.Invite'), data: otherContacts});
  }

  return sections;
};
