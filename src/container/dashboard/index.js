// @flow
import * as React from 'react';
import {
    View,
    ScrollView,
    Animated,
    PanResponder,
    Dimensions,
    Modal,
    Platform,
} from 'react-native';
import style from './style';
import {AppHeader} from '../../components/AppHeader';
import Text from '../../components/Text';
import {Balance} from './balance';
import {Loyalty} from './loyalty';
import {DashboardActionCard} from '../../components/dashboardActionCard';
import {AppStyles} from '../../App.style';
import {UserLevel} from '../../components/UserLevel_Tier';
import {Savings} from './savings';
import {Promotions} from '../../components/Promotions';
import Icon from '../../components/Icons';
import {useSelector} from 'react-redux';
import {UpgradeMessage} from '../upgrade.message';
import TransListCard from '../../components/TranslistCard';
import axios from 'axios';
import {Dashboard_Camera} from "./camera";

type Props = {};
export const Dashboard = (props: Props) => {
    const {UserDetails} = useSelector((state) => state);
    const yAnimatedValue = React.useRef(new Animated.Value(0)).current;
    const _deviceHeight = React.useRef(Dimensions.get('window').width).current;
    const [showUpgrade, setShowUpgrade] = React.useState(false);
    const [promotions, setPromotions] = React.useState([]);
    const [showSuccessAnimation, setShowSuccessAnimation] = React.useState(false);

    React.useEffect(() => {
        console.log('props.route', props.route);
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
            if (UserDetails.walletTier === 'G') {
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

    return (
        <ScrollView horizontal={true} scrollEnabled={Platform.OS === 'ios'} pagingEnabled={true}
                    alwaysBounceHorizontal={false} bounces={false}
                    showsHorizontalScrollIndicator={false}>
            <View style={{width: _deviceHeight, overflow: 'hidden'}}>
                <Animated.View style={[style.mainContainer, mainHeaderAnimation]}>
                    <AppHeader
                        headerText={''}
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
                    <Animated.Text style={[style.userName, userNameAnimation]}>
                        {UserDetails.firstName
                            ? `Good Morning ${UserDetails.firstName}`
                            : 'Hello there!'}
                    </Animated.Text>
                    <Animated.View style={[style.lineSeparator, lineSeparatorAnimation]}/>
                    <Balance animationValue={yAnimatedValue} topUpPress={topupPressed}/>
                </Animated.View>
                <View style={{position: 'absolute', right: -55, top: 200, zIndex: 10}}>
                    <Icon name={'RightSide'} width={100} height={_deviceHeight + 100}/>
                </View>
                <View style={{height: '100%'}}>
                    <ScrollView
                        scrollEnabled={true}
                        showsVerticalScrollIndicator={false}
                        onScroll={Animated.event([
                            {nativeEvent: {contentOffset: {y: yAnimatedValue}}},
                        ])}
                        scrollEventThrottle={16}
                        contentContainerStyle={{paddingBottom: 100}}
                        style={{
                            marginTop: -20,
                            paddingTop: 210,
                            backgroundColor: AppStyles.header_bg_color_1,
                        }}>
                        <Loyalty/>
                        <View
                            style={[style.lastContainer, {backgroundColor: AppStyles.isYouth ? AppStyles.youth_bg_color : AppStyles.bg_color_1}]}>
                            <View style={style.pagePadding}>
                                <View
                                    style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                                    <DashboardActionCard icon={'SendMoney'} label={'Send Money'}
                                                         isYouth={AppStyles.isYouth}/>
                                    <DashboardActionCard
                                        icon={'RequestMoney'}
                                        label={'Request Money'}
                                        isYouth={AppStyles.isYouth}
                                    />
                                    {
                                        AppStyles.isYouth !== true &&
                                        <DashboardActionCard
                                            icon={'BillPayment'}
                                            label={'Bill Payments'}
                                            isYouth={AppStyles.isYouth}
                                        />
                                    }

                                </View>
                                <View
                                    style={{
                                        flexDirection: 'row',
                                        justifyContent: 'space-between',
                                        marginTop: 10,
                                    }}>
                                    <DashboardActionCard icon={'Cards'} label={'Cards'} isYouth={AppStyles.isYouth}/>
                                    {
                                        AppStyles.isYouth !== true &&
                                        <DashboardActionCard
                                            icon={'GovPayments'}
                                            label={'Government Payments'}
                                            isYouth={AppStyles.isYouth}
                                        />
                                    }
                                    <DashboardActionCard
                                        icon={'MarketPlace'}
                                        label={'Market Place'}
                                        isYouth={AppStyles.isYouth}
                                    />
                                </View>
                            </View>
                            {UserDetails.walletTier !== 'G' && (
                                <View style={style.pagePadding}>
                                    <UserLevel level={walletTier(UserDetails.walletTier)}/>
                                </View>
                            )}
                            <Promotions promotions={promotions}/>
                            <View style={[style.pagePadding]}>
                                <Savings/>
                            </View>
                            <View
                                style={[style.pagePadding, {marginTop: 10, marginBottom: 100}]}>
                                <Text style={{marginLeft: 10, paddingVertical: 5}}>
                                    Transaction History
                                </Text>
                                <TransListCard
                                    firstRow={{
                                        leftValue: 'issue new card',
                                        rightValue: '2020-10-06',
                                    }}
                                    secRow={{
                                        leftLabel: 'Transactions',
                                        leftValue: 'Destination',
                                        rightValue: '-800 SAR',
                                    }}
                                />
                                <TransListCard
                                    firstRow={{leftValue: 'WU transfer', rightValue: '2020-10-05'}}
                                    secRow={{
                                        leftLabel: 'Transactions',
                                        leftValue: 'Destination',
                                        rightValue: '-300 SAR',
                                    }}
                                />
                            </View>
                        </View>
                    </ScrollView>
                </View>
                <Modal visible={showUpgrade} animationType={'slide'}>
                    <UpgradeMessage close={closeUpgrade}/>
                </Modal>
                {showSuccessAnimation && (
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
                )}
            </View>
            <View style={{width: _deviceHeight, overflow: 'hidden'}}>
                <Dashboard_Camera/>
            </View>
        </ScrollView>
    );
};
