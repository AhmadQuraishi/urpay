// @flow
import * as React from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  Animated,
  TouchableOpacity,
  Clipboard,
  Dimensions,
  Modal,
} from 'react-native';
import {useTranslation} from 'react-i18next';
import style from './style';
import API from '../../api';
import {SetToast} from '../../redux/redux.actions/setToast';
import {Util} from '../../util';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useDispatch, useSelector} from 'react-redux';
import {AppStyles} from '../../App.style';
import Icon from '../../components/Icons';
import {SliderModal} from '../../components/SliderModal';
import Passcode from '../../components/Passcode';
import Text from '../../components/Text';
import {PrivateRoutes} from '../../routes/RoutesList';
import {SliderModal_Expandable} from '../../components/SliderModal.Expandable';
import Button from '../../components/Button';
import {dismiss} from 'react-native/Libraries/LogBox/Data/LogBoxData';
import {SetIsTabsShowing} from '../../redux/redux.actions/setIsMenuShow';
import CustomToast from '../../components/customToast';
import {BlurContainer} from '../../components/BlurContainer';
import styling from '../topup.options/cardHeader.style';
import {GradientContainer} from '../../components/GradientContainer';
import {Button_Icon} from '../../components/Button.Icon';
import styles from '../topup.options/sectionsContainer.style';
import Card from '../../components/Card';
import {ActivityIndicator} from '../../components/ActivityIndicator';

type Props = {
  close: () => void,
  cardInfo: {
    cardName: string,
    cardNumber: string,
    expirationDate: string,
    cvv: string,
  },
};

