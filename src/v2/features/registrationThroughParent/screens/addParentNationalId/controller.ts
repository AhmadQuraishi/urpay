import {useCallback, useContext, useMemo} from 'react';
import {FormConfig} from 'src/v2/components/organisms/formBuilder/types';
import {RegistrationThroughParentContext} from '../../context';
import {ParentRegistrationScreenNames} from '../../types';

type NationalIdFormValues = {
  parentNationalID: string;
};

/**
 * Step 2 (3-step path only, FormBuilder): collect the parent national ID, then
 * continue to EnterKidName. Only reached when the parent is neither an UrPay nor
 * an ARB customer (numberOfSteps === 3).
 */
const useController = () => {
  const flow = useContext(RegistrationThroughParentContext);
  const states = flow?.states;

  const initialValues = useMemo<NationalIdFormValues>(
    () => ({parentNationalID: states?.parentNationalID ?? ''}),
    [states?.parentNationalID],
  );

  const formConfig = useMemo<FormConfig>(
    () => ({
      id: 'add-parent-national-id-form',
      sections: [
        {
          name: 'parentNationalId',
          order: 1,
          fields: [
            {
              order: 1,
              name: 'parentNationalID',
              type: 'number',
              label: {key: 'Login.ParentVer.Label'},
              placeholder: {key: 'Login.ParentVer.Label'},
              maxLength: 10,
              validation: [
                {type: 'required', message: {key: 'general.messages.15'}},
                {
                  type: 'pattern',
                  pattern: '^[0-9]{10}$',
                  message: {key: 'general.messages.15'},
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
    (values: NationalIdFormValues) => {
      states?.setState({parentNationalID: values.parentNationalID});
      flow?.goToScreen(ParentRegistrationScreenNames.ENTER_KID_NAME);
    },
    [states, flow],
  );

  return {formConfig, initialValues, handleSubmit};
};

export default useController;
