import React, {useCallback} from 'react';
import {Alert} from 'react-native';
import {useTranslation} from 'react-i18next';
import CellView from 'src/v2/components/molecules/cellView';
import {TBeneficiariesTypes} from '../../features/beneficiaries/types';
import {BENEFICIARIES_TYPE} from '../../features/beneficiaries/util/constant';
import {BeneficiaryUtils} from '../../features/beneficiaries/util/functions';
import {Util} from 'urpay/utils/index';

interface BeneficiaryItemProps {
  item: TBeneficiariesTypes;
  selectedChip: string;
  badgeIconName?: string;
  onPress: (item: TBeneficiariesTypes) => void;
  onInvite?: () => void;
  showInviteButton?: boolean;
}

export default function BeneficiaryItem({
  item,
  selectedChip,
  badgeIconName,
  onPress,
  onInvite,
  showInviteButton = true,
}: BeneficiaryItemProps) {
  const {t} = useTranslation();

  const getSubtitle = useCallback(() => {
    switch (selectedChip) {
      case BENEFICIARIES_TYPE.CONTACT:
        return item.mobile;
      case BENEFICIARIES_TYPE.LOCAL_BANK:
        return item?.iban;
      default:
        return `${t(
          Util.Functions.getDeliveryOptionLabel(
            item.deliveryOption as string
          ) as string
        )} | ${item.receiverCurrency} | ${Util.Functions.getCountryNameFromCode(
          item.countryCode
        )}`;
    }
  }, [selectedChip, item, t]);

  if (!item) {
    return null;
  }

  const hasNameParts = Boolean(item.firstName || item.lastName);

  const fullName = hasNameParts
    ? BeneficiaryUtils.GetFullName(item.firstName, item.lastName)
    : item.accountHolderName || item.nickName;

  const isInviteTarget =
    showInviteButton &&
    selectedChip === BENEFICIARIES_TYPE.CONTACT &&
    !item?.isURPay;

  const handleInvite = () => {
    if (onInvite) {
      onInvite();
    } else {
      Alert.alert(`Invite ${fullName}`);
    }
  };

  const handlePress = () => {
    if (isInviteTarget) {
      handleInvite();
      return;
    }
    onPress(item);
  };

  return (
    <CellView
      avatar={{
        badgeCountryCode: item.countryCode,
        text: fullName,
        size: 'small',
        ...(badgeIconName && {
          badgeIconName,
          badgeSize: 'small',
        }),
      }}
      item={item}
      title={fullName}
      subtitle={getSubtitle()}
      id={item?.beneficiaryId || item.id}
      onPress={handlePress}
      {...(item.status !== 'ACTIVE' &&
        item.status !== undefined && {
          status: {
            key: `Beneficiaries.Status.${item.status}`,
          },
        })}
      statusColor={BeneficiaryUtils.getStatusColor(item.status)}
      button={
        isInviteTarget
          ? {
              id: (item.beneficiaryId || item.id)?.toString?.() ?? '',
              label: {key: 'Invite.Button'},
              type: 'secondary_default',
              appearance: 'button_small',
              onPress: handleInvite,
            }
          : undefined
      }
    />
  );
}
