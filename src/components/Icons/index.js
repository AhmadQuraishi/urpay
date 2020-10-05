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
import Profile2 from '../../assets/icons/27-Profile-01.svg';
import SendMoney from '../../assets/icons/29-SendMoney-01.svg';
import Home from '../../assets/icons/28-Home-01.svg';
import RequestMoney from '../../assets/icons/30-RequestMoney-01.svg';
import BillPayment from '../../assets/icons/31-BillPayment-01.svg';
import GovPayment from '../../assets/icons/32-GovtPayment-01.svg';
import Cards from '../../assets/icons/33-Cards-01.svg';
import Accounts from '../../assets/icons/34-Accounts.svg';
import CardsWithdraw from '../../assets/icons/35-Cards-Withdrawl-01.svg';
import Help from '../../assets/icons/37-Help-01.svg';
import Locator from '../../assets/icons/38-Locator-01.svg';
import Language from '../../assets/icons/36-Language-01.svg';
import Logout from '../../assets/icons/39-Logout.svg';
import MarketPlace from '../../assets/icons/18-MarketPlace-01.svg';
import YSendMoney from '../../assets/icons/40-k-sendMoney.svg'
import YRequestMoney from '../../assets/icons/41-K-Request-01.svg'
import YCards from '../../assets/icons/42-k-Cards-01.svg'
import YMarketPlace from '../../assets/icons/43-k-Market-01.svg'
type Props = {
    name: string,
    width: number,
    height: number,
    fill?: string,
    style?: Object
}


function Icon(props: Props) {
    const {width, height, fill, style,isYouth} = props;
    switch (props.name) {
        case 'side-menu':
          if (isYouth) {
            return (<Side width={width} height={height} fill={fill}/>);
          } else return  (<Side width={width} height={height} fill={fill}/>);
        case 'Profile':
          if (isYouth) {
            return (<Profile width={width} height={height} fill={fill}/>);
          } else return  (<Profile width={width} height={height} fill={fill}/>);
        case 'Notifications':
          if (isYouth) {
            return (<Notifications width={width} height={height} fill={fill}/>);
          } else return (<Notifications width={width} height={height} fill={fill}/>);
        case 'Chat':
          if (isYouth) {
            return (<Chat width={width} height={height} fill={fill}/>);
          } else return  (<Chat width={width} height={height} fill={fill}/>);
        case 'Loyalty':
          if (isYouth) {
            return (<Loyalty width={width} height={height} fill={fill}/>);
          } else return (<Loyalty width={width} height={height} fill={fill}/>);
        case 'Star':
          if (isYouth) {
            return (<Star width={width} height={height} fill={fill}/>);
          } else return  (<Star width={width} height={height} fill={fill}/>);
        case 'Dashboard':
          if (isYouth) {
            return(<Dashboard width={width} height={height} fill={fill}/>);
          } else return (<Dashboard width={width} height={height} fill={fill}/>);
        case 'Savings':
          if (isYouth) {
            return (<Savings width={width} height={height} fill={fill}/>);
          } else return  (<Savings width={width} height={height} fill={fill}/>);
        case 'LevelLine':
          if (isYouth) {
            return (<LevelLine width={width} height={height} fill={fill}/>);
          } else return (<LevelLine width={width} height={height} fill={fill}/>);
        case 'RightSide':
          if (isYouth) {
            return (<RightSide width={width} height={height} fill={fill}/>);
          } else return  (<RightSide width={width} height={height} fill={fill}/>);
        case 'Back':
          if (isYouth) {
            return (<Back width={width} height={height} fill={fill}/>);
          } else return  (<Back width={width} height={height} fill={fill}/>);
    case 'Configuration':
      if (isYouth) {
        return <Configuration width={width} height={height} fill={fill} />;
      } else return <Configuration width={width} height={height} fill={fill} />;
    case 'Profile2':
      if (isYouth) {
        return <Profile2 width={width} height={height} fill={fill} />;
      } else return <Profile2 width={width} height={height} fill={fill} />;
    case 'SendMoney':
      if (isYouth) {
        return <YSendMoney width={width} height={height} fill={fill} />;
      } else return <SendMoney width={width} height={height} fill={fill} />;
    case 'Home':
      if (isYouth) {
        return <Home width={width} height={height} fill={fill} />;
      } else return <Home width={width} height={height} fill={fill} />;
    case 'RequestMoney':
      if (isYouth) {
        return <YRequestMoney width={width} height={height} fill={fill} />;
      } else return <RequestMoney width={width} height={height} fill={fill} />;
    case 'BillPayment':
      if (isYouth) {
        return <BillPayment width={width} height={height} fill={fill} />;
      } else return <BillPayment width={width} height={height} fill={fill} />;
    case 'GovPayment':
      if (isYouth) {
        return <GovPayment width={width} height={height} fill={fill} />;
      } else return <GovPayment width={width} height={height} fill={fill} />;
    case 'Cards':
      if (isYouth) {
        return <YCards width={width} height={height} fill={fill} />;
      } else return <Cards width={width} height={height} fill={fill} />;
    case 'Accounts':
      if (isYouth) {
        return <Accounts width={width} height={height} fill={fill} />;
      } else return <Accounts width={width} height={height} fill={fill} />;
    case 'CardsWithdraw':
      if (isYouth) {
        return <CardsWithdraw width={width} height={height} fill={fill} />;
      } else return <CardsWithdraw width={width} height={height} fill={fill} />;
    case 'Cards':
      if (isYouth) {
        return <Cards width={width} height={height} fill={fill} />;
      } else return <Cards width={width} height={height} fill={fill} />;
    case 'Help':
      if (isYouth) {
        return <Help width={width} height={height} fill={fill} />;
      } else return <Help width={width} height={height} fill={fill} />;
    case 'Locator':
      if (isYouth) {
        return <Locator width={width} height={height} fill={fill} />;
      } else return <Locator width={width} height={height} fill={fill} />;
    case 'Language':
      if (isYouth) {
        return <Language width={width} height={height} fill={fill} />;
      } else return <Language width={width} height={height} fill={fill} />;
    case 'Logout':
      if (isYouth) {
        return <Logout width={width} height={height} fill={fill} />;
      } else return <Logout width={width} height={height} fill={fill} />;
        case 'MarketPlace':
          if(isYouth){
            return (<YMarketPlace width={width} height={height} fill={fill}/>);
          }
            else return (<MarketPlace width={width} height={height} fill={fill}/>);


        default:
            return null;
    }
}


