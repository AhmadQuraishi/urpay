import React from 'react';
import {TextInput} from 'react-native';
import View from 'src/v2/components/atoms/view';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import Text from 'src/v2/components/atoms/text';
import CustomDatePicker from 'src/v2/components/molecules/customDatePicker';
import {DatePickerMode} from 'src/v2/components/molecules/customDatePicker/flexiblePicker/utils/enum';
import {TOTAL_STEPS} from '../../constants';
import styles from './styles';
import useController from './useController';

export default function SetDuration() {
  const {
    AppStylesV2,
    startMoment,
    endMoment,
    startMinDate,
    endMinDate,
    note,
    onNoteChange,
    onStartMonthChange,
    onEndMonthChange,
    canSubmit,
    validating,
    onNext,
    noteMaxLen,
  } = useController();

  return (
    <ScreenWithScroll
      headerProps={{
        headerLabel: {key: 'neopMusaned.SalaryDelegate.Header'},
        closeIndicator: 'POP',
        stepsProps: {steps: TOTAL_STEPS, currentStep: 3},
      }}
      footerProps={{
        primaryButton: {
          label: {key: 'General.Next'},
          onPress: onNext,
          disabled: !canSubmit || validating,
          loading: validating,
        },
      }}>
      <Text
        label={{key: 'neopMusaned.Duration.Section'}}
        size="20"
        weight="regular"
        style={{color: AppStylesV2.content_heading, marginBottom: 16}}
      />

      <View style={styles.monthRow}>
        <View style={styles.monthCell}>
          <CustomDatePicker
            label={{key: 'neopMusaned.Duration.Placeholder1'}}
            initialDate={startMoment?.toDate()}
            initialStartDate={startMinDate}
            format="MMM, YYYY"
            icon="calendar-new"
            iconFill={AppStylesV2.content_paragraph}
            withRange={false}
            isHijri={false}
            mode={DatePickerMode.MONTH_YEAR}
            onChange={onStartMonthChange}
          />
        </View>
        <View style={styles.monthCell}>
          <CustomDatePicker
            label={{key: 'neopMusaned.Duration.Placeholder2'}}
            initialDate={endMoment?.toDate()}
            initialStartDate={endMinDate}
            format="MMM, YYYY"
            icon="calendar-new"
            iconFill={AppStylesV2.content_paragraph}
            disabled={!startMoment}
            withRange={false}
            isHijri={false}
            mode={DatePickerMode.MONTH_YEAR}
            onChange={onEndMonthChange}
          />
        </View>
      </View>

      <View
        style={[
          styles.noteBlock,
          {
            borderColor: AppStylesV2.background_dark_10,
            backgroundColor: AppStylesV2.background_light,
          },
        ]}>
        <Text
          label={{key: 'neopMusaned.Duration.Placeholder3'}}
          weight="regular"
          style={{color: AppStylesV2.content_paragraph, marginBottom: 4}}
        />
        <TextInput
          value={note}
          onChangeText={onNoteChange}
          multiline
          scrollEnabled={false}
          textAlignVertical="top"
          maxLength={noteMaxLen}
          style={[styles.noteInput, {color: AppStylesV2.content_body}]}
          placeholderTextColor={AppStylesV2.content_paragraph}
        />
      </View>
    </ScreenWithScroll>
  );
}
