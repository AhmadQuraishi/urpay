// @flow
import React from 'react';
import {Platform, Image as ReactImg} from 'react-native';
import LottieView from 'lottie-react-native';
import Side from '../../assets/icons/8-menuicon-01.svg';

import Plus from '../../assets/icons/add.svg';

import Profile from '../../assets/icons/1-profile-01.svg';
import Profile2IOS from '../../assets/icons/_iOS-Icons/27-Profile-01.svg';
import Profile2 from '../../assets/icons/27-Profile-01.svg';

import Notifications from '../../assets/icons/2-notification-01.svg';
import Notification2 from '../../assets/icons/22-Notifications-01.svg';

import Chat from '../../assets/icons/3-chat-01.svg';
import Loyalty from '../../assets/icons/4-Loyalty points-01.svg';
import Star from '../../assets/icons/5-star-01.svg';
import Savings from '../../assets/icons/6-Savings-01.svg';
import LevelLine from '../../assets/icons/7-Level-line-01.svg';
import RightSide from '../../assets/icons/9-right-slide-01.svg';
import Configuration from '../../assets/icons/9-Configurations.svg';
import Back from '../../assets/icons/back.svg';
import Dashboard from '../../assets/icons/dashboard.svg';
import GovPayments from '../../assets/icons/17-GovtPayments-01.svg';

import SendMoney from '../../assets/icons/14-sendmoney-01.svg';
import SendMoneyIOS from '../../assets/icons/_iOS-Icons/14-sendmoney-01.svg';
import YSendMoney from '../../assets/icons/40-k-sendMoney.svg';
import YSendMoneyIOS from '../../assets/icons/_iOS-Icons/40-k-sendMoney.svg';

import SendMoney2 from '../../assets/icons/29-SendMoney-01.svg';
import SendMoney2IOS from '../../assets/icons/_iOS-Icons/29-SendMoney-01.svg';

import RequestMoney from '../../assets/icons/15-RequestMoney-01.svg';
import YRequestMoney from '../../assets/icons/41-K-Request-01.svg';
import RequestMoney1IOS from '../../assets/icons/_iOS-Icons/15-RequestMoney-01.svg';
import YRequestMoneyIOS from '../../assets/icons/_iOS-Icons/41-K-Request-01.svg';

import RequestMoney2 from '../../assets/icons/30-RequestMoney-01.svg';
import RequestMoney2IOS from '../../assets/icons/_iOS-Icons/30-Request Money-01.svg';

import BillPayment from '../../assets/icons/16-BillPayments-01.svg';
import BillPayment2 from '../../assets/icons/31-BillPayment-01.svg';
import BillPayment1IOS from '../../assets/icons/_iOS-Icons/16-BillPayments-01.svg';
import BillPayment2IOS from '../../assets/icons/_iOS-Icons/31-BillPayment-01.svg';

import GovPayment from '../../assets/icons/17-GovtPayments-01.svg';
import GovPayment2 from '../../assets/icons/32-GovtPayment-01.svg';
import GovPayment1IOS from '../../assets/icons/_iOS-Icons/17-GovtPayments-01.svg';
import GovPayment2IOS from '../../assets/icons/_iOS-Icons/32-GovtPayment-01.svg';

import Cards from '../../assets/icons/13-cards-01.svg';
import CardsIOS from '../../assets/icons/_iOS-Icons/13-cards-01.svg';
import YCards from '../../assets/icons/42-k-Cards-01.svg';
import YCardsIOS from '../../assets/icons/_iOS-Icons/42-k-Cards-01.svg';

import Cards2 from '../../assets/icons/33-Cards-01.svg';
import Cards2IOS from '../../assets/icons/_iOS-Icons/33-Cards-01.svg';

import Home from '../../assets/icons/28-Home-01.svg';
import HomeIOS from '../../assets/icons/_iOS-Icons/28-Home-01.svg';

import MarketPlace from '../../assets/icons/18-MarketPlace-01.svg';
import MarketPlaceIOS from '../../assets/icons/_iOS-Icons/18-MarketPlace-01.svg';
import YMarketPlace from '../../assets/icons/43-k-Market-01.svg';
import YMarketPlaceIOS from '../../assets/icons/_iOS-Icons/43-k-Market-01.svg';