export default Icon;

// // @flow
// import React from 'react';
// import {Platform} from 'react-native';
// import Side from '../../assets/icons/8-menuicon-01.svg';
// import Profile from '../../assets/icons/1-profile-01.svg';
// import Notifications from '../../assets/icons/2-notification-01.svg';
// import Chat from '../../assets/icons/3-chat-01.svg';
// import Loyalty from '../../assets/icons/4-Loyalty points-01.svg';
// import Star from '../../assets/icons/5-star-01.svg';
// import Savings from '../../assets/icons/6-Savings-01.svg';
// import LevelLine from '../../assets/icons/7-Level-line-01.svg';
// import RightSide from '../../assets/icons/9-right-slide-01.svg';
// import Configuration from '../../assets/icons/9-Configurations.svg';
// import Back from '../../assets/icons/back.svg';
// import Dashboard from '../../assets/icons/dashboard.svg';
// import Profile2 from '../../assets/icons/27-Profile-1.svg';
// import SendMoney from '../../assets/icons/29-SendMoney-1.svg';
// import Home from '../../assets/icons/28-Home-1.svg';
// import RequestMoney from '../../assets/icons/30-RequestMoney-01.svg';
// import BillPayment from '../../assets/icons/31-BillPayment-01.svg';
// import GovPayment from '../../assets/icons/32-GovtPayment-01.svg';
// import Cards from '../../assets/icons/33-Cards-01.svg';
// import Accounts from '../../assets/icons/34-Accounts.svg';
// import CardsWithdraw from '../../assets/icons/35-Cards-Withdrawl-01.svg';
// import Help from '../../assets/icons/37-Help-01.svg';
// import Locator from '../../assets/icons/38-Locator-01.svg';
// import Language from '../../assets/icons/36-Language-01.svg';
// import Logout from '../../assets/icons/39-Logout.svg';

// type Props = {
//   name: string,
//   width: number,
//   height: number,
//   fill: string,
//   style: Object,
//   isYouth: Boolean,
// };

// function Icon(props: Props) {
//   const {width, height, fill, style} = props;
  
