import { useCallback, useContext, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { t } from 'i18next';
import { Util } from 'urpay/utils';
import { SetToast } from 'src/redux/redux.actions';
import { getUserConsumerId, getUserMobile } from 'src/redux/redux.selectors';
import { FormConfig } from 'src/v2/components/organisms/formBuilder/types';
import { LabelTranslationType } from 'src/v2/components/atoms/text';
import { RegistrationThroughParentContext } from '../../context';
import { ParentRegistrationScreenNames } from '../../types';
import { extractFirstName, normalizeParentMobile } from '../../utils';
import {
  createFamilyRequest,
  createARBFamilyRequest,
  generateOTP,
  setOtpTokenHeader,
  getErrorMessage,
} from '../../api';
import {
  CreateFamilyRequestReq,
  CreateARBFamilyRequestReq,
} from '../../api/types';

type KidNameFormValues = {
  name: string;
};

/**
 * Final step (FormBuilder): collect the kid first name and submit the family
 * link request.
 *  - standard parent -> createFamilyRequest (LINK_TO_FAMILY)
 *  - ARB parent      -> generateOTP + createARBFamilyRequest (LINK_TO_EXTERNAL_FAMILY)
 * On success -> Success screen; on failure a danger toast is shown.
 */
const useController = () => {
  const flow = useContext(RegistrationThroughParentContext);
  const states = flow?.states;
  const dispatch = useDispatch();

  const userConsumerId = useSelector(getUserConsumerId);
  const userMobile = useSelector(getUserMobile);

  const isARB = states?.isARB ?? false;

  const initialValues = useMemo<KidNameFormValues>(
    () => ({ name: states?.name ?? '' }),
    [states?.name],
  );

  const submitButtonLabel = useMemo<LabelTranslationType>(
    () => (isARB ? { key: 'SubmitARB.Button' } : { key: 'Submit.Button' }),
    [isARB],
  );

  const formConfig = useMemo<FormConfig>(
    () => ({
      id: 'enter-kid-name-form',
      sections: [
        {
          name: 'kidName',
          order: 1,
          fields: [
            {
              order: 1,
              name: 'name',
              type: 'text',
              label: { key: 'FamilyWallet.KidName.Label' },
              placeholder: { key: 'FamilyWallet.KidName.Label' },
              validation: [
                {
                  type: 'required',
                  message: { key: 'family.messages.familyRequestName' },
                },
                {
                  type: 'pattern',
                  pattern:
                    '^[a-zA-Z\\u0621-\\u064A]+(\\s[a-zA-Z\\u0621-\\u064A]+)*$',
                  message: { key: 'family.messages.familyRequestName' },
                },
              ],
            },
          ],
        },
      ],
    }),
    [],
  );

  const handleSubmit = useCallback(
    async (values: KidNameFormValues) => {
      const validName = extractFirstName(values.name);
      const canonicalPhone = normalizeParentMobile(states?.phoneNumber ?? '');
      if (!canonicalPhone) {
        dispatch(SetToast(t('family.messages.incorrectMobileNumber'), 'danger'));
        return;
      }

      states?.setState({ name: values.name, submitting: true });

      try {
        if (isARB) {

          const otpRes = await generateOTP(
            userMobile,
            Util.Constants.OTP_GENERATION_PURPOSE.CREATE_ARB_FAMILY_REQUEST,
          );
          if (otpRes.withError) {
            states?.setState({ submitting: false });
            dispatch(SetToast(getErrorMessage(otpRes.errorCode), 'danger'));
            return;
          }
          setOtpTokenHeader(otpRes.body.OTPToken);

          const arbData: CreateARBFamilyRequestReq = {
            familyMemberNickName: validName,
            targetMobileNumber: canonicalPhone,
            requestType: 'LINK_TO_EXTERNAL_FAMILY',
            familyHeadPoi: {
              poiNumber: states?.parentNationalID ?? '',
              poiType: states?.parentPoiType ?? '',
            },
          };
          const res = await createARBFamilyRequest(arbData);
          if (res.withError) {
            states?.setState({ submitting: false });
            dispatch(SetToast(getErrorMessage(res.errorCode), 'danger'));
            return;
          }
        } else {
          const data: CreateFamilyRequestReq = {
            familyMemberFirstNameEn: validName,
            familyMemberFirstNameAr: validName,
            familyMemberNewMobileNumber: userMobile,
            familyRequestType: 'LINK_TO_FAMILY',
            receiverMobileNumber: canonicalPhone,
            requesterConsumerId: userConsumerId,
          };
          const parentNationalID = states?.parentNationalID;
          if (parentNationalID) {
            data.receiverPoiNumber = parentNationalID;
            data.receiverPoiType = Util.Functions.GetIDType(parentNationalID);
          }
          const res = await createFamilyRequest(data);
          if (res.withError) {
            states?.setState({ submitting: false });
            if (res.errorCode == "E430198") {
              flow?.goToScreen(ParentRegistrationScreenNames.SUCCESS);
            } else {
              dispatch(SetToast(getErrorMessage(res.errorCode), 'danger'));
            }
            return;
          }
        }

        states?.setState({ submitting: false });
        flow?.goToScreen(ParentRegistrationScreenNames.SUCCESS);
      } catch (error) {
        states?.setState({ submitting: false });
        if (error?.errorCode == "E430198") {
          flow?.goToScreen(ParentRegistrationScreenNames.SUCCESS);
        } else {
          dispatch(
            SetToast(getErrorMessage((error as any)?.errorCode, error), 'danger'),
          );
        }
      }
    },
    [isARB, states, flow, dispatch, userMobile, userConsumerId],
  );

  return { formConfig, initialValues, handleSubmit, submitButtonLabel };
};

export default useController;
