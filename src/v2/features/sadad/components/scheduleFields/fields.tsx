import {StyleSheet, View} from 'react-native';
import * as React from 'react';
import {useCallback, useMemo, useRef} from 'react';
import {Field, useFormikContext} from 'formik';
import {useStyle} from 'src/Theme/useStyle';
import {
  SCHEDULE_FR,
  FREQUENCY_LABEL,
  WEEK_DAY_LABEL,
  WEEK_DAYS,
} from './constants';
import {FrequencyT, ScheduleFieldsT} from './types';
import {DatePickerMode} from 'src/components/flexiblePicker/utils/enum';
import dayjs from 'dayjs';
import CustomDatePicker, {
  CustomDatePickerRef,
} from 'src/v2/components/molecules/customDatePicker';
import moment from 'moment';
import ChoiceBar from 'src/v2/components/organisms/choiceBar';
import Text from 'src/v2/components/atoms/text';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  isEditing?: boolean;
  options?: FrequencyT[];
};

export const ScheduleFields: React.FC<Props> = (props) => {
  const {AppStylesV2} = useTheme();

  const style = useStyle(styles);
  const {values, errors, setFieldValue} = useFormikContext<ScheduleFieldsT>();
  const {startDate, frequency, executionDay, endDate, executionDate} =
    values || {};
  console.log({values, errors});
  const {options, isEditing} = props;

  const endPickerRef = useRef<CustomDatePickerRef>(null);

  // convert  date to a native Date object.
  const asDate = useCallback(
    (d: any) => (d instanceof Date ? d : d ? dayjs(d).toDate() : d),
    []
  );

  const clampToMinEnd = useCallback(
    (picked: any, start: any) => {
      if (!start) {
        return asDate(picked);
      }
      const minAllowed = dayjs(asDate(start)).startOf('month').add(1, 'month');
      return dayjs(asDate(picked)).isBefore(minAllowed, 'month')
        ? minAllowed.toDate()
        : asDate(picked);
    },
    [asDate]
  );

  const minEndDate = useMemo(() => {
    return startDate
      ? dayjs(asDate(startDate)).startOf('month').add(1, 'month').toDate()
      : undefined;
  }, [asDate, startDate]);

  const frequencies = useMemo(() => {
    return (options || Object.values(SCHEDULE_FR))?.map((option) => ({
      label: {key: FREQUENCY_LABEL[option] || ''},
      payload: option,
    }));
  }, [options]);

  const weekDays = useMemo(() => {
    return Object.values(WEEK_DAYS).map((option) => ({
      label: {key: WEEK_DAY_LABEL[option]},
      value: option,
    }));
  }, []);

  const tomorrow = useMemo(
    () => new Date(Date.now() + 24 * 60 * 60 * 1000),
    []
  );

  const today = useMemo(() => {
    return new Date();
  }, []);

  const setDateValue = useCallback(
    (field: string) => (value) => {
      setFieldValue(field, moment(value.startDate).locale('en'));
    },
    [setFieldValue]
  );

  const onChangeDay = useCallback(
    (value) => {
      setFieldValue('executionDay', value.selectedDay);
    },
    [setFieldValue]
  );

  const onChangeStart = useCallback(
    (value) => {
      const nextStart = asDate(value.startDate);
      setDateValue('startDate')({startDate: nextStart});
      if (endDate) {
        const fixed = clampToMinEnd(endDate, nextStart);
        if (+asDate(endDate) !== +fixed) {
          endPickerRef.current?.reset();
        }
      }
    },
    [asDate, setDateValue, endDate, clampToMinEnd]
  );

  const onChangeEnd = useCallback(
    (value) => {
      const picked = asDate(value.startDate);
      const finalDate = clampToMinEnd(picked, startDate);
      setDateValue('endDate')({startDate: finalDate});
    },
    [asDate, clampToMinEnd, setDateValue, startDate]
  );

  const initials = useMemo(() => {
    return {
      choiceIndex: options?.findIndex((item) => item === frequency),
      start: asDate(startDate),
      end: asDate(endDate),
      date: asDate(executionDate),
      day: Number(executionDay),
    };
  }, []);

  return (
    <>
      {/*<Field*/}
      {/*  name={'frequency'}*/}
      {/*  component={SelectInput}*/}
      {/*  label={t('SadadBill.Confirm.Label2')}*/}
      {/*  header={t('SadadBill.Confirm.Label2')}*/}
      {/*  modalHeight={500}*/}
      {/*  options={frequencies}*/}
      {/*/>*/}
      {/*{[SCHEDULE_FR.WEEKLY, SCHEDULE_FR.BIWEEKLY].includes(frequency) && (*/}
      {/*  <>*/}
      {/*    <PageSpace />*/}
      {/*    <Field*/}
      {/*      name={'weekDay'}*/}
      {/*      component={SelectInput}*/}
      {/*      label={t('Day of the week')}*/}
      {/*      header={t('Day of the week')}*/}
      {/*      modalHeight={500}*/}
      {/*      options={weekDays}*/}
      {/*    />*/}
      {/*  </>*/}
      {/*)}*/}
      <Text
        label={{key: 'neoC&P.SchdB.Title2'}}
        textSize={'M'}
        weight={'regular'}
        color={AppStylesV2.content_heading}
      />
      <Field
        initialIndex={initials.choiceIndex}
        disabled={isEditing}
        name={'frequency'}
        component={ChoiceBar}
        chipsList={frequencies}
        contentStyle={{marginVertical: 0}}
      />
      {frequency === SCHEDULE_FR.MONTHLY && (
        <CustomDatePicker
          disabled={!frequency || isEditing}
          mode={DatePickerMode.NUMBER_PICKER}
          onChange={onChangeDay}
          withRange={false}
          isHijri={false}
          label={{key: 'SchedPy.UpCpming.Label3'}}
          initialNumber={initials.day}
        />
      )}
      {frequency === SCHEDULE_FR.ONCE && (
        <CustomDatePicker
          isHijri={false}
          withRange={false}
          label={{key: 'neoC&P.SchdB.Lable2'}}
          disabled={!frequency}
          mode={DatePickerMode.DAY_MONTH_YEAR}
          initialStartDate={tomorrow}
          onChange={setDateValue('executionDate')}
          initialDate={initials.date}
        />
      )}
      {!!frequency && frequency !== SCHEDULE_FR.ONCE && (
        <>
          <View style={style.bottomWrapper}>
            <View style={style.button}>
              <CustomDatePicker
                isHijri={false}
                withRange={false}
                label={{key: 'neoC&P.BillDet.Label5'}}
                mode={DatePickerMode.MONTH_YEAR}
                initialStartDate={today}
                disabled={
                  isEditing ||
                  (frequency !== SCHEDULE_FR.DAILY && !executionDay)
                }
                onChange={onChangeStart}
                initialDate={initials.start}
              />
            </View>
            <View style={style.button}>
              <CustomDatePicker
                isHijri={false}
                withRange={false}
                ref={endPickerRef}
                label={{key: 'neoC&P.BillDet.Label6'}}
                mode={DatePickerMode.MONTH_YEAR}
                initialStartDate={minEndDate}
                disabled={frequency !== SCHEDULE_FR.DAILY && !startDate}
                onChange={onChangeEnd}
                initialDate={initials.end}
              />
            </View>
          </View>
        </>
      )}
    </>
  );
};

const styles = (AppStylesV2: any) =>
  StyleSheet.create({
    bottomWrapper: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      columnGap: AppStylesV2.page_padding,
    },
    button: {
      flex: 1,
      minWidth: 0,
    },
  });
