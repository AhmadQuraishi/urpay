import {useState} from 'react';
import {useSelector} from 'react-redux';
import {IModalController} from 'src/features/dashboard/interface/modal.interface';
import {
  getUserIsIdAboutToExpire,
  getUserIsIdExpired,
  getUserNumberOfDaysBeforeIdExpiry,
  getUserWallets,
} from 'urpay/redux/redux.selectors';
import {Util} from 'urpay/utils/index';

interface VisitorIdExpireModal extends IModalController {
  hide: () => void;
  isOpen: boolean;
}

const useController = (): VisitorIdExpireModal => {
  const [isCanShow, setCanShow] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const userWallets = useSelector(getUserWallets);
  const isIdAboutToExpire = useSelector(getUserIsIdAboutToExpire);
  const numberOfDaysBeforeIdExpiry = useSelector(
    getUserNumberOfDaysBeforeIdExpiry
  );

  const isIdExpired =
    useSelector(getUserIsIdExpired) ||
    (isIdAboutToExpire && numberOfDaysBeforeIdExpiry === 0);

  const loadData = async () => {
    if (
      userWallets[0].tier === Util.Constants.TIERS_LIST.VISITOR &&
      isIdExpired
    ) {
      setCanShow(true);
    }
  };

  const canShow = () => {
    return isCanShow;
  };

  const show = () => setIsOpen(true);

  const hide = () => {
    setIsOpen(false);
  };

  return {
    loadData,
    canShow,
    show,
    hide,
    isOpen,
  };
};

export default useController;
