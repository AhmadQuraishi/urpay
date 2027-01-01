import React, {useMemo} from 'react';
import ScreenWithForm from 'src/v2/components/templates/screens/screenWithForm';
import useController from './controller';

const ChildVerification = () => {
  const {onSubmit, options,initialValues} = useController();

  const formConfig = useMemo(
    () => ({
      id: 'childVerification',
      sections: [
        {
          name: 'kyc',
          order: 1,
          fields: [
            {
              name: 'employmentStatus',
              type: 'select' as const,
              label: {key: 'FWRevamp.KidInfo.Label3'},
              options: options.employmentStatus,
              disabled: true,
              validation: [
                {
                  type: 'required' as const,
                  message: {key: 'general.messages.14'},
                },
              ],
            },
            {
              name: 'basicIncomeSource',
              type: 'select' as const,
              label: {key: 'FWRevamp.KidInfo.Label2'},
              options: options.incomeSource,
              validation: [
                {
                  type: 'required' as const,
                  message: {key: 'general.messages.14'},
                },
              ],
            },
            {
              name: 'incomeRange',
              type: 'select' as const,
              label: {key: 'FWRevamp.KidInfo.Label1'},
              options: options.incomeRange,
              validation: [
                {
                  type: 'required' as const,
                  message: {key: 'general.messages.14'},
                },
              ],
            },
            // {
            //   name: 'isPoliticallyRelated',
            //   type: 'switch' as const,
            //   align: 'start' as const,
            //   options: [
            //     {
            //       label: {key: 'PersInfo.Toggle'},
            //       value: true,
            //     },
            //   ],
            // },
          ],
        },
      ],
    }),
    [options],
  );

  return (
    <ScreenWithForm
      headerProps={{
        closeIndicator: 'NONE',
        headerLabel: {key: 'FWRevamp.KidInfo.Header'},
      }}
      formConfig={formConfig}
      initialValues={initialValues}
      onSubmit={onSubmit}
      submitButtonLabel={{key: 'General.Continue'}}
    />
  );
};

export default React.memo(ChildVerification);
