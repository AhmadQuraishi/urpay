import React from 'react';
import useController from './controller';
import ScreenWithForm from 'src/v2/components/templates/screens/screenWithForm';

const MemberBirthday = () => {
  const {
    onSubmit
  } = useController();

  return (
    <ScreenWithForm
      onSubmit={onSubmit}
      formConfig={{
        id: 'datePicker',
        sections: [
          {
            name: 'datePicker',
            order: 1,
            fields: [
              {
                name: 'datePicker',
                type: 'date',
                validation: [
                  {
                    type: 'required',
                    message: {key: 'general.messages.14'},
                  },
                ],
              },
            ],
          },
        ],
      }}
      headerProps={{
        closeIndicator: 'BOTH',
        headerLabel: {key: 'neopFamilyWallet.Date.Header'},
        subTitleLabel: {key: 'neopFamilyWallet.Date.Description'},
        stepsProps: {
          currentStep: 3,
          steps: 3,
        },
      }}
    />
  );
};

export default React.memo(MemberBirthday);
