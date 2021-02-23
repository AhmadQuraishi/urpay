// @flow
import * as React from 'react';
import {TouchableOpacity, View} from 'react-native';
import style from './style';
import Icon from '../Icons';
import {AppStyles} from '../../App.style';
import Text from '../Text';

type Props = {
    actions: { label: string, action(): void, icon: string }[]
};
export const TabsActions = (props: Props) => {
    return (
        <View style={style.actionsContainer}>
            {
                props.actions.map((action, index) => (
                    <TouchableOpacity key={index} onPress={action.action}
                                      style={style.actionContainer}>
                        <Icon name={action.icon} width={20} height={20}
                              fill={AppStyles.base_color_10}/>
                        <Text weight={'regular'} size={5}
                              style={{
                                  color: AppStyles.base_color_10,
                                  marginTop: 2,
                              }}>{action.label}</Text>
                    </TouchableOpacity>
                ))
            }
        </View>
    );
};
