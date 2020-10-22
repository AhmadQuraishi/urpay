import * as React from 'react';
import {View, StyleSheet, TouchableOpacity} from 'react-native';
import _ from 'lodash';
import {AppStyles} from '../../App.style'
import style from './style.scss'
import Icon from '../Icons'
import RText from '../Typogrphy/RText'
import {Util} from '../../util'
import {hasNotch} from "react-native-device-info";
const TabNavigationContent = ({state, descriptors, navigation,...props}) => {

    const onMorePressed = React.useCallback(() => {
        console.log('Pressed');
    }, []);

    const showingNav = _.filter(state.routes, x => (x.visible === true));
    return (
        <View style={[style.tabContainer,styles.shadow,{height:hasNotch()?80:60}]}>
            {state.routes.map((route, index) => {
                const {options} = descriptors[route.key];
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
                        style={{flex: 1,alignItems:'center'}}
                    >
                        <Icon name={iconName} fill={isFocused ? AppStyles.icon_color_2 : AppStyles.icon_color_3}
                              width={iconName === 'More' ? 24 : 30} height={30}/>
                        <RText text={label}
                               style={[{color: isFocused ? AppStyles.font_colored : AppStyles.font_light,textAlign: 'center',fontSize:Util.Functions.FontSize(8)}]}>
                        </RText>
                    </TouchableOpacity>
                );
            })}
        </View>
    );
}
const styles = StyleSheet.create({
    shadow: {
        shadowColor: AppStyles.shadow_color_2,
        shadowOffset: {width: 2, height: 2},
        shadowOpacity: 0.3,
        shadowRadius: 5,
        elevation:9,
    },
})
export default TabNavigationContent
