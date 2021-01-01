// @flow
import * as React from 'react';
import {View, ScrollView} from 'react-native';
import style from './style';
import Text from '../Text';
import {QuickTransfers_Item} from './item';
import {Button_Icon} from '../Button.Icon';
import {AppStyles} from '../../App.style';

type Props = {
    addAction: ()=>void,
    data: { id: string, name: string, action: ()=>void, }[],
    style?: any,
};
export const QuickTransfers = (props: Props): any => {
    return (
        <ScrollView contentContainerStyle={[{alignItems: 'center'},props.style]}
                    horizontal={true} showsHorizontalScrollIndicator={false}>
            {
                typeof props.addAction === 'function' &&
                <Button_Icon style={style.addIcon} icon={'Plus'} color={AppStyles.base_color_10} size={15}
                             onPress={props.addAction}/>
            }
            {
                props.data.map((item, index) => {
                    return (
                        <QuickTransfers_Item key={index} profileType={'text'} label={item.name} id={item.id}
                                             action={item.action}/>
                    );
                })
            }
        </ScrollView>
    );
};