import Accounts from '../../assets/icons/34-Accounts.svg';
import AccountsIOS from '../../assets/icons/_iOS-Icons/34-Accounts.svg';
import CardsWithdraw from '../../assets/icons/35-Cards-Withdrawl-01.svg';
import CardsWithdrawIOS from '../../assets/icons/_iOS-Icons/35-Cards-Withdrawl-01.svg';
import Help from '../../assets/icons/37-Help-01.svg';
import HelpIOS from '../../assets/icons/_iOS-Icons/37-Help-01.svg';
import Locator from '../../assets/icons/38-Locator-01.svg';
import LocatorIOS from '../../assets/icons/_iOS-Icons/38-Locator-01.svg';
import Language from '../../assets/icons/36-Language-01.svg';
import LanguageIOS from '../../assets/icons/_iOS-Icons/36-Language-01.svg';
import Logout from '../../assets/icons/39-Logout.svg';
import LogoutIOS from '../../assets/icons/_iOS-Icons/39-Logout.svg';

import PersonalInfo from '../../assets/icons/19-PersonalInfo-01.svg';
import Preferences from '../../assets/icons/20-Preferences-01.svg';
import Location from '../../assets/icons/21-Location-01.svg';
import Fingerprints from '../../assets/icons/23-Fingerprints-01.svg';
import QRPayment from '../../assets/icons/24-QRPayment-01.svg';
import NFC from '../../assets/icons/25-NFC-01.svg';
import MyQR2 from '../../assets/icons/26-My QR-01.svg';
import Scanning from '../../assets/icons/12-scanning-01.svg';
import MyQR from '../../assets/icons/10-myQR.svg';
import ScanQR from '../../assets/icons/11-ScanQR-01.svg';
import Next from '../../assets/icons/next.svg';
import More from '../../assets/icons/more.svg';
import Cancel from '../../assets/icons/cancel.svg';
import DownArrow from '../../assets/icons/down-arrow.svg';

import Mastercard from '../../assets/icons/mastercard.svg';
import Visa from '../../assets/icons/visa.svg';
import MADA from '../../assets/icons/Mada_Logo.svg';

import Alrjahi from '../../assets/icons/Scroll Group 2.svg';
import ApplePay from '../../assets/icons/Apple-Pay-01.svg';

import Badge from '../../assets/icons/Badgestar.svg';
import BadgeBenefit from '../../assets/icons/45-Benefit-stars-01.svg';
import BadgeLessBenefit from '../../assets/icons/46-LessBenefit-stars-01.svg';

import CardBubbleLG from '../../assets/icons/9.1-card-bubble-large.svg';
import CardBubbleSM from '../../assets/icons/9.2-card-bubble-small.svg';
import SIM from '../../assets/icons/8-sim.svg';
import LOGO from '../../assets/icons/10-URPay-logo-01.svg';

import AlrjahiLOGO from '../../assets/icons/alrajhi-logo.png';

import AddCircle from '../../assets/icons/add-circle.svg';

import Share from '../../assets/icons/share.svg';
import Copy from '../../assets/icons/copy-icon.svg';
import Search from '../../assets/icons/50-search.svg';
import Filter from '../../assets/icons/49-filter.svg';
import Pattern from '../../assets/icons/51-Pattern1.svg';
import URPay from '../../assets/icons/46-URPay-logo.svg';
import Calender from '../../assets/icons/61-calendar.svg';
import MoreMenuFilled from '../../assets/icons/moreIconFilled.svg';
import ComingSoon from '../../assets/icons/64-coming-soon.svg';
import {Image} from 'react-native-svg';
import {Util} from '../../util';
import i18n from '../../i18next/i18n';


type Props = {
    name: string,
    width: number,
    height: number,
    fill?: string,
    style?: Object
}


