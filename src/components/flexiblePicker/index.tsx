// @flow

import React, {memo} from 'react';
import {IFlexableDatePicker, IFlexablePickerOnClick} from './utils/interface';
import {DatePickerMode} from './utils/enum';
import {DPCore} from './dpCore';
import {DateFunctions} from './utils/functions';
import {NumberPicker} from './numberPicker';

const FlexiblePicker = (props: IFlexableDatePicker) => {
  const handleSelect: IFlexablePickerOnClick = (params) => {
    const newParams = DateFunctions.formatDates(
      props.mode,
      props.isHijri,
      params.startDate,
      params.endDate,
      params.format,
      props.monthAsNumber
    );
    props.onSelect(newParams);
  };

  return (
    <>
      {props.mode === DatePickerMode.NUMBER_PICKER ? (
        <NumberPicker
          isVisible={props.isVisible}
          setIsVisible={props.setIsVisible}
          onSelect={props.onSelect}
          initialNumber={props.initialNumber}
        />
      ) : (
        <DPCore {...props} onSelect={handleSelect} />
      )}
    </>
  );
};

export default memo(FlexiblePicker);
