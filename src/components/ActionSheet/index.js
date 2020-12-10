// @flow
import * as React from 'react';
import {View, ActionSheetIOS, Animated, Platform, TouchableOpacity, Modal} from 'react-native';
import {useTranslation} from "react-i18next";
import style from './style';
import Icon from "../Icons";
import {AppStyles} from "../../App.style";
import Text from "../Text";

type Props = {
    icon: string,
    iconColor?: string,
    iconWidth?: number,
    actions: Array<{ label: string, action: ()=>void }>,

};
export const ActionSheet = (props: Props) => {
    const {t} = useTranslation();
    //android active menu
    const [isActive, setIsSActive] = React.useState(false);
    const androidAnimationRef = React.useRef(new Animated.Value(0)).current;
    const [menuPosition, setMenuPosition] = React.useState<{ top: number, left: number }>({top: 0, left: 0});

    React.useEffect(() => {
        ActionSheet.measure((fx, fy, width, height, px, py) => {
            console.log(fx, fy, width, height, px, py);
        })
    }, []);


    const openMenu = React.useCallback(() => {
        setIsSActive(true);
        // if (Platform.OS === 'ios') {
        //     ActionSheetIOS.showActionSheetWithOptions({
        //         options: [t('general.cancel'), ...props.actions.map(action => (action.label))],
        //         cancelButtonIndex: 0
        //     }, (index) => {
        //         if (index !== 0) {
        //             props.actions[index - 1].action();
        //         }
        //     })
        // }
    }, [isActive, props.actions]);

    const closeMenu = React.useCallback(() => {
        setIsSActive(!isActive);
    }, []);

    const onLayout = ({nativeEvent}) => {
        console.log(nativeEvent);
        setMenuPosition({top: nativeEvent.layout.y, left: nativeEvent.layout.x});
    };

    return (
        <View onLayout={onLayout}>
            <TouchableOpacity onPress={openMenu}>
                <Icon name={'More'} width={props.iconWidth} height={props.iconWidth} fill={props.iconColor}/>
            </TouchableOpacity>
            {/*<Modal visible={isActive} transparent={true}>*/}
            {/*    <View style={[style.menuContainer, {top: 15, left: menuPosition.left}]}>*/}
            {/*        <Text>slkdjfsf </Text>*/}
            {/*        <Text>slkdjfsf </Text>*/}
            {/*        <Text>slkdjfsf </Text>*/}
            {/*        <Text>slkdjfsf </Text>*/}
            {/*    </View>*/}
            {/*</Modal>*/}
        </View>
    )
};

ActionSheet.defaultProps = {
    iconWidth: 20,
    iconColor: AppStyles.base_color_1
}