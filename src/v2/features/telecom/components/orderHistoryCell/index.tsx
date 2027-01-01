import Card from "src/v2/components/atoms/card"
import View from "src/v2/components/atoms/view"
import { useStyle } from "src/Theme/useStyle"
import styles from "./styles"
import Avatar, { IAvatarViewProps } from "src/v2/components/atoms/avatar"
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import Text from "src/v2/components/atoms/text"
import SubTitle from "src/v2/components/atoms/subTitle"
import AmountLabel from "src/v2/components/atoms/amountLabel"
import Button from "src/v2/components/atoms/button"
import { useCallback } from "react"
import type { TransactionItemType } from "src/features/telecom/api/hoi.types"

export interface IOrderHistoryCellProps {
    id: string;
    avatar: IAvatarViewProps;
    title: string;
    subtitle: string;
    amount: string;
    currency: string;
    transactionData?: TransactionItemType;
    onPress?: (transaction: TransactionItemType) => void;
    onPressReorder?: (transaction: TransactionItemType) => void;
}

const OrderHistoryCell: React.FC<IOrderHistoryCellProps> = ({
    avatar,
    title,
    subtitle,
    amount,
    currency,
    transactionData,
    onPress,
    onPressReorder
}) => {
    const viewStyle = useStyle(styles);

    const handleReorder = useCallback(() => {
        if (transactionData && onPressReorder) {
            onPressReorder(transactionData);
        }
    }, [transactionData, onPressReorder]);

    const handlePress = useCallback(() => {
        if (transactionData && onPress) {
            onPress(transactionData);
        }
    }, [transactionData, onPress]);

    return (
        <TouchableOpacity onPress={handlePress} style={viewStyle.mainContainer} activeOpacity={0.7}>
            <View style={viewStyle.container}>
                <Avatar {...avatar} />
                <View style={viewStyle.textContainer}>
                    <Text label={title} textSize="M" />
                    <SubTitle label={subtitle} textSize="XS" />
                    <View style={viewStyle.amountContainer}>
                        <AmountLabel amount={amount} currency={currency} amountSize="XS" decimalSize="XS" currencySize="XS" />
                        <SubTitle label={{ key: 'neopC&P.TelecomS.Label' }} textSize="XS" />
                    </View>
                </View>

            </View>
            <Button
                label={{ key: 'Reorder.Button' }}
                style={viewStyle.button}
                onPress={handleReorder}
                type="text_action"
            />
        </TouchableOpacity>

    )
}

export default OrderHistoryCell;