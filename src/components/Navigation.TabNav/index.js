import * as React from 'react';
import {Easing, TouchableOpacity, View, Modal, Platform, Animated} from 'react-native';
import _ from 'lodash';
import {AppStyles} from '../../App.style';
import style from './style';
import Icon from '../Icons';
import {hasNotch} from 'react-native-device-info';
import Text from '../Text';
import {Navigation_MoreNav} from '../Navigation.moreNav';
import {Navigation_PaymentsModal} from '../Navigation.PaymentsModal';
import {useDispatch, useSelector} from 'react-redux';
import SetComingSoon from '../../redux/redux.actions/setShowComingSoon';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {Util} from '../../util';
import {PrivateRoutes} from '../../routes/RoutesList';


const TabNavigationContent = ({state, descriptors, navigation, ...props}) => {
    const dispatch = useDispatch();
    const reduxState: ReducerTypes = useSelector(state => state);
    const [showMoreMenu, setShowMoreMenu] = React.useState(false);
    const [showPaymentModal, setShowPaymentModal] = React.useState(false);
    const tabHeight = React.useRef(AppStyles.tabs_height).current;
    const animationRef = React.useRef(new Animated.Value(0)).current;

    React.useEffect(() => {
        if (reduxState.IsTabsShowing === true) {
            Animated.timing(animationRef, {
                toValue: 0,
                duration: 150,
                easing: Easing.ease,
                useNativeDriver: true,
            }).start();
        } else {
            Animated.timing(animationRef, {
                toValue: 1,
                duration: 150,
                easing: Easing.ease,
                useNativeDriver: true,
            }).start();
        }
    }, [reduxState.IsTabsShowing]);


    const closeModal = React.useCallback(() => {
        setShowMoreMenu(false);
    }, [showMoreMenu]);

    const closePaymentModal = React.useCallback(() => {
        setShowPaymentModal(false);
    }, []);

    const onPress = React.useCallback((index) => {
        const isFocused = state.index === index;
        const route = state.routes[index];

        if (index === 3) {
            dispatch(SetComingSoon(true));
            return;
        }

        if (index === 1 && reduxState.UserDetails.wallets[0].tier === Util.Constants.TIERS_LIST.A) {
            navigation.navigate(PrivateRoutes.DASHBOARD.VERIFICATIONS_LIST);
            return;
        }
        if (index === 1 && reduxState.UserDetails.wallets[0].tier === Util.Constants.TIERS_LIST.B) {
            Util.Functions.Alert('Upgrade', 'You have to upgrade your account to be able to access this feature', '32', 'Upgrade', 'Cancel', (id, isSuccess) => {
                if (isSuccess) {
                    navigation.navigate(PrivateRoutes.DASHBOARD.VERIFICATIONS_LIST);
                }
            });
            return;
        }


        if (route.name === 'MoreNav') {
            setShowMoreMenu(true);
        } else if (index === 2) {
            //check if this is Payment
            if (reduxState.UserDetails.wallets[0].tier === Util.Constants.TIERS_LIST.A) {
                navigation.navigate(PrivateRoutes.DASHBOARD.VERIFICATIONS_LIST);
            } else if (reduxState.UserDetails.consumerStatus !== Util.Constants.USER_STATUS.ACTIVE) {
                navigation.navigate(PrivateRoutes.DASHBOARD.PROFILE_KYC);
            } else {
                setShowPaymentModal(true);
            }
        } else {
            const event = navigation.emit({
                type: 'tabPress',
                target: route.key,
            });
            if (!isFocused && !event.defaultPrevented) {
                navigation.navigate(route.name);
            }
        }
    }, [state, navigation, descriptors, reduxState.UserDetails]);

    return (
        <Animated.View
            style={[style.mainContainer, {
                transform: [{translateY: animationRef.interpolate({inputRange: [0, 1], outputRange: [0, tabHeight]})}],
            }, style.shadow, {height: tabHeight}]}>
            {
                state.routes.slice(0, 5).map((route, index) => {
                    const {options} = descriptors[route.key];
                    const iconName = options.tabBarIcon;
                    const isFocused = state.index === index;

                    if (index === 2) {
                        return (
                            <TouchableOpacity key={route.name} onPress={onPress.bind(this, index)}
                                              style={{flex: 1, alignItems: 'center'}}>
                                <View style={{
                                    width: 45,
                                    height: 45,
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    backgroundColor: AppStyles.primary_color_3,
                                    borderRadius: 45 / 2,
                                    marginTop: -10,
                                }}>
                                    <Icon name={iconName}
                                          fill={AppStyles.base_color_10}
                                          width={20} height={20}/>
                                </View>
                                <Text size={2} weight={isFocused ? 'regular' : 'light'}
                                      style={[{
                                          marginTop: 5,
                                          color: isFocused ? AppStyles.primary_color_2 : AppStyles.base_color_4,
                                          textAlign: 'center',
                                      }]}>
                                    {options.tabBarLabel}
                                </Text>
                            </TouchableOpacity>
                        );
                    } else {
                        return (
                            <TouchableOpacity key={route.name} onPress={onPress.bind(this, index)}
                                              style={{flex: 1, alignItems: 'center'}}>
                                <Icon name={isFocused ? `${iconName}_Filled` : iconName}
                                      fill={AppStyles.primary_color_3}
                                      width={30} height={30}/>
                                <Text size={2} weight={isFocused ? 'regular' : 'light'}
                                      style={[{
                                          marginTop: 10,
                                          color: isFocused ? AppStyles.primary_color_3 : AppStyles.base_color_4,
                                          textAlign: 'center',
                                      }]}>
                                    {options.tabBarLabel}
                                </Text>
                            </TouchableOpacity>
                        );
                    }
                })
            }
            <Modal visible={showMoreMenu} animationType={'slide'}>
                <Navigation_MoreNav state={state} navigation={navigation} descriptors={descriptors} close={closeModal}/>
            </Modal>
            <Modal visible={showPaymentModal} animationType={'fade'} transparent={true}>
                <Navigation_PaymentsModal state={state} navigation={navigation} descriptors={descriptors}
                                          close={closePaymentModal}/>
            </Modal>
        </Animated.View>
    );
};

export default TabNavigationContent;
