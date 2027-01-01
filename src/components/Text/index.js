// @flow

import getTestId from 'urpay/utils/getTestId';
import React, {Component} from 'react';
import {Text as ReactText, Animated, I18nManager} from 'react-native';
import style from './style';
import {Util} from 'urpay/utils';
import {ThemeContext} from 'src/Theme/themeProvider';

type Props = {
  size?: number, // from 0 to 20
  weight?: 'bold' | 'light' | 'regular',
  align?: 'center' | 'left' | 'right',
  color?: string,
  withAnimation?: boolean,
  numberOfLines?: number,
  style?: *,
  children?: *,
};

class Text extends Component<Props> {

  static contextType = ThemeContext;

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

  textAlignment() {
    if (this.props.align === 'center') {
      return {textAlign: 'center'};
    } else if (this.props.align === 'right') {
      return {textAlign: 'right'};
    } else {
      return {textAlign: 'left'};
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
    const {AppStylesV2} = this.context;
    const {style, size = 0, ...rest} = this.props;
    if (this.props.withAnimation ?? false) {
      return (
        <Animated.Text
          {...getTestId('Animated.Text.93a0245f-fcac-48b1-b785-50dad265e183')}
          allowFontScaling={false}
          {...rest}
          style={[
            this.getFontFamily(),
            {
              textAlign: 'center',
              color: this.props.color || AppStylesV2.content_paragraph,
            },
            this.fontWeight(),
            ...(style.length ? style : [style]),
            {fontSize: Util.Functions.FontSize(size)},
          ]}>
          {this.props.children}
        </Animated.Text>
      );
    } else {
      return (
        <ReactText
          {...getTestId('ReactText.888d97d4-41e5-487a-bff6-34201eb3731e')}
          allowFontScaling={false}
          {...rest}
          adjustsFontSizeToFit={false}
          numberOfLines={this.props.numberOfLines}
          style={[
            this.getFontFamily(),
            this.textAlignment(),
            {
              color: this.props.color || AppStylesV2.content_paragraph,
            },
            this.fontWeight(),
            {fontSize: Util.Functions.FontSize(size)},
            ...(style && style.length ? style : [style]),
          ]}>
          {this.props.children}
        </ReactText>
      );
    }
  }
}

export default Text;
