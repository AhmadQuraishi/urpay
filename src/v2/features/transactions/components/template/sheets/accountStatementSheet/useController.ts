import {useCallback, useMemo} from 'react';
import {useDispatch} from 'react-redux';
import moment from 'moment';
import API from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';

export interface AccountStatementReturn {
  pdfUrl: string;
  headerTitle: string;
}

export const useAccountStatementController = () => {
  const dispatch = useDispatch();


  const api = useMemo(
      () => ({
        accountStatement: API.API_Calls.AccountStatement,
      }),
      []
    );

  const generateStatement = useCallback(
    async (
      fromDate: string,
      toDate: string
    ): Promise<AccountStatementReturn | null> => {
      try {
        const formattedFrom = moment(fromDate)
          .locale('en')
          .format('YYYY-MM-DD');
        const formattedTo = moment(toDate).locale('en').format('YYYY-MM-DD');

        const response =
          await api.accountStatement.generateAccountStatementRequest({
            fromDate: formattedFrom,
            toDate: formattedTo,
          });

        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          return null;
        }

        const pdfUrl = response.body.statementFile;
        const headerTitle = `URPAY_Bank_Statement_${formattedFrom}--${formattedTo}.pdf`;

        return {pdfUrl, headerTitle};
      } catch (e: any) {
        dispatch(SetToast(API.getErrorMessage(e?.errorCode, e), 'danger'));
        return null;
      }
    },
    [dispatch]
  );

  return {generateStatement};
};
