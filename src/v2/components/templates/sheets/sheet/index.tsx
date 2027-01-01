import React from 'react';
import {
  BottomSheet,
  BottomSheetProps,
  BottomSheetRef,
} from 'src/v2/components/organisms/bottomSheet';
import Screen, {IScreenProps} from '../../screens/screen';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';

export interface ISheetProps extends BottomSheetProps {
  screenProps?: IScreenProps;
  sheetProps?: BottomSheetProps;
}

const Sheet = React.forwardRef<BottomSheetRef, ISheetProps>(
  ({screenProps, sheetProps, children, ...bottomSheetProps}, ref) => {
    const viewStyle = useStyle(styles);
    return (
      <BottomSheet {...bottomSheetProps} ref={ref}>
        <Screen
          {...screenProps}
          skipScreenPaddingTop
          disableBottomPadding
          style={viewStyle.screenStyle}>
          {children}
        </Screen>
      </BottomSheet>
    );
  }
);

export default Sheet;
