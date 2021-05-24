// @flow
import * as React from 'react';
import {TouchableOpacity, TouchableWithoutFeedback, View} from 'react-native';
import style from './style';
import LinearGradient from 'react-native-linear-gradient';
import {AppStyles} from '../../App.style';
import Icon from '../Icons';
import Text from '../Text';
import {Util} from '../../util';
import {GradientContainer} from '../GradientContainer';

type Props = {
  leftIcon?: {icon: string, action: () => void, fill?: string, label: string},
  rightIcon: {icon: string, action: () => void, fill?: string, label: string},
  style?: {},
  height: number,
};

export const Card_Header = (props: Props) => {
  const [left, setLeft] = React.useState(null);

  return (
    <View>
      <GradientContainer
        colors={AppStyles.gradiant_color_1}
        style={{
          height: props.height,
          backgroundColor: 'transparent',
          alignItems: 'flex-start',
          justifyContent: 'flex-start',
        }}>
        <View style={style.header}>
          {props.leftIcon ? (
            <TouchableOpacity
              style={[
                {flex: 1, flexDirection: 'row', alignItems: 'flex-start'},
              ]}
              hitSlop={{left: 5, top: 5, right: 5, bottom: 5}}
              onPress={props.leftIcon.action}>
              <Icon
                name={props.leftIcon.icon}
                width={20}
                height={20}
                fill={AppStyles.base_color_10}
              />
              <Text style={style.textLeft}>{props.leftIcon.label}</Text>
            </TouchableOpacity>
          ) : null}

          <TouchableOpacity
            style={[{flex: 1, alignItems: 'flex-end'}]}
            hitSlop={{left: 5, top: 5, right: 5, bottom: 5}}
            onPress={props.rightIcon.action}>
            <Text style={style.textRight}>{props.rightIcon.label}</Text>
          </TouchableOpacity>
        </View>
        <View style={style.childOne}>{props.children}</View>
      </GradientContainer>
    </View>
  );
};

// Card_Header.defaultProps = {
//   userName: 'User Name',
//   cardNum: '4111 1111 1111 1111',
// };
