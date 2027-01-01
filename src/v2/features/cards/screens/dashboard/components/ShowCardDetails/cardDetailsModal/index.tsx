import React, { useEffect, useMemo } from 'react';
import { useController } from './controller.ts';
import { CircularProgressBorder } from 'src/v2/components/atoms/circularProgressBorder';
import { useTheme } from 'src/Theme/useTheme';
import { View } from 'react-native';
import Sheet from 'src/v2/components/templates/sheets/sheet';
import Button from 'src/v2/components/atoms/button';
import { useStyle } from 'src/Theme/useStyle';
import styles from './styles';
import Text from 'src/v2/components/atoms/text';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import { CellType } from 'src/v2/components/organisms/cardDetails/constants.ts';

const CardDetailsModal = () => {
  const { AppStylesV2 } = useTheme();
  const style = useStyle(styles);

  const {
    data,
    checkCanViewCardDetails,
    securityInfo,
    progress,
    modalRef,
    remainingSeconds,
  } = useController();

  useEffect(() => {
    if (securityInfo) {
      modalRef.current?.open();
    } else {
      modalRef.current?.close();
    }
  }, [securityInfo]);

  // Calculate color based on progress (reversed: higher is better)
  const progressColor = React.useMemo(() => {
    if (progress >= 0.5) {
      return AppStylesV2.border_positive; // Green for 70-100%
    } else if (progress >= 0.25) {
      return AppStylesV2.secondary_yellow; // Yellow for 40-70%
    }
    return AppStylesV2.content_negative; // Red for <40%
  }, [progress, AppStylesV2]);

  const footerComponent = useMemo(
    () => (
      <View style={style.container}>
        <Button
          type="secondary_default"
          appearance="button_large"
          label={{ key: 'Close.Button' }}
          onPress={checkCanViewCardDetails}
        />
      </View>
    ),
    [checkCanViewCardDetails]
  );

  return (
    <Sheet
      ref={modalRef}
      panGestureEnabled={false}
      closeClickOutSide={false}
      footerComponent={footerComponent}
    >
      <View style={style.wrapper}>
        <View style={style.progress}>
          <CircularProgressBorder
            progress={progress}
            size={80}
            strokeWidth={5}
            color={progressColor}
            backgroundColor={AppStylesV2.border_default}
          >
            <Text
              label={String(remainingSeconds)}
              textSize={'XL'}
              color={progressColor}
              weight={'bold'}
              style={{
                fontVariant: ['tabular-nums'],
              }}
            />
          </CircularProgressBorder>
        </View>
        <CardDetails
          cellType={CellType.KEY_VAL_CELL_VIEW}
          data={data}
        />
      </View>
    </Sheet>
  );
};

export default CardDetailsModal;
