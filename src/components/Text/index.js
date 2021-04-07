// @flow
import React, {Component} from 'react';
import {Text as ReactText, Animated, I18nManager} from 'react-native';
import style from './style';
import {AppStyles} from '../../App.style';
import {Util} from '../../util';


type Props = {
    size: number, // from 0 to 20
    weight: 'bold' | 'light' | 'regular',
    color: string,
    withAnimation: boolean,
    numberOfLines?: number,
    style: *,
    children: *
};

class Text extends Component<Props> {

    static defaultProps = {
        size: 0,
        withAnimation: false,
    };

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

    getFontFamily() {
        if (I18nManager.isRTL === true) {
            return style.arabicFontFamily;
        } else {
            return null;
        }
    }

    render() {
        const {style, size, ...rest} = this.props;
        if (this.props.withAnimation) {
            return (
                <Animated.Text allowFontScaling={false} {...rest}
                               style={[this.getFontFamily(), {
                                   textAlign: 'center',
                                   color: this.props.color || '#000',
                               }, this.fontWeight(), ...style.length ? style : [style], {fontSize: Util.Functions.FontSize(size)}]}>
                    {this.props.children}
                </Animated.Text>
            );
        } else {
            return (
                <ReactText allowFontScaling={false} {...rest} numberOfLines={this.props.numberOfLines}
                           style={[this.getFontFamily(), {textAlign: 'left',color: this.props.color || '#000',}, this.fontWeight(), {fontSize: Util.Functions.FontSize(size)}, ...style && style.length ? style : [style]]}>
                    {this.props.children}
                </ReactText>
            );
        }
    }
}

export default Text;



