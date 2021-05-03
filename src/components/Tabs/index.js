// @flow
import * as React from 'react';
import {View, TouchableOpacity, ScrollView} from 'react-native';
import style from './style';
import Text from '../Text';
import {AppStyles} from '../../App.style';
import {Util} from '../../util';

type Props = {
    type: 0 | 1 | 2,
    activeTab: number,
    items: Array<string>,
    color?: string,
    onPress: (index: number)=>void,
    style?: any,
};
export const Tabs = (props: Props): * => {
    if (props.type === 0) {
        return (
            <View style={[style.mainContainer, props.style]}>
                {
                    props.items.map((item, index) => {
                        return (
                            <TouchableOpacity
                                key={index}
                                style={[style.heightlightItem, props.activeTab === index ? style.activeTab : null]}
                                onPress={props.onPress.bind(this, index)}>
                                <Text size={5}
                                      style={[style.itemText, props.activeTab === index ? style.activeItemText : null]}>
                                    {item}
                                </Text>
                            </TouchableOpacity>
                        );
                    })
                }
            </View>
        );
    } else if (props.type === 1) {
        return (
            <View style={[style.mainContainerUnderlineStyle, props.style]}>
                {
                    props.items.map((item, index) => {
                        return (
                            <TouchableOpacity
                                key={index}
                                style={[
                                    style.heightlightItemUnderline,
                                    {borderBottomColor: props.activeTab === index ? props.color : `rgba(${Util.Functions.HexToRgb(props.color)},0.2)`},
                                ]}
                                onPress={props.onPress.bind(this, index)}>
                                <Text size={6} weight={props.activeTab === index ? 'bold' : 'regular'}
                                      style={[style.itemText, {color: props.activeTab === index ? props.color : `rgba(${Util.Functions.HexToRgb(props.color)},0.7)`}]}>
                                    {item}
                                </Text>
                            </TouchableOpacity>
                        );
                    })
                }
            </View>
        );
    } else {
        return (
            <ScrollView horizontal={true} contentContainerStyle={[{paddingVertical: 10}, props.style]}>
                {
                    props.items.map((item, index) => {
                        return (
                            <TouchableOpacity
                                key={index}
                                style={[style.heightlightItemMultipleOption, props.activeTab === index ? style.activeTabMultipleOption : null]}
                                onPress={props.onPress.bind(this, index)}>
                                <Text size={5}
                                      style={[style.itemText, props.activeTab === index ? style.activeItemTextMultipleOption : null]}>
                                    {item}
                                </Text>
                            </TouchableOpacity>
                        );
                    })
                }
            </ScrollView>
        );
    }
};

Tabs.defaultProps = {
    activeTab: 0,
    color: AppStyles.primary_color_2,
};
