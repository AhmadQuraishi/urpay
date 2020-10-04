// @flow
import React, {Component} from 'react';
import {Text as ReactText} from 'react-native';
import customStyle from './style.scss';

type Props = {
    weight?: 'bold' | 'light' | 'regular'
};

class Text extends Component<Props> {

    fontWeight = ()=>{
        switch (this.props.weight){
            case 'bold':
                return customStyle.fontBold;
            case 'light':
                return customStyle.fontLight;
            case 'regular':
                return customStyle.fontRegular;
            default:
                return customStyle.fontRegular;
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



