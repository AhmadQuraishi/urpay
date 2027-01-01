import * as React from 'react';
import {useMemo} from 'react';
import {useNavigation} from '@react-navigation/native';
import moment from 'moment';

import {
  SCHEDULE_FR,
  FREQUENCY_LABEL,
  WEEK_DAY_LABEL,
} from '../scheduleFields/constants';
import {IKeyValViewProps} from 'src/v2/components/molecules/KeyValCellView';
import {ScheduleFieldsT} from 'src/v2/features/sadad/components/scheduleFields';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import {BUTTON_TYPES} from 'src/v2/components/atoms/button/constants';
import {CellType} from 'src/v2/components/organisms/cardDetails/constants';

type Props = {
  withMaxField?: boolean;
  amount?: string;
  frequencyInfo: ScheduleFieldsT;
  withEdit?: boolean;
  allowPartialPayment?: boolean;
};

export const ScheduleCard: React.FC<Props> = (props) => {
  const navigation = useNavigation();

  const {
    frequencyInfo,
    withMaxField,
    amount,
    withEdit = true,
    allowPartialPayment,
  } = props;
  const {frequency, executionDay, executionDate, startDate, endDate, weekDay} =
    frequencyInfo || {};

  const fields = useMemo(() => {
    const data: IKeyValViewProps[] = [
      {
        id: '1',
        title: {key: 'SadadBill.Confirm.Label2'},
        subtitle: {key: FREQUENCY_LABEL[frequency]},
      },
    ];
    if (frequency === SCHEDULE_FR.MONTHLY) {
      data.push({
        id: '2',
        title: {key: 'SchedPy.UpCpming.Label3'},
        subtitle: String(executionDay),
      });
    } else if (frequency === SCHEDULE_FR.ONCE) {
      data.push({
        id: '3',
        title: {key: 'SadadBill.SchedBill.Label4'},
        subtitle: moment(executionDate, 'DD-MM-YYYY', true).format(
          'DD/MM/YYYY'
        ),
      });
    } else {
      // @ts-ignore
      if ([SCHEDULE_FR.WEEKLY, SCHEDULE_FR.BIWEEKLY].includes(frequency)) {
        data.push({
          id: '4',
          title: {key: WEEK_DAY_LABEL[weekDay!]},
          subtitle: weekDay,
        });
      }
    }
    if (frequency !== SCHEDULE_FR.ONCE) {
      data.push(
        {
          id: '5',
          title: {key: 'SadadBill.ShedDetail.Label6'},
          subtitle: moment(startDate, 'DD-MM-YYYY')
            .locale('en')
            .date(Number(executionDay))
            .format('DD/MM/YYYY'),
        },
        {
          id: '6',
          title: {key: 'SadadBill.ShedDetail.Label7'},
          subtitle: moment(endDate, "'DD-MM-YYYY'")
            .locale('en')
            .date(Number(executionDay))
            .format('DD/MM/YYYY'),
        }
      );
    }
    if (withMaxField) {
      data.unshift({
        id: '7',
        title: {key: 'neoC&P.BillSchedC.Label1'},
        amount: amount,
      });
    }
    if (allowPartialPayment) {
      data.push({
        id: '8',
        title: {key: 'SechedPayment.Partial.Label1'},
        subtitle: {key: 'Scheduled.NextPay.Label1'},
      });
    }
    return data;
  }, [
    frequency,
    withMaxField,
    allowPartialPayment,
    executionDay,
    executionDate,
    weekDay,
    startDate,
    endDate,
    amount,
  ]);

  return (
    <CardDetails
      cellType={CellType.KEY_VAL_CELL_VIEW}
      data={fields}
      header={{
        label: {key: 'neoC&P.BillSchedC.Title1'},
      }}
      tailIcon={
        withEdit
          ? {
              name: 'EditPenII',
              type: BUTTON_TYPES.TERTIARY_DEFAULT,
              onPress: navigation.goBack,
            }
          : undefined
      }
    />
  );
};
