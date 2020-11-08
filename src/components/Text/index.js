// @flow
import React, {Component} from 'react';
import {Text as ReactText} from 'react-native';
import style from './style';
import {AppStyles} from "../../App.style";
import {Util} from "../../util";


type Props = {
    size: number, // from 0 to 20
    weight: 'bold' | 'light' | 'regular',
    style: *,
    children: *
};

class Text extends Component<Props> {

    static defaultProps = {
        size: 0
    }

    fontWeight() {
        switch (this.props.weight) {
            case 'light':
                return style.light;
            case 'regular':
                return style.regular;
            case 'bold':
                return style.bold;
            default:
                return style.regular;
        }
    }

    render() {
        const {style, size, ...rest} = this.props;
        return (
            <ReactText {...rest} style={[this.fontWeight(), style, {fontSize: Util.Functions.FontSize(size)}]}>
                {this.props.children}
            </ReactText>
        );
    }
}

export default Text



