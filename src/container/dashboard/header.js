// @flow
import * as React from 'react';
import {View, StatusBar, Animated} from 'react-native';
import {GradientContainer} from '../../components/GradientContainer';
import {AppStyles} from '../../App.style';
import style from './header.style';
import Icon from '../../components/Icons';
import {CircleIconView} from '../../components/CircleIconView';
import Text from '../../components/Text';
import InputField from '../../components/inputFields/TextInputField';
import Button from '../../components/Button';
import {Button_Icon} from '../../components/Button.Icon';
import {Util} from '../../util';

type Props = {
    animationVar: any,
};
export const DashboardHeader = (props: Props): * => {
    const screenWidth = React.useRef(Util.Functions.GetDeviceDimensions().width).current;
    const onChange = (value) => {
        console.log('CHANGE', value);
    };
    return (
        <GradientContainer colors={AppStyles.gradiant_color_1}
                           style={style.mainContainer}>
            <StatusBar barStyle={'light-content'}/>
            <Animated.View style={[style.profileMovedPart, {
                opacity: props.animationVar.interpolate({
                    inputRange: [0, 60],
                    outputRange: [1, 0],
                    extrapolateLeft: 'clamp',
                }),
                transform: [{
                    translateY: props.animationVar.interpolate({
                        inputRange: [0, 100],
                        outputRange: [0, 100],
                        extrapolateLeft: 'clamp',
                    }),
                }],
            }]}>
                <Icon name={'DashboardProfileHeader'} width={130} height={100} style={{bottom: -12}}
                      fill={AppStyles.body_bg_color_4}/>
                <CircleIconView type={'img'}
                                icon={{name: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500'}}
                                size={55} style={{position: 'absolute', left: 17, bottom: 5}} label={'khaled Jabari'}
                                bg={'red'}/>
            </Animated.View>
            <Animated.View style={[style.textMovedPart, {
                opacity: props.animationVar.interpolate({
                    inputRange: [0, 50],
                    outputRange: [1, 0],
                    extrapolateLeft: 'clamp',
                }),
                transform: [{
                    scale: props.animationVar.interpolate({
                        inputRange: [0, 100],
                        outputRange: [1, 0],
                        extrapolateLeft: 'clamp',
                    }),
                }],
            }]}>
                <Text weight={'bold'} size={8} style={{color: AppStyles.base_color_10, marginBottom: 5}}>
                    Good morning, khaled!</Text>
                <Text weight={'light'} size={4} style={{color: AppStyles.base_color_10}}>34C Monstly sun</Text>
            </Animated.View>
            <View style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                width: '100%',
                paddingHorizontal: 10,
                marginTop: (AppStyles.dashboard_header_height / 2) - 20,
            }}>
                <Button_Icon icon={'Notification2'} color={AppStyles.primary_color_2} size={30} onPress={onChange}
                             style={{
                                 height: 50,
                                 width: 50,
                                 alignItems: 'center',
                                 justifyContent: 'center',
                                 backgroundColor: '#fff',
                                 borderRadius: AppStyles.card_border_radius,
                                 marginRight: 10,
                                 opacity: props.animationVar.interpolate({
                                     inputRange: [0, 100],
                                     outputRange: [0, 1],
                                     extrapolateLeft: 'clamp',
                                 }),
                                 transform: [{
                                     translateX: props.animationVar.interpolate({
                                         inputRange: [0, 100],
                                         outputRange: [-100, 0],
                                         extrapolate: 'clamp',
                                     }),
                                 }],
                             }}/>
                <InputField validationMessage={''} placeholder={'Search'} onChange={onChange} style={{
                    flex: 1,
                    opacity: props.animationVar.interpolate({
                        inputRange: [0, 100],
                        outputRange: [0, 1],
                        extrapolateLeft: 'clamp',
                    }),
                    transform: [{
                        translateY: props.animationVar.interpolate({
                            inputRange: [0, 100],
                            outputRange: [-30, 0],
                            extrapolate: 'clamp',
                        }),
                    }],
                }}/>
            </View>
        </GradientContainer>
    );
};
