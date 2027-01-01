import React, { useMemo } from 'react';
import ScreenWithSuccess from 'src/v2/components/templates/screens/screenWithSuccess';
import Text from 'src/v2/components/atoms/text';
import View from 'src/v2/components/atoms/view';
import Avatar from 'src/v2/components/atoms/avatar';
import { useStyle } from 'src/Theme/useStyle';
import { useController } from './controller';
import styles from './styles';
import AmountLabel from 'src/v2/components/atoms/amountLabel';

const Success = () => {
    const style = useStyle(styles);
    const { amount, participantsText, handleDone } = useController();

    const primaryButton = useMemo(() => ({
        label: { key: 'General.Done' },
        onPress: handleDone,
    }), [handleDone]);

    return (
        <ScreenWithSuccess
            titleLabel={{ key: 'QattaPaid.SuccessTitle' }}
            primaryButton={primaryButton}
            withDivider
            fitContent
            tight
            dividerOffsetY={200}
            screenStyle={{
                contentStyle: style.screen
            }}
        >

            {participantsText && (
                <View style={style.detailsContainer}>
                    <View style={style.avatarContainer}>
                        <Avatar
                            iconName='User1'
                            size="small"
                            backgroundColor={style.avatar.backgroundColor}
                        />
                        <View style={style.participantsContainer}>
                            <Text label={{key: 'neopQatta.Success.Label1'}} textSize="S" color={style.toLabel.color} />
                            <Text
                                label={participantsText}
                                textSize="M"
                            />
                        </View>
                    </View>
                    <View style={style.totalContainer}>
                        <Text
                            label={{ key: 'neopQatta.Success.Label2' }}
                            textSize="S"
                            color={style.totalLabel.color}
                        />
                        <AmountLabel
                            amount={amount}
                            currency='SAR'
                            amountSize="M"
                            currencySize="M"
                            decimalSize="M"
                        />
                    </View>
                </View>
            )}
        </ScreenWithSuccess>
    );
};

export default Success;

