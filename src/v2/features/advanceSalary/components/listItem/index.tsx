import React, { useCallback, useMemo, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigation } from '@react-navigation/core';

import API from 'src/api';
import { SetToast } from 'urpay/redux/redux.actions';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import type { BottomSheetRef } from 'src/v2/components/organisms/bottomSheet';
import Card from 'src/v2/components/atoms/card';
import Button from 'src/v2/components/atoms/button';
import Text from 'src/v2/components/atoms/text';
import View from 'src/v2/components/atoms/view';
import CancelModal from '../cancelModal';
import styles from './styles';
import type {
  ApplicationItem,
  AdvanceSalaryCancelApplicationReqType,
} from '../../api/types';
import Avatar from 'src/v2/components/atoms/avatar';
import Icon from 'src/v2/components/atoms/media/icon';

type Props = {
  item: ApplicationItem;
  fetchPage?: () => void;
};

const ListItem: React.FC<Props> = ({ item, fetchPage }) => {
  const [cancelling, setCancelling] = useState(false);
  const { AppStylesV2 } = useTheme();
  const viewStyle = useStyle(styles);
  const navigation = useNavigation<any>();
  const { applicationId, applicationStatus, createAndUpdateDetails } =
    item || {};
  const dispatch = useDispatch();
  const cancelModalRef = useRef<BottomSheetRef>(null);

  const STATUS_COLORS = useMemo(
    () => ({
      DOCUMENT_SIGNING: {
        color: AppStylesV2.content_positive,
        badgeBGColor: AppStylesV2.background_light_positive,
        label: { key: 'Approved.Status' },
        action: () =>
          navigation.navigate(PrivateRoutes.ADVANCE_SALARY.CONTRACTS, {
            applicationId,
          }),
      },
      IVR_WAITING: {
        color: AppStylesV2.content_positive,
        badgeBGColor: AppStylesV2.background_light_positive,
        label: { key: 'Approved.Status' },
        action: () =>
          navigation.navigate(PrivateRoutes.ADVANCE_SALARY.CONFIRMATION, {
            applicationId,
          }),
      },
      AWAITING_DISBURSEMENT: {
        color: AppStylesV2.content_positive,
        badgeBGColor: AppStylesV2.background_light_positive,
        label: { key: 'AwaitingDisbursement.Status' },
      },
      OFFER_SENT: {
        color: AppStylesV2.content_secondary,
        badgeBGColor: AppStylesV2.background_light_warning,
        label: { key: 'Pending.Status' },
        withCancel: true,
        action: () =>
          navigation.navigate(PrivateRoutes.ADVANCE_SALARY.CONFIRMATION, {
            applicationId,
          }),
      },
      INITIATED: {
        color: AppStylesV2.content_secondary,
        badgeBGColor: AppStylesV2.background_light_warning,
        label: { key: 'Pending.Status' },
        withCancel: true,
        action: () =>
          navigation.navigate(PrivateRoutes.ADVANCE_SALARY.CONFIRMATION, {
            applicationId,
          }),
      },
      PENDING_DECISION: {
        disclaimer: { key: 'Urpay.AdvSalaryRev' },
        color: AppStylesV2.content_secondary,
        badgeBGColor: AppStylesV2.background_light_warning,
        label: { key: 'Pending.Status' },
      },
      COLLECTED: {
        color: AppStylesV2.content_positive,
        badgeBGColor: AppStylesV2.background_light_positive,
        label: { key: 'Completed.Status' },
      },
      CLAIMED: {
        color: AppStylesV2.content_positive,
        badgeBGColor: AppStylesV2.background_light_positive,
        label: { key: 'Completed.Status' },
      },
      CANCELLED: {
        color: AppStylesV2.content_disabled,
        badgeBGColor: AppStylesV2.background_disabled,
        label: { key: 'Canceled.Status' },
      },
      REJECTED: {
        color: AppStylesV2.content_negative,
        badgeBGColor: AppStylesV2.background_light_negative,
        label: { key: 'Rejected.Status' },
      },
      EXPIRED: {
        color: AppStylesV2.content_disabled,
        badgeBGColor: AppStylesV2.background_disabled,
        label: { key: 'Expired.Status' },
      },
      ERROR: {
        color: AppStylesV2.content_negative,
        badgeBGColor: AppStylesV2.background_light_negative,
        label: { key: 'Failed.Status' },
      },
    }),
    [AppStylesV2, navigation, applicationId]
  );

  const { color, badgeBGColor, label, action, withCancel, disclaimer } =
    (STATUS_COLORS as any)[applicationStatus] || {};

  const badgeStyle = useMemo(
    () => ({ ...viewStyle.badge, backgroundColor: badgeBGColor }),
    [viewStyle, badgeBGColor]
  );

  const closeCancelModal = useCallback(() => {
    cancelModalRef.current?.close?.();
  }, []);

  const openCancelModal = useCallback(() => {
    cancelModalRef.current?.open?.();
  }, []);

  const onCancelApplication = useCallback(async () => {
    try {
      setCancelling(true);
      const req: AdvanceSalaryCancelApplicationReqType = {
        applicationId: String(applicationId),
        input: { action: 'CANCEL' },
      } as any;

      const response =
        await API.API_Calls.AdvanceSalaryV2.AdvanceSalaryCancelApplication(req);
      if (response?.withError) {
        dispatch(
          SetToast(
            (await import('src/api')).default.getErrorMessage(
              response.errorCode
            ),
            'danger'
          )
        );
        return;
      }

      closeCancelModal();
      fetchPage?.();
    } catch (e: any) {
      dispatch(SetToast(API.getErrorMessage(e?.errorCode), 'danger'));
    } finally {
      setCancelling(false);
    }
  }, [applicationId, dispatch, fetchPage, closeCancelModal]);

  return (
    <Card style={viewStyle.card}>
      <View style={viewStyle.headerRow}>
        <Avatar
          fill={AppStylesV2.content_inverted}
          iconInCenter
          iconName="EmkanRequest"
          backgroundColor={AppStylesV2.purple}
          withBorder={false}
        />
        <View style={viewStyle.leftCol}>
          <Text
            label={
              applicationId
                ? 'RequestID-' + String(applicationId).substring(0, 6)
                : { key: 'Emkan.SalElig.Label1' }
            }
            textSize="M"
            color={AppStylesV2.content_body}
            weight={'regular'}
          />
          <View style={viewStyle.spacer5} />
          <Text
            label={{
              key: createAndUpdateDetails?.createDate
                ? createAndUpdateDetails.createDate
                : 'Empty',
            }}
            textSize="S"
            color={AppStylesV2.content_paragraph}
          />
        </View>
        <View style={badgeStyle}>
          <Text label={label} textSize="XS" color={color} weight={'regular'} />
        </View>
      </View>
      {!!disclaimer && (
        <View style={viewStyle.iconContainer}>
          <Icon
            name={'warningIcon'}
            width={20}
            height={20}
            fill={AppStylesV2.content_action}
          />
          <Text
            label={disclaimer}
            textSize="S"
            style={viewStyle.disclaimerText}
            color={AppStylesV2.content_action}
          />
        </View>
      )}
      {!!(action || withCancel) && (
        <View style={viewStyle.actionRow}>
          {!!withCancel && (
            <View style={viewStyle.flex1}>
              <Button
                appearance={'button_large'}
                onPress={openCancelModal}
                label={{ key: 'Cancel.Button' }}
                disabled={cancelling}
              />
            </View>
          )}
          {!!action && (
            <View style={viewStyle.flex1}>
              <Button
                onPress={action}
                label={{ key: 'Complete.Button' }}
                appearance={'button_large'}
              />
            </View>
          )}
        </View>
      )}
      <CancelModal modalRef={cancelModalRef} onCancel={onCancelApplication} />
    </Card>
  );
};

export default React.memo(ListItem);
