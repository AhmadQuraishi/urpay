// @flow
import * as React from 'react';
import {View, DeviceEventEmitter} from 'react-native';
import style from './cardHeader.style';
import Icon from '../../components/Icons';
import {AppStyles} from '../../App.style';
import {GradientContainer} from '../../components/GradientContainer';
import Text from '../../components/Text';
import {Button_Icon} from '../../components/Button.Icon';
import Card from '../../components/Card';
import type {TopupOptionsContextType} from './index.type';
import {TopupOptionsContext} from './index';

type Props = {
    close: ()=>void,
};
export const TopupOptions_CardHeader = (props: Props): * => {
    const TopupOptionsContextState: TopupOptionsContextType = React.useContext<TopupOptionsContextType>(TopupOptionsContext);

    return (
        <View style={style.mainContainer}>
            <View style={style.topIconContainer}>
                <Icon name={'TopupCurve'} width={200} height={70} fill={AppStyles.body_bg_color_4}/>
                <GradientContainer colors={AppStyles.gradiant_color_1} style={style.topIconCircle}>
                    <Icon name={'ArrowDownWithLine'} width={20} height={20} fill={AppStyles.base_color_10}/>
                </GradientContainer>
            </View>
            <Text size={8} weight={'bold'} color={AppStyles.base_color_1} style={style.title}>
                Add Money
            </Text>
            {
                TopupOptionsContextState.leftButton === 'close' &&
                <Button_Icon icon={'Cancel'} color={AppStyles.primary_color_3} size={15}
                             style={{position: 'absolute', left: 20, top: 20}}
                             onPress={() => {
                                 TopupOptionsContextState.topupOptions.selectedTopupOption === null ?
                                     props.close() :
                                     DeviceEventEmitter.emit('closeTopUp');
                             }}/>
            }
            {
                TopupOptionsContextState.leftButton === 'back' &&
                <Button_Icon icon={'Back'} color={AppStyles.primary_color_3} size={15}
                             style={{position: 'absolute', left: 20, top: 20}}
                             onPress={() => {
                                 DeviceEventEmitter.emit('eventKey');
                             }}/>
            }
        </View>
    );
};
