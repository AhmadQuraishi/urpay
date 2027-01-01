import {useNavigation, useRoute} from '@react-navigation/native';
import {useCallback, useState, useMemo, useEffect} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {PrivateRoutes as PRV_Routes} from 'src/v2/routes/RoutesList';
import {SetToast} from 'urpay/redux/redux.actions';
import {
  getMobile,
  getUserConsumerName,
  getUserMobile,
  getUserWallets,
} from 'urpay/redux/redux.selectors';
import {useMoneyRequestContext} from '../../context';
import API from 'src/api';
import {Util} from 'urpay/utils';
import {createMoneyRequest, createBulkMoneyRequest} from '../../apis';
import languageUtil from 'urpay/utils/languageUtil';

const useController = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const dispatch = useDispatch();
  const {
    selectedContacts,
    requestAmount,
    multiContactData,
    requestNote,
    setIsEditing,
  } = useMoneyRequestContext();
  const loginMobile = useSelector(getMobile);
  const userWallets = useSelector(getUserWallets);
  const familyMobile = useSelector(getUserMobile);
  const consumerName = useSelector(getUserConsumerName);
  const isFamilyFlow = route?.params?.flowType === 'family';

  const consumerNameLabel = languageUtil.translate(consumerName);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [image, setImage] = useState<string | undefined>(undefined);

  const isSingleContact = Object.keys(selectedContacts).length === 1;
  const amount = isFamilyFlow
    ? requestAmount
    : isSingleContact
    ? requestAmount
    : multiContactData?.total?.toString() || '0';

  // Fetch profile image for single contact
  useEffect(() => {
    if (isSingleContact) {
      const contact = Object.values(selectedContacts)[0];
      if (contact?.mobile) {
        API.API_Calls.ConsumerMng.getConsumerProfileDisplayDetails({
          mobile: contact.mobile,
        })
          .then((response) => {
            if (!response.withError && response.body?.img) {
              setImage(response.body.img);
            }
          })
          .catch(() => {
            // Ignore errors
          });
      }
    }
  }, [isSingleContact, selectedContacts]);

  // Get contact names and data for multiple contacts display
  const contactsData = useMemo(() => {
    if (isSingleContact || isFamilyFlow) return [];

    const contacts = multiContactData?.contacts ?? [];

    return contacts.map((contact) => {
      const contactName = contact?.name || contact?.mobile || '-';
      const initials =
        contactName
          .trim()
          .split(/\s+/)
          .map((word) => word.charAt(0))
          .join('')
          .toUpperCase()
          .slice(0, 2) || '?';

      const mobile = contact?.mobile ?? '';
      const selectedContact = selectedContacts?.[mobile];

      return {
        id: mobile,
        avatar: {
          text: initials,
          badgeIconName: selectedContact?.isURPay ? 'UrpayBadge' : undefined,
          imageName: selectedContact?.img,
        },
        title: contactName,
        subtitle: mobile || '-',
        amount: contact?.amount,
        currency: contact?.currency,
      };
    });
  }, [isSingleContact, isFamilyFlow, multiContactData?.contacts, selectedContacts]);

  // Single contact data
  const singleContactData = useMemo(() => {
    if (!isSingleContact) return null;

    const contact = Object.values(selectedContacts)[0];
    const contactName = contact?.fullName || contact?.mobile || '';
    const initials =
      contactName
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2) || '?';

    return {
      contactName,
      initials,
      image,
      contact,
    };
  }, [isSingleContact, selectedContacts, image]);

  // Amount details data - KEY_VAL_CELL_VIEW type
  const amountDetailsData = useMemo(
    () => [
      {
        id: 'total',
        title: {key: 'neopLocal.TeansferConf.Label5'},
        amount: parseFloat(amount),
        currency: 'SAR',
        trailingIconProps: {
          name: 'pen',
          onPress: () => {
            setIsEditing(true);
            if (isSingleContact) {
              navigation.navigate(PRV_Routes.MONEY_REQUEST.ENTER_AMOUNT);
            } else {
              navigation.navigate(PRV_Routes.MONEY_REQUEST.REQUEST_DETAILS);
            }
          },
        },
      },
    ],
    [amount, isSingleContact, navigation, setIsEditing]
  );

  // Note data - KEY_VAL_CELL_VIEW type
  const noteData = useMemo(
    () => [
      {
        id: 'note',
        title: requestNote?.trim() || '-',
        subtitle: '',
        trailingIconProps: {
          name: 'pen',
          onPress: () => {
            setIsEditing(true);
            navigation.navigate(PRV_Routes.MONEY_REQUEST.NOTES);
          },
        },
      },
    ],
    [requestNote, navigation, setIsEditing]
  );

  // Family flow breakdown data - KEY_VAL_CELL_VIEW type (same as KidRequestMoney sheet)
  const familyBreakdownData = useMemo(() => {
    if (!isFamilyFlow) return [];

    const numericAmount = Number(parseFloat(requestAmount || '0').toFixed(2));
    const calculation = Util.Functions.CalculateFees({
      category: 0,
      percentage: 0,
      txnAmt: numericAmount,
      vatAmt: 0,
      feeAmt: 0,
    });

    return [
      {
        id: 'from',
        title: {key: 'transfer.from'},
        subtitle: consumerNameLabel,
      },
      {
        id: 'amount',
        title: {key: 'kidDashboard.requestMoney.amount'},
        amount: calculation.total,
        currency: 'SAR',
      },
      {
        id: 'fee',
        title: {key: 'transfer.fee'},
        amount: calculation.fee,
        currency: 'SAR',
      },
      {
        id: 'vat',
        title: {key: 'transfer.vat'},
        amount: 0,
        currency: 'SAR',
      },
      {
        id: 'total',
        title: {key: 'transfer.total'},
        amount: calculation.total,
        currency: 'SAR',
      },
    ];
  }, [isFamilyFlow, requestAmount, consumerNameLabel]);

  // Edit handlers
  // Edit Contact - goes to Contact Selection screen
  const handleEditContacts = useCallback(() => {
    setIsEditing(true);
    navigation.navigate(PRV_Routes.MONEY_REQUEST.CONTACT_SELECTION);
  }, [navigation, setIsEditing]);

  // Edit Amount - goes to Amount screen (single) or Request Details (multi)
  const handleEditAmount = useCallback(() => {
    setIsEditing(true);
    if (isSingleContact) {
      navigation.navigate(PRV_Routes.MONEY_REQUEST.ENTER_AMOUNT);
    } else {
      navigation.navigate(PRV_Routes.MONEY_REQUEST.REQUEST_DETAILS);
    }
  }, [navigation, setIsEditing, isSingleContact]);

  // Edit Notes - goes to Notes screen
  const handleEditNotes = useCallback(() => {
    setIsEditing(true);
    navigation.navigate(PRV_Routes.MONEY_REQUEST.NOTES);
  }, [navigation, setIsEditing]);

  // Handle confirm - create money request directly (OTP only required on Pay/Approve)
  const handleConfirm = useCallback(async () => {
    try {
      setIsSubmitting(true);

      if (isFamilyFlow) {
        // Family money request (kid requests money from family)
        const response = await API.API_Calls.MoneyRequest.moneyRequestCreate({
          amount: Number(parseFloat(requestAmount || '0').toFixed(2)),
          currency: 'SAR',
          requesterMobileNumber: familyMobile,
          requesterWalletNumber: userWallets[0].id,
          transactionRequestType:
            Util.Constants.TRANSACTION_REQUEST_TYPES.FAMILY_MONEY_REQUEST,
          transactionPurpose: '001',
          transactionDescription: '',
        });

        if (response.withError === true) {
          setIsSubmitting(false);
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          return;
        }
      } else if (isSingleContact) {
        // Single contact money request
        const contact = Object.values(selectedContacts)[0];
        const response = await createMoneyRequest({
          amount: Number(parseFloat(requestAmount || '0').toFixed(2)),
          currency: 'SAR',
          receiverMobileNumber: contact.mobile,
          receiverName: contact.fullName,
          requesterMobileNumber: loginMobile,
          requesterWalletNumber: userWallets[0].id,
          transactionRequestType:
            Util.Constants.TRANSACTION_REQUEST_TYPES.CONSUMER_MONEY_REQUEST,
          transactionPurpose: '001',
          transactionDescription: requestNote.trim(),
          nationality: contact.nationality,
        });

        if (response.withError === true) {
          setIsSubmitting(false);
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          return;
        }
      } else {
        // Bulk money request (multiple contacts)
        const response = await createBulkMoneyRequest({
          transactionRequestType:
            Util.Constants.TRANSACTION_REQUEST_TYPES.CONSUMER_MONEY_REQUEST,
          transactionPurpose: '001',
          transactionDescription: requestNote.trim(),
          requesterWalletNumber: userWallets[0].id,
          requesterMobileNumber: loginMobile,
          subMoneyRequests:
            multiContactData?.contacts.map((x) => ({
              amount: {
                value: Number(parseFloat(x.amount).toFixed(2)),
                currency: x.currency,
              },
              receiverMobileNumber: x.mobile,
              nationality: x.nationality,
            })) || [],
        });

        if (response.withError === true) {
          setIsSubmitting(false);
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          return;
        }
      }

      setIsSubmitting(false);
      // Navigate directly to success screen (no OTP required for request creation)
      navigation.navigate(PRV_Routes.MONEY_REQUEST.SUCCESS, {
        amount,
        flowType: isFamilyFlow ? 'family' : undefined,
      });
    } catch (e: any) {
      setIsSubmitting(false);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  }, [
    amount,
    requestAmount,
    requestNote,
    loginMobile,
    familyMobile,
    userWallets,
    isSingleContact,
    isFamilyFlow,
    selectedContacts,
    multiContactData,
    dispatch,
    navigation,
  ]);

  return {
    isSingleContact,
    isFamilyFlow,
    contactsData,
    amountDetailsData,
    noteData,
    familyBreakdownData,
    singleContactData,
    handleConfirm,
    handleEditContacts,
    handleEditAmount,
    handleEditNotes,
    isSubmitting,
    setIsEditing,
    requestAmount,
  };
};

export default useController;
