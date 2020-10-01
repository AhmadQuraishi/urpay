import * as React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import _ from 'lodash';
import Sass from '../../App.scss'
import style from './style.scss'
import Icon from '../Icons'
import RText from '../Typogrphy/RText'

const TabNavigationContent = ({state, descriptors, navigation,...props}) => {

    const onMorePressed = React.useCallback(() => {
        console.log('Pressed');
    }, []);

    const showingNav = _.filter(state.routes, x => (x.visible === true));
    console.log('show: ', showingNav, state.routes, props);
    return (
        <View style={style.tabContainer}>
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
                        style={{flex: 1}}
                    >
                        <Icon name={iconName} fill={isFocused ? Sass.primary : Sass.gray}
                              width={iconName === 'more' ? 23 : 30} height={30} style={{alignSelf: 'center'}}/>
                        <RText text={label}
                               style={[{color: isFocused ? Sass.primary : Sass.gray}, {textAlign: 'center'}]}>
                        </RText>
                    </TouchableOpacity>
                );
            })}

            {/*<TouchableOpacity*/}
            {/*    accessibilityRole="button"*/}
            {/*    accessibilityStates={[]}*/}
            {/*    onPress={onMorePressed}*/}
            {/*    style={{flex: 1}}*/}
            {/*>*/}
            {/*    <Icon name={'more'} fill={Sass.gray}*/}
            {/*          width={30} height={30} style={{alignSelf: 'center'}}/>*/}
            {/*    <RText text={"More"}*/}
            {/*           style={[{color: Sass.gray}, {textAlign: 'center'}]}>*/}
            {/*    </RText>*/}
            {/*</TouchableOpacity>*/}
        </View>
    );
}

export default TabNavigationContent
