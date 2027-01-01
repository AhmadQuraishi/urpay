// @flow

import getTestId from 'urpay/utils/getTestId';
import React, {Component} from 'react';
import {I18nManager, View, Image} from 'react-native';
import style from '../Text/style'; // imported from another place
import Icon from '../Icons';
import Text from '../Text';
import {PageSpace} from '../PageSpace/pageSpace';
import i18n from '../../i18next/i18n';
import {ThemeContext} from 'src/Theme/themeProvider';

type Props = {
  iconName: string,
  iconWidth: number,
  iconHeight: number,
  TextContent: string,
  bgColor: string,
  TextMaxWidth: number,
  style: *,
  MarginTop: number,
  iconFill: string,
  Contents: [],
};
class Steps extends Component<Props> {
  static contextType = ThemeContext;
  getFontFamily() {
    if (I18nManager.isRTL === true) {
      return style.arabicFontFamily;
    } else {
      return null;
    }
  }
  render() {
    const {AppStylesV2} = this.context;
    const {style, size, ...rest} = this.props;
    let Contents;
    {
      this.props.Contents.length > 0
        ? (Contents = this.props.Contents.map((element, index) => {
            const word = element?.TextContent?.split(' ');
            return (
              <>
                <View
                  {...getTestId('View.13d916fb-73de-4949-bec2-eff40084d4e9')}
                  style={{alignItems: 'center', flex: 1}}>
                  {typeof element.iconName === 'string' ? (
                    <View
                      {...getTestId(
                        'View.a75a3214-1669-47bf-9e0b-63b3f4a9203f'
                      )}
                      style={{
                        alignItems: 'center',
                        justifyContent: 'center',
                        height: 42,
                        width: 42,
                        borderRadius: 21,
                        backgroundColor: element.bgColor,
                      }}>
                      <Icon
                        {...getTestId(
                          'Icon.66faea47-5896-452a-8752-5dec781343b1'
                        )}
                        {...rest}
                        name={element.iconName}
                        width={this.props.iconWidth}
                        height={this.props.iconHeight}
                        fill={
                          element.iconFill !== undefined && element.iconFill
                        }
                        // style={[
                        //   {marginLeft: I18nManager.isRTL && index  === 1 ? -10 : 0,marginRight: !I18nManager.isRTL && index  === 1 ? -10 : 0,marginBottom: index === 0 ? -10:0},
                        //   ...(style && style.length ? style : [style]),
                        // ]}
                      />
                    </View>
                  ) : (
                    <Image
                      {...getTestId(
                        'Image.c55ae774-adae-4d4f-be43-5a64697749b7'
                      )}
                      source={element.iconName}
                      style={{height: 42, width: 42}}
                    />
                  )}
                  <PageSpace
                    {...getTestId(
                      'PageSpace.1502161a-9040-488e-b4c9-b110e6fb3166'
                    )}
                    size={10}
                  />
                  <View
                    {...getTestId('View.42c7c703-461a-4320-889b-fad698027021')}
                    style={[
                      {
                        maxWidth: this.props.TextMaxWidth,
                        justifyContent: 'center',
                        alignSelf: 'center',
                        minWidth: 100,
                      },
                      this.getFontFamily(),
                      ...(style && style.length ? style : [style]),
                    ]}>
                    <Text
                      {...getTestId(
                        'Text.83db918f-f7cb-4a7b-ac28-f7fa5b92c1f4'
                      )}
                      weight={'regular'}
                      align={'center'}
                      numberOfLines={3}
                      style={{fontSize: 14}}
                      color={AppStylesV2.content_paragraph}>
                      {i18n.t(element.TextContent)}
                    </Text>
                  </View>
                </View>

                {index === this.props.Contents.length - 1 ? null : (
                  <Text
                    {...getTestId('Text.1c7c7d38-4f28-4943-bce4-c8b7b4a97146')}
                    ellipsizeMode="clip"
                    numberOfLines={1}
                    style={{
                      marginTop: 15,
                      color: AppStylesV2.content_paragraph,
                    }}>
                    - - - - - - - - - -
                  </Text>
                )}
              </>
            );
          }))
        : (Contents = '...');
    }
    return (
      <View
        {...getTestId('View.c294cf26-71db-4ae3-a728-e64edb1358ab')}
        {...rest}
        style={[
          {
            flexDirection: 'row',
            alignSelf: 'center',
            justifyContent: 'space-around',
            marginTop: this.props?.MarginTop ? this?.props?.MarginTop : 0,
          },
          ...(style && style.length ? style : [style]),
        ]}>
        {Contents}
      </View>
    );
  }
}
export default Steps;
