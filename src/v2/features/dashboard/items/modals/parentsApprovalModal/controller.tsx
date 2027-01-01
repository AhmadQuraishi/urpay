import {useNavigation} from '@react-navigation/core';
import {useMemo, useState} from 'react';
import {useSelector} from 'react-redux';
import {IModalController} from 'src/features/dashboard/interface/modal.interface';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {
  getUserUpgradeConsumerRules,
  getUserWallets,
} from 'urpay/redux/redux.selectors';
import {Util} from 'urpay/utils/index';

interface IParentsApproval extends IModalController {
  isOpen: boolean;
  isARBPendingAccount: boolean;
  primaryAction: () => void;
}

const controller = (): IParentsApproval => {
  const [isCanShow, setisCanShow] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const navigation = useNavigation<any>();
  const userWallets = useSelector(getUserWallets);
  const upgradeConsumerRules = useSelector(getUserUpgradeConsumerRules);

  const isARBPendingAccount = useMemo(
    () =>
      upgradeConsumerRules?.familyLinkPendingRequestCategory ===
      'EXTERNAL_LINK_TO_FAMILY',
    [upgradeConsumerRules?.familyLinkPendingRequestCategory]
  );

  const primaryAction = () => {
    if (!isARBPendingAccount) {
      navigation.navigate(PrivateRoutes.FAMILY_ROUTES.FAMILY, {
        screen: PrivateRoutes.FAMILY_ROUTES.FAMILY_REQUESTS_LIST,
      });
      setIsOpen(false);
    }
  };

  const loadData = async () => {
    if (
      userWallets[0].tier === Util.Constants.TIERS_LIST.A &&
      upgradeConsumerRules?.hasPendingLinkToFamilyRequest
    ) {
      setisCanShow(true);
    }
  };
  const canShow = () => {
    return isCanShow;
  };

  const show = () => {
    setIsOpen(true);
  };

  return {
    loadData,
    canShow,
    show,
    primaryAction,
    isARBPendingAccount,
    isOpen,
  };
};

export default controller;