function Icon(props: Props) {
    const {width, height, fill, style, isYouth} = props;
    switch (props.name) {
        case 'side-menu':
            return <Side width={width} height={height} fill={fill}/>;
        case 'Profile':
            return <Profile {...props} width={width} height={height} fill={fill}/>;
        case 'Notifications':
            return <Notifications {...props} width={width} height={height} fill={fill}/>;
        case 'Chat':
            return <Chat {...props} width={width} height={height} fill={fill}/>;
        case 'Loyalty':
            return <Loyalty {...props} width={width} height={height} fill={fill}/>;
        case 'Star':
            return <Star {...props} width={width} height={height} fill={fill}/>;
        case 'Dashboard':
            return <Dashboard {...props} width={width} height={height} fill={fill}/>;
        case 'Savings':
            return <Savings {...props} width={width} height={height} fill={fill}/>;
        case 'LevelLine':
            return <LevelLine {...props} width={width} height={height} fill={fill}/>;
        case 'RightSide':
            return <RightSide {...props} width={width} height={height} fill={fill}/>;
        case 'Back':
            return <Back {...props} width={width} height={height} fill={fill}
                         style={{transform: [{rotateZ: Util.Functions.GetLanguageDirection(i18n.language) === 'rtl' ? '180deg' : '0deg'}]}}/>;
        case 'Configuration':
            return <Configuration {...props} width={width} height={height} fill={fill}/>;
        case 'Profile2':
            return Platform.OS === 'ios' ? (
                <Profile2IOS {...props} width={width} height={height} fill={fill}/>
            ) : (
                <Profile2 {...props} width={width} height={height} fill={fill}/>
            );
        case 'SendMoney':
            if (isYouth) {
                return Platform.OS === 'ios' ? (
                    <YSendMoneyIOS {...props} width={width} height={height} fill={fill}/>
                ) : (
                    <YSendMoney {...props} width={width} height={height} fill={fill}/>
                );
            } else {
                return Platform.OS === 'ios' ? (
                    <SendMoneyIOS {...props} width={width} height={height} fill={fill}/>
                ) : (
                    <SendMoney {...props} width={width} height={height} fill={fill}/>
                );
            }
        case 'SendMoney2':
            return Platform.OS === 'ios' ? (
                <SendMoney2IOS {...props} width={width} height={height} fill={fill}/>
            ) : (
                <SendMoney2 {...props} width={width} height={height} fill={fill}/>
            );
        case 'Home':
            return Platform.OS === 'ios' ? (
                <HomeIOS {...props} width={width} height={height} fill={fill}/>
            ) : (
                <Home {...props} width={width} height={height} fill={fill}/>
            );
        case 'RequestMoney':
            if (isYouth) {
                return Platform.OS === 'ios' ? (
                    <YRequestMoneyIOS {...props} width={width} height={height} fill={fill}/>
                ) : (
                    <YRequestMoney {...props} width={width} height={height} fill={fill}/>
                );
            } else {
                return Platform.OS === 'ios' ? (
                    <RequestMoney1IOS {...props} width={width} height={height} fill={fill}/>
                ) : (
                    <RequestMoney {...props} width={width} height={height} fill={fill}/>
                );
            }
        case 'RequestMoney2':
            return Platform.OS === 'ios' ? (
                <RequestMoney2IOS {...props} width={width} height={height} fill={fill}/>
            ) : (
                <RequestMoney2 {...props} width={width} height={height} fill={fill}/>
            );
        case 'BillPayment':
            return Platform.OS === 'ios' ? (
                <BillPayment1IOS {...props} width={width} height={height} fill={fill}/>
            ) : (
                <BillPayment {...props} width={width} height={height} fill={fill}/>
            );
        case 'BillPayment2':
            return Platform.OS === 'ios' ? (
                <BillPayment2IOS {...props} width={width} height={height} fill={fill}/>
            ) : (
                <BillPayment2 {...props} width={width} height={height} fill={fill}/>
            );
        case 'GovPayment':
            return Platform.OS === 'ios' ? (
                <GovPayment1IOS {...props} width={width} height={height} fill={fill}/>
            ) : (
                <GovPayment {...props} width={width} height={height} fill={fill}/>
            );
        case 'GovPayment2':
            return Platform.OS === 'ios' ? (
                <GovPayment2IOS {...props} width={width} height={height} fill={fill}/>
            ) : (
                <GovPayment2 {...props} width={width} height={height} fill={fill}/>
            );
        case 'Cards':
            if (isYouth) {
                return Platform.OS === 'ios' ? (
                    <YCardsIOS {...props} width={width} height={height} fill={fill}/>
                ) : (
                    <YCards {...props} width={width} height={height} fill={fill}/>
                );
            } else {
                return Platform.OS === 'ios' ? (
                    <CardsIOS {...props} width={width} height={height} fill={fill}/>
                ) : (
                    <Cards {...props} width={width} height={height} fill={fill}/>
                );
            }
        case 'Cards2':
            return Platform.OS === 'ios' ? (
                <Cards2IOS {...props} width={width} height={height} fill={fill}/>
            ) : (
                <Cards2 {...props} width={width} height={height} fill={fill}/>
            );

        case 'Accounts':
            return Platform.OS === 'ios' ? (
                <AccountsIOS {...props} width={width} height={height} fill={fill}/>
            ) : (
                <Accounts {...props} width={width} height={height} fill={fill}/>
            );
        case 'CardsWithdraw':
            return Platform.OS === 'ios' ? (
                <CardsWithdrawIOS {...props} width={width} height={height} fill={fill}/>
            ) : (
                <CardsWithdraw {...props} width={width} height={height} fill={fill}/>
            );
        case 'Help':
            return Platform.OS === 'ios' ? (
                <HelpIOS {...props} width={width} height={height} fill={fill}/>
            ) : (
                <Help {...props} width={width} height={height} fill={fill}/>
            );
        case 'Locator':
            return Platform.OS === 'ios' ? (
                <LocatorIOS {...props} width={width} height={height} fill={fill}/>
            ) : (
                <Locator {...props} width={width} height={height} fill={fill}/>
            );
        case 'Language':
            return Platform.OS === 'ios' ? (
                <LanguageIOS {...props} width={width} height={height} fill={fill}/>
            ) : (
                <Language {...props} width={width} height={height} fill={fill}/>
            );
        case 'Logout':
            return Platform.OS === 'ios' ? (
                <LogoutIOS {...props} width={width} height={height} fill={fill}/>
            ) : (
                <Logout {...props} width={width} height={height} fill={fill}/>
            );
        case 'MarketPlace':
            if (isYouth) {
                return Platform.OS === 'ios' ? (
                    <YMarketPlaceIOS {...props} width={width} height={height} fill={fill}/>
                ) : (
                    <YMarketPlace {...props} width={width} height={height} fill={fill}/>
                );
            } else {
                return Platform.OS === 'ios' ? (
                    <MarketPlaceIOS {...props} width={width} height={height} fill={fill}/>
                ) : (
                    <MarketPlace {...props} width={width} height={height} fill={fill}/>
                );
            }

        case 'PersonalInfo':
            return <PersonalInfo {...props} width={width} height={height} fill={fill}/>;
        case 'Preferences':
            return Platform.OS === 'ios' ? (
                <Preferences {...props} width={width} height={height} fill={fill}/>
            ) : (
                <Preferences {...props} width={width} height={height} fill={fill}/>
            );
        case 'GovPayments':
            return (<GovPayments {...props} width={width} height={height} fill={fill} style={style}/>);
        case 'Location':
            return Platform.OS === 'ios' ? (
                <Location {...props} width={width} height={height} fill={fill}/>
            ) : (
                <Location {...props} width={width} height={height} fill={fill}/>
            );
        case 'Notification2':
            return Platform.OS === 'ios' ? (
                <Notification2 {...props} width={width} height={height} fill={fill}/>
            ) : (
                <Notification2 {...props} width={width} height={height} fill={fill}/>
            );
        case 'Fingerprints':
            return Platform.OS === 'ios' ? (
                <Fingerprints {...props} width={width} height={height} fill={fill}/>
            ) : (
                <Fingerprints {...props} width={width} height={height} fill={fill}/>
            );
        case 'QRPayment':
            return Platform.OS === 'ios' ? (
                <QRPayment {...props} width={width} height={height} fill={fill}/>
            ) : (
                <QRPayment {...props} width={width} height={height} fill={fill}/>
            );
        case 'NFC':
            return Platform.OS === 'ios' ? (
                <NFC {...props} width={width} height={height} fill={fill}/>
            ) : (
                <NFC {...props} width={width} height={height} fill={fill}/>
            );
        case 'MyQR2':
            return Platform.OS === 'ios' ? (
                <MyQR2 {...props} width={width} height={height} fill={fill}/>
            ) : (
                <MyQR2 {...props} width={width} height={height} fill={fill}/>
            );
        case 'Scanning':
            return <Scanning {...props} width={width} height={height} fill={fill} style={style}/>;
        case 'Visa':
            return <Visa {...props} width={width} height={height} fill={fill} style={style}/>;
        case 'Mastercard':
            return <Mastercard {...props} width={width} height={height} fill={fill} style={style}/>;
        case 'MADA':
            return <MADA {...props} width={width} height={height} fill={fill} style={style}/>;
        case 'MyQR':
            return <MyQR {...props} width={width} height={height} fill={fill} style={style}/>;
        case 'ScanQR':
            return <ScanQR {...props} width={width} height={height} fill={fill} style={style}/>;
        case 'Alrajhi':
            return <Alrjahi {...props} width={width} height={height} fill={fill} style={style}/>;
        case 'ApplePay':
            return <ApplePay {...props} width={width} height={height} fill={fill} style={style}/>;
        case 'Cancel':
            return <Cancel {...props} width={width} height={height} fill={fill} style={style}/>;
        case 'DownArrow':
            return <DownArrow {...props} width={width} height={height} fill={fill} style={style}/>;
        case 'RightArrow':
            return <DownArrow {...props} width={width} height={height} fill={fill}
                              style={[style, {transform: [{rotateZ: '270deg'}]}]}/>;
        case 'Next':
            return <Next {...props} width={width} height={height} fill={fill} style={style}/>;
        case 'More':
            return <More {...props} width={width} height={height} fill={fill} style={style}/>;
        case 'MoreVertical':
            return <More {...props} width={width} height={height} fill={fill} style={[{transform: [{rotate: '90deg'}]}, style]}/>;
        case 'Badge':
            return <Badge {...props} width={width} height={height} fill={fill || '#F6B6B6'} style={style}/>;
        case 'BadgeLessBenefit':
            return <BadgeLessBenefit {...props} width={width} height={height} fill={fill} style={style}/>;
        case 'BadgeBenefit':
            return <BadgeBenefit {...props} width={width} height={height} fill={fill} style={style}/>;
        case 'Plus':
            return <Plus {...props} width={width} height={height} fill={fill} style={style}/>;
        case 'CardBubbleLG':
            return <CardBubbleLG {...props} width={width} height={height} fill={fill} style={style}/>;
        case 'CardBubbleSM':
            return <CardBubbleSM {...props} width={width} height={height} fill={fill} style={style}/>;
        case 'SIM':
            return <SIM {...props} width={width} height={height} fill={fill} style={style}/>;
        case 'LOGO':
            return <LOGO {...props} width={width} height={height} fill={fill} style={style}/>;
        case 'AddCircle':
            return <AddCircle {...props} width={width} height={height} fill={fill} style={style}/>;
        case 'AlrjahiLOGO':
            return <ReactImg source={AlrjahiLOGO}
                             style={[{width: width, height: height}, style]} resizeMode={'contain'}/>;
        case 'Share':
            return <Share {...props} width={width} height={height} fill={fill} style={style}/>;
        case 'Copy':
            return <Copy {...props} width={width} height={height} fill={fill} style={style}/>;
        case 'Search':
            return <Search {...props} width={width} height={height} fill={fill} style={style}/>;
        case 'Filter':
            return <Filter {...props} width={width} height={height} fill={fill} style={style}/>;
        case 'Pattern':
            return <Pattern {...props} width={width} height={height} fill={fill} style={style}/>;
        case 'URPay':
            return <URPay {...props} width={width} height={height} fill={fill} style={style}/>;
        case 'MoreMenuFilled':
            return <MoreMenuFilled {...props} width={width} height={height} fill={fill} style={style}/>;
        case 'MoreMenuFilledVertical':
            return <MoreMenuFilled {...props} width={width} height={height} fill={fill}
                                   style={[{transform: [{rotate: '90deg'}]}, style]}/>;
        case 'Calender':
            return <Calender {...props} width={width} height={height} fill={fill}
                             style={[style]}/>;
        case 'ComingSoon':
            return <ComingSoon {...props} width={width} height={height} fill={fill}
                             style={[style]}/>;

        case 'Animation_Profile':
            return (
                <LottieView source={require('../../assets/icons/9993-name-proile-icon-animation-stroke.json')} autoPlay
                            loop style={style}/>);
        case 'Animation_Rocket':
            return (
                <LottieView source={require('../../assets/icons/18889-rocket-qualibrate.json')} speed={0.5} autoPlay
                            loop style={style}/>);
        case 'Animation_Profile_Searching':
            return (
                <LottieView source={require('../../assets/icons/27506-search-for-employee.json')} speed={0.5} autoPlay
                            loop style={style}/>);
        case 'Animation_Loading':
            return (
                <LottieView source={require('../../assets/icons/197-glow-loading.json')} autoPlay loop style={style}/>);
        case 'Animation_Fingerprint':
            return (
                <LottieView source={require('../../assets/icons/2596-fingerprint-success.json')} speed={0.5} autoPlay
                            loop style={style}/>);
        case 'Animation_Notifications':
            return (
                <LottieView source={require('../../assets/icons/24841-bell-notification.json')} speed={0.5} autoPlay
                            loop
                            style={style}/>);
        case 'Animation_Payment_Success':
            return (
                <LottieView source={require('../../assets/icons/18923-payment-success.json')} autoPlay loop={false}
                            style={style}/>);
        case 'Animation_Splashscreen':
            return (
                <LottieView source={require('../../assets/icons/434-gradient-animated-background.json')} autoPlay
                            loop={true}
                            style={style}/>);
        case 'Animation_Rajhi_Search':
            return (
                <LottieView source={require('../../assets/icons/search-file-updated-colors.json')} autoPlay loop={true}
                            style={style}/>);
        case 'Animation_Success':
            return (
                <LottieView source={require('../../assets/icons/last_success.json')} speed={0.8} autoPlay loop={false}
                            style={style}/>);


        default:
            return null;
    }
}


export default Icon;
