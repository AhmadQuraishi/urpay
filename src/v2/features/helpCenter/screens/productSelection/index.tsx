import React, { useCallback, useMemo } from 'react';
import { View } from 'react-native';
import ScreenWithListView from 'src/v2/components/templates/screens/screenWithListView';
import { IScreenHeaderProps } from 'src/v2/components/molecules/screenHeader';
import { ListViewRequest, ListViewResponse } from 'src/v2/components/organisms/screenListView';
import ProductCheckItem from '../../components/ProductCheckItem';
import useController, { ProductItem } from './controller';
import styles from './styles';
import { useStyle } from 'src/Theme/useStyle';

const ProductSelection: React.FC = () => {
    const {
        products,
        isNextDisabled,
        handleProductSelect,
        handleCopyCode,
        handleNext,
        isProductSelected,
        fetchOrderProducts
    } = useController();

    const viewStyle = useStyle(styles);

    const headerProps: IScreenHeaderProps = useMemo(() => ({
        headerLabel: { key: 'Help.ProductSelection.Title' },
        closeIndicator: 'POP',
    }), []);

    const renderItem = useCallback(
        (item: ProductItem, _index: number) => (
            <View style={viewStyle.itemContainer}>
                <ProductCheckItem
                    id={item.id}
                    name={item.name}
                    price={item.price}
                    currency={item.currency}
                    image={item.image}
                    backgroundColor={item.backgroundColor}
                    voucherCode={item.voucherCode}
                    selected={isProductSelected(item.id)}
                    onSelect={handleProductSelect}
                    onCopyCode={handleCopyCode}
                />
            </View>
        ),
        [viewStyle, isProductSelected, handleProductSelect, handleCopyCode]
    );

    const footerProps = useMemo(() => ({
        primaryButton: {
            label: { key: 'General.Next' },
            onPress: handleNext,
            disabled: isNextDisabled,
        },
    }), [handleNext, isNextDisabled]);

    return (
        <ScreenWithListView<ProductItem>
            headerProps={headerProps}
            fetchData={fetchOrderProducts}
            renderItem={renderItem}
            footerProps={footerProps}
        />
    );
};

export default React.memo(ProductSelection);
