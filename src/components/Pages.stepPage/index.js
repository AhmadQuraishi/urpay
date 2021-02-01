// @flow
import * as React from 'react';
import {ScrollView, View} from 'react-native';
import {AppHeader} from '../AppHeader';
import style from './style';
import Icon from '../Icons';
import Text from '../Text';
import Button from '../Button';
import type {ButtonProps} from '../Button';
import {AppStyles} from '../../App.style';
import {ActivityIndicator} from '../ActivityIndicator';


type Props = {
    isLoadingContent: boolean,
    icon: string,
    withSkip: boolean,
    skipText?: string,
    close: ()=>void,
    title: string,
    description: string,
    actions: Array<ButtonProps>,
    children: *
};
export const Pages_StepPage = (props: Props) => {
    return (
        <View style={{flex: 1}}>
            <AppHeader rightIcon={[props.withSkip ? {icon: props.skipText, action: props.close, type: 'text'} : []]}
                       headerText={''}/>
            <View style={style.mainContainer}>
                <ScrollView alwaysBounceVertical={false} contentContainerStyle={{alignItems: 'center'}}>
                    <View style={style.animationContainer}>
                        <Icon name={props.icon} fill={AppStyles.primary_color_2}/>
                    </View>
                    {
                        props.isLoadingContent === true ?
                            <ActivityIndicator size={'large'}/>
                            :
                            <View style={{width: '80%', alignItems: 'center'}}>
                                <Text size={9} weight={'bold'} style={style.bigText}>
                                    {
                                        props.children && props.children[0] ? props.children[0] : props.title
                                    }
                                </Text>
                                <Text size={7} weight={'light'} style={style.smallText}>
                                    {
                                        props.children && props.children[1] ? props.children[1] : props.description
                                    }
                                </Text>

                                {
                                    props.actions.map((butt, index) => {
                                        const {style: {buttStyle}, ...buttProps} = butt;
                                        return (
                                            <Button key={index} {...buttProps}
                                                    style={[style.enableButt, {marginTop: index === 0 ? 50 : 0}, buttStyle]}/>
                                        );
                                    })
                                }

                            </View>
                    }
                </ScrollView>
            </View>
        </View>
    );
};

Pages_StepPage.defaultProps = {
    isLoadingContent: false,
};

