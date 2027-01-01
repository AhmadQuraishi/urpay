import { forwardRef, useCallback, useMemo, useState } from 'react';
import { useStyle } from 'src/Theme/useStyle';
import BottomSheet, {
  BottomSheetRef,
} from 'src/v2/components/organisms/bottomSheet';
import styles from './styles';
import React from 'react';
import ScreenWithSectionList, {
  IScreenWithSectionListProps,
} from '../../screens/screenWithSectionList';
import { getScreenHight } from 'urpay/utils/dimensionsUtil';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LabelTranslationType } from 'src/v2/components/atoms/text';

export interface ISheetWithSectionListProps<T>
  extends IScreenWithSectionListProps<T> {
  onClose?: () => void;
  closeButton?: boolean;
  withDragHandle?: boolean;
}


function renderSheetWithSectionList<T>(
  props: ISheetWithSectionListProps<T>,
  ref: React.ForwardedRef<BottomSheetRef>,
) {
  const { onClose, closeButton, withDragHandle = true, ...screenProps } = props;

  const [headerHeight, setHeaderHeight] = useState(0);
  const [footerHeight, setFooterHeight] = useState(0);
  const { bottom } = useSafeAreaInsets();
  const viewStyle = useStyle(styles);

  const onFooterLayoutChange = useCallback(
    (event: any) => {
      setFooterHeight(event.nativeEvent.layout.height);
    },
    [setFooterHeight],
  );

  const onHeaderLayoutChange = useCallback(
    (event: any) => {
      setHeaderHeight(event.nativeEvent.layout.height);
    },
    [setHeaderHeight],
  );

  const contentHeight = useMemo(() => {
    return {
      height: getScreenHight(90) - headerHeight - footerHeight - bottom,
    };
  }, [headerHeight, footerHeight, bottom]);

  return (
    <BottomSheet
      sheetSize="L"
      ref={ref}
      onClose={() => {
        onClose?.();
      }}
      style={viewStyle.sheet}
      closeButton={closeButton}
      withDragHandle={withDragHandle}
      scrollEnabled={false}>
      <ScreenWithSectionList<T>
        onLayoutHeader={onHeaderLayoutChange}
        onLayoutFooter={onFooterLayoutChange}
        skipScreenPaddingTop={true}
        contentStyle={contentHeight}
        {...screenProps}
        disableAutoHeaderHidden={true}
      />
    </BottomSheet>
  );
}

const SheetWithSectionList = forwardRef(renderSheetWithSectionList) as <T>(
  props: ISheetWithSectionListProps<T> & React.RefAttributes<BottomSheetRef>,
) => React.ReactElement | null;

export default SheetWithSectionList;
