// @flow
import * as React from 'react';
import {View} from 'react-native';
import style from './contentContainer.style';

type Props = {
    content: React.Node,
    index: number,
};
export const CardSliderContentContainer = (props: Props): * => {
    const Node = props.content[props.index];
    return (
        <View style={style.mainContainer}>
            <Node/>
        </View>
    );
};
