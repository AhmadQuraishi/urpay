// @flow
import React from 'react';
import {Image, Image as ReactImg} from 'react-native';
import LottieView from 'lottie-react-native';
import Side from '../../assets/icons/8-menuicon-01.svg';

import Plus from '../../assets/icons/add.svg';

import Profile from '../../assets/icons/1-profile-01.svg';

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
import GovPayments from '../../assets/icons/17-GovtPayments-01.svg';
import GovPayment from '../../assets/icons/17-GovtPayments-01.svg';
import Flash from '../../assets/icons/19-fl.svg';
import Tick from '../../assets/icons/20-tick.svg';

import KSA_Flag from '../../assets/icons/saudi.svg';
import Bangladesh_Flag from '../../assets/icons/bangladesh.svg';
import India_Flag from '../../assets/icons/india.svg';
import Pakistan_Flag from '../../assets/icons/pakistan.svg';
import Philippines_Flag from '../../assets/icons/philippines.svg';
import United_Flag from '../../assets/icons/united.svg';

import SendMoney from '../../assets/icons/14-sendmoney-01.svg';

import SendMoney2 from '../../assets/icons/29-SendMoney-01.svg';

import RequestMoney from '../../assets/icons/15-RequestMoney-01.svg';

import RequestMoney2 from '../../assets/icons/30-RequestMoney-01.svg';

import BillPayment from '../../assets/icons/16-BillPayments-01.svg';
import BillPayment2 from '../../assets/icons/31-BillPayment-01.svg';
import GovPayment2 from '../../assets/icons/32-GovtPayment-01.svg';

import Cards from '../../assets/icons/13-cards-01.svg';

import Cards_Filled from '../../assets/icons/33-Cards-01.svg';

import Home from '../../assets/icons/1-Dashboard-01.svg';
import HomeFilled from '../../assets/icons/1-Dashboard-filled.svg';

import MarketPlace from '../../assets/icons/MarketPlace.svg';
import MarketPlace_Filled from '../../assets/icons/Market-Filled.svg';

import Accounts from '../../assets/icons/34-Accounts.svg';
import CardsWithdraw from '../../assets/icons/35-Cards-Withdrawl-01.svg';
import Help from '../../assets/icons/37-Help-01.svg';
import Locator from '../../assets/icons/38-Locator-01.svg';
import Language from '../../assets/icons/36-Language-01.svg';
import Logout from '../../assets/icons/39-Logout.svg';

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
import SplitBill from '../../assets/icons/71-splitBill-01.svg';

import Mastercard from '../../assets/icons/mastercard.svg';
import Visa from '../../assets/icons/visa.svg';
import MADA from '../../assets/icons/Mada_Logo.svg';
import TickMark from '../../assets/icons/72-tickmark-01.svg';

import Alrjahi from '../../assets/icons/Scroll Group 2.svg';
import ApplePay from '../../assets/icons/Apple-Pay-01.svg';

import Badge from '../../assets/icons/Badgestar.svg';
import BadgeBenefit from '../../assets/icons/45-Benefit-stars-01.svg';
import BadgeLessBenefit from '../../assets/icons/46-LessBenefit-stars-01.svg';

