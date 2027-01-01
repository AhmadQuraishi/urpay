import React, {forwardRef, useImperativeHandle, useRef, useCallback} from 'react';
import {
  BottomSheet,
  BottomSheetRef,
} from 'src/v2/components/organisms/bottomSheet';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import Button from 'src/v2/components/atoms/button';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';

export interface EarnAttemptsBottomSheetRef {
  open: () => void;
  close: () => void;
}

const EarnAttemptsBottomSheet = forwardRef<EarnAttemptsBottomSheetRef>(
  (_props, ref) => {
    const viewStyle = useStyle(styles);
    const sheetRef = useRef<BottomSheetRef>(null);

    const open = useCallback(() => {
      sheetRef.current?.open();
    }, []);

    const close = useCallback(() => {
      sheetRef.current?.close();
    }, []);

    useImperativeHandle(ref, () => ({open, close}));

    return (
      <BottomSheet
        ref={sheetRef}
        sheetSize="S"
        scrollEnabled={false}
        footerComponent={
          <Button
            type="primary_default"
            appearance="button_large"
            label={{key: 'GotIt.Button'}}
            onPress={close}
          />
        }>
        <View style={viewStyle.container}>
            <Button iconSize={48} iconName='RevampGameInfo'  type='icon_button' iconFill={viewStyle.background_action} style={viewStyle.iconCircle}/>
          <Text
            label={{key:'UrGameCenter.How2Attempts.Title'}}
            textSize="XXL"
            weight="bold"
            color={viewStyle.content_heading}
            style={viewStyle.title}
          />
          <Text
            label={{key:'UrGameCenter.How2Attempts.Description'}}
            textSize="S"
            color={viewStyle.content_paragraph}
            style={viewStyle.description}
          />
        </View>
      </BottomSheet>
    );
  }
);

export default React.memo(EarnAttemptsBottomSheet);
