// @flow
import React from 'react';
import LottieView from 'lottie-react-native';
import Side from '../../assets/icons/8-menuicon-01.svg';
import Profile from '../../assets/icons/1-profile-01.svg';
import Notifications from '../../assets/icons/2-notification-01.svg';
import Chat from '../../assets/icons/3-chat-01.svg';
import Loyalty from '../../assets/icons/4-Loyalty points-01.svg';
import Star from '../../assets/icons/5-star-01.svg';
import Savings from '../../assets/icons/6-Savings-01.svg';
import LevelLine from '../../assets/icons/7-Level-line-01.svg';
import RightSide from '../../assets/icons/9-right-slide-01.svg';
import Configuration from '../../assets/icons/9-Configurations.svg';
import Back from '../../assets/icons/back.svg';
import Dashboard from '../../assets/icons/dashboard.svg';
import Cards from '../../assets/icons/13-cards-01.svg';
import SendMoney from '../../assets/icons/14-sendmoney-01.svg';
import RequestMoney from '../../assets/icons/15-RequestMoney-01.svg';
import BillPayment from '../../assets/icons/16-BillPayments-01.svg';
import GovPayments from '../../assets/icons/17-GovtPayments-01.svg';
import MarketPlace from '../../assets/icons/18-MarketPlace-01.svg';
import Profile2 from '../../assets/icons/27-Profile-01.svg';
import Home from '../../assets/icons/28-Home-01.svg';
import Accounts from '../../assets/icons/34-Accounts.svg';
import CardsWithdraw from '../../assets/icons/35-Cards-Withdrawl-01.svg';
import Help from '../../assets/icons/37-Help-01.svg';
import Locator from '../../assets/icons/38-Locator-01.svg';
import Language from '../../assets/icons/36-Language-01.svg';
import Logout from '../../assets/icons/39-Logout.svg';
import Scanning from '../../assets/icons/12-scanning-01.svg';
import MyQR from '../../assets/icons/10-myQR.svg';
import ScanQR from '../../assets/icons/11-ScanQR-01.svg';
import ArrowUp from '../../assets/icons/arrowUp.svg';


type Props = {
    name: string,
    width: number,
    height: number,
    fill?: string,
    style?: Object
}


function Icon(props: Props) {
    const {width, height, fill, style} = props;
    switch (props.name) {
        case 'side-menu':
            return (<Side width={width} height={height} fill={fill} style={style}/>);
        case 'Profile':
            return (<Profile width={width} height={height} fill={fill} style={style}/>);
        case 'Notifications':
            return (<Notifications width={width} height={height} fill={fill} style={style}/>);
        case 'Chat':
            return (<Chat width={width} height={height} fill={fill} style={style}/>);
        case 'Loyalty':
            return (<Loyalty width={width} height={height} fill={fill} style={style}/>);
        case 'Star':
            return (<Star width={width} height={height} fill={fill} style={style}/>);
        case 'Dashboard':
            return (<Dashboard width={width} height={height} fill={fill} style={style}/>)
        case 'Savings':
            return (<Savings width={width} height={height} fill={fill} style={style}/>);
        case 'LevelLine':
            return (<LevelLine width={width} height={height} fill={fill} style={style}/>);
        case 'RightSide':
            return (<RightSide width={width} height={height} fill={fill} style={style}/>);
        case 'Back':
            return (<Back width={width} height={height} fill={fill} style={style}/>);
        case 'SendMoney':
            return (<SendMoney width={width} height={height} fill={fill} style={style}/>);
        case 'RequestMoney':
            return (<RequestMoney width={width} height={height} fill={fill} style={style}/>);
        case 'BillPayment':
            return (<BillPayment width={width} height={height} fill={fill} style={style}/>);
        case 'GovPayments':
            return (<GovPayments width={width} height={height} fill={fill} style={style}/>);
        case 'MarketPlace':
            return (<MarketPlace width={width} height={height} fill={fill} style={style}/>);
        case 'Configuration':
            return <Configuration width={width} height={height} fill={fill} style={style}/>;
        case 'Profile2':
            return <Profile2 width={width} height={height} fill={fill} style={style}/>;
        case 'Home':
            return <Home width={width} height={height} fill={fill} style={style}/>;
        case 'Cards':
            return <Cards width={width} height={height} fill={fill} style={style}/>;
        case 'Accounts':
            return <Accounts width={width} height={height} fill={fill} style={style}/>;
        case 'CardsWithdraw':
            return <CardsWithdraw width={width} height={height} fill={fill} style={style}/>;
        case 'Help':
            return <Help width={width} height={height} fill={fill} style={style}/>;
        case 'Locator':
            return <Locator width={width} height={height} fill={fill} style={style}/>;
        case 'Language':
            return <Language width={width} height={height} fill={fill} style={style}/>;
        case 'Logout':
            return <Logout width={width} height={height} fill={fill} style={style}/>;
        case 'Scanning':
            return <Scanning width={width} height={height} fill={fill} style={style}/>;
        case 'MyQR':
            return <MyQR width={width} height={height} fill={fill} style={style}/>;
        case 'ScanQR':
            return <ScanQR width={width} height={height} fill={fill} style={style}/>;
        case 'ArrowUp':
            return <ArrowUp width={width} height={height} fill={fill} style={style}/>;
        case 'Animation_Loading':
            return (
                <LottieView source={require('../../assets/icons/197-glow-loading.json')} autoPlay loop style={style}/>)
        case 'Animation_Fingerprint':
            return (
                <LottieView source={require('../../assets/icons/2596-fingerprint-success.json')} speed={0.5} autoPlay
                            loop style={style}/>)
        case 'Animation_Notifications':
            return (
                <LottieView source={require('../../assets/icons/18960-notification.json')} speed={0.5} autoPlay loop
                            style={style}/>)


        default:
            return null;
    }
}


export default Icon;