//   switch (props.name) {
//     case 'side-menu':
//       if (isYouth) {
//         return <Side width={width} height={height} fill={fill} />;
//       } else return <Side width={width} height={height} fill={fill} />;
//     case 'Profile':
//       if (isYouth) {
//         return <Profile width={width} height={height} fill={fill} />;
//       } else return <Profile width={width} height={height} fill={fill} />;
//     case 'Notifications':
//       if (isYouth) {
//         return <Notifications width={width} height={height} fill={fill} />;
//       } else return <Notifications width={width} height={height} fill={fill} />;
//     case 'Chat':
//       if (isYouth) {
//         return <Chat width={width} height={height} fill={fill} />;
//       } else return <Chat width={width} height={height} fill={fill} />;
//     case 'Loyalty':
//       if (isYouth) {
//         return <Loyalty width={width} height={height} fill={fill} />;
//       } else return <Loyalty width={width} height={height} fill={fill} />;
//     case 'Star':
//       if (isYouth) {
//         return <Star width={width} height={height} fill={fill} />;
//       } else return <Star width={width} height={height} fill={fill} />;
//     case 'Dashboard':
//       if (isYouth) {
//         return <Dashboard width={width} height={height} fill={fill} />;
//       } else return <Dashboard width={width} height={height} fill={fill} />;
//     case 'Savings':
//       if (isYouth) {
//         return <Savings width={width} height={height} fill={fill} />;
//       } else return <Savings width={width} height={height} fill={fill} />;
//     case 'LevelLine':
//       if (isYouth) {
//         return <LevelLine width={width} height={height} fill={fill} />;
//       } else return <LevelLine width={width} height={height} fill={fill} />;
//     case 'RightSide':
//       if (isYouth) {
//         return <RightSide width={width} height={height} fill={fill} />;
//       } else return <RightSide width={width} height={height} fill={fill} />;
//     case 'Configuration':
//       if (isYouth) {
//         return <Configuration width={width} height={height} fill={fill} />;
//       } else return <Configuration width={width} height={height} fill={fill} />;
//     case 'Back':
//       if (isYouth) {
//         return <Back width={width} height={height} fill={fill} />;
//       } else return <Back width={width} height={height} fill={fill} />;
//     case 'Profile2':
//       if (isYouth) {
//         return <Profile2 width={width} height={height} fill={fill} />;
//       } else return <Profile2 width={width} height={height} fill={fill} />;
//     case 'SendMoney':
//       if (isYouth) {
//         return <SendMoney width={width} height={height} fill={fill} />;
//       } else return <SendMoney width={width} height={height} fill={fill} />;
//     case 'Home':
//       if (isYouth) {
//         return <Home width={width} height={height} fill={fill} />;
//       } else return <Home width={width} height={height} fill={fill} />;
//     case 'RequestMoney':
//       if (isYouth) {
//         return <RequestMoney width={width} height={height} fill={fill} />;
//       } else return <RequestMoney width={width} height={height} fill={fill} />;
//     case 'BillPayment':
//       if (isYouth) {
//         return <BillPayment width={width} height={height} fill={fill} />;
//       } else return <BillPayment width={width} height={height} fill={fill} />;
//     case 'GovPayment':
//       if (isYouth) {
//         return <GovPayment width={width} height={height} fill={fill} />;
//       } else return <GovPayment width={width} height={height} fill={fill} />;
//     case 'Cards':
//       if (isYouth) {
//         return <Cards width={width} height={height} fill={fill} />;
//       } else return <Cards width={width} height={height} fill={fill} />;
//     case 'Accounts':
//       if (isYouth) {
//         return <Accounts width={width} height={height} fill={fill} />;
//       } else return <Accounts width={width} height={height} fill={fill} />;
//     case 'CardsWithdraw':
//       if (isYouth) {
//         return <CardsWithdraw width={width} height={height} fill={fill} />;
//       } else return <CardsWithdraw width={width} height={height} fill={fill} />;
//     case 'Cards':
//       if (isYouth) {
//         return <Cards width={width} height={height} fill={fill} />;
//       } else return <Cards width={width} height={height} fill={fill} />;
//     case 'Help':
//       if (isYouth) {
//         return <Help width={width} height={height} fill={fill} />;
//       } else return <Help width={width} height={height} fill={fill} />;
//     case 'Locator':
//       if (isYouth) {
//         return <Locator width={width} height={height} fill={fill} />;
//       } else return <Locator width={width} height={height} fill={fill} />;
//     case 'Language':
//       if (isYouth) {
//         return <Language width={width} height={height} fill={fill} />;
//       } else return <Language width={width} height={height} fill={fill} />;
//     case 'Logout':
//       if (isYouth) {
//         return <Logout width={width} height={height} fill={fill} />;
//       } else return <Logout width={width} height={height} fill={fill} />;
//     default:
//       return null;
//   }
// }

// export default Icon;

