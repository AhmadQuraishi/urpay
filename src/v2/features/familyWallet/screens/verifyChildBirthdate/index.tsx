import React, {useMemo} from 'react';
import ScreenWithForm from 'src/v2/components/templates/screens/screenWithForm';
import {
  DEPENDENCY_TYPES,
  OPERATORS,
} from 'src/v2/components/organisms/formBuilder/constants';
import useController from './controller';

const VerifyChildBirthdate = () => {
  const {onSubmit, isHijri} = useController();

  const formConfig = useMemo(
    () => ({
      id: 'verifyChildBirthdate',
      sections: [
        {
          name: 'birthdate',
          order: 1,
          fields: [
            {
              name: 'dateOfBirthGregorian',
              type: 'date' as const,
              label: {key: 'FWRevamp.Verify.Label1'},
              validation: [
                {
                  type: 'required' as const,
                  message: {key: 'general.messages.14'},
                },
              ],
              conditional: {
                show: [
                  {
                    field: 'isHijri',
                    operator: OPERATORS.EQUALS,
                    value: false,
                    action: DEPENDENCY_TYPES.REQUIRED,
                  },
                ],
              },
            },
            {
              name: 'dateOfBirthHijri',
              type: 'date' as const,
              isHijri: true,
              label: {key: 'FWRevamp.Verify.Label2'},
              validation: [
                {
                  type: 'required' as const,
                  message: {key: 'general.messages.14'},
                },
              ],
              conditional: {
                show: [
                  {
                    field: 'isHijri',
                    operator: OPERATORS.EQUALS,
                    value: true,
                    action: DEPENDENCY_TYPES.REQUIRED,
                  },
                ],
              },
            },
            {
              name: 'isHijri',
              order: 3,
              type: 'switch' as const,
              align: 'start' as const,
              disabled: isHijri,
              options: [
                {
                  label: {key: 'FWRevamp.Verify.Hijri'},
                  value: true,
                },
              ],
            },
          ],
        },
      ],
    }),
    [],
  );

  return (
    <ScreenWithForm
      headerProps={{
        closeIndicator: 'POP',
        headerLabel: {key: 'FWRevamp.Verify.Header'},
        subTitleLabel: {key: 'FWRevamp.Verify.SubTitle'},
      }}
      formConfig={formConfig}
      onSubmit={onSubmit}
      initialValues={{isHijri: isHijri}}
      submitButtonLabel={{key: 'General.Next'}}
    />
  );
};

export default React.memo(VerifyChildBirthdate);
