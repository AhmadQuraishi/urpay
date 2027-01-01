import React, {useMemo} from 'react';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import useController from './useController';
import View from 'src/v2/components/atoms/view';
import VerticalCellView from 'src/v2/components/molecules/verticalCellView';
import Button from 'src/v2/components/atoms/button';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import {CellType} from 'src/v2/components/organisms/cardDetails/constants';
import {useShareInviteLink} from 'src/v2/features/musand/hooks/useShareInviteLink';
import {useInviteContext} from '../../context/inviteContext';
import {EntitlementWrapper} from 'src/components/entitlementWrapper';
import {Util} from 'urpay/utils';

const EmployeeDetails = ({route}) => {
  const {details, userId} = route?.params;
  const viewStyle = useStyle(styles);
  const {getInviteStatus, markInvited, refreshKey} = useInviteContext();
  const {onSchedulePaymentPress, onPayPress, employeeDetailsMapper} =
    useController({employeeDetails: details, userId});
  const inviteStatus = getInviteStatus(userId);
  const onShareClick = useShareInviteLink();

  const inviteButton = useMemo(() => {
    return (
      <View style={viewStyle.nonUrpayButtonContainer}>
        <Button
          label={{
            key: inviteStatus.invited ? 'Invited.Status' : 'Invite.Button',
          }}
          type={inviteStatus.invited ? 'primary_disabled' : 'primary_default'}
          appearance="button_medium"
          onPress={() => {
            if (inviteStatus.canInviteAgain) {
              onShareClick();
              markInvited(userId);
            }
          }}
          iconName="urpayIcon#revamp"
          disabled={inviteStatus.invited && !inviteStatus.canInviteAgain}
        />
      </View>
    );
  }, [
    inviteStatus,
    markInvited,
    onShareClick,
    userId,
    viewStyle.nonUrpayButtonContainer,
    refreshKey,
  ]);

  return (
    <ScreenWithScroll
      headerProps={{
        headerLabel: {key: 'neoMusaned.Details.Title'},
        closeIndicator: 'POP',
      }}>
      <View style={viewStyle.container}>
        <VerticalCellView
          imageName={details?.image}
          text={details?.laborName}
          title={details?.laborName}
          subtitle={details?.mobile}
          size="large"
          badgeIconName={details?.urpayUserFlag ? 'UrpayBadge' : ''}
          badgeSize="large"
        />
        {details?.urpayUserFlag ? (
          <View style={viewStyle.urpayButtonsContainer}>
            <Button
              label={{key: 'Pay.IconicButton'}}
              type="primary_default"
              appearance="button_medium"
              onPress={onPayPress}
              iconName="bill"
              style={viewStyle.button}
            />
            <EntitlementWrapper pageKey={Util.Constants.ITEM_ENTITLEMENTS.MUSANED_SCHEDULE_PAYMENT}>
              <Button
                label={{key: 'Schedule.Tab'}}
                type="secondary_default"
                appearance="button_medium"
                onPress={onSchedulePaymentPress}
                iconName="calendariii"
                style={viewStyle.button}
              />
            </EntitlementWrapper>
          </View>
        ) : (
          inviteButton
        )}
        <CardDetails
          data={employeeDetailsMapper}
          cellType={CellType.KEY_VAL_CELL_VIEW}
        />
      </View>
    </ScreenWithScroll>
  );
};

export default EmployeeDetails;
