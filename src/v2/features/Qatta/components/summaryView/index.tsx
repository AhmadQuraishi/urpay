import React from 'react';
import { useStyle } from 'src/Theme/useStyle';
import Text from 'src/v2/components/atoms/text';
import View from 'src/v2/components/atoms/view';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import Card from 'src/v2/components/atoms/card';
import styles from './styles';

interface Props {
    totalToPay: number;
    totalToReceive: number;
    activeTab?: 'pay' | 'receive';
    onTabPress?: (tab: 'pay' | 'receive') => void;
    disabled?: boolean;
}

const QattaSummaryView = ({ totalToPay, totalToReceive, activeTab, onTabPress, disabled }: Props) => {
    const style = useStyle(styles);
    const isReceiveActive = !disabled && activeTab === 'receive';
    const isPayActive = !disabled && activeTab === 'pay';

    return (
        <View style={style.container}>
            <Card
                style={[style.item, isReceiveActive && style.activeItem]}
                onPress={disabled || !onTabPress ? undefined : () => onTabPress('receive')}
            >
                <Text label={{ key: 'neopQatta.Unpaid.Label1' }} textSize='S' color={isReceiveActive ? style.activeText : undefined} />
                <AmountLabel amount={totalToReceive} currency="SAR" amountSize='XL' decimalSize='M'  textColor={isReceiveActive ? style.activeText : undefined}/>
            </Card>

            <Card
                style={[style.item, isPayActive && style.activeItem]}
                onPress={disabled || !onTabPress ? undefined : () => onTabPress('pay')}
            >
                <Text label={{ key: 'neopQatta.Unpaid.Label2' }} textSize='S' color={isPayActive ? style.activeText : undefined} />
                <AmountLabel amount={totalToPay} currency="SAR" amountSize='XL' decimalSize='M'  textColor={isPayActive ? style.activeText : undefined}/>
            </Card>
        </View>
    );
};

export default QattaSummaryView;
