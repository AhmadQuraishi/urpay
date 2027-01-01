import React, {useCallback, useMemo} from 'react';
import {useNavigation} from '@react-navigation/core';
import Card from 'src/v2/components/atoms/card';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import Button from 'src/v2/components/atoms/button';
import AvatarView from 'src/v2/components/atoms/avatar';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import {Util} from 'urpay/utils';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {FamilyRequestItem, FamilyRequestStatus} from '../../api/types';
import {useKidAccount} from '../../hooks/useKidAccount';
import {formatRequestDate} from '../../utils/formatRequestTime';
import {requestName, username} from '../../utils/requestName';
import {statusLabel} from '../../utils/statusLabel';
import styles from './styles';

type RequestListItemProps = {
  isLogin?: boolean;
  item: FamilyRequestItem;
  onPressReject: (item: FamilyRequestItem) => void;
  onPressApprove: (item: FamilyRequestItem) => void;
  onRefreshRequest?: (
    status?: FamilyRequestStatus | boolean,
    tabChanged?: boolean,
  ) => Promise<void> | void;
  selectedTabIndex?: number;
};

const RequestListItem: React.FC<RequestListItemProps> = ({
  item,
  onPressApprove,
  onPressReject,
  onRefreshRequest,
  selectedTabIndex,
  isLogin,
}) => {
  const viewStyles = useStyle(styles);
  const {AppStylesV2} = useTheme();
  const navigation = useNavigation<any>();
  const {isKidAccount} = useKidAccount();

  const name = useMemo(() => username(item), [item]);
  const requestTitle = useMemo(() => requestName(item.type), [item.type]);

  const handlePress = useCallback(() => {
    navigation.navigate(PrivateRoutes.FAMILY_REQUESTS_V2.DETAILS, {
      id: item?.id,
      onRefreshRequest,
      selectedTabIndex,
      isLogin,
    });
  }, [navigation, onRefreshRequest, selectedTabIndex, item?.id, isLogin]);

  const showActionButtons = useMemo(
    () => !isKidAccount && item?.statusCategory === 'PENDING',
    [isKidAccount, item?.statusCategory],
  );

  const statusItem = useMemo(
    () => statusLabel(AppStylesV2)[item?.status],
    [item?.status, AppStylesV2],
  );

  const bgColor = useMemo(() => Util.Functions.GetNameBgColor(name), [name]);

  const profileImg = useMemo(
    () => Util.Functions.GetProfileImageURI(item?.profilePicture),
    [item?.profilePicture],
  );

  const handleReject = useCallback(() => onPressReject(item), [
    item,
    onPressReject,
  ]);

  const handleApprove = useCallback(() => onPressApprove(item), [
    item,
    onPressApprove,
  ]);

  return (
    <Card
      onPress={handlePress}
      style={viewStyles.card}
      analyticsLabel={{key: 'ViewDetails.Button'}}>
      <View style={viewStyles.row}>
        <Text
          label={requestTitle}
          textSize="M"
          color={AppStylesV2.content_heading}
          style={viewStyles.textWidthHalf}
        />
        {item?.statusCategory === 'CLOSED' ? (
          <Text
            label={statusItem?.label}
            textSize="S"
            align="end"
            color={statusItem?.color}
            style={viewStyles.textWidthClosed}
          />
        ) : null}
      </View>
      <View style={viewStyles.dateSpace} />
      <Text
        label={formatRequestDate(item?.createDateTime)}
        textSize="XS"
        color={AppStylesV2.content_paragraph}
      />
      {!isKidAccount ? (
        <>
          <View style={viewStyles.avatarSpace} />
          <View style={viewStyles.avatar}>
            <AvatarView
              text={item?.profilePicture ? undefined : name}
              imageName={item?.profilePicture ? profileImg : undefined}
              backgroundColor={bgColor}
              size="small"
            />
            <View style={viewStyles.avatarNameSpace} />
            <Text
              label={name}
              textSize="S"
              color={AppStylesV2.content_heading}
            />
          </View>
        </>
      ) : null}
      {showActionButtons ? (
        <View style={viewStyles.buttons}>
          <View style={viewStyles.buttonHalf}>
            <Button
              type="secondary_default"
              appearance="button_small"
              onPress={handleReject}
              label={{key: 'Reject.Button'}}
            />
          </View>
          <View style={viewStyles.buttonSpacing} />
          <View style={viewStyles.buttonHalf}>
            <Button
              type="primary_default"
              appearance="button_small"
              label={{key: 'Approve.Button'}}
              onPress={handleApprove}
            />
          </View>
        </View>
      ) : null}
      {isKidAccount ? (
        <View style={viewStyles.viewDetailsButton}>
          <Button
            type="secondary_default"
            appearance="button_small"
            onPress={handlePress}
            label={{key: 'ViewDetails.Button'}}
          />
        </View>
      ) : null}
    </Card>
  );
};

export default React.memo(RequestListItem);
