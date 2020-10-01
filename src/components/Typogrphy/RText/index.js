// @flow
import React from 'react';
import {Text} from 'react-native'
import Style from './style.scss'
import Sass from '../../../App.scss'

type props = {
    name?: string,
    text: string,
    style?: object,
}


const RText = ({text, style, ...props}) => (
    <Text
        style={[Style["RText"], style, Platform.OS === 'ios' ? Sass.iosFont : Sass.androidFont]}>
        {text}
    </Text>
);
RText.defaultProps = {
    name: "Rtext",
    text: "regular tex",
    style: {}
};

export default RText
