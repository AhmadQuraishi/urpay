import React, { useMemo } from 'react';
import ScreenWithSuccess from 'src/v2/components/templates/screens/screenWithSuccess';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import Text from 'src/v2/components/atoms/text';
import View from 'src/v2/components/atoms/view';
import { useStyle } from 'src/Theme/useStyle';
import { useController } from './controller';
import styles from './styles';

const PayMultipleSuccess = () => {
    const { totalAmount, qattaCount, handleDone } = useController();
    const style = useStyle(styles);

    const primaryButton = useMemo(() => ({
        label: { key: 'General.Done' },
        onPress: handleDone,
    }), [handleDone]);

    return (
        <ScreenWithSuccess
            titleLabel={{ key: 'PayMultipleRequests.Success.Title' }}
            messageLabel={{
                key: 'PayMultipleRequests.Success.Message',
                interpolationMap: { count: qattaCount }
            }}
            primaryButton={primaryButton}>
            <View style={style.totalContainer}>
                <Text
                    label={{ key: 'general.total' }}
                    textSize="S"
                    style={style.totalLabel}
                />
                <AmountLabel
                    amount={totalAmount}
                    amountSize="XXXXL"
                    decimalSize='XXL'
                    currencySize="XXXXL"
                    showDecimal={true}
                    style={style.amountLabel}
                />
            </View>
        </ScreenWithSuccess>
    );
};

export default PayMultipleSuccess;
