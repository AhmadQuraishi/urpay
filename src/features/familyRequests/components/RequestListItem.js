//@flow
import type {GetFamilyRequestDetailsResType} from '../api/familyRequests.types';
import type {Node} from 'react';

import {Avatar} from '../../../components/Avatar';
import Button from '../../../components/ButtonV2';
import Card from '../../../components/CardV2';
import Text from '../../../components/TextV2';
import {PrivateRoutes} from '../../../routes/RoutesList';
import {useKidAccount} from '../hooks/useKidAccount';
import {formatRequestDate} from '../utils/formatRequestTime';
import {requestName, username} from '../utils/requestName';
import {statusLabel} from '../utils/statusLabel';
import {useNavigation} from '@react-navigation/core';

import React, {useCallback, useMemo} from 'react';
import {useTranslation} from 'react-i18next';
import {StyleSheet, View} from 'react-native';
import {PageSpace} from 'urpay/components';
import {Util} from 'urpay/utils';
import getTestId from 'urpay/utils/getTestId';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  isLogin?: boolean,
  item: GetFamilyRequestDetailsResType,
  onPressReject: (item: GetFamilyRequestDetailsResType) => void,
  onPressApprove: (item: GetFamilyRequestDetailsResType) => void,
  onRefreshRequest?: (
    status: GetFamilyRequestDetailsResType['status'],
    tabChanged: boolean
  ) => Promise<void> | void,
  selectedTabIndex?: number,
};

const RequestListItem = ({
  item,
  onPressApprove,
  onPressReject,
  onRefreshRequest,
  selectedTabIndex,
  isLogin,
}: Props): Node => {
  const {AppStylesV2} = useTheme();
  const {t, i18n} = useTranslation();
  const navigation = useNavigation();

  const name = useMemo(() => username(item), [item]);

  const handlePress = useCallback(() => {
    navigation.navigate(PrivateRoutes.FAMILY_REQUEST.FAMILY_REQUEST_DETAILS, {
      id: item?.id,
      onRefreshRequest,
      selectedTabIndex,
      isLogin,
    });
  }, [onRefreshRequest, selectedTabIndex, item?.id, isLogin]);

  const requestTitle = useMemo(() => requestName(item.type), [item.type]);

  const {isKidAccount} = useKidAccount();

  const hideButton = useMemo(() => {
    return !isKidAccount && item?.statusCategory === 'PENDING';
  }, [isKidAccount, item?.statusCategory]);

  const statusItem = useMemo(() => statusLabel()[item?.status], [item?.status]);

  const bgColor = useMemo(() => Util.Functions.GetNameBgColor(name), [name]);

  const profileImg = useMemo(
    () => Util.Functions.GetProfileImageURI(item?.profilePicture),
    [item?.profilePicture]
  );

  const handleReject = useCallback(() => {
    onPressReject(item);
  }, [item]);

  const handleApprove = useCallback(() => {
    onPressApprove(item);
  }, [item]);

  return (
    <Card
      onPress={handlePress}
      withShadow
      {...getTestId('Card.dd9c13c3-55df-4296-8ef0-503bf4d2589b')}>
      <View
        {...getTestId('View.f827727b-1876-4fbe-b27f-1da60be6e99b')}
        style={styles.cardView}>
        <View style={styles.row}>
          <Text
            {...getTestId('Text.4c4e66b6-f889-4a1f-827c-b119f3b0dce2')}
            size={16}
            weight="regular"
            style={styles.textWidthHalf}
            color={AppStylesV2.content_heading}>
            {requestTitle}
          </Text>
          {item?.statusCategory === 'CLOSED' ? (
            <Text
              {...getTestId('Text.4c4e66b6-f889-4a1f-827c-b119f3b0dce2')}
              size={14}
              weight="regular"
              align="right"
              style={styles.textWidthClosed}
              color={statusItem?.color}>
              {statusItem?.label}
            </Text>
          ) : null}
        </View>
        <PageSpace
          {...getTestId('PageSpace.e492cd5a-a152-4ce8-94fb-9984031956d6')}
          size={7}
        />
        <Text
          {...getTestId('Text.d26076e1-2407-4439-8693-4b46b3a724e7')}
          size={12}
          weight="regular"
          color={AppStylesV2.content_paragraph}>
          {formatRequestDate(item?.createDateTime)}
        </Text>
        {!isKidAccount ? (
          <>
            <PageSpace
              {...getTestId('PageSpace.674fa24e-5f1e-4738-a251-6ec34d7fca2f')}
              size={15}
            />
            <View
              {...getTestId('View.bef4c847-4c35-47b5-9399-40a024f8cfe0')}
              style={styles.avatar}>
              <Avatar
                {...getTestId('Avatar.5c3abce9-e561-4cde-9ca4-bf7f33ccb833')}
                color={AppStylesV2.content_inverted}
                name={item?.profilePicture ? profileImg : name}
                type={item?.profilePicture ? 'img' : 'text'}
                size={24}
                bgColor={bgColor}
              />
              <PageSpace
                {...getTestId('PageSpace.81932148-4076-49c2-9544-8b0720bdcefc')}
                size={7}
                isHorizontal
              />
              <Text
                {...getTestId('Text.838fcec2-d995-4e57-a4f6-106f0ad66cc3')}
                size={14}
                weight="regular"
                color={AppStylesV2.content_heading}>
                {name}
              </Text>
            </View>
          </>
        ) : null}
        {hideButton ? (
          <>
            <PageSpace
              {...getTestId('PageSpace.90db58e0-4971-4ede-bd75-a7296d95912e')}
              size={20}
            />
            <View
              {...getTestId('View.7ae220cd-fe60-4499-90f1-f4a6662ffde6')}
              style={styles.buttons}>
              <Button
                {...getTestId('Button.35162b15-1793-4ceb-93a2-6c450ed44d66')}
                style={styles.buttonWidth}
                type="secondary"
                size="small"
                action={handleReject}
                label={t('Reject.Button')}
              />
              <Button
                {...getTestId('Button.41f88f71-cfd3-43fc-a7bc-b42b02dc1c43')}
                style={styles.buttonWidth}
                type="primary"
                label={t('Approve.Button')}
                action={handleApprove}
                size="small"
              />
            </View>
          </>
        ) : null}
        {isKidAccount ? (
          <>
            <PageSpace
              {...getTestId('PageSpace.aa25641f-8b1d-4b8a-8dda-d1831b92e570')}
              size={20}
            />
            <Button
              {...getTestId('Button.adba36d9-6d15-4403-b84a-1878eb78653c')}
              style={styles.buttonFullWidth}
              type="secondary"
              size="small"
              action={handlePress}
              label={t('ViewDetails.Button')}
            />
          </>
        ) : null}
      </View>
    </Card>
  );
};

export default RequestListItem;

const styles = StyleSheet.create({
  cardView: {
    justifyContent: 'center',
  },
  row: {
    flexDirection: 'row',
  },
  textWidthHalf: {
    width: Util.Functions.GetDeviceDimensions().width / 2,
  },
  textWidthClosed: {
    width: Util.Functions.GetDeviceDimensions().width / 2.9,
  },
  avatar: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  buttonWidth: {
    width: Util.Functions.GetDeviceDimensions().width / 2.5,
  },
  buttonFullWidth: {
    width: Util.Functions.GetDeviceDimensions().width / 1.17,
  },
});
