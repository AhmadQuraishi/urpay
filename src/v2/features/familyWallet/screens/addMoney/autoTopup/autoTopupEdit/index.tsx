import React from 'react';
import useController from './controller';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import ScreenWithForm from 'src/v2/components/templates/screens/screenWithForm';
import {FIELD_TYPES} from 'src/v2/components/organisms/formBuilder/constants';

const AutoTopupEdit = () => {
  const {options, durationTypes, initialValues, onSubmit, isLoading} =
    useController();
  const viewStyle = useStyle(styles);

  return (
    <ScreenWithForm
      submitButtonLabel={{key: 'general.save'}}
      initialValues={initialValues}
      headerProps={{
        closeIndicator: 'POP',
        headerLabel: {
          key: 'neopFamilyWallet.SchedDet.Header',
        },
        subTitleLabel: {
          key: 'neopFamilyWallet.EditAutoTopup.Description',
        },
      }}
      onSubmit={onSubmit}
      formConfig={{
        id: 'editAutoTopup',
        title:  {key: 'neopFamilyWallet.SchedDet.Section'},
        sections: [
          {
            name: 'amount',
            order: 0,
            fields: [
              {
                name: 'amount',
                type: FIELD_TYPES.NUMBER,
                label: {key: 'neopFamilyWallet.EditAutoTopup.AmountLabel'},
                required: true,
                order: 0,
              },
            ],
          },
          {
            name: 'schedule',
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
      }}
    />
  );
};

export default React.memo(AutoTopupEdit);