export const Cards_Info = (props: Props) => {
  const {t} = useTranslation();
  const dispatch = useDispatch();
  // const cardDetailsContext = React.useContext(CardDetailsContext);
  const [data, setData] = React.useState<{
    name: string,
    cardNumber: string,
    expiryDate: string,
    cvv: string,
  }>(null);
  const reduxState: ReducerTypes = useSelector((state) => state);
  const [passed, setPassed] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);
  const isPasscodePassed = React.useRef(false);
  const height = Dimensions.get('window').height;
  const [heighted, setHeighted] = React.useState(height);
  const passcodeRef = React.useRef();
  const detailsRef = React.useRef();
  const animation1Ref = React.useRef(new Animated.Value(0)).current;

  const [isOpen, setIsOpen] = React.useState(false);

  React.useEffect(() => {
    dispatch(SetIsTabsShowing(false));
    console.log('props.cardInfo');
    console.log(props.cardInfo);
    // callAPI(props.cardInfo.cardNumber);
  }, []);

  const callAPI = async (cardId) => {
    try {
      const randomKey = Util.Functions.GenerateRandomKey(16);
      const encryptedData = await Util.Functions.RSAEncryption(
        randomKey.base64Key,
        'cardsEncryption',
      );
      API.setHeaderData({cardEncryption: encryptedData});
      const response = await API.API_Calls.Cards.getCardsEmbossingInfo({
        vpan: cardId,
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      } else {
        console.log('response________');
        console.log(response);
        let obj = {};
        for (const val in response.body) {
          if (!response.body[val]) {
            continue;
          }
          console.log('=====>', response.body[val]);
          obj[val] = Util.Functions.DecryptCardInformation(
            response.body[val],
            randomKey.key,
          );
        }
        setData(obj);
        console.log('obj');
        console.log(obj);
      }
    } catch (e) {
      if (e?.errorCode === 'E430063') {
        if (data === null) {
          setData([]);
        }
      } else {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      }
    }
  };
  const onSubmit = React.useCallback(async (passcode) => {
    return new Promise(async (resolve, reject) => {
      setSubmitting(true);
      try {
        let consumerCode = await API.API_Calls.Authentication.consumerPrivilege(
          {
            password: passcode,
            userName: reduxState.UserDetails.poiNumber,
          },
        );
        if (consumerCode.withError === true) {
          dispatch(
            SetToast(API.getErrorMessage(consumerCode.errorCode), 'danger'),
          );
          reject();
          setSubmitting(false);
          return;
        } else {
          callAPI(props.cardInfo.cardNumber);
          console.log('worked well passcode');
          // detailsRef.current.close()
          setHeighted(200);
          setSubmitting(false);
          setPassed(true);
          setIsOpen(true);
        }
      } catch (e) {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        reject();
      }
    });
  }, []);

  const close = () => {
    console.log('INSIDE THE CLOSE');
    Util.Functions.LayoutAnimation('easeInEaseOut');
    setIsOpen(false);
    setPassed(null);
    props.close();
  };

  const open = () => {
    setIsOpen(true);
  };
  const date = (val) => {
    if (props.cardInfo) {
      let date = new Date(val);
      let mm = date.getMonth() + 1;
      let yyyy = date.getFullYear().toString();

      if (mm < 10) {
        mm = '0' + mm;
      }

      return mm + '/' + yyyy.substring(2, 4);
    }
  };

  if (passed) {
    return (
      <Modal visible={isOpen} transparent={true} animationType={'slide'}>
        <CustomToast isParent={false}>
          <BlurContainer
            blurAmount={1}
            type={'dark'}
            withBlure={true}
            style={{width: '100%', height: '100%', position: 'absolute'}}>
            <View
              style={{
                width: '100%',
                height: '100%',
                justifyContent: 'flex-end',
              }}>
              <TouchableOpacity
                style={{
                  width: '100%',
                  height: '100%',
                  position: 'absolute',
                  top: 0,
                  left: 0,
                }}
                onPress={() => {
                  close();
                }}
              />
              <View
                style={{
                  backgroundColor: AppStyles.body_bg_color_4,
                  paddingBottom: 40,
                  zIndex: 99,
                }}>
                <View>
                  <View style={style.mainContainer2}>
                    <View style={style.topIconContainer}>
                      <Icon
                        name={'TopupCurve'}
                        width={200}
                        height={70}
                        fill={AppStyles.body_bg_color_4}
                      />
                      <GradientContainer
                        colors={AppStyles.gradiant_color_1}
                        style={style.topIconCircle}>
                        <Icon
                          name={'Card'}
                          width={20}
                          height={20}
                          fill={AppStyles.base_color_10}
                        />
                      </GradientContainer>
                    </View>
                    <Text
                      size={8}
                      weight={'bold'}
                      color={AppStyles.base_color_1}
                      style={styling.title}>
                      Your card number
                    </Text>
                  </View>
                  <Animated.View
                    style={[
                      styles.animationContainer,
                      {
                        width: Util.Functions.GetDeviceDimensions().width * 5,
                        transform: [
                          {
                            translateX: animation1Ref.interpolate({
                              inputRange: [0, 1],
                              outputRange: [
                                0,
                                -Util.Functions.GetDeviceDimensions().width,
                              ],
                            }),
                          },
                        ],
                      },
                    ]}>
                    <View
                      style={[styles.mainContainer, {paddingHorizontal: 10}]}>
                      <>
                        {data ? (
                          <Card
                            style={{
                              padding: 20,
                            }}>
                            <View>
                              <View>
                                <View
                                  style={{
                                    flexDirection: 'column',
                                    justifyContent: 'space-between',
                                  }}>
                                  <Text style={[style.tapAndPayText]}>
                                    {t('general.cardHolderName')}
                                  </Text>

                                  <View
                                    style={{
                                      flexDirection: 'row',
                                      justifyContent: 'space-between',
                                      //paddingHorizontal: 10,
                                      alignItems: 'center',
                                      backgroundColor:
                                        AppStyles.secondary_color_6,
                                      padding: 5,
                                      width: '100%',
                                      borderRadius: 6,
                                    }}>
                                    <Text style={style.apiNumber}>
                                      {props.cardInfo.cardName}
                                    </Text>
                                    <TouchableOpacity
                                      onPress={() =>
                                        Clipboard.setString(
                                          props.cardInfo.cardName,
                                        )
                                      }>
                                      <Icon
                                        name={'Copy'}
                                        width={20}
                                        height={20}
                                        fill={AppStyles.primary_color_3}
                                        onPress={() =>
                                          Clipboard.setString(
                                            props.cardInfo.cardName,
                                          )
                                        }
                                      />
                                    </TouchableOpacity>
                                  </View>
                                </View>
                                <View
                                  style={{
                                    flexDirection: 'column',
                                    justifyContent: 'space-between',
                                  }}>
                                  <Text style={[style.tapAndPayText]}>
                                    {t('general.cardNumber')}
                                  </Text>

                                  <View
                                    style={{
                                      flexDirection: 'row',
                                      justifyContent: 'space-between',
                                      //paddingHorizontal: 10,
                                      alignItems: 'center',
                                      backgroundColor:
                                        AppStyles.secondary_color_6,
                                      padding: 5,
                                      width: '100%',
                                      borderRadius: 6,
                                    }}>
                                    <Text style={style.apiNumber}>
                                      {data.clearPan}
                                    </Text>
                                    <TouchableOpacity
                                      onPress={() =>
                                        Clipboard.setString('data.clearPan')
                                      }>
                                      <Icon
                                        name={'Copy'}
                                        width={20}
                                        height={20}
                                        fill={AppStyles.primary_color_3}
                                        onPress={() =>
                                          Clipboard.setString(data.clearPan)
                                        }
                                      />
                                    </TouchableOpacity>
                                  </View>
                                </View>
                                <View
                                  style={{
                                    flexDirection: 'row',
                                    //  width: '100%',
                                    alignItems: 'center',
                                    justifyContent: 'space-evenly',
                                    //flexShrink: 3,
                                  }}>
                                  <View style={{width: '50%', marginRight: 6}}>
                                    <Text style={style.tapAndPayText}>
                                      {t('general.cvv')}
                                    </Text>
                                    <View
                                      style={{
                                        flexDirection: 'row',
                                        justifyContent: 'center',
                                        // alignSelf: 'stretch',
                                        alignItems: 'center',
                                        backgroundColor:
                                          AppStyles.secondary_color_6,
                                        padding: 5,
                                        borderRadius: 6,
                                      }}>
                                      <Text style={style.apiText}>
                                        {data.cvv2}
                                      </Text>
                                      <Icon
                                        name={'Copy'}
                                        width={20}
                                        height={20}
                                        fill={AppStyles.primary_color_3}
                                        onPress={() =>
                                          Clipboard.setString(data.cvv)
                                        }
                                      />
                                    </View>
                                  </View>
                                  <View style={{width: '50%', marginLeft: 6}}>
                                    <Text style={style.tapAndPayText}>
                                      {t('general.expirationDate')}
                                    </Text>
                                    <View
                                      style={{
                                        flexDirection: 'row',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        backgroundColor:
                                          AppStyles.secondary_color_6,
                                        padding: 5,
                                        borderRadius: 6,
                                      }}>
                                      <Text style={style.apiText}>
                                        {date(props.cardInfo.expirationDate)}
                                      </Text>
                                      <Icon
                                        name={'Copy'}
                                        width={20}
                                        height={20}
                                        fill={AppStyles.primary_color_3}
                                        onPress={() =>
                                          Clipboard.setString(
                                            date(props.cardInfo.expirationDate),
                                          )
                                        }
                                      />
                                    </View>
                                  </View>
                                </View>
                              </View>
                            </View>
                          </Card>
                        ) : (
                          <ActivityIndicator />
                        )}
                        <View style={{marginHorizontal: 20}}>
                          <Button
                            label={t('general.close')}
                            style={{
                              marginHorizontal: 10,
                              marginVertical: 10,
                              alignSelf: 'center',
                            }}
                            action={() => {
                              close();
                            }}
                          />
                        </View>
                      </>
                    </View>
                  </Animated.View>
                </View>
              </View>
            </View>
          </BlurContainer>
        </CustomToast>
      </Modal>
    );
  } else {
    return (
      <>
        <SliderModal
          closeOnClickOutside={false}
          showClose={true}
          ref={detailsRef}
          heightSizes={[heighted]}
          blurBG={0}
          bgColor={'#333333'}
          selectedHeightIndex={1}
          isModal={true}
          closeIconColor={'white'}
          bgOpacity={1}
          onClose={props.onStateChange}
          animationType={'slide'}>
          <Passcode
            submitting={false}
            navigation={props.navigation}
            close={close}
            message={t('authentication.messages.4')}
            onSubmit={onSubmit}
            route={props.route}
            forgotPasswordVisable={false}
            forgotPasswordAction={() => {}}
            title={t('authentication.passcode')}
          />
        </SliderModal>
      </>
    );
  }
};
