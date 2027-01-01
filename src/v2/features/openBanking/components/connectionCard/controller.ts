import {useCallback, useMemo} from 'react';
import {useSelector} from 'react-redux';
import {Util} from 'src/util';
import {parseDateWithFormat} from 'src/util/dateUtil';
import {useTheme} from 'src/Theme/useTheme';
import {getUserWallets} from 'src/redux/redux.selectors/UserDetails/userWallets.selector';
import {BUTTON_TYPES, BUTTON_APPEARANCE} from 'src/v2/components/atoms/button/constants';
import type {ConsentListItem} from '../../types';
import {
  OPEN_BANKING_DASHBOARD_STATUS,
  OPEN_BANKING_DASHBOARD_LABEL,
} from '../../utils/constants';
import {maskAccountNumber} from '../../utils/helper';

export type ConnectionCardControllerParams = {
  item: ConsentListItem;
  isConnectedAccounts: boolean;
  onPress?: (item: ConsentListItem) => void;
};

export const useController = ({
  item,
  isConnectedAccounts,
  onPress,
}: ConnectionCardControllerParams) => {
  const {AppStylesV2} = useTheme();
  const userWallets = useSelector(getUserWallets);

  const accountNumber = userWallets?.[0]?.id;
  const maskedAccountNumber = maskAccountNumber(accountNumber);

  const isAuthorized =
    item.status === OPEN_BANKING_DASHBOARD_STATUS.AUTHORIZED ||
    item.status === OPEN_BANKING_DASHBOARD_STATUS.ACTIVE;

  const isExpiringSoon = useMemo(() => {
    if (!isConnectedAccounts) {
      return false;
    }
    const expTime = parseDateWithFormat(
      item.endDate,
      Util.Constants.DATE_TIME_FORMAT
    );
    return expTime.diff(new Date(), 'hours') <= 24;
  }, [isConnectedAccounts, item.endDate]);

  const statusLabel =
    isConnectedAccounts && isAuthorized && isExpiringSoon
      ? {key: 'ExpiringSoon.Status'}
      : {key: item.status};

  const showManageButton = isAuthorized || isConnectedAccounts;
  const manageLabel =
    !isAuthorized && isConnectedAccounts
      ? {key: 'ViewDetails.Button'}
      : {key: 'Manage.Button'};

  const statusColor =
    !isAuthorized || (isConnectedAccounts && isExpiringSoon)
      ? AppStylesV2.content_negative
      : AppStylesV2.content_positive;

  const isHistoryCard = !isAuthorized && !isConnectedAccounts;

  const getFormattedDate = useCallback(
    (dateVal: string) => {
      if (!isConnectedAccounts) {
        return dateVal;
      }
      const dateFormat = Util.Functions.IsArabic()
        ? Util.Constants.DATE_FORMAT_NEW
        : Util.Constants.DATE_FORMAT;
      return parseDateWithFormat(dateVal, Util.Constants.DATE_FORMAT).format(
        dateFormat
      );
    },
    [isConnectedAccounts]
  );

  const getFormattedLastUpdated = useCallback(
    (dateVal?: string) => {
      if (!dateVal) {
        return '';
      }
      if (!isConnectedAccounts) {
        return dateVal;
      }
      const dateFormat = Util.Functions.IsArabic()
        ? Util.Constants.DATE_TIME_NEW_FORMAT
        : Util.Constants.DATE_TIME_FORMAT;
      return parseDateWithFormat(
        dateVal,
        Util.Constants.DATE_TIME_FORMAT
      ).format(dateFormat);
    },
    [isConnectedAccounts]
  );

  const handlePress = useCallback(() => {
    onPress?.(item);
  }, [onPress, item]);

  const avatar = item.logo
    ? {
        imageName: item.logo,
        size: 'small' as const,
        withBgColor: false,
      }
    : undefined;

  const manageButton = showManageButton
    ? {
        id: item.consentId,
        label: manageLabel,
        type: BUTTON_TYPES.SECONDARY_DEFAULT,
        appearance: BUTTON_APPEARANCE.SMALL,
        iconName: 'SettingIcon',
        iconPosition: 'START' as const,
        iconSize: 16,
        iconStyle: {marginEnd: 2},
        onPress: handlePress,
      }
    : undefined;

  const lastUpdatedTitle = isAuthorized
    ? {key: 'OB.AISDashboard.Label3'}
    : {key: OPEN_BANKING_DASHBOARD_LABEL[item.status] ?? 'OB.AISDashboard.Label3'};

  const lastUpdatedValue = getFormattedLastUpdated(
    !isAuthorized && isConnectedAccounts ? item.revokeDate : item.lastUpdate
  );

  return {
    avatar,
    manageButton,
    statusLabel,
    statusColor,
    maskedAccountNumber,
    showCreatedRow: !isConnectedAccounts && isAuthorized,
    showEndRow: isAuthorized,
    createdDate: getFormattedDate(item.creationDate),
    endDate: getFormattedDate(item.endDate),
    lastUpdatedTitle,
    lastUpdatedValue,
    onCardPress: isHistoryCard ? handlePress : undefined,
  };
};
