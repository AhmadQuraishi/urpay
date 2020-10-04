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
        default:
            return null;
    }
}


export default Icon;
