import React, { useMemo } from 'react';
import ScreenWithSuccess from 'src/v2/components/templates/screens/screenWithSuccess';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import { useStyle } from 'src/Theme/useStyle';
import { useController } from './controller';
import styles from './styles';

const PayQattaSuccess = () => {
    const { amount, handleDone } = useController();
    const style = useStyle(styles);

    const primaryButton = useMemo(() => ({
        label: { key: 'General.Done' },
        onPress: handleDone,
    }), [handleDone]);

    return (
        <ScreenWithSuccess
            titleLabel={{ key: 'QattaN.PaySuccess.Title' }}
            messageLabel={{ key: 'QattaN.PaySuccess.Message' }}
            primaryButton={primaryButton}
            withDivider
            fitContent
            tight
            dividerOffsetY={256}
        >
            <AmountLabel
                amount={amount}
                amountSize="XXXXL"
                decimalSize='XXL'
                currencySize="XXXXL"
                showDecimal={true}
                style={style.amountLabel}
                textColor={style.amountLabel.color}
            />
        </ScreenWithSuccess>
    );
};

export default PayQattaSuccess;
