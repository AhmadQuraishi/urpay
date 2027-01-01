import React, { useCallback } from 'react';
import { View } from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import Text from 'src/v2/components/atoms/text';
import Image from 'src/v2/components/atoms/media/image';
import CheckView from 'src/v2/components/atoms/checkView';
import Card from 'src/v2/components/atoms/card';
import Icon from 'src/v2/components/atoms/media/icon';
import { useStyle } from 'src/Theme/useStyle';
import styles from './styles';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import Button from 'src/v2/components/atoms/button';
import { analytics } from 'src/analytics';

export interface ProductCheckItemProps {
    id: string;
    name: string;
    price: number;
    currency: string;
    image: string;
    backgroundColor?: string;
    voucherCode?: string;
    selected: boolean;
    onSelect: (id: string) => void;
    onCopyCode: (code: string) => void;
}

const ProductCheckItem: React.FC<ProductCheckItemProps> = ({
    id,
    name,
    price,
    currency,
    image,
    voucherCode,
    selected,
    onSelect,
    onCopyCode,
}) => {
    const viewStyles = useStyle(styles);

    const handleSelect = useCallback(() => {
        analytics.onButtonPress('ProductCheckItem');
        onSelect(id);
    }, [onSelect, id]);

    const handleCopyCode = useCallback(() => {
        if (voucherCode) {
            onCopyCode(voucherCode);
        }
    }, [onCopyCode, voucherCode]);


    return (
        <TouchableOpacity onPress={handleSelect} activeOpacity={0.8}>
            <Card style={viewStyles.container}>
                <View style={[viewStyles.imageContainer]}>
                    <Image
                        name={image}
                        height={120}
                        width={100}
                        resizeMode="cover"
                    />
                </View>
                <View style={viewStyles.contentContainer}>
                    <View style={viewStyles.nameContainer}>
                        <Text
                            label={name}
                            textSize="M"

                            numberOfLines={1}
                            style={viewStyles.productName}
                        />
                        <CheckView
                            checked={selected}
                            onChange={handleSelect}
                       />
                    </View>
                    <AmountLabel style={viewStyles.productPrice} amount={price} currency={currency} amountSize='M' decimalSize='M' currencySize='M' />

                    {voucherCode && (
                        <View style={viewStyles.codeContainer}>
                            <View style={{ flex: 1, marginRight: 8 }}>
                                <Text
                                    label={{ key: 'Your code:' }}
                                    textSize="XXS"
                                    style={viewStyles.codeLabel}
                                />
                                <Text
                                    label={voucherCode}
                                    textSize="XS"
                                    weight="medium"
                                    numberOfLines={1}
                                    style={viewStyles.codeValue}
                                />
                            </View>



                            <Button iconName='Copy' onPress={handleCopyCode} type='secondary_default' />
                        
                        </View>
                    )}
                </View>
            </Card>
        </TouchableOpacity>
    );
};

export default React.memo(ProductCheckItem);
