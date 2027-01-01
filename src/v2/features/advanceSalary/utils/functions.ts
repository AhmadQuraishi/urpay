import { RootReducer } from '../../../../../App';
import API from 'src/api';
import { SetToast } from 'urpay/redux/redux.actions';
import { COMPLETED_SET } from './constants';
import type { NavigationProp, ParamListBase } from '@react-navigation/core';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';

class Utils {
  resetToRequests = (
    navigation: Pick<NavigationProp<ParamListBase>, 'reset'>
  ): void => {
    navigation.reset({
      index: 0,
      routes: [{ name: PrivateRoutes.ADVANCE_SALARY.REQUESTS }],
    });
  };

  GetApplicationList = async (
    {
      mode = 'append',
      limit = 1,
      offset = 0,
      setHasMore,
      setData,
      offsetRef,
      reqIdRef,
      totalRef,
      onFinally,
    }: {
      mode: 'append' | 'refresh';
      limit?: number;
      offset?: number;
      setHasMore?: (v: boolean) => void;
      setData?: React.Dispatch<React.SetStateAction<any[]>>;
      offsetRef?: React.MutableRefObject<number>;
      reqIdRef: React.MutableRefObject<number>;
      totalRef: React.MutableRefObject<number | null>;
      onFinally?: () => void;
    },
    invalidateCache
  ) => {
    const myReq = reqIdRef ? ++reqIdRef.current : 0;

    try {
      const res =
        await API.API_Calls.AdvanceSalaryV2.AdvanceSalaryGetApplications(
          {
            limit,
            offset,
          },
          invalidateCache
        );

      if (res?.withError) {
        RootReducer.dispatch(
          SetToast(API.getErrorMessage(res.errorCode), 'danger')
        );
        return;
      }

      if (setHasMore && setData && offsetRef) {
        const count = res?.body?.count ?? null;
        const raw = res?.body?.applications ?? [];
        if (typeof count === 'number') {
          totalRef.current = count;
        }

        const newItems = raw.map((app) => ({
          ...app,
          id:
            app.applicationId ??
            app.externalApplicationId ??
            app.collectionTransactionId,
          isCompleted: COMPLETED_SET.has(app.applicationStatus!),
        }));

        if (myReq !== reqIdRef.current) {
          return;
        }

        const nextOffset = offset + newItems.length;
        const hasMoreByCount =
          typeof totalRef.current === 'number'
            ? nextOffset < totalRef.current
            : newItems.length === limit;

        setHasMore(hasMoreByCount);
        setData((prev) =>
          mode === 'refresh' ? newItems : prev.concat(newItems)
        );
        offsetRef.current = nextOffset;
      } else {
        return res;
      }
    } catch (e: any) {
      RootReducer.dispatch(
        SetToast(API.getErrorMessage(e?.errorCode, e), 'danger')
      );
    } finally {
      onFinally?.();
    }
  };
}

const AdvanceSalaryUtils = new Utils();

export default AdvanceSalaryUtils;
