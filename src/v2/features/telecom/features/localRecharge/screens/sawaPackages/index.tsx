import React, { useCallback, useMemo, useRef } from "react";
import { useStyle } from "src/Theme/useStyle";
import ScreenWithListView from "src/v2/components/templates/screens/screenWithListView";
import RadioButtonCell from "src/v2/components/molecules/radioButtonCell";
import styles from "./styles";
import useController from "./controller";
import AmountLabel from "src/v2/components/atoms/amountLabel";
import SubTitle from "src/v2/components/atoms/subTitle";
import { View, Linking, Platform } from "react-native";
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import { AppStylesV2 } from "src/AppV2.style";
import Icon from "src/v2/components/atoms/media/icon";
import InsufficientBalanceModal from "src/v2/components/templates/sheets/InsufficientBalanceModal";
import type { BottomSheetRef } from "src/v2/components/organisms/bottomSheet";
import CellSkeletonView from "src/v2/features/telecom/components/cellSkeletonView";

const TelecomLocalSAWAPackages: React.FC = () => {
  const viewStyle = useStyle(styles);
  const modalRef = useRef<BottomSheetRef>(null);
  const { getCatalogs, footerProps, product, handleSelect } =
    useController(modalRef);

  const handleOpenSms = useCallback(() => {
    const bodyParam = Platform.OS === 'ios' ? '&' : '?';
    Linking.openURL(`sms:900${bodyParam}body=8000`);
  }, []);

  const headerProps = useMemo(
    () => ({
      headerLabel: { key: 'neoC&P.STCRe.Label1' },
      closeIndicator: 'POP' as const,
      bottomComponent: (
        <TouchableOpacity
          style={viewStyle.bottomContainer}
          onPress={handleOpenSms}
          activeOpacity={0.7}
        >
          <Icon
            name="chatSquare#revamp"
            width={14}
            height={14}
            fill={AppStylesV2.primary}
          />
          <SubTitle
            label="For more details send 8000 to 900"
            textSize="XS"
            color={AppStylesV2.primary}
          />
        </TouchableOpacity>
      ),
    }),
    [viewStyle, handleOpenSms]
  );

  const renderItem = useCallback(
    (item: any) => {
      return (
        <RadioButtonCell
          {...item}
          analyticsLabel={item.id}
          selected={product?.id === item.id}
          onSelect={() => handleSelect(item.id)}
          rightComponent={
            <View style={viewStyle.rightContainer}>
              <AmountLabel
                amount={item.product.priceWithVat?.toString() || '0'}
                currency="SAR"
                amountSize="S"
                currencySize="S"
                decimalSize="S"
              />
              <SubTitle label={{ key: 'VAT.Hint' }} textSize="XXS" />
            </View>
          }
        />
      );
    },
    [viewStyle, product, handleSelect]
  );

  return (
    <>
      <ScreenWithListView
        headerProps={headerProps}
        footerProps={footerProps}
        fetchData={getCatalogs}
        renderItem={renderItem}
        withoutBackground={true}
        itemSeparatorView={<View style={viewStyle.itemSeparator} />}
        skeletonView={<CellSkeletonView count={5} />}
      />
      <InsufficientBalanceModal ref={modalRef} />
    </>
  );
};

export default React.memo(TelecomLocalSAWAPackages);

