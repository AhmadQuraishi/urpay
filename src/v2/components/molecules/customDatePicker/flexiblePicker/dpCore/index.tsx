// @flow

import React from 'react';
import {View, Modal, Platform} from 'react-native';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {IFlexableDatePicker} from '../utils/interface';
import {DateTypes} from '../utils/enum';
import {useStyle} from 'src/Theme/useStyle';
import FooterButtons from '../components/footerButtons';
import HeaderRightSide from '../components/headerRightSide';
import HeaderLeftSide from '../components/headerLeftSide';
import YearsGrid from '../components/years';
import MonthsGrid from '../components/months';
import DaysGrid from '../components/days';
import styles from './styles';
import useController from './controller';

export const DPCore = (props: IFlexableDatePicker) => {
  const {
    currentMode,
    startDate,
    endDate,
    tempDate,
    days,
    years,
    currentMonth,
    rangeSelecting,
    isSelectionComplete,
    handleDaySelect,
    handleMonthSelect,
    handleYearSelect,
    handleSelect,
    handleCancel,
    isInRange,
    isCurrentMonth,
    handleModeChange,
    handleNext,
    handlePrev,
  } = useController(props);

  const style = useStyle(styles);
const RootView = Platform.OS === 'android' ? GestureHandlerRootView : View;
  return (
    <View style={style.container}>
      {/* Modal */}
      <Modal
        visible={props.isVisible}
        animationType="fade"
        transparent
        style={style.modalStyle}>
        <RootView style={style.modalBackdrop}>
          <View style={style.modalContent}>
            {/* Header */}
            <View style={style.header}>
              {/* LEFT */}
              <HeaderLeftSide
                currentMode={currentMode}
                currentMonth={currentMonth}
                tempDate={tempDate}
                handleModeChange={handleModeChange}
                yearRange={`${years[0]} - ${years[years.length - 1]}`}
                isHijri={props.isHijri}
              />

              {/* RIGHT */}
              <HeaderRightSide
                leftButtonAction={handlePrev}
                rightButtonAction={handleNext}
              />
            </View>

            {/* Content */}
            <>
              {currentMode === DateTypes.DAYS && (
                <DaysGrid
                  days={days}
                  startDate={startDate}
                  endDate={props.withRange ? endDate : undefined}
                  handleDaySelect={handleDaySelect}
                  isCurrentMonth={isCurrentMonth}
                  isInRange={isInRange}
                  rangeSelecting={rangeSelecting}
                  minDate={props.minDate}
                  initialStartDate={props.initialStartDate}
                  initialEndDate={props.initialEndDate}
                  isHijri={props.isHijri}
                />
              )}

              {currentMode === DateTypes.MONTHS && (
                <MonthsGrid
                  handleMonthSelect={handleMonthSelect}
                  tempDate={tempDate}
                  initialStartDate={props.initialStartDate}
                  initialEndDate={props.initialEndDate}
                  isHijri={props.isHijri}
                />
              )}

              {currentMode === DateTypes.YEARS && (
                <YearsGrid
                  handleYearSelect={handleYearSelect}
                  tempDate={tempDate}
                  years={years}
                  initialStartDate={props.initialStartDate}
                  initialEndDate={props.initialEndDate}
                  isHijri={props.isHijri}
                />
              )}
            </>

            {/* Footer */}
            <FooterButtons
              handleSelect={handleSelect}
              handleCancel={handleCancel}
              isDisabled={!isSelectionComplete}
            />
          </View>
        </RootView>
      </Modal>
    </View>
  );
};
