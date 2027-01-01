//@flow

import {useCallback, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import pickBy from 'lodash/pickBy';
import identity from 'lodash/identity';
import API from '../../../api';
import type {GetDeclaration} from '../api/query/getDeclaration/quryType';

type ReturnType = {
  getDeclaration: () => Promise<boolean | GetDeclaration>,
  setDeclaration: (data: Record<string, mixed>) => Promise<boolean>,
  declarationLoading: boolean,
};

export const useDeclaration = (): ReturnType => {
  const [declarationLoading, setLoading] = useState(false);

  const dispatch = useDispatch();
  const {t} = useTranslation();

  const getDeclaration = useCallback(async () => {
    try {
      setLoading(true);
      let declaration =
        await API.API_Calls.EmkanAPI.EMKAN_API_Calls.GetDeclaration.getDeclaration();

      if (declaration.withError) {
        dispatch(
          SetToast(API.getErrorMessage(declaration.errorCode), 'danger'),
        );
        return false;
      } else {
        return declaration?.body;
      }
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      return false;
    } finally {
      setLoading(false);
    }
  }, [dispatch]);

  const setDeclaration = useCallback(
    async (data: Record<string, mixed>) => {
      let clearEmptyValue = pickBy(data, identity);
      clearEmptyValue.employment = pickBy(data.employment, identity);

      try {
        setLoading(true);

        const declaration =
          await API.API_Calls.EmkanAPI.EMKAN_API_Calls.SetDeclaration.setDeclaration(
            {
              declaration: {...clearEmptyValue},
            },
          );
        if (declaration.withError) {
          dispatch(
            SetToast(
              t(declaration.errorCode, t('errorCodes.somethingWrong')),
              'danger',
            ),
          );
          return false;
        }
        return true;
      } catch (e) {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        return false;
      } finally {
        setLoading(false);
      }
    },
    [dispatch, t],
  );

  return {getDeclaration, setDeclaration, declarationLoading};
};
