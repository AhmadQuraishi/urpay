import React, {useMemo} from 'react';
import {useSelector} from 'react-redux';
import {getPoiNumber} from 'urpay/redux/redux.selectors';
import View from 'src/v2/components/atoms/view';
import Card from 'src/v2/components/atoms/card';
import {useStyle} from 'src/Theme/useStyle';
import {FamilyRequestDetail} from '../../api/types';
import {formatRequestDateTime} from '../../utils/formatRequestTime';
import {
  isChangeMobileType,
  isWalletLinkingType,
} from '../../utils/isDelinkOrMobileChange';
import {requestTypeName} from '../../utils/requestName';
import DetailItem from '../detailItem';
import styles from './styles';

type RequestDetailsContentProps = {
  requestDetail: FamilyRequestDetail | null;
};

const RequestDetailsContent: React.FC<RequestDetailsContentProps> = ({
  requestDetail,
}) => {
  const viewStyles = useStyle(styles);
  const poiNumber = useSelector(getPoiNumber);

  const showReason = useMemo(
    () =>
      requestDetail?.status === 'REJECTED' && !!requestDetail?.lastUpdateReason,
    [requestDetail?.status, requestDetail?.lastUpdateReason],
  );

  const requestType = useMemo(
    () => requestTypeName(requestDetail?.type),
    [requestDetail],
  );

  const isMobileChangeType = useMemo(
    () => isChangeMobileType(requestDetail?.type),
    [requestDetail?.type],
  );

  const isLinkingWalletType = useMemo(
    () => isWalletLinkingType(requestDetail?.type),
    [requestDetail?.type],
  );

  const showSpaceNumber = useMemo(
    () =>
      isMobileChangeType ||
      isLinkingWalletType ||
      (requestDetail?.status === 'REJECTED' && requestDetail?.lastUpdateReason)
        ? 15
        : 0,
    [
      isLinkingWalletType,
      isMobileChangeType,
      requestDetail?.status,
      requestDetail?.lastUpdateReason,
    ],
  );

  const isOwnRequest = useMemo(
    () => requestDetail?.requesterPOI?.poiNumber === poiNumber,
    [requestDetail?.requesterPOI?.poiNumber, poiNumber],
  );

  return (
    <View style={viewStyles.cardContainer}>
      <Card>
        <DetailItem
          label={{key: 'FWRevamp.Pending.Label3'}}
          value={requestType}
          pageSpace={15}
        />
        <DetailItem
          label={{key: 'FWRevamp.Pending.Label2'}}
          value={formatRequestDateTime(requestDetail?.createDateTime)}
          pageSpace={15}
        />
        <DetailItem
          label={{key: 'FWRevamp.Pending.Label1'}}
          value={formatRequestDateTime(requestDetail?.lastUpdateDateTime)}
          pageSpace={showSpaceNumber}
        />
        {(isMobileChangeType || isLinkingWalletType) && !isOwnRequest ? (
          <DetailItem
            label={{
              key: isMobileChangeType
                ? 'FWRevamp.Pending.Label4'
                : 'general.mobile',
            }}
            value={requestDetail?.mobileNumber?.replace('+966', '0')}
            pageSpace={showReason ? 15 : 0}
          />
        ) : null}
        {showReason ? (
          <DetailItem
            label={{key: 'FWRevamp.Contacts.Label1'}}
            value={requestDetail?.lastUpdateReason}
            pageSpace={0}
          />
        ) : null}
      </Card>
    </View>
  );
};

export default React.memo(RequestDetailsContent);
