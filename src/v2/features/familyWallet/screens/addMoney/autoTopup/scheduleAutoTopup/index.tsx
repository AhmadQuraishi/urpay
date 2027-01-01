import React from 'react';
import useController from './controller';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import ScreenWithForm from 'src/v2/components/templates/screens/screenWithForm';
import {FIELD_TYPES} from 'src/v2/components/organisms/formBuilder/constants';

const ScheduleAutoTopup = () => {
  const {options,durationTypes,  onSubmit} = useController();
  const viewStyle = useStyle(styles);
  return (
    <ScreenWithForm
      submitButtonLabel={{key: 'General.Next'}}
      headerProps={{
        closeIndicator: 'POP',
        headerLabel: {
          key: 'neopFamilyWallet.SchedDet.Header',
        },
        subTitleLabel: {
          key: 'neopFamilyWallet.SchedDet.Description',
        },
      }}
      onSubmit={onSubmit}
      formConfig={{
        id: 'main',
        title:'neopFamilyWallet.SchedDet.Section',
        sections: [
          {
            name: 'choices',
            order: 1,
            fields: [
              {
                name: 'choiceBar',
                type: FIELD_TYPES.CHIPS,
                required: true,
                multiple: false,
                options: [
                  {
                    label: durationTypes[0].label,
                    value: 'DAILY',
                  },
                  {
                    label: durationTypes[1].label,
                    value: 'WEEKLY',
                  },
                  {
                    label: durationTypes[2].label,
                    value: 'MONTHLY',
                  },
                ],
              },

              {
                name: 'TIME',
                type: FIELD_TYPES.SELECT,
                label: {key: 'neopFamilyWallet.SchedDet.Placeholder'},
                options: options.time,
                order: 2,
                conditional: {
                  show: [
                    {
                      field: 'choiceBar',
                      action: 'required',
                      operator: 'in',
                      value: ['DAILY', 'WEEKLY', 'MONTHLY'],
                    },
                  ],
                },
              },

              {
                name: 'WEEK',
                type: FIELD_TYPES.SELECT,
                label: {key: 'neopFamilyWallet.SchedDet.Placeholder1'},
                options: options.week,
                order: 1,
                conditional: {
                  show: [
                    {
                      field: 'choiceBar',
                      action: 'required',
                      operator: 'in',
                      value: ['WEEKLY'],
                    },
                  ],
                },
              },

              {
                name: 'MONTH',
                type: FIELD_TYPES.SELECT,
                label: {key: 'neopFamilyWallet.SchedDet.Placeholder1'},
                order: 1,
                options: options.months,
                conditional: {
                  show: [
                    {
                      field: 'choiceBar',
                      action: 'required',
                      operator: 'in',
                      value: ['MONTHLY'],
                    },
                  ],
                },
              },
            ],
          },
        ],
      }}></ScreenWithForm>
  );
};

export default React.memo(ScheduleAutoTopup);
