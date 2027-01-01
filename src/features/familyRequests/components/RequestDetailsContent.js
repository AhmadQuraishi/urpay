//@flow

import type {GetFamilyRequestDetailsResType} from '../api/familyRequests.types';
import type {Node} from 'react';

import Card from '../../../components/CardV2';
import DetailItem from '../components/DetailItem';
import {formatRequestDateTime} from '../utils/formatRequestTime';
import {
  isChangeMobileType,
  isWalletLinkingType,
} from '../utils/isDelinkOrMobileChange';
import {requestTypeName} from '../utils/requestName';
import React, {useMemo} from 'react';
import {useTranslation} from 'react-i18next';
import {StyleSheet, View} from 'react-native';
import getTestId from 'urpay/utils/getTestId';
import {useStyle} from 'src/Theme/useStyle';
import {useSelector} from 'react-redux';
import {getPoiNumber} from 'urpay/redux/redux.selectors';

type Props = {
  requestDetail: GetFamilyRequestDetailsResType | null,
};

export const RequestDetailsContent = ({requestDetail}: Props): Node => {
  const styles = useStyle(style);
  const {t} = useTranslation();

  const poiNumber = useSelector(getPoiNumber);

  const showReason = useMemo(
    () =>
      requestDetail?.status === 'REJECTED' && requestDetail?.lastUpdateReason,
    [requestDetail?.status, requestDetail?.lastUpdateReason]
  );

  const requestType = useMemo(
    () => requestTypeName(requestDetail?.type),
    [requestDetail]
  );

  const isMobileChangeType = useMemo(
    () => isChangeMobileType(requestDetail?.type),
    [requestDetail?.type]
  );

  const isLinkingWalletType = useMemo(
    () => isWalletLinkingType(requestDetail?.type),
    [requestDetail?.type]
  );

  const showSpaceNumber = useMemo(() => {
    return isMobileChangeType ||
      isLinkingWalletType ||
      (requestDetail?.status === 'REJECTED' && requestDetail?.lastUpdateReason)
      ? 15
      : 0;
  }, [
    isLinkingWalletType,
    isMobileChangeType,
    requestDetail?.type,
    requestDetail?.status,
    requestDetail?.lastUpdateReason,
  ]);

  const isOwnRequest = useMemo(
    () => requestDetail?.requesterPOI?.poiNumber === poiNumber,
    [requestDetail?.requesterPOI?.poiNumber, poiNumber]
  );

  return (
    <View
      {...getTestId('View.f53a4f74-0f0f-4c3b-bd4e-f4f8addc49af')}
      style={styles.cardContainer}>
      <Card {...getTestId('Card.f2eb22a3-d451-49e9-8f81-9096bd088229')}>
        <DetailItem
          {...getTestId('DetailItem.a4418ba3-3f70-46ef-82d6-89b10ef5971f')}
          label={t('FWRevamp.Pending.Label3')}
          value={requestType}
          pageSpace={15}
        />
        <DetailItem
          {...getTestId('DetailItem.1b9ed723-c9b7-43d4-9478-69b9c145e5cb')}
          label={t('FWRevamp.Pending.Label2')}
          value={formatRequestDateTime(requestDetail?.createDateTime)}
          pageSpace={15}
        />
        <DetailItem
          {...getTestId('DetailItem.5fd187ef-a70d-4c45-b86b-78fa522b1d55')}
          label={t('FWRevamp.Pending.Label1')}
          value={formatRequestDateTime(requestDetail?.lastUpdateDateTime)}
          pageSpace={showSpaceNumber}
        />
        {(isMobileChangeType || isLinkingWalletType) && !isOwnRequest ? (
          <DetailItem
            {...getTestId('DetailItem.97a9065a-79dc-4386-96df-fabbf0404ebc')}
            label={t(
              isMobileChangeType ? 'FWRevamp.Pending.Label4' : 'general.mobile'
            )}
            value={requestDetail?.mobileNumber?.replace('+966', '0')}
            pageSpace={showReason ? 15 : 0}
          />
        ) : null}
        {showReason ? (
          <DetailItem
            {...getTestId('DetailItem.5fd187ef-a70d-4c45-b86b-78fa522b1d55')}
            label={t('FWRevamp.Contacts.Label1')}
            value={requestDetail?.lastUpdateReason}
            pageSpace={0}
          />
        ) : null}
      </Card>
    </View>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    cardContainer: {
      paddingHorizontal: AppStylesV2.page_padding,
    },
  });
