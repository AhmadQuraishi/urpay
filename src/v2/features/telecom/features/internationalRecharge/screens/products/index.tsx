import React, { useCallback, useMemo, useRef } from 'react';
import { useStyle } from 'src/Theme/useStyle';
import ScreenWithListView from 'src/v2/components/templates/screens/screenWithListView';
import RadioButtonCell from 'src/v2/components/molecules/radioButtonCell';
import styles from './styles';
import useController from './controller';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import SubTitle from 'src/v2/components/atoms/subTitle';
import View from 'src/v2/components/atoms/view';
import InsufficientBalanceModal from 'src/v2/components/templates/sheets/InsufficientBalanceModal';
import {BottomSheetRef} from 'src/v2/components/organisms/bottomSheet';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import Icon from 'src/v2/components/atoms/media/icon';
import { useTheme } from 'src/Theme/useTheme';
import Title from 'src/v2/components/atoms/title';
import CellSkeletonView from 'src/v2/features/telecom/components/cellSkeletonView';

const ProductsScreen: React.FC = () => {
    const viewStyle = useStyle(styles);
    const modalRef = useRef<BottomSheetRef>(null);
    const { AppStylesV2 } = useTheme();

    const {
        provider,
        footerProps,
        handleProductSelect,
        handleProviderPress,
        fetchProducts,
        selectedProduct
    } = useController(modalRef);

    const renderItem = useCallback(
        (item: any) => {
            return (
                <RadioButtonCell
                    id={item.id}
                    analyticsLabel={item.id}
                    title={item.title}
                    subtitle={item.subtitle}
                    selected={item.id === selectedProduct?.productCode}
                    onSelect={() => handleProductSelect(item.id, item)}
                    rightComponent={
                        <View style={viewStyle.rightContainer}>
                            <AmountLabel
                                amount={item.amount}
                                currency={item.currency}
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
        [viewStyle, handleProductSelect, selectedProduct],
    );





    // Custom header with provider info and navigation
    const headerView = useMemo(() => {
        if (!provider) return null;

        return (
            <TouchableOpacity
                style={viewStyle.headerContainer}
                onPress={handleProviderPress}
                activeOpacity={0.7}>
                <View style={viewStyle.headerLeft}>
                    <View style={viewStyle.headerIconContainer}>
                        <Title label={provider.providerName} textSize="XXL" color={AppStylesV2.primary} />
                        <Icon
                            name="OutlinedEditPen"
                            width={20}
                            height={20}
                            fill={AppStylesV2.content_secondary}
                            style={viewStyle.headerIcon}
                        />
                    </View>

                    <SubTitle label={{ key: 'neoC&P.VodaP.Des1' }} textSize="XS" />
                </View>

            </TouchableOpacity>
        );
    }, [provider, handleProviderPress, viewStyle, AppStylesV2]);

    return (
        <>
            <ScreenWithListView
                headerProps={{
                    closeIndicator: 'POP' as const,
                    bottomComponent: headerView,
                }}
                footerProps={footerProps}
                fetchData={fetchProducts}
                renderItem={renderItem}
                withoutBackground={true}
                itemSeparatorView={<View style={viewStyle.itemSeparator} />}
                skeletonView={ <CellSkeletonView count={5} />}
            />
            <InsufficientBalanceModal ref={modalRef} />
        </>
    );
};

export default React.memo(ProductsScreen);

