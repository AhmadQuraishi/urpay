import React, { useMemo, useRef } from 'react';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import styles from './styles';
import useController from './controller';
import View from 'src/v2/components/atoms/view';
import Card from 'src/v2/components/atoms/card';
import SectionHeader from 'src/v2/components/molecules/sectionHeader';
import ChipsFilterGroup from 'src/v2/components/molecules/chipsFilterGroup';
import SubTitle from 'src/v2/components/atoms/subTitle';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import Icon from 'src/v2/components/atoms/media/icon';
import { Util } from 'src/util';
import InsufficientBalanceModal from 'src/v2/components/templates/sheets/InsufficientBalanceModal';
import type { BottomSheetRef } from 'src/v2/components/organisms/bottomSheet';

const IMAGE_WIDTH = Util.Functions.GetDeviceDimensions().width - 32;
const IMAGE_HEIGHT = IMAGE_WIDTH * (200 / IMAGE_WIDTH);

const TelecomLocalPackages: React.FC = () => {
  const viewStyle = useStyle(styles);
  const { AppStylesV2 } = useTheme();
  const modalRef = useRef<BottomSheetRef>(null);
  const {
    headerTitle,
    headerDescription,
    sectionTitle,
    providerImage,
    chipsList,
    selectedProduct,
    totalAmount,
    loading,
    handleAmountSelection,
    handleNext,
  } = useController(modalRef);

  const headerProps = useMemo(
    () => ({
      headerLabel: headerTitle,
      subTitleLabel: headerDescription,
      closeIndicator: 'POP' as const,
    }),
    [headerTitle, headerDescription]
  );

  const providerImageStyle = useMemo(
    () => ({
      width: IMAGE_WIDTH,
      height: IMAGE_HEIGHT,
      backgroundColor: providerImage.backgroundColor,
      borderRadius: AppStylesV2.border_radius,
      justifyContent: 'center' as const,
      alignItems: 'center' as const,
      alignSelf: 'center' as const,
    }),
    [providerImage.backgroundColor, AppStylesV2.border_radius]
  );

  const iconEntry = providerImage.iconEntry || {};
  const iconName = iconEntry.name || '';
  const originalWidth = iconEntry.width || 100;
  const originalHeight = iconEntry.height || 100;

  // Calculate scaled dimensions to fit within 345x200 while maintaining aspect ratio
  const maxWidth = IMAGE_WIDTH;
  const maxHeight = IMAGE_HEIGHT;

  let iconWidth = originalWidth;
  let iconHeight = originalHeight;

  if (originalWidth > maxWidth || originalHeight > maxHeight) {
    const widthRatio = maxWidth / originalWidth;
    const heightRatio = maxHeight / originalHeight;
    const scale = Math.min(widthRatio, heightRatio);

    iconWidth = originalWidth * scale;
    iconHeight = originalHeight * scale;
  }

  const footerProps = useMemo(
    () => ({
      style: viewStyle.footerStyle,
      primaryButton: {
        label: { key: 'Next.Button' },
        onPress: handleNext,
        disabled: !selectedProduct,
        loading: loading,
      },
      children: (
        <View style={viewStyle.footerContent}>
          <SubTitle label={{ key: 'neoC&P.STCRe.Label5' }} textSize="M" />
          <AmountLabel
            amount={totalAmount}
            amountSize="M"
            currencySize="M"
            decimalSize="M"
            style={viewStyle.amountLabel}
          />
        </View>
      ),
    }),
    [selectedProduct, loading, totalAmount, handleNext, viewStyle.footerContent]
  );

  const initialSelected = useMemo(() => {
    const index = chipsList.findIndex(
      (product) => product.value.id === selectedProduct?.id
    );
    return index !== -1 ? index : undefined;
  }, [chipsList, selectedProduct]);
  return (
    <>
      <ScreenWithScroll headerProps={headerProps} footerProps={footerProps}>
        <View style={viewStyle.container}>
          <View style={providerImageStyle}>
            {iconName && (
              <Icon
                name={iconName}
                width={iconWidth}
                height={iconHeight}
                fill={AppStylesV2.light}
              />
            )}
          </View>

          <Card style={viewStyle.card}>
            <SectionHeader
              header={{
                label: sectionTitle,
              }}
            />
            <View style={viewStyle.chipsContainer}>
              <ChipsFilterGroup
                chipsList={chipsList}
                layout="wrap"
                allowMultipleSelection={false}
                initialSelected={initialSelected}
                onSelectionChange={handleAmountSelection}
              />
            </View>
          </Card>
        </View>
      </ScreenWithScroll>
      <InsufficientBalanceModal ref={modalRef} />
    </>
  );
};

export default React.memo(TelecomLocalPackages);
