// @flow
import React from 'react';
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
            return (<Side width={width} height={height} fill={fill}/>);
        case 'Profile':
            return (<Profile width={width} height={height} fill={fill}/>);
        case 'Notifications':
            return (<Notifications width={width} height={height} fill={fill}/>);
        case 'Chat':
            return (<Chat width={width} height={height} fill={fill}/>);
        case 'Loyalty':
            return (<Loyalty width={width} height={height} fill={fill}/>);
        case 'Star':
            return (<Star width={width} height={height} fill={fill}/>);
        case 'Dashboard':
            return(<Dashboard width={width} height={height} fill={fill}/>)
        case 'Savings':
            return (<Savings width={width} height={height} fill={fill}/>);
        case 'LevelLine':
            return (<LevelLine width={width} height={height} fill={fill}/>);
        case 'RightSide':
            return (<RightSide width={width} height={height} fill={fill}/>);
        case 'Back':
            return (<Back width={width} height={height} fill={fill}/>);
        case 'Cards':
            return (<Cards width={width} height={height} fill={fill}/>);
        case 'SendMoney':
            return (<SendMoney width={width} height={height} fill={fill}/>);
        case 'RequestMoney':
            return (<RequestMoney width={width} height={height} fill={fill}/>);
        case 'BillPayment':
            return (<BillPayment width={width} height={height} fill={fill}/>);
        case 'GovPayments':
            return (<GovPayments width={width} height={height} fill={fill}/>);
        case 'MarketPlace':
            return (<MarketPlace width={width} height={height} fill={fill}/>);


        default:
            return null;
    }
}


export default Icon;
