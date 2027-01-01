//@flow

import {useCallback, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import {Util} from 'urpay/utils';
import API from '../../../api';
import type {
  CancelEmkanApplicationReqType,
  GetDocumentsResType,
} from '../../../api/emkan.types';
import pickBy from 'lodash/pickBy';
import identity from 'lodash/identity';
import type {ConfirmEmkanApplicationReqType} from '../api/mutation/confirmEmkanApplication/quryType';
import type {UploadEmkanDocumentReqType} from '../api/mutation/uploadEmkanDocument/quryType';

type ReturnType = {
  cancelApplication: (data: CancelEmkanApplicationReqType) => Promise<boolean>,
  submitApplication: (
    data: Record<string, mixed>,
    otp?: string,
    otpToken?: string,
  ) => Promise<string | null>,
  getRequiredDocuments: (
    applicationId: string,
  ) => Promise<null | GetDocumentsResType>,
  confirmEmkanApplication: (
    data: ConfirmEmkanApplicationReqType,
  ) => Promise<boolean>,
  uploadEmkanDocument: (data: UploadEmkanDocumentReqType) => Promise<boolean>,
  applicationLoading: boolean,
};

export const useApplication = (): ReturnType => {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const {t} = useTranslation();

  const cancelApplication = useCallback(
    async (data: CancelEmkanApplicationReqType) => {
      try {
        setLoading(true);
        let response =
          await API.API_Calls.EmkanAPI.EMKAN_API_Calls.CancelEmkanApplication.cancelEmkanApplication(
            data,
          );
        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          return false;
        }
        dispatch(SetToast(t('Emkan.SuccessRequest.SuccessMsg')));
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

  const submitApplication = useCallback(
    async (data: Record<string, mixed>, otp?: string, otpToken?: string) => {
      try {
        setLoading(true);
        const {nid, ...withoutNID} = data;
        const {review, ...withoutNIDAndReview} = withoutNID;
        let clearEmptyValue = pickBy(withoutNIDAndReview, identity);
        clearEmptyValue.employment = pickBy(
          withoutNIDAndReview.employment,
          identity,
        );
        API.setHeaderData({otpToken: otpToken});
        const application =
          await API.API_Calls.EmkanAPI.EMKAN_API_Calls.SubmitApplication.submitApplication(
            {
              nid,
              OTP: otp,
              declaration: clearEmptyValue,
            },
          );

        if (application.withError) {
          dispatch(
            SetToast(
              t(application.errorCode, t('errorCodes.somethingWrong')),
              'danger',
            ),
          );
          return null;
        } else {
          return application?.body?.applicationId;
        }
      } catch (e) {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        return null;
      } finally {
        setLoading(false);
      }
    },
    [dispatch, t],
  );

  const getRequiredDocuments = useCallback(
    async (applicationId: string) => {
      try {
        setLoading(true);
        let requiredDocuments =
          await API.API_Calls.EmkanAPI.EMKAN_API_Calls.GetEmkanRequiredDocuments.getEmkanRequiredDocuments(
            {applicationId},
          );
        if (requiredDocuments?.withError) {
          console.log(
            'requiredDocuments?.withError',
            requiredDocuments?.withError,
          );
          return null;
        } else {
          return requiredDocuments?.body;
        }
      } catch (e) {
        console.log('requiredDocuments?.withError cc', e);
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        return null;
      } finally {
        setLoading(false);
      }
    },
    [dispatch],
  );

  const confirmEmkanApplication = useCallback(
    async (data: ConfirmEmkanApplicationReqType) => {
      try {
        setLoading(true);
        let response =
          await API.API_Calls.EmkanAPI.EMKAN_API_Calls.ConfirmEmkanApplication.confirmEmkanApplication(
            {...data},
          );
        if (response.withError) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          return false;
        } else {
          return true;
        }
      } catch (e) {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        return false;
      } finally {
        setLoading(false);
      }
    },
    [dispatch],
  );

  const uploadEmkanDocument = useCallback(
    async (data: UploadEmkanDocumentReqType) => {
      try {
        setLoading(true);
        let response =
          await API.API_Calls.EmkanAPI.EMKAN_API_Calls.UploadEmkanDocument.uploadEmkanDocument(
            {
              ...data,
            },
          );
        if (response.withError) {
          dispatch(
            SetToast(
              API.getErrorMessage(response.errorCode, response),
              'danger',
            ),
          );
          return false;
        } else {
          dispatch(SetToast(t('Emkan.upload.message.success'), 'success'));
          return true;
        }
      } catch (e) {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        return false;
      } finally {
        setLoading(false);
      }
    },
    [dispatch, t],
  );

  return {
    uploadEmkanDocument,
    confirmEmkanApplication,
    applicationLoading: loading,
    cancelApplication,
    submitApplication,
    getRequiredDocuments,
  };
};
