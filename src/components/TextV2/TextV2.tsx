// @flow

import getTestId from 'urpay/utils/getTestId';
import React, {Component} from 'react';
import {
  TextLayoutEventData,
  Text as ReactText,
  StyleProp,
  TextStyle,
  View,
} from 'react-native';
import styles from './style';
import {Util} from 'urpay/utils';
import {ThemeContext} from 'src/Theme/themeProvider';
import IconsV2 from '../IconsV2';

type Props = {
  size?: '46' | '42' | '24' | '20' | '18' | '16' | '14' | '12' | '10';
  weight?: 'bold' | 'light' | 'regular'; //in figma 400 light / 510 regular / 590 bold
  align?: 'center' | 'left' | 'right';
  color?: string;
  numberOfLines?: number;
  style?: StyleProp<TextStyle>;
  children: any;
  onTextLayout?: (event: TextLayoutEventData) => void;
};

class Text extends Component<Props> {

  static contextType = ThemeContext;

  fontWeight() {
    switch (this.props.weight) {
      case 'light':
        return styles.light;
      case 'regular':
        return styles.regular;
      case 'bold':
        return styles.bold;
      default:
        return styles.regular;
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

  textSize = () => {
    return Number(this.props.size ?? '10') - 10;
  };

  getFontHeight = () => {
    const len = this.props.style?.length;
    let size = this.props.size ?? '10';
    for (let i = 0; i < len; i++) {
      if (this.props.style?.[i]?.fontSize) {
        return this.props.style?.[i]?.fontSize;
      }
    }
    return Util.Functions.FontSize(Number(size) - 10);
  };

  render() {
    const {style, size = '10', ...rest} = this.props;
    const {AppStylesV2} = this.context;
    const fontHeight = this.getFontHeight();
    const isSarCurrency = ['sar', 'SAR', 'ريال'].includes(
      this.props.children?.trim?.()
    );

    const textHasSarCurrency =
      typeof this.props.children === 'string' &&
      this.props.children.includes('﷼');

    return (
      <>
        {isSarCurrency ? (
          <View style={[{alignSelf: 'center'}, style]}>
            <IconsV2
              name="SaudiRiyalSymbol"
              fill={this.props.color ?? AppStylesV2.content_heading}
              height={fontHeight}
              width={fontHeight}
              style={{marginHorizontal: 2}}
            />
          </View>
        ) : (
          <ReactText
            {...getTestId('ReactText.c8f08fb6-ea7b-4dd0-b237-cf96296e4c42')}
            allowFontScaling={false}
            {...rest}
            adjustsFontSizeToFit={false}
            numberOfLines={this.props.numberOfLines}
            onTextLayout={this.props.onTextLayout}
            style={[
              this.textAlignment(),
              styles.fontFamily,
              {
                color: this.props.color ?? AppStylesV2.content_heading,
              },
              this.fontWeight(),
              {fontSize: Util.Functions.FontSize(this.textSize())},
              ...(style && style.length ? style : [style]),
              textHasSarCurrency && styles.riyal,
            ]}
          />
        )}
      </>
    );
  }
}

export default Text;
