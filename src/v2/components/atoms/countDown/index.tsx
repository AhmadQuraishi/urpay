import React from 'react';
import { View} from 'react-native';
import Text from '../text';
import styles from './styles';
import { useStyle } from 'src/Theme/useStyle';
import { useTimer } from './controller';

interface CountDownProps {
    initialSeconds?: number;
    autoStart?: boolean;
    onFinish?: () => void;
    onTick?: (remainingSeconds: number) => void;
    style?: any;
}

const CountDown: React.FC<CountDownProps> = ({
    initialSeconds = 60,
    autoStart = true,
    onFinish,
    onTick,
    style,
}) => {
    const {
        currentTimer,
    } = useTimer({
        initialSeconds,
        autoStart,
        onTimerEnd: onFinish,
        onTick,
    });
    const viewStyle = useStyle(styles);
    const combinedStyle = React.useMemo(() => [viewStyle.container, style], [viewStyle, style]);

    return (
        <View style={combinedStyle}>
            <Text label={currentTimer} weight='bold' color={viewStyle.timerTextColor} textSize='XXL' />
        </View>
    );
};

export default React.memo(CountDown);
