import { useRef } from 'react';
import { Keyboard } from 'react-native';
import { useSelector } from 'react-redux';
import { showModal } from 'src/features/dashboard/utils/util';
import { DASHBOARD_MODAL_NAME } from 'src/v2/features/dashboard/constants';
import {
  getUserAvailableBalance,
  getUserTierDetails,
} from 'urpay/redux/redux.selectors';

export interface IScreenFooterRequired {
  NationalAddress?: boolean;
}

const useScreenFooterController = ({
  kidAction,
  onPressAddMoney,
  required,
}: {
  kidAction?: () => void;
  onPressAddMoney?: () => void;
  required?: IScreenFooterRequired;
}) => {
  const modalRef = useRef<any>(null);
  const userBalance = useSelector(getUserAvailableBalance);
  const tierDetails = useSelector(getUserTierDetails);

  const isUserKid = tierDetails?.code === 'FAMILY' || false;

  const onPressPrimaryButton = (primaryButton) => {
    if (required?.NationalAddress) {
      showModal(DASHBOARD_MODAL_NAME.NATIONAL_ADDRESS);
      return;
    }
    if (!primaryButton?.amount) {
      primaryButton?.onPress?.();
      return;
    } else {
      const amount = primaryButton?.amount?.value;
      if (userBalance < amount && !primaryButton?.amount?.skipBalanceCheck) {
        modalRef.current?.open();
      } else {
        primaryButton?.onPress?.();
      }
    }
  };

  return {
    modalRef,
    onPressPrimaryButton,
    onPressAddMoney,
    isUserKid,
  };
};

export default useScreenFooterController;
