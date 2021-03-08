// @flow
import * as React from 'react';
import {TouchableOpacity, View} from 'react-native';
import Text from '../Text';
import {AppStyles} from '../../App.style';
import {useTranslation} from 'react-i18next';
import moment from 'moment';
import Button from '../Button';

type Props = {
    action: ()=>void,
    setForceResend:()=>void,
    forceResend:boolean

};
export const OTP_ResendAction = (props: Props) => {
    const {t} = useTranslation();
    const [counter, setCounter] = React.useState('');
    const [isEnabled, setIsEnabled] = React.useState(false);
    const intervalVar = React.useRef();

    React.useEffect(() => {
        startCounter();
    }, []);
    React.useEffect(()=>{
        if(props.forceResend){
            props.setForceResend(false)
            clearInterval(intervalVar.current)
            startCounter();
        }
    },[props.forceResend])
    const startCounter = () => {
        const counter = moment().add(1, 'minutes');
        setCounter('00:00');
        intervalVar.current = setInterval(() => {
            const now = moment();
            let result = counter.diff(now);
            result = moment.duration(result);
            const seconds = result.seconds();
            const minutes = result.minutes();
            setCounter(`${minutes}:${seconds}`);

            if (seconds < 0) {
                clearInterval(intervalVar.current);
                setCounter('00:00');
                setIsEnabled(true);
            }
        }, 1000);
    };

    const resetCounter = () => {
        setIsEnabled(false);
        startCounter();
        props.action();
    };
    return (
        <View style={{alignItems: 'center', marginTop: 40}}>
            <Text size={5} style={{color: AppStyles.base_color_10}}>Time Remaining: {counter} </Text>

            <Button label={'Resend'} action={resetCounter} disabled={isEnabled === false} type={'quaternary'}
                    style={{maxWidth: 200, marginTop:25}}/>
        </View>
    );
};
