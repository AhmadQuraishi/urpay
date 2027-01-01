import { useCallback, useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import moment from 'moment';
import API from 'src/api';
import { SetToast } from 'src/redux/redux.actions';
import { getUserDateOfBirth } from 'src/redux/redux.selectors';
import { Util } from 'src/util';
import { getFamilyRequests } from 'src/v2/features/familyRequests/api';

const useController = () => {
  const dispatch = useDispatch();
  const birthDate = useSelector(getUserDateOfBirth);

  const [hasPendingDelinkRequest, setHasPendingDelinkRequest] = useState(false);
  const [delinkRequestLoading, setDelinkRequestLoading] = useState(false);

  const hasRejectedDelinkRequest = useMemo(() => {
    if (!birthDate) {
      return true;
    }

    const kidAge = moment.duration(moment().diff(moment(birthDate)));
    return kidAge.asYears() < 15;
  }, [birthDate]);

  useEffect(() => {
    if (hasRejectedDelinkRequest) {
      setHasPendingDelinkRequest(false);
      setDelinkRequestLoading(false);
      return;
    }

    let isMounted = true;
    const fetchDelinkRequests = async () => {
      setDelinkRequestLoading(true);

      try {
        const delinkRequests = await getFamilyRequests({
          limit: 30,
          offset: 0,
          requestUserRole: API.CONSTANTS.REQUEST_MONEY_LIST_USER_ROLE
            .REQUESTER as any,
          requestType: 'DELINK_FROM_FAMILY',
          status: 'PENDING',
          invalidateCache: false,
        });

        if (!isMounted) {
          return;
        }

        const pendingRequests = delinkRequests?.familyRequests?.filter(
          (req: any) =>
            req.status === Util.Constants.FAMILY_REQUEST_STATUS.PENDING
        );

        setHasPendingDelinkRequest((pendingRequests?.length ?? 0) > 0);
      } catch (e: any) {
        if (isMounted) {
          dispatch(SetToast(API.getErrorMessage(e?.errorCode, e), 'danger'));
        }
      } finally {
        if (isMounted) {
          setDelinkRequestLoading(false);
        }
      }
    };

    fetchDelinkRequests();

    return () => {
      isMounted = false;
    };
  }, [dispatch, hasRejectedDelinkRequest]);

  const shouldShowUnlinkButton = useMemo(
    () => !hasRejectedDelinkRequest && !delinkRequestLoading,
    [hasRejectedDelinkRequest, delinkRequestLoading]
  );

  const markDelinkRequestPending = useCallback(() => {
    setHasPendingDelinkRequest(true);
  }, []);

  return {
    hasPendingDelinkRequest,
    shouldShowUnlinkButton,
    markDelinkRequestPending,
  };
};

export default useController;
