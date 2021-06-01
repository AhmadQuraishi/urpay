// @flow
import * as React from 'react';
import {View, Image, TouchableOpacity} from 'react-native';
import Text from '../../components/Text';
import {useTranslation} from 'react-i18next';
//import Icon from "../../components/Icons";
import {Util} from '../../util';
import Switcher from '../../components/inputFields/Switcher';
import Card from '../../components/Card';
import {AppStyles} from '../../App.style';
import Icon from '../../components/Icons';
import {PrivateRoutes} from '../../routes/RoutesList';
import {useDispatch, useSelector} from 'react-redux';
import SetComingSoon from '../../redux/redux.actions/setShowComingSoon';
import {Cards_Info} from '../cards.info';
import {SetToast} from '../../redux/redux.actions/setToast';
import API from '../../api';
import {Cards_Benefit} from '../card.benefits';

type Props = {
  vPan: string,
  cardDetails: string,
};

export const Cards_Actions = (props: Props) => {
  const {t} = useTranslation();
  const {height, width} = Util.Functions.GetDeviceDimensions();
  const modalRef2 = React.useRef();
  const modalRef3 = React.useRef();
  const [showCardDetails, setShowCardDetails] = React.useState(false);
  const [benefitOpen, setBenefitOpen] = React.useState(false);
  const dispatch = useDispatch();
  const [atm, setAtm] = React.useState();
  const [eCom, setEcom] = React.useState();

  React.useEffect(() => {
    console.log('props.cardAuth');
    console.log(props.cardAuth);
    if (props.cardAuth) {
      console.log('props.cardAuth____in the details page');
      console.log(props.cardAuth);
      props.cardAuth.map((elm) => {
        console.log(elm);
        switchCardAuthATMandEcom(elm);
      });
    }
  }, []);

  const switchCardAuthATMandEcom = (elm) => {
    console.log('elm');
    console.log(elm);
    switch (elm.position) {
      case 3:
        console.log('in the elmpostion 3');
        if (elm.value === '0') {
          setAtm(false);
        } else {
          setAtm(true);
        }
        break;
      case 1:
        console.log('in the elmpostion 3');
        if (elm.value === '0') {
          setEcom(false);
        } else {
          setEcom(true);
        }
        break;
    }
  };

  const reorderCard = () => {
    dispatch(SetComingSoon(true));
    return;
  };
  const cardSecurity = () => {
    console.log('atm');
    console.log(atm);
    if (atm != null) {
      props.navigation.push(PrivateRoutes.CARDS.CARD_SECURITY, {
        vPan: props.vPan,
        atm: atm,
        eComm: eCom,
      });
    } else {
      dispatch(SetToast('Something Went wrong', 'danger'));
    }
  };
  const limits = () => {
    dispatch(SetComingSoon(true));
    return;
  };
  const changePin = () => {
    // props.navigation.push(PrivateRoutes.CARDS.CHANGE_PIN_OTP,{
    //     vPan: props.vPan,
    // });
    props.navigation.navigate(PrivateRoutes.CARDS.CHANGE_PIN_NEW_PASSCODE, {
      cardDetails: props.cardDetails,
    });
  };

  const cardBenefits = () => {
    // props.navigation.push(PrivateRoutes.CARDS.CARD_BENEFITS);
    setBenefitOpen(true);
    // dispatch(SetComingSoon(true));
    // return;
  };

  const lostCard = () => {
    dispatch(SetComingSoon(true));
    return;
  };

  const cancelCard = () => {
    props.navigation.push(PrivateRoutes.CARDS.CANCEL_CARD, {
      vPan: props.vPan,
      cardDetails: props.cardDetails,
    });
  };

  const walletToWallet = () => {
    props.navigation.push(PrivateRoutes.CARDS.WALLET_TO_WALLET_TRANFER, {
      vpan: props.vPan,
      // getCardDetails: getCardDetails,
    });
  };
  const viewInfo = () => {
    setShowCardDetails(true);
  };

  const closeCardDetails = () => {
    setShowCardDetails(!showCardDetails);
  };
  const lockCard = () => {
    if (props.cardDetails.cardDetailsList[0].cardDetails.cardStatus === '51') {
      props.navigation.push(PrivateRoutes.CARDS.UNLOCK_CARD, {
        vPan: props.vPan,
        cardDetails: props.cardDetails,
      });
    } else {
      props.navigation.push(PrivateRoutes.CARDS.LOCK_CARD, {
        vPan: props.vPan,
        cardDetails: props.cardDetails,
      });
    }
  };

  const action = [
    {label: 'Reorder Card ', action: reorderCard},
    {label: 'Card Security', action: cardSecurity},
    {label: 'Change PIN', action: changePin},
    {label: 'Limits', action: limits},
    {label: 'Cards Benefits', action: cardBenefits},
    {label: 'Lost Card Procedure', action: lostCard},
    // {label:"Wallet to Wallet",action:walletToWallet},
    {label: props.locked, action: lockCard},
    {label: 'View INFO', action: viewInfo},
    {label: 'Cancel Card', action: cancelCard},
  ];

  return (
    <>
      <View style={{marginHorizontal: 5, margin: 5, padding: 5}}>
        {action.map((att) => {
          return (
            <TouchableOpacity onPress={att.action} disabled={props.disabled}>
              <Card
                style={{
                  marginBottom: 10,
                  paddingVertical: 20,
                  paddingHorizontal: 20,
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}>
                <View>
                  <Text
                    size={6}
                    type={'label'}
                    style={{color: AppStyles.supporting_color_4}}>
                    {att.label}
                  </Text>
                </View>
                <Icon
                  name={'RightArrow'}
                  width={20}
                  height={20}
                  fill={AppStyles.primary_color_3}
                />
              </Card>
            </TouchableOpacity>
          );
        })}
        {/*{showCardDetails && props.cardDetails.cardDetailsList[0].cardDetails? <Cards_Info close={closeCardDetails} cardInfo={{*/}
        {/*    cardName: props.cardDetails.cardDetailsList[0].cardDetails.embossingName,*/}
        {/*    cardNumber: props.cardDetails.cardDetailsList[0].cardDetails.responseCardIdentifier.vPan,*/}
        {/*    expirationDate: props.cardDetails.cardDetailsList[0].cardDetails.expiryDate,*/}

        {/*}*/}
        {/*} modalRef={modalRef3} modalRef2={modalRef2} onStateChange={closeCardDetails}/>:null}*/}
      </View>
      {benefitOpen ? <Cards_Benefit close={setBenefitOpen} /> : null}
      {showCardDetails && props.cardDetails.cardDetailsList[0].cardDetails ? (
        <Cards_Info
          close={closeCardDetails}
          cardInfo={{
            cardName:
              props.cardDetails.cardDetailsList[0].cardDetails.embossingName,
            cardNumber:
              props.cardDetails.cardDetailsList[0].cardDetails
                .responseCardIdentifier.vPan,
            expirationDate:
              props.cardDetails.cardDetailsList[0].cardDetails.expiryDate,
          }}
          modalRef={modalRef3}
          modalRef2={modalRef2}
          onStateChange={closeCardDetails}
        />
      ) : null}
    </>
  );
};