import CardBubbleLG from '../../assets/icons/9.1-card-bubble-large.svg';
import CardBubbleSM from '../../assets/icons/9.2-card-bubble-small.svg';
import SIM from '../../assets/icons/8-sim.svg';
import LOGO from '../../assets/icons/10-URPay-logo-01.svg';
import DigitalCard from '../../assets/icons/79-Digital-card.svg';
import PlasticCard from '../../assets/icons/78-plastic-card.svg';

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
import UpDownArrow from '../../assets/icons/63-arrows.svg';
import Playstation from '../../assets/icons/playstation.svg';
import PaymentsArrows from '../../assets/icons/53-payment-arrow.svg';
import SendMoney_Menu from '../../assets/icons/65-send-m.svg';
import Request_Menu from '../../assets/icons/66-Request-m.svg';
import Bill_Payment_Menu from '../../assets/icons/67-Bill-payment.svg';
import Gov_Menu from '../../assets/icons/68-Govt-p.svg';
import SADAD from '../../assets/icons/brands_logo_sadad.svg';
import STC from '../../assets/icons/stc.svg';
import Info from '../../assets/icons/infoIcon.svg';
import LockCard from '../../assets/icons/74-lock-card-01.svg';
import ShowPassword from '../../assets/icons/3-show-01.svg';
import HidePassword from '../../assets/icons/2-hide-01.svg';
import ChangePin from '../../assets/icons/75-changePin-01.svg';
import CancelCard from '../../assets/icons/76-CancelCard-01.svg';
import Moneygram from '../../assets/icons/moneygram.svg';
import SendMessage from '../../assets/icons/round-send.svg';
import ArrowUpWithLine from '../../assets/icons/arrowUpWithLine.svg';
import ArrowDownWithLine from '../../assets/icons/arrowDownWithLine.svg';
import FillBackGround from '../../assets/icons/regestrationFill.svg';
import Expand from '../../assets/icons/expand.svg';
import TopupCurve from '../../assets/icons/topupCurve.svg';
import RajhiLogo from '../../assets/icons/RajhiLogo.svg';
import Cashback from '../../assets/icons/Cashback.svg';
import Voucher from '../../assets/icons/Voucher.svg';
import SliderIcon from '../../assets/icons/SliderIcon.svg';
import SuccessCheck from '../../assets/icons/SuccessCheck.svg';
import Line from '../../assets/icons/2-lines.svg';
import GrayBar from '../../assets/icons/4-greybar.svg';
import Contactless from '../../assets/icons/3-icon-w.svg';
import Chip from '../../assets/icons/6-Chip-icon.svg';
import URpay from '../../assets/icons/5-URPay.svg';
//new design
import DashboardProfileHeader from '../../assets/icons/dashboard_profile_header.svg';
import Verification from '../../assets/icons/urPayVerification.svg';
import {Util} from '../../util';
import i18n from '../../i18next/i18n';

import Delete from '../../assets/icons/delete.svg';
import Android from '../../assets/icons/android.svg';
import SarieLogo from '../../assets/icons/SARIE-logoicon.svg';
import IOS from '../../assets/icons/apple.svg';
import AddCurrencyCurve from '../../assets/icons/AddCurrencyCurve.png';
import AddCurrenciesList from '../../assets/icons/AddCurrenciesList.svg';
import AddToAppleWalletEn from '../../assets/icons/Add_to_Apple_Wallet_rgb_US-UK.svg';
import TwoTicks from '../../assets/icons/2tick.svg';
import OneTick from '../../assets/icons/1tick.svg';
import ArrowUpOverLine from '../../assets/icons/16-Send.svg';
import Details from '../../assets/icons/21-Details.svg';
import Card from '../../assets/icons/22-Cards.svg';
import DeleteCan from '../../assets/icons/23-Del.svg';
import Accounts2 from '../../assets/icons/24-Account.svg';
import VisaPin from '../../assets/icons/visaPin.svg';
import Shop from '../../assets/icons/24-Shop.svg';
type Props = {
  name: string,
  width: number,
  height: number,
  fill?: string,
  style?: Object,
};

