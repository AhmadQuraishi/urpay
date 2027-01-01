import React, { useMemo } from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { View } from 'react-native';
import { useTheme } from 'src/Theme/useTheme';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import CellView from 'src/v2/components/molecules/cellView';
import ChoiceBar from 'src/v2/components/organisms/choiceBar';
import Text from 'src/v2/components/atoms/text';
import CustomDatePicker from 'src/v2/components/molecules/customDatePicker';
import { PageSpace } from 'src/components';
import ExpandableDetails from 'src/v2/components/molecules/expandableDetails';
import { TravelINSStackParamList } from 'src/v2/features/travelINS/routes/types.ts';
import { useTakafulINSDurationController } from './useController.ts';
import { DatePickerMode } from 'src/components/flexiblePicker/utils/enum.ts';
import { dateFormatter } from 'src/util/dateUtil.ts';

type Props = NativeStackScreenProps<
  TravelINSStackParamList,
  'TravelINSTripDuration'
>;

const TravelINSTripDuration: React.FC<Props> = () => {
  const { AppStylesV2 } = useTheme();
  const {
    headerProps,
    footerProps,
    tripSummaryProps,
    tripTypeProps,
    details,
    dateErrorMsg,
    maxStartDate,
    durationOptions,
    selectedDurationIndex,
    travelerOptions,
    startDate,
    endDate,
    firstSelectableDate,
    selectedDuration,
    onDurationPress,
    onDateRangeChange,
    onPolicyStartDateChange,
  } = useTakafulINSDurationController();

  return (
    <ScreenWithScroll headerProps={headerProps} footerProps={footerProps}>
      <View style={{ gap: 16 }}>
        <ExpandableDetails headerProps={tripSummaryProps} details={details} />
        <CellView {...tripTypeProps} />
        <Text
          label={{ key: 'neopC&P.Duration.Section1' }}
          textSize="L"
          weight="bold"
          color={AppStylesV2.content_heading}
        />
        <ChoiceBar
          chipsList={durationOptions}
          initialIndex={selectedDurationIndex}
          onPress={onDurationPress}
          variant="default"
        />
        {selectedDuration === 'oneTrip' ? (
          <CustomDatePicker
            withRange
            isHijri={false}
            format="DD.MM.YYYY"
            minDate={firstSelectableDate}
            label={{ key: 'neopC&P.Duration.Label' }}
            mode={DatePickerMode.DAY_MONTH_YEAR}
            // initialStartDate={startDate}
            // initialEndDate={endDate}
            onChange={onDateRangeChange}
            hintMsg={{ key: 'neopC&P.Duration.Hint' }}
            errorMsg={dateErrorMsg}
          />
        ) : (
          <>
            <CustomDatePicker
              withRange={false}
              isHijri={false}
              format="DD.MM.YYYY"
              minDate={firstSelectableDate}
              label={{ key: 'SadadBill.SchedBill.Label5' }}
              mode={DatePickerMode.DAY_MONTH_YEAR}
              initialDate={startDate}
              errorMsg={dateErrorMsg}
              onChange={onPolicyStartDateChange}
              hintMsg={{
                key: 'neopC&P.Duration.ErrorMsg',
                interpolationMap: {
                  date: dateFormatter(maxStartDate.toString()),
                },
              }}
            />
            <CustomDatePicker
              withRange={false}
              isHijri={false}
              disabled
              format="DD.MM.YYYY"
              label={{ key: 'SadadBill.SchedBill.Label6' }}
              mode={DatePickerMode.DAY_MONTH_YEAR}
              initialDate={endDate}
            />
          </>
        )}
        <Text
          label={{ key: 'neopC&P.Duration.Section2' }}
          textSize="M"
          weight="bold"
          color={AppStylesV2.content_heading}
        />
        {travelerOptions.map((traveler) => (
          <CellView key={traveler.id} {...traveler} />
        ))}
        <PageSpace />
      </View>
    </ScreenWithScroll>
  );
};

export default React.memo(TravelINSTripDuration);
