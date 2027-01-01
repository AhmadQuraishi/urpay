import React, {useMemo} from 'react';
import useController from './controller';
import ScreenWithForm from 'src/v2/components/templates/screens/screenWithForm';
import {VALIDATION_TYPES} from 'src/v2/components/organisms/formBuilder/constants';
import moment from 'moment';

const MissionDeadline = () => {
  const {onSubmit} = useController();
  const today = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  return (
    <ScreenWithForm
      onSubmit={onSubmit}
      submitButtonLabel={{key: 'General.Next'}}
      headerProps={{
        closeIndicator: 'BOTH',
        headerLabel: {
          key: 'FamilyWallets.MissDetails3.Title',
        },
        subTitleLabel: {
          key: 'FamilyWallets.MissDetails3.Description',
        },
      }}
      formConfig={{
        id: 'missionDeadlineForm',
        sections: [
          {
            name: 'missionDeadlineSection',
            order: 1,
            fields: [
              {
                name: 'deadline',
                type: 'date_range',
                required: true,
                layout: 'vertical',
                mode: 'DAY_MONTH_YEAR',
                labels: [
                  {key: 'FamilyWallets.MissDetails3.Label1'},
                  {key: 'FamilyWallets.MissDetails3.Label2'},
                ],
                validation: [
                  {
                    type: 'minDate',
                    value: today,
                    message: {key: 'FamilyWallets.MissDetails3.ErrorMsg1'},
                  },
                  {
                    // the end date must be at least a day after the start date
                    type: VALIDATION_TYPES.CUSTOM,
                    message: {key: 'FamilyWallets.MissDetails3.ErrorMsg1'},
                    custom: (value: {startDate?: Date; endDate?: Date}) => {
                      if (!value?.startDate || !value?.endDate) return true;
                      return (
                        moment(value.endDate).diff(
                          moment(value.startDate),
                          'days'
                        ) >= 1
                      );
                    },
                  },
                ],
              },
            ],
          },
        ],
      }}
    />
  );
};
export default React.memo(MissionDeadline);