function Icon(props: Props): any {
  const {width, height, fill, style, isYouth} = props;
  switch (props.name) {
    case 'Contactless':
      return (
        <Contactless width={width} height={height} fill={fill} style={style} />
      );
    case 'GrayBar':
      return (
        <GrayBar width={width} height={height} fill={fill} style={style} />
      );
    case 'DeleteCan':
      return (
        <DeleteCan width={width} height={height} fill={fill} style={style} />
      );
    case 'Flash':
      return <Flash width={width} height={height} fill={fill} style={style} />;
    case 'Details':
      return (
        <Details width={width} height={height} fill={fill} style={style} />
      );
    case 'Card':
      return <Card width={width} height={height} fill={fill} style={style} />;
    case 'Tick':
      return <Tick width={width} height={height} fill={fill} style={style} />;
    case 'Chip':
      return <Chip width={width} height={height} fill={fill} style={style} />;
    case 'URpay':
      return <URpay width={width} height={height} fill={fill} style={style} />;
    case 'Line':
      return <Line width={width} height={height} fill={fill} style={style} />;
    case 'ArrowUpOverLine':
      return (
        <ArrowUpOverLine
          width={width}
          height={height}
          fill={fill}
          style={style}
        />
      );
    case 'HidePassword':
      return (
        <HidePassword width={width} height={height} fill={fill} style={style} />
      );
    case 'ShowPassword':
      return (
        <ShowPassword width={width} height={height} fill={fill} style={style} />
      );
    case 'LockCard':
      return <LockCard width={width} height={height} fill={fill} />;
    case 'ChangePin':
      return <ChangePin width={width} height={height} fill={fill} />;
    case 'CancelCard':
      return <CancelCard width={width} height={height} fill={fill} />;
    case 'side-menu':
      return <Side width={width} height={height} fill={fill} />;
    case 'Profile':
      return <Profile {...props} width={width} height={height} fill={fill} />;
    case 'Notifications':
      return (
        <Notifications {...props} width={width} height={height} fill={fill} />
      );
    case 'Chat':
      return <Chat {...props} width={width} height={height} fill={fill} />;
    case 'Loyalty':
      return <Loyalty {...props} width={width} height={height} fill={fill} />;
    case 'Star':
      return <Star {...props} width={width} height={height} fill={fill} />;
    case 'Savings':
      return <Savings {...props} width={width} height={height} fill={fill} />;
    case 'LevelLine':
      return <LevelLine {...props} width={width} height={height} fill={fill} />;
    case 'RightSide':
      return <RightSide {...props} width={width} height={height} fill={fill} />;
    case 'Back':
      return (
        <Back
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={{
            transform: [
              {
                rotateZ:
                  Util.Functions.GetLanguageDirection(i18n.language) === 'rtl'
                    ? '180deg'
                    : '0deg',
              },
            ],
          }}
        />
      );
    case 'Configuration':
      return (
        <Configuration
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={style}
        />
      );

    case 'SendMoney':
      return (
        <SendMoney
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={style}
        />
      );
    case 'SendMoney2':
      return (
        <SendMoney2
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={style}
        />
      );
    case 'Home':
      return (
        <Home
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={style}
        />
      );
    case 'Home_Filled':
      return (
        <HomeFilled
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={style}
        />
      );
    case 'RequestMoney':
      return (
        <RequestMoney
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={style}
        />
      );
    case 'RequestMoney2':
      return (
        <RequestMoney2
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={style}
        />
      );
    case 'BillPayment':
      return (
        <BillPayment
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={style}
        />
      );
    case 'BillPayment2':
      return (
        <BillPayment2
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={style}
        />
      );
    case 'GovPayment':
      return (
        <GovPayment
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={style}
        />
      );
    case 'GovPayment2':
      return (
        <GovPayment2
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={style}
        />
      );
    case 'Cards':
      return (
        <Cards
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={style}
        />
      );
    case 'Cards_Filled':
      return (
        <Cards_Filled
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={style}
        />
      );
    case 'Accounts':
      return (
        <Accounts
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={style}
        />
      );
    case 'CardsWithdraw':
      return (
        <CardsWithdraw
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={style}
        />
      );
    case 'Help':
      return (
        <Help
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={style}
        />
      );
    case 'Locator':
      return (
        <Locator
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={style}
        />
      );
    case 'Language':
      return (
        <Language
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={style}
        />
      );
    case 'Logout':
      return (
        <Logout
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={style}
        />
      );
    case 'MarketPlace':
      return (
        <MarketPlace
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={style}
        />
      );
    case 'MarketPlace_Filled':
      return (
        <MarketPlace_Filled
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={style}
        />
      );
    case 'PersonalInfo':
      return (
        <PersonalInfo
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={style}
        />
      );
    case 'Preferences':
      return (
        <Preferences
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={style}
        />
      );
    case 'GovPayments':
      return (
        <GovPayments
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={style}
        />
      );
    case 'Location':
      return (
        <Location
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={style}
        />
      );
    case 'Notification2':
      return (
        <Notification2
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={style}
        />
      );
    case 'Fingerprints':
      return (
        <Fingerprints
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={style}
        />
      );
    case 'QRPayment':
      return (
        <QRPayment
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={style}
        />
      );
    case 'NFC':
      return (
        <NFC
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={style}
        />
      );
    case 'MyQR2':
      return (
        <MyQR2
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={style}
        />
      );
    case 'Scanning':
      return (
        <Scanning
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={style}
        />
      );
    case 'Visa':
      return (
        <Visa
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={style}
        />
      );
    case 'Mastercard':
      return (
        <Mastercard
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={style}
        />
      );
    case 'MADA':
      return (
        <MADA
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={style}
        />
      );
    case 'MyQR':
      return (
        <MyQR
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={style}
        />
      );
    case 'ScanQR':
      return (
        <ScanQR
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={style}
        />
      );
    case 'Alrajhi':
      return (
        <Alrjahi
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={style}
        />
      );
    case 'ApplePay':
      return (
        <ApplePay
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={style}
        />
      );
    case 'Cancel':
      return (
        <Cancel
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={style}
        />
      );
    case 'DownArrow':
      return (
        <DownArrow
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={style}
        />
      );
    case 'RightArrow':
      return (
        <DownArrow
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={[style, {transform: [{rotateZ: '270deg'}]}]}
        />
      );
    case 'Next':
      return (
        <Next
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={style}
        />
      );
    case 'More':
      return (
        <More
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={style}
        />
      );
    case 'MoreVertical':
      return (
        <More
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={[{transform: [{rotate: '90deg'}]}, style]}
        />
      );
    case 'Badge':
      return (
        <Badge
          {...props}
          width={width}
          height={height}
          fill={fill || '#F6B6B6'}
          style={style}
        />
      );
    case 'BadgeLessBenefit':
      return (
        <BadgeLessBenefit
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={style}
        />
      );
    case 'BadgeBenefit':
      return (
        <BadgeBenefit
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={style}
        />
      );
    case 'Plus':
      return (
        <Plus
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={style}
        />
      );
    case 'CardBubbleLG':
      return (
        <CardBubbleLG
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={style}
        />
      );
    case 'CardBubbleSM':
      return (
        <CardBubbleSM
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={style}
        />
      );
    case 'SIM':
      return (
        <SIM
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={style}
        />
      );
    case 'LOGO':
      return (
        <LOGO
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={style}
        />
      );
    case 'AddCircle':
      return (
        <AddCircle
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={style}
        />
      );
    case 'AlrjahiLOGO':
      return (
        <ReactImg
          source={AlrjahiLOGO}
          style={[{width: width, height: height}, style]}
          resizeMode={'contain'}
        />
      );
    case 'Share':
      return (
        <Share
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={style}
        />
      );
    case 'Copy':
      return (
        <Copy
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={style}
        />
      );
    case 'Search':
      return (
        <Search
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={style}
        />
      );
    case 'Filter':
      return (
        <Filter
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={style}
        />
      );
    case 'Pattern':
      return (
        <Pattern
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={style}
        />
      );
    case 'URPay':
      return (
        <URPay
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={style}
        />
      );
    case 'MoreMenuFilled':
      return (
        <MoreMenuFilled
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={style}
        />
      );
    case 'MoreMenuFilledVertical':
      return (
        <MoreMenuFilled
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={[{transform: [{rotate: '90deg'}]}, style]}
        />
      );
    case 'Calender':
      return (
        <Calender
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={[style]}
        />
      );
    case 'ComingSoon':
      return (
        <ComingSoon
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={[style]}
        />
      );
    case 'UpDownArrow':
      return (
        <UpDownArrow
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={[style]}
        />
      );
    case 'STC':
      return (
        <STC
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={[style]}
        />
      );
    case 'Playstation':
      return (
        <Playstation
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={[style]}
        />
      );
    case 'PaymentsArrows':
      return (
        <PaymentsArrows
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={[style]}
        />
      );
    case 'SendMoney_Menu':
      return (
        <SendMoney_Menu
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={[style]}
        />
      );
    case 'Request_Menu':
      return (
        <Request_Menu
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={[style]}
        />
      );
    case 'Bill_Payment_Menu':
      return (
        <Bill_Payment_Menu
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={[style]}
        />
      );
    case 'Gov_Menu':
      return (
        <Gov_Menu
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={[style]}
        />
      );
    case 'SADAD':
      return (
        <SADAD
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={[style]}
        />
      );
    case 'Info':
      return (
        <Info
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={[style]}
        />
      );
    case 'SplitBill':
      return (
        <SplitBill
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={[style]}
        />
      );
    case 'TickMark':
      return (
        <TickMark
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={[style]}
        />
      );
    case 'Delete':
      return (
        <Delete
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={[style]}
        />
      );
    case 'Android':
      return (
        <Android
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={[style]}
        />
      );
    case 'IOS':
      return (
        <IOS
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={[style]}
        />
      );
    case 'KSA_Flag':
      return (
        <KSA_Flag
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={[style]}
        />
      );
    case 'Bangladesh_Flag':
      return (
        <Bangladesh_Flag
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={[style]}
        />
      );
    case 'India_Flag':
      return (
        <India_Flag
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={[style]}
        />
      );
    case 'Philippines_Flag':
      return (
        <Philippines_Flag
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={[style]}
        />
      );
    case 'United_Flag':
      return (
        <United_Flag
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={[style]}
        />
      );
    case 'Pakistan_Flag':
      return (
        <Pakistan_Flag
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={[style]}
        />
      );
    case 'SarieLogo':
      return (
        <SarieLogo
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={[style]}
        />
      );

    case 'DigitalCard':
      return (
        <DigitalCard
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={[style]}
        />
      );
    case 'PlasticCard':
      return (
        <PlasticCard
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={[style]}
        />
      );
    case 'Moneygram':
      return (
        <Moneygram
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={[style]}
        />
      );
    case 'DashboardProfileHeader':
      return (
        <DashboardProfileHeader
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={[style]}
        />
      );
    case 'ArrowUpWithLine':
      return (
        <ArrowUpWithLine
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={[style]}
        />
      );
    case 'ArrowDownWithLine':
      return (
        <ArrowDownWithLine
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={[style]}
        />
      );
    case 'FillBackGround':
      return (
        <FillBackGround
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={[style]}
        />
      );
    case 'Expand':
      return (
        <Expand
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={[style]}
        />
      );
    case 'TopupCurve':
      return (
        <TopupCurve
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={[style]}
        />
      );
    case 'RajhiLogo':
      return (
        <RajhiLogo
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={[style]}
        />
      );
    case 'Cashback':
      return (
        <Cashback
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={[style]}
        />
      );
    case 'Voucher':
      return (
        <Voucher
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={[style]}
        />
      );
    case 'SliderIcon':
      return (
        <SliderIcon
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={[style]}
        />
      );
    case 'Verification':
      return (
        <Verification
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={[style]}
        />
      );
    case 'SuccessCheck':
      return (
        <SuccessCheck
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={[style]}
        />
      );
    case 'SendMessage':
      return (
        <SendMessage
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={[style]}
        />
      );
    case 'AddCurrencyCurve':
      return (
        <Image
          source={AddCurrencyCurve}
          {...props}
          width={width}
          height={height}
          style={[style]}
        />
      );
    case 'AddCurrenciesList':
      return (
        <AddCurrenciesList
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={[style]}
        />
      );

    case 'Shop':
      return (
        <Shop
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={[style]}
        />
      );
    case 'Accounts2':
      return (
        <Accounts2
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={[style]}
        />
      );

    case 'Shop':
      return (
        <Shop
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={[style]}
        />
      );
    case 'Accounts2':
      return (
        <Accounts2
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={[style]}
        />
      );

    case 'AddToAppleWalletEn':
      return (
        <AddToAppleWalletEn
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={[style]}
        />
      );

    case 'OneTick':
      return (
        <OneTick
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={[style]}
        />
      );
    case 'TwoTick':
      return (
        <TwoTicks
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={[style]}
        />
      );

    //=================================== LOTTIE ========================
    case 'Animation_Profile':
      return (
        <LottieView
          source={require('../../assets/icons/9993-name-proile-icon-animation-stroke.json')}
          autoPlay
          loop
          style={style}
        />
      );
    case 'Animation_Rocket':
      return (
        <LottieView
          source={require('../../assets/icons/18889-rocket-qualibrate.json')}
          speed={0.5}
          autoPlay
          loop
          style={style}
        />
      );
    case 'Animation_Profile_Searching':
      return (
        <LottieView
          source={require('../../assets/icons/27506-search-for-employee.json')}
          speed={0.5}
          autoPlay
          loop
          style={style}
        />
      );
    case 'Animation_Loading':
      return (
        <LottieView
          source={require('../../assets/icons/197-glow-loading.json')}
          autoPlay
          loop
          style={style}
        />
      );
    case 'Animation_Fingerprint':
      return (
        <LottieView
          source={require('../../assets/icons/2596-fingerprint-success.json')}
          speed={0.5}
          autoPlay
          loop
          style={style}
        />
      );
    case 'Animation_Notifications':
      return (
        <LottieView
          source={require('../../assets/icons/animation_notifiction_2.json')}
          speed={1}
          autoPlay
          loop
          style={style}
        />
      );
    case 'Animation_Payment_Success':
      return (
        <LottieView
          source={require('../../assets/icons/18923-payment-success.json')}
          autoPlay
          loop={false}
          style={style}
        />
      );
    case 'Animation_Splashscreen':
      return (
        <LottieView
          source={require('../../assets/icons/URPay_Splash2.json')}
          autoPlay
          loop={false}
          style={style}
        />
      );
    case 'Animation_Rajhi_Search':
      return (
        <LottieView
          source={require('../../assets/icons/search-file-updated-colors.json')}
          autoPlay
          loop={true}
          style={style}
        />
      );
    case 'Animation_Success':
      return (
        <LottieView
          source={require('../../assets/icons/last_success.json')}
          speed={0.8}
          autoPlay
          loop={false}
          style={style}
        />
      );
    case 'Animation_ComingSoon':
      return (
        <LottieView
          source={require('../../assets/icons/ComingSoon.json')}
          speed={1}
          autoPlay
          loop={true}
          style={style}
        />
      );
    case 'Animation_TransactionSuccess':
      return (
        <LottieView
          source={require('../../assets/icons/16395-success.json')}
          speed={1}
          autoPlay
          loop={false}
          style={style}
        />
      );
    case 'Animation_EmptyTxnView':
      return (
        <LottieView
          source={require('../../assets/icons/43634-card-two-line-item.json')}
          speed={1}
          autoPlay
          loop={true}
          style={style}
        />
      );
    case 'Animation_Scanning':
      return (
        <LottieView
          source={require('../../assets/icons/lf30_editor_scanning.json')}
          speed={1}
          autoPlay
          loop={true}
          style={style}
        />
      );

    case 'Empty_Saved_Cards':
      return (
        <LottieView
          source={require('../../assets/icons/saved-credit-card')}
          speed={1}
          autoPlay
          loop={true}
          style={style}
        />
      );
    case 'VisaPin':
      return (
        <VisaPin
          source={require('../../assets/icons/visaPin.svg')}
          {...props}
          width={width}
          height={height}
          fill={fill}
          style={[style]}
        />
      );

    default:
      return null;
  }
}

export default Icon;
