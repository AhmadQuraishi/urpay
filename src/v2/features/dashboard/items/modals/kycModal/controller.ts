// @flow

import {useNavigation} from '@react-navigation/native';
import {
  getUserTierCode,
  getUserIsKYCValid,
  getUserDetails,
} from 'urpay/redux/redux.selectors';
import {useSelector} from 'react-redux';
import {useMemo, useState} from 'react';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {IModalController} from 'src/features/dashboard/interface/modal.interface';

interface IKycModal extends IModalController {
  title: string;
  message: string;
  buttonLabel: string;
  isOpen: boolean;
  primaryAction: () => void;
}

const useController = (): IKycModal => {
  const navigation = useNavigation<any>();
  const tierCode = useSelector(getUserTierCode);
  const isUserKYCValid = useSelector(getUserIsKYCValid);
  const userDetails = useSelector(getUserDetails);
  const isKycValid = useMemo(() => isUserKYCValid, [isUserKYCValid]);
  const [isOpen, setIsOpen] = useState(false);

  const title = useMemo(() => {
    if (['EXTERNAL_FAMILY', 'FAMILY'].includes(tierCode)) {
      if (!userDetails?.kycDate) {
        return 'LoginReg.Complete.Title';
      } else {
        return 'LoginReg.Info.Title';
      }
    } else {
      return 'LoginReg.Update.Title';
    }
  }, []);

  const message = useMemo(() => {
    if (['EXTERNAL_FAMILY', 'FAMILY'].includes(tierCode)) {
      if (!userDetails?.kycDate) {
        return 'LoginReg.Complete.Description';
      } else {
        return 'LoginReg.Info.Description';
      }
    } else {
      return 'LoginReg.Update.Description';
    }
  }, []);

  const buttonLabel = useMemo(() => {
    if (['EXTERNAL_FAMILY', 'FAMILY'].includes(tierCode)) {
      if (!userDetails?.kycDate) {
        return 'AddPersonalInfo.Button';
      } else {
        return 'Update.Button';
      }
    } else {
      return 'Update.Button';
    }
  }, []);

  const primaryAction = () => {
    ['EXTERNAL_FAMILY', 'FAMILY'].includes(tierCode)
      ? navigation.navigate(PrivateRoutes.DASHBOARD.MultiStepVerifications, {
          index: 1,
        })
      : navigation.navigate(PrivateRoutes.DASHBOARD.MultiStepKyc);

    setIsOpen(false);
  };

  const loadData = async () => {};

  const canShow = () => {
    return !isKycValid && userDetails?.kycDate;
  };

  const show = () => setIsOpen(true);

  return {
    title,
    message,
    buttonLabel,
    isOpen,
    loadData,
    canShow,
    show,
    primaryAction,
  };
};

export default useController;
