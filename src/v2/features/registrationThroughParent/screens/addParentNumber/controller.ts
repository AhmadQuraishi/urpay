import {useCallback, useContext, useMemo} from 'react';
import {useDispatch} from 'react-redux';
import {t} from 'i18next';
import {SetToast} from 'src/redux/redux.actions';
import {FormConfig} from 'src/v2/components/organisms/formBuilder/types';
import {RegistrationThroughParentContext} from '../../context';
import {ParentRegistrationScreenNames} from '../../types';
import {normalizeParentMobile, lookupParent} from '../../utils';
import {getErrorMessage} from '../../api';

type ParentNumberFormValues = {
  phoneNumber: string;
};

/**
 * Step 1 (FormBuilder): collect the parent mobile number, look the parent up,
 * then branch:
 *  - UrPay / ARB parent -> numberOfSteps = 2 -> EnterKidName
 *  - unknown parent     -> numberOfSteps = 3 -> AddParentNationalId
 *
 * A danger toast is shown when the lookup (contacts filter / arb-customer) fails.
 */
const useController = () => {
  const flow = useContext(RegistrationThroughParentContext);
  const states = flow?.states;
  const dispatch = useDispatch();

  const initialValues = useMemo<ParentNumberFormValues>(
    () => ({phoneNumber: states?.phoneNumber ?? ''}),
    [states?.phoneNumber],
  );

  const formConfig = useMemo<FormConfig>(
    () => ({
      id: 'add-parent-number-form',
      sections: [
        {
          name: 'parentMobile',
          order: 1,
          fields: [
            {
              order: 1,
              name: 'phoneNumber',
              type: 'number',
              label: {key: 'Verification.ParentMN.Label'},
              placeholder: {key: 'Verification.ParentMN.Label'},
              maxLength: 10,
              validation: [
                {
                  type: 'required',
                  message: {key: 'family.messages.incorrectMobileNumber'},
                },
                {
                  type: 'pattern',
                  pattern: '^05[0-9]{8}$',
                  message: {key: 'Verification.ParentMN.Placeholder'},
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
    async (values: ParentNumberFormValues) => {
      const canonical = normalizeParentMobile(values.phoneNumber);
      if (!canonical) {
        dispatch(
          SetToast(t('family.messages.incorrectMobileNumber'), 'danger'),
        );
        return;
      }

      try {
        states?.setState({phoneNumber: values.phoneNumber, submitting: true});

        const result = await lookupParent(canonical);
        const numberOfSteps = result.isUrPayParent || result.isARB ? 2 : 3;

        states?.setState({
          isARB: result.isARB,
          parentNationalID: result.parentNationalID,
          parentPoiType: result.parentPoiType,
          numberOfSteps,
          submitting: false,
        });

        flow?.goToScreen(
          numberOfSteps === 2
            ? ParentRegistrationScreenNames.ENTER_KID_NAME
            : ParentRegistrationScreenNames.ADD_PARENT_NATIONAL_ID,
        );
      } catch (error) {
        states?.setState({submitting: false});
        dispatch(
          SetToast(getErrorMessage((error as any)?.errorCode, error), 'danger'),
        );
      }
    },
    [states, flow, dispatch],
  );

  return {formConfig, initialValues, handleSubmit};
};

export default useController;
