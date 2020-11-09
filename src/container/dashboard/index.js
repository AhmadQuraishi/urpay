// @flow
import * as React from 'react';
import {Animated, Dimensions, Modal, Platform, ScrollView, View,} from 'react-native';
import _style from './_style';
import {AppHeader} from '../../components/AppHeader';
import Text from '../../components/Text';
import {Balance} from './balance';
import {Loyalty} from './loyalty';
import {AppStyles} from '../../App.style';
import {UserLevel} from '../../components/UserLevel_Tier';
import {Savings} from './savings';
import Icon from '../../components/Icons';
import {useSelector} from 'react-redux';
import {UpgradeMessage} from '../upgrade.message';
import axios from 'axios';
import {Dashboard_Camera} from "./camera";
import Cards_Transaction from "../../components/Cards.TranslistCard";
import {Cards_DashboardActionCard} from "../../components/Cards.DashboardActionCard";
import {Dashboard_TransactionsList} from "./transactionList";

type Props = {};
export const Dashboard = (props: Props) => {
    const {UserDetails} = useSelector((state) => state);
    const yAnimatedValue = React.useRef(new Animated.Value(0)).current;
    const _deviceHeight = React.useRef(Dimensions.get('window').width).current;
    const [showUpgrade, setShowUpgrade] = React.useState(false);
    const [promotions, setPromotions] = React.useState([]);
    const [showSuccessAnimation, setShowSuccessAnimation] = React.useState(false);

    React.useEffect(() => {
        if (props.route.params && props.route.params.isUpdateTier === true) {
            setShowSuccessAnimation(true);
            setTimeout(() => {
                setShowSuccessAnimation(false);
            }, 3000);
        }
    }, [props.route]);
    /**
     * Will be used on android only
     * @type {unknown}
     */
    const menuToggle = React.useCallback(() => {
        props.navigation.toggleDrawer();
    }, []);

    React.useEffect(() => {
        let array = [];
        try {
            axios({
                url: `https://alrajhi-wallet.herokuapp.com/promotions`,
                method: 'get',
                //headers: {Authorization: `Bearer ${user}`},
            })
                .then((res) => {
                    res.data.map((d) => {
                        let background = d.image.url;
                        let cardinfo = {
                            text_1: d.title,
                            text_2: d.subtitle,
                            img: `https://alrajhi-wallet.herokuapp.com${background}`,
                        };
                        array.push(cardinfo);
                    });
                })
                .then(() => {
                    setPromotions(array);
                })
                .catch((e) => console.log(e));
        } catch (e) {
            (e) => console.log(e);
        }
    }, []);
    const closeUpgrade = React.useCallback((upgrade: boolean) => {
        if (upgrade === true) {
            setShowUpgrade(false);
            props.navigation.push('IsRajhiCustomer');
        } else {
            setShowUpgrade(false);
        }
    }, []);

    const topupPressed = React.useCallback(
        (upgrade: boolean) => {
            if (true) {
                props.navigation.push('TopupList');
            } else {
                setShowUpgrade(true);
            }
        },
        [UserDetails],
    );

    const mainHeaderAnimation = React.useRef({
        height: yAnimatedValue.interpolate({
            inputRange: [0, 50],
            outputRange: [
                AppStyles.header_height + 150,
                AppStyles.header_height + 60,
            ],
            extrapolate: 'clamp',
        }),
    }).current;

    const userNameAnimation = React.useRef({
        opacity: yAnimatedValue.interpolate({
            inputRange: [50, 100],
            outputRange: [1, 0],
        }),
        transform: [
            {
                translateX: yAnimatedValue.interpolate({
                    inputRange: [0, 50],
                    outputRange: [0, Platform.OS === 'ios' ? 0 : 30],
                    extrapolate: 'clamp',
                }),
            },
            {
                translateY: yAnimatedValue.interpolate({
                    inputRange: [0, 50],
                    outputRange: [0, -28],
                    extrapolate: 'clamp',
                }),
            },
        ],
    }).current;

    const lineSeparatorAnimation = React.useRef({
        opacity: yAnimatedValue.interpolate({
            inputRange: [0, 50],
            outputRange: [1, 0],
        }),
        transform: [
            {
                translateY: yAnimatedValue.interpolate({
                    inputRange: [0, 50],
                    outputRange: [0, -28],
                    extrapolate: 'clamp',
                }),
            },
        ],
    }).current;

    const scrollViewAnimation = React.useRef({}).current;

    const openProfile = React.useCallback(() => {
        props.navigation.push('Profile');
    }, []);

    const walletTier = (tier: 'B' | 'G' | 'P') => {
        switch (tier) {
            case 'B':
                return 0;
            case 'G':
                return 2;
            case 'P':
                return 2;
            default:
                return 0;
        }
    };

    const onScroll = React.useCallback(() => {
        return (Animated.event([
            {nativeEvent: {contentOffset: {y: yAnimatedValue}}},
        ], {useNativeDriver: false}))
    })

    return (
        <ScrollView horizontal={true} scrollEnabled={Platform.OS === 'ios'} pagingEnabled={true}
                    alwaysBounceHorizontal={false} bounces={false}
                    showsHorizontalScrollIndicator={false}>
            <View style={{width: _deviceHeight, overflow: 'hidden'}}>
                <Animated.View style={[_style.mainContainer, mainHeaderAnimation]}>
                    <AppHeader headerText={''}
                               leftIcon={{
                                   icon: Platform.OS === 'ios' ? null : 'side-menu',
                                   action: menuToggle,
                               }}
                               animateValue={yAnimatedValue}
                               rightIcon={[
                                   {icon: 'Chat', action: menuToggle},
                                   {
                                       icon: 'Notifications',
                                       action: menuToggle,
                                   },
                                   {icon: 'Profile', action: openProfile},
                               ]}
                    />

                    <Text withAnimation={true} size={5} weight={'light'} style={[_style.userName, userNameAnimation]}>
                        {UserDetails.firstName
                            ? `Good Morning ${UserDetails.firstName}`
                            : 'Hello there!'}
                    </Text>
                    <Animated.View style={[_style.lineSeparator, lineSeparatorAnimation]}/>
                    <Balance animationValue={yAnimatedValue} topUpPress={topupPressed}/>
                </Animated.View>

                <View style={_style.cameraDragIcon}>
                    <Icon name={'RightSide'} width={100} height={_deviceHeight + 100} fill={AppStyles.body_bg_color_2}/>
                </View>

                <View style={{height: '100%'}}>
                    <ScrollView scrollEnabled={true} showsVerticalScrollIndicator={false}
                                onScroll={onScroll()} scrollEventThrottle={16}
                                contentContainerStyle={{paddingBottom: 200}}
                                style={{
                                    marginTop: -20,
                                    paddingTop: 210,
                                    backgroundColor: AppStyles.body_bg_color_1,
                                }}>
                        <Loyalty/>
                        <View
                            style={[_style.lastContainer]}>
                            <View style={_style.pagePadding}>
                                <View
                                    style={_style.cardContainer}>
                                    <Cards_DashboardActionCard icon={'SendMoney'} label={'Send Money'}
                                                               isYouth={AppStyles.isYouth}/>
                                    <Cards_DashboardActionCard icon={'RequestMoney'} label={'Request Money'}
                                                               isYouth={AppStyles.isYouth}/>
                                    <Cards_DashboardActionCard
                                        icon={'BillPayment'}
                                        label={'Bill Payments'}
                                        isYouth={AppStyles.isYouth}
                                    />
                                    <Cards_DashboardActionCard
                                        icon={'MarketPlace'}
                                        label={'Market Place'}
                                        isYouth={AppStyles.isYouth}
                                    />
                                    <Cards_DashboardActionCard icon={'Cards'} label={'Cards'}
                                                               isYouth={AppStyles.isYouth}/>
                                    <Cards_DashboardActionCard
                                        icon={'GovPayments'}
                                        label={'Government Payments'}
                                        isYouth={AppStyles.isYouth}
                                    />
                                </View>
                            </View>
                            {
                                UserDetails.walletTier !== 'G' && (
                                    <View style={[_style.pagePadding, _style.spaceBetweenContainers]}>
                                        <UserLevel level={walletTier(UserDetails.walletTier)}/>
                                    </View>
                                )
                            }
                            {/*<Promotions promotions={promotions}/>*/}
                            <View style={[_style.pagePadding, _style.spaceBetweenContainers]}>
                                <Savings/>
                            </View>
                            <View style={[_style.pagePadding, _style.spaceBetweenContainers]}>
                                <Dashboard_TransactionsList/>
                            </View>
                        </View>
                    </ScrollView>
                </View>
                <Modal visible={showUpgrade} animationType={'slide'}>
                    <UpgradeMessage close={closeUpgrade}/>
                </Modal>
                {
                    showSuccessAnimation && (
                        <View
                            style={{
                                position: 'absolute',
                                top: 0,
                                width: _deviceHeight,
                                height: 300,
                                zIndex: 100,
                            }}>
                            <Icon name={'Animation_Success'}/>
                        </View>
                    )
                }
            </View>
            <View style={{width: _deviceHeight, overflow: 'hidden'}}>
                <Dashboard_Camera/>
            </View>
        </ScrollView>
    );
};
