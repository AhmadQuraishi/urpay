import * as React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Sass from '../../module/App.scss'
import style from './style.scss'
import Icon from '../../module/components/Icons'
import RText from '../../module/components/Typogrphy/RText'
const MyTabBar =({ state, descriptors, navigation }) => {
    return (
      <View style={style.tabContainer}>
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const label =
            options.tabBarLabel !== undefined
              ? options.tabBarLabel
              : options.title !== undefined
              ? options.title
              : route.name;
        const iconName = options.tabBarIcon
          const isFocused = state.index === index;
  
          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
            });
  
            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };
  
          const onLongPress = () => {
            navigation.emit({
              type: 'tabLongPress',
              target: route.key,
            });
          };
  
          return (
            <TouchableOpacity
              accessibilityRole="button"
              accessibilityStates={isFocused ? ['selected'] : []}
              accessibilityLabel={options.tabBarAccessibilityLabel}
              testID={options.tabBarTestID}
              onPress={onPress}
              onLongPress={onLongPress}
              style={{ flex: 1 }}
            >
                <Icon name={iconName} fill={isFocused ? Sass.primary : Sass.gray} width={iconName=='more'?23:30} height={30} style={{alignSelf:'center'}}></Icon>
              <RText text={label} style={[{color: isFocused ? Sass.primary : Sass.gray},{textAlign:'center'}]}> 
              </RText>
            </TouchableOpacity>
          );
        })}
      </View>
    );
  }
  
  export default MyTabBar