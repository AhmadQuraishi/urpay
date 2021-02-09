// @flow
import * as React from 'react';
import {View, TouchableOpacity} from 'react-native';
import style from './style';
import Text from '../Text';
import {AppStyles} from '../../App.style';

type Props = {
    title: string,
    action: { label: string, action: ()=>void },
    style:any,
};
export const Title = (props: Props) => {
    return (
        <View style={[style.mainContainer,props.style]}>
            <Text size={5} weight={'bold'} style={{color: AppStyles.base_color_1}}>{props.title}</Text>
            {
                props.action &&
                <TouchableOpacity onPress={props.action.action} hitSlop={{top:10,bottom:10,left:5,right:5}}>
                    <Text size={3} weight={'regular'} style={{color: AppStyles.primary_color_2}}>
                        {props.action.label}
                    </Text>
                </TouchableOpacity>
            }
        </View>
    );
};
