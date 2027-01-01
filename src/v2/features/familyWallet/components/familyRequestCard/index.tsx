import React, {useCallback, useMemo} from 'react';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import Card from 'src/v2/components/atoms/card';
import Button from 'src/v2/components/atoms/button';
import Title from 'src/v2/components/atoms/title';
import SubTitle from 'src/v2/components/atoms/subTitle';
import AvatarView from 'src/v2/components/atoms/avatar';
import Text from 'src/v2/components/atoms/text';
import {FamilyRequestItem} from '../../api/familyRequests/types';
import {
  getRequestTypeName,
  getUsername,
  formatRequestDate,
} from '../../utils/requestHelpers';
import styles from './styles';
import {Util} from 'urpay/utils';
import View from 'src/v2/components/atoms/view';

interface FamilyRequestCardProps {
  item: FamilyRequestItem;
  isPendingTab: boolean;
  isKidAccount: boolean;
  onApprove: (item: FamilyRequestItem) => void;
  onReject: (item: FamilyRequestItem) => void;
  onCancel?: (item: FamilyRequestItem) => void;
  onPress?: (item: FamilyRequestItem) => void;
}

const FamilyRequestCard: React.FC<FamilyRequestCardProps> = ({
  item,
  isPendingTab,
  isKidAccount,
  onApprove,
  onReject,
  onCancel,
  onPress,
}) => {
  const viewStyles = useStyle(styles);
  const {AppStylesV2} = useTheme();

  const name = useMemo(() => getUsername(item), [item]);
  const requestTitle = useMemo(
    () => getRequestTypeName(item.type),
    [item.type],
  );
  const date = useMemo(
    () => formatRequestDate(item.createDateTime),
    [item.createDateTime],
  );
  const bgColor = useMemo(() => Util.Functions.GetNameBgColor(name), [name]);
  const profileImg = useMemo(
    () => Util.Functions.GetProfileImageURI(item.profilePicture),
    [item.profilePicture],
  );

  const showButtons = !isKidAccount && isPendingTab;
  const showCancel = isKidAccount && isPendingTab;

  const statusLabel = useMemo((): {key: string} | undefined => {
    if (isPendingTab) return undefined;
    switch (item.status) {
      case 'APPROVED':
        return {key: 'Approved.Status'};
      case 'REJECTED':
        return {key: 'Rejected.Status'};
      case 'CANCELLED':
        return {key: 'Canceled.Status'};
      case 'VERIFIED':
        return {key: 'Verified.Status'};
      case 'UNVERIFIED':
        return {key: 'NotVerified.Status'};
      default:
        return {key: 'Pending.Status'};
    }
  }, [item.status, isPendingTab]);

  const statusColor = useMemo(() => {
    switch (item.status) {
      case 'APPROVED':
      case 'VERIFIED':
        return AppStylesV2.background_positive;
      case 'REJECTED':
      case 'UNVERIFIED':
        return AppStylesV2.content_negative;
      case 'CANCELLED':
        return AppStylesV2.primary;
      default:
        return AppStylesV2.content_paragraph;
    }
  }, [item.status, AppStylesV2]);

  const handleApprove = useCallback(() => onApprove(item), [item, onApprove]);
  const handleReject = useCallback(() => onReject(item), [item, onReject]);
  const handleCancel = useCallback(() => onCancel?.(item), [item, onCancel]);
  const handlePress = useCallback(() => onPress?.(item), [item, onPress]);

  return (
    <TouchableOpacity activeOpacity={0.7} onPress={handlePress}>
    <Card style={viewStyles.card}>
      {/* Title + status row */}
      <View style={viewStyles.headerRow}>
        <Title label={requestTitle} textSize="L" />
        {statusLabel && (
          <Text label={statusLabel} textSize="XS" color={statusColor} />
        )}
      </View>

      {/* Date */}
      <SubTitle label={date as any} textSize="XS" style={viewStyles.date} />

      {/* Avatar + Name */}
      {!isKidAccount && (
        <View style={viewStyles.avatarRow}>
          <AvatarView
            text={item.profilePicture ? undefined : name}
            imageName={item.profilePicture ? profileImg : undefined}
            backgroundColor={bgColor}
            size="small"
          />
          <Title
            label={name as any}
            textSize="S"
            style={viewStyles.nameText}
          />
        </View>
      )}

      {/* Action buttons */}
      {showButtons && (
        <View style={viewStyles.buttonsRow}>
          <View style={viewStyles.buttonHalf}>
            <Button
              type="secondary_default"
              appearance="button_medium"
              label={{key: 'Reject.Button'}}
              onPress={handleReject}
            />
          </View>
          <View style={viewStyles.buttonSpacing} />
          <View style={viewStyles.buttonHalf}>
            <Button
              type="primary_default"
              appearance="button_medium"
              label={{key: 'Approve.Button'}}
              onPress={handleApprove}
            />
          </View>
        </View>
      )}

      {/* Cancel button (requester cancels own pending request) */}
      {showCancel && (
        <View style={viewStyles.buttonsRow}>
          <View style={viewStyles.buttonHalf}>
            <Button
              type="primary_default"
              appearance="button_medium"
              label={{key: 'CancelRequest.Button'}}
              onPress={handleCancel}
            />
          </View>
        </View>
      )}
    </Card>
    </TouchableOpacity>
  );
};

export default React.memo(FamilyRequestCard);
