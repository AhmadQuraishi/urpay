import React, {forwardRef, useImperativeHandle, useRef} from 'react';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import Sheet from 'src/v2/components/templates/sheets/sheet';
import {BottomSheetRef} from 'src/v2/components/organisms/bottomSheet';
import View from 'src/v2/components/atoms/view';
import Button from 'src/v2/components/atoms/button';
import Icon from 'src/v2/components/atoms/media/icon';
import Title from 'src/v2/components/atoms/title';
import SubTitle from 'src/v2/components/atoms/subTitle';
import styles from './style';

export interface IConfirmSheetProps {
  onConfirm: () => void;
}

export interface IConfirmSheetRef {
  open: () => void;
  close: () => void;
}

const ConfirmSheet = forwardRef<IConfirmSheetRef, IConfirmSheetProps>(({onConfirm}, ref) => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const sheetRef = useRef<BottomSheetRef>(null);

  useImperativeHandle(ref, () => ({
    open: () => sheetRef.current?.open(),
    close: () => sheetRef.current?.close(),
  }));

  return (
    <Sheet
      ref={sheetRef}
      sheetSize="S"
      footerComponent={
        <View style={style.footer}>
          <Button
            type="secondary_default"
            appearance="button_medium"
            label={{key: 'Close.Button'}}
            onPress={() => sheetRef.current?.close()}
            style={style.cancelButton}
          />
          <Button
            type="primary_default"
            appearance="button_medium"
            label={{key: 'Accept.Button'}}
            onPress={() => {
              onConfirm();
              sheetRef.current?.close();
            }}
            style={style.confirmButton}
          />
        </View>
      }>
      <View style={style.iconContainer}>
        <Icon
          name="InfoFullCircle"
          width={30}
          height={42}
          fill={AppStylesV2.primary}
        />
      </View>

      <Title
        textSize="XXL"
        label={{key: 'IntTransfer.Diclaimer.Title'}}
        style={style.title}
      />

      <SubTitle
        textSize="M"
        label={{key: 'IntTransfer.Diclaimer.Description'}}
        style={style.description}
        align={'center'}
      />
    </Sheet>
  );
});

ConfirmSheet.displayName = 'ConfirmSheet';

export default React.memo(ConfirmSheet);
