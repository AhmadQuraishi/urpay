import {
  RouteProp,
  useRoute,
  useNavigation,
} from '@react-navigation/native';
import {useCallback, useMemo} from 'react';
import {useDispatch} from 'react-redux';
import AppContext from 'urpay/utils/AppContext';
import {SetToast} from 'urpay/redux/redux.actions';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {IActionBarActionItem} from 'src/v2/components/organisms/actionBar';
import {isFamilyMember} from 'src/v2/features/transfers/utils/isFamilyMember';

const HIDDEN_CONTACTS_KEY = 'hiddenUrpayContacts';

type ContactItem = {
  id: string;
  firstName: string;
  lastName: string;
  middleName: string;
  fullName: string;
  mobile: string;
  mobileLabel: string;
  email: string[];
  img: string;
  letterThum: string;
  isURPay: boolean;
  tier: string;
  nationality: string;
};

type Params = {
  beneficiaryItem: ContactItem;
};

export default function useController() {
  const route = useRoute<RouteProp<Record<string, Params>, string>>();
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const {beneficiaryItem} = route.params || ({} as Params);

  // Use data from route params (only the fields provided)
  const details = useMemo(() => {
    if (!beneficiaryItem) {
      return null;
    }

    return {
      id: beneficiaryItem.id,
      firstName: beneficiaryItem.firstName,
      lastName: beneficiaryItem.lastName,
      middleName: beneficiaryItem.middleName,
      fullName: beneficiaryItem.fullName,
      mobile: beneficiaryItem.mobile,
      mobileLabel: beneficiaryItem.mobileLabel,
      email: beneficiaryItem.email,
      img: beneficiaryItem.img,
      letterThum: beneficiaryItem.letterThum,
      isURPay: beneficiaryItem.isURPay,
      tier: beneficiaryItem.tier,
      nationality: beneficiaryItem.nationality,
    };
  }, [beneficiaryItem]);

  const fullName = useMemo(() => {
    return details?.fullName || `${details?.firstName || ''} ${details?.lastName || ''}`.trim() || 'Unknown';
  }, [details]);

  // URPay badge icon for avatar
  const badgeIconName = useMemo(() => {
    if (details?.isURPay) {
      return 'URPayLogoCircle';
    }
    return undefined;
  }, [details?.isURPay]);

  // Get mobile number for transaction history API
  const targetMobileNumber = useMemo(() => {
    return details?.mobile || '';
  }, [details]);

  // Handle Transfer - navigate to W2W amount screen
  const handleTransfer = useCallback(() => {
    if (!details) {
      return;
    }

    const nameToUse = fullName || details.fullName || '';
    const mobileNumber = details.mobile || '';

    const {isKid, kid} = isFamilyMember(mobileNumber);

    if (isKid) {
      navigation.navigate(PrivateRoutes.FAMILY_ROUTES.FAMILY, {
        screen: PrivateRoutes.FAMILY_ROUTES.TOPUP_AMOUNT,
        params: {
          payload: kid,
        },
      });
      return;
    }

    // Navigate to W2W transfer amount screen
    // Pass mobile number as separate param so it can be used in amount and purpose screens
    // @ts-ignore
    navigation.navigate(PrivateRoutes.TRANSFERS.W2W_TRANSFER.W2W_TRANSFER, {
      screen: PrivateRoutes.TRANSFERS.W2W_TRANSFER.AMOUNT,
      params: {
        contact: {
          id: details.id,
          fullName: nameToUse,
          mobile: mobileNumber,
          isURPay: details.isURPay,
        },
        mobile: mobileNumber, // Pass mobile as separate param for W2W flow
        beneficiaryName: nameToUse,
      },
    });
  }, [navigation, details, fullName]);

  // Handle Hide - mark contact as hidden
  const handleHide = useCallback(() => {
    if (!details?.id) {
      return;
    }

    try {
      // Get current hidden contacts list
      const hiddenContacts: string[] = AppContext.get(HIDDEN_CONTACTS_KEY, true) || [];
      
      // Add this contact ID to hidden list if not already there
      if (!hiddenContacts.includes(details.id)) {
        hiddenContacts.push(details.id);
        AppContext.put(HIDDEN_CONTACTS_KEY, hiddenContacts, true);
      }

      dispatch(SetToast('Contact hidden successfully', 'success'));
      navigation.goBack();
    } catch (e: any) {
      dispatch(SetToast('Failed to hide contact', 'danger'));
    }
  }, [details, dispatch, navigation]);

  const actionItems = useMemo<IActionBarActionItem[]>(() => {
    return [
      {
        type: 'primary_default',
        label: {key: 'Transfer.Button'},
        iconName: 'transferNav',
        onPress: handleTransfer,
      },
      // {
      //   type: 'secondary_default',
      //   label: {key: 'Hide.Button'},
      //   iconName: 'EyeClosed',
      //   onPress: handleHide,
      // },
    ];
  }, [handleTransfer]);

  return {
    details,
    fullName,
    badgeIconName,
    targetMobileNumber,
    actionItems,
  };
}
