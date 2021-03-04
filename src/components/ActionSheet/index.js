// @flow
import * as React from 'react';
import {
    View,
    ActionSheetIOS,
    Animated,
    Platform,
    TouchableOpacity,
    Modal,
    UIManager,
    findNodeHandle,
    TouchableHighlight,
} from 'react-native';
import {useTranslation} from 'react-i18next';
import style from './style';
import Icon from '../Icons';
import {AppStyles} from '../../App.style';
import Text from '../Text';
import {Util} from '../../util';
type Props = {
    id?: number,
    icon: string,
    iconColor?: string,
    iconWidth?: number,
    type: 'native' | 'android',
    actions: Array<{ label: string | (id: number)=>React.Node, action: ()=>void }>,

};
export const ActionSheet = (props: Props) => {
    const {t} = useTranslation();
    const containerPadding = React.useRef(10).current;
    //android active menu
    const [isActive, setIsSActive] = React.useState(false);
    //this is the ref for main container of the menu
    const androidMenuRef = React.useRef();
    //animation variable
    const androidAnimationRef = React.useRef(new Animated.Value(0)).current;
    //used to set the actual menu location by get the icon location and get the menu width and subtract them.
    const [menuPosition, setMenuPosition] = React.useState<{ top: number, left: number }>({top: 0, left: 0});

    const openMenu = React.useCallback(() => {
        if (props.type === 'native') {
            if (Platform.OS === 'ios') {
                ActionSheetIOS.showActionSheetWithOptions({
                    options: [t('general.cancel'), ...props.actions.map(action => (action.label))],
                    cancelButtonIndex: 0,
                }, (index) => {
                    if (index !== 0) {
                        props.actions[index - 1].action(props.id);
                    }
                });
            } else {
                setIsSActive(true);
            }
        } else {
            setIsSActive(true);
        }
    }, [isActive, props.actions]);

    const closeMenu = React.useCallback(() => {
        //animate the menu close before change the active state
        Animated.timing(androidAnimationRef, {
            toValue: 0,
            duration: 250,
            useNativeDriver: true,
        }).start(() => {
            setIsSActive(!isActive);
        });
    }, [isActive]);


    /**
     * Get menu icon position and show the menu beside it.
     * @type {function({nativeEvent: *}): void}
     */
    const onLayoutReady = React.useCallback(({nativeEvent}) => {
        //get icon location on the screen
        //get icon location on the screen

        androidMenuRef.current.measure((x, y, width, height, pageX, pageY) => {

            const nativeWidth = nativeEvent.layout.width;

            const iconLeft = pageX;
            const iconTop = pageY;
            const iconWidth = width;

            //remove icon width + padding from the left location
            setMenuPosition({
                top: iconTop, left: iconLeft - (nativeWidth - iconWidth + containerPadding),
            });


            Animated.spring(androidAnimationRef, {
                toValue: 1,
                useNativeDriver: true,
            }).start();
        });
    }, [menuPosition]);

    return (
        <View collapsable={Util.Functions.IsIOS()?true: false} ref={androidMenuRef}>
            <TouchableOpacity onPress={openMenu} style={{padding: 5}}>
                <Icon name={props.icon} width={props.iconWidth} height={props.iconWidth}
                      fill={props.iconColor}/>
            </TouchableOpacity>
            <Modal visible={isActive} transparent={true}>
                <TouchableOpacity onPress={closeMenu} activeOpacity={1} style={style.closeOverlay}/>
                <Animated.View style={[
                    style.menuContainer,
                    {
                        padding: containerPadding,
                        top: menuPosition.top,
                        left: menuPosition.left,
                    },
                    {
                        opacity: androidAnimationRef,
                        transform: [{
                            scale: androidAnimationRef.interpolate({
                                inputRange: [0, 1],
                                outputRange: [0.5, 1],
                            }),
                        }],
                    },
                ]}>
                    <View onLayout={onLayoutReady}>
                        {
                            props.actions.map((action, index) => {
                                return (
                                    <TouchableHighlight key={index} activeOpacity={1}
                                                        underlayColor="#DDDDDD"
                                                        style={{
                                                            paddingVertical: 5,
                                                            backgroundColor: '#fff',
                                                        }}
                                                        onPress={action.action.bind(this, props.id)}>
                                        <Text size={4} weight={'regular'} style={style.menuText}>
                                            {
                                                typeof action.label === 'function' ? action.label(props.id) : action.label
                                            }
                                        </Text>
                                    </TouchableHighlight>
                                );
                            })
                        }
                    </View>
                </Animated.View>
            </Modal>
        </View>
    );
};

ActionSheet.defaultProps = {
    icon: 'MoreMenuFilledVertical',
    iconWidth: 20,
    iconColor: AppStyles.base_color_1,
};
