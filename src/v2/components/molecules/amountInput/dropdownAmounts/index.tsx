import React, {forwardRef, memo, useImperativeHandle, useMemo} from 'react';
import {ScrollView, View} from 'react-native';

import Button from 'src/v2/components/atoms/button';
import {BottomSheet} from 'src/v2/components/organisms/bottomSheet';
import {RadioGroup} from 'src/v2/components/organisms/radioGroup';

import {useStyle} from 'src/Theme/useStyle';

import styles from './styles';
import {ControllerProps, useDropdownController} from './useController';
import {Util} from 'src/util';

export interface DropdownRef {
  close: () => void;
  open: () => void;
}

const {height} = Util.Functions.GetDeviceDimensions();

const AmountsDropdown = forwardRef<DropdownRef, ControllerProps>(
  (props, ref) => {
    const style = useStyle(styles);

    const {modalRef, options, value, setValue, onSelectAmount} =
      useDropdownController(props);

    useImperativeHandle(ref, () => ({
      open: () => modalRef.current?.open(),
      close: () => modalRef.current?.close(),
    }));

    const footerComponent = useMemo(
      () => (
        <Button
          disabled={!value}
          type="primary_default"
          appearance="button_large"
          label={{key: 'Select.Button'}}
          onPress={onSelectAmount}
        />
      ),
      [onSelectAmount, value]
    );

    return (
      <BottomSheet
        ref={modalRef}
        withDragHandle={false}
        closeClickOutSide
        panGestureEnabled={false}
        footerComponent={footerComponent}
        subtitle={{key: 'neoCard&Pay.SelectAm.Des'}}
        title={{key: 'neoCard&Pay.SelectAm.Title'}}
        closeButton>
        <View style={{height: height * 0.7}}>
          <ScrollView
            bounces={false}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={style.list}
            scrollIndicatorInsets={{right: 0}}>
            <RadioGroup
              withRadius
              withBorder
              value={value}
              options={options}
              onValueChange={setValue}
              showSelectionBackground
            />
          </ScrollView>
        </View>
      </BottomSheet>
    );
  }
);

export default memo(AmountsDropdown);
