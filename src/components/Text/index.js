// @flow
import React, {Component} from 'react';
import {Text as ReactText} from 'react-native';
import style from './style';

type Props = {
    weight?: 'bold' | 'light' | 'regular'
};

class Text extends Component<Props> {

    fontWeight = ()=>{
        switch (this.props.weight){
            case 'bold':
                return style.bold;
            case 'light':
                return style.light;
            case 'regular':
                return style.regular;
            default:
                return style.regular;
        }
    }

    render() {
        const {style, ...rest} = this.props;
        return (
            <ReactText {...rest} style={[this.fontWeight(), style]}>
                {this.props.children}
            </ReactText>
        );
    }
}

export default Text



