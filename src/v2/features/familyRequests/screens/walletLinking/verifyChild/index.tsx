import React, {useMemo} from 'react';
import ScreenWithForm from 'src/v2/components/templates/screens/screenWithForm';
import useController from './controller';

const VerifyChild = () => {
  const {onVerifyDateOfBirth} = useController();

  const formConfig = useMemo(
    () => ({
      id: 'verifyChildDateOfBirth',
      sections: [
        {
          name: 'birthdate',
          order: 1,
          fields: [
            {
              name: 'dateOfBirth',
              type: 'date' as const,
              label: {key: 'FWRevamp.Verify.Label2'},
              validation: [
                {
                  type: 'required' as const,
                  message: {key: 'general.messages.14'},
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
        subTitleLabel: {key: 'FWRevamp.Verify.Hint'},
      }}
      formConfig={formConfig}
      onSubmit={onVerifyDateOfBirth}
      submitButtonLabel={{key: 'General.Next'}}
    />
  );
};

export default React.memo(VerifyChild);
