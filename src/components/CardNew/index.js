import React from 'react';
import {View, TouchableOpacity, ImageBackground, Image} from 'react-native';
import Text from '../Text';
import style from './style';
import Icon from '../Icons';
import Backround from '../../assets/img/1-BGFull-b.svg';
import {AppStyles} from '../../App.style';

type Props = {
  style?: *,
  onPress: () => void,
  cardNum: string,
  expireyDate: string,
  cardHolderName: string,
  securityCode: string,
  image: string,
};

const CardNew = (props: Props) => {
  const {style: customStyle} = props;
  const date = (val) => {
    if (props.expireyDate) {
      let date = new Date(props.expireyDate);
      let mm = date.getMonth() + 1;
      let yyyy = date.getFullYear().toString();

      if (mm < 10) {
        mm = '0' + mm;
      }

      return mm + '/' + yyyy.substring(2, 4);
    }
  };

  return (
    <>
      {props.front ? (
        <View
          style={[
            {
              flex: 1,
              flexDirection: 'column',
              width: 319.2,
              height: 200,
              borderTopRightRadius: 10,
              borderTopLeftRadius: 10,
              borderBottomRightRadius: 10,
              borderBottomLeftRadius: 90,
              overflow: 'hidden',
              margin: 10,
            },
            props.style,
          ]}>
          <View
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
            }}>
            <Backround
              source={require('../../assets/img/1-BGFull-b.svg')}
              resizeMode={'center'} // or cover
              height={200}
              width={319.2}
              style={{
                overflow: 'hidden',
                position: 'absolute',
              }}
            />

            <Icon name={'GrayBar'} fill={'white'} height={70} width={319.2} />
            <Icon
              name={'Contactless'}
              fill={'white'}
              height={'10%'}
              width={'10%'}
              style={{
                marginTop: '7%',
                position: 'absolute',
                top: '20%',
                right: 20,
              }}
            />
            <View
              style={{
                flex: 1,
                width: 200,
                height: 319.2,
                marginBottom: 100,
                alignItems: 'flex-start',
                // position: 'absolute',
                justifyContent: 'flex-start',
                right: -40,
                transform: [{rotate: '-90deg'}],
              }}>
              <View
                style={{
                  backgroundColor: 'white',
                  width: 110,
                  height: 20,
                  marginBottom: 10,
                }}
              />
              <Text size={0} weight={'normal'} style={style.cardHolderName}>
                {props.cardHolderName}
              </Text>
              <View style={style.signature} />
              <View style={{}} />

              {props.cardNum.split('').map((num, index) => {
                if ((index + 1) % 4 === 0) {
                  return (
                    <View
                      style={{
                        margin: 4,
                        justifyContent: 'space-between',
                      }}>
                      <Text
                        size={2}
                        weight={'bold'}
                        style={[style.cardNumber, {letterSpacing: 3}]}>
                        {' '}
                        {props.cardNum.substring(index - 3, index + 1)}
                      </Text>
                      {index < 15 ? (
                        <Icon
                          name={'Line'}
                          fill={'white'}
                          height={50}
                          width={50}
                          style={{
                            transform: [{rotate: '-90deg'}],
                            top: -7,
                            // backgroundColor: 'pink',
                            position: 'absolute',
                          }}
                        />
                      ) : null}
                    </View>
                  );
                }
              })}
              <View
                style={{flexDirection: 'row', justifyContent: 'flex-start'}}>
                <View style={{}}>
                  <Text size={1} weight={'light'} style={style.expires}>
                    {'EXP.'}
                  </Text>
                  <Text size={1} weight={'light'} style={style.expires}>
                    {'DATE'}
                  </Text>
                </View>
                <Text size={0} weight={'light'} style={style.data}>
                  {props.expireyDate ? <>{date()}</> : null}
                </Text>
              </View>
            </View>
          </View>
        </View>
      ) : (
        <View
          style={[
            {
              flex: 1,
              flexDirection: 'column',
              width: 319.2,
              height: 200,
              borderTopRightRadius: 10,
              borderTopLeftRadius: 10,
              borderBottomLeftRadius: 10,
              borderBottomRightRadius: 90,
              overflow: 'hidden',
              margin: 10,
            },
            props.style,
          ]}>
          <View
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
            }}>
            <Image
              source={require('../../assets/img/BG-logo-f.jpg')}
              style={{
                resizeMode: 'cover',
                height: 200,
                width: 319.2,
              }}
            />
            <Icon
              name={'Chip'}
              height={'13%'}
              width={'13%'}
              style={{
                marginTop: '7%',
                position: 'absolute',
                top: '20%',
                left: 30,
              }}
            />
            <Image
              source={require('../../assets/img/7-VISA.png')}
              style={{
                // resizeMode: 'cover',
                height: 20,
                width: 20,
              }}
            />
          </View>
          <View
            style={
              {
                // height: 50,
              }
            }>
            <Icon
              name={'URpay'}
              height={50}
              width={50}
              fill={'white'}
              style={{
                marginTop: '3%',
                position: 'absolute',
                top: -10,
                right: 20,
              }}
            />
            <Image
              source={require('../../assets/img/7-VISA.png')}
              style={{
                resizeMode: 'contain',
                height: 50,
                width: 70,
                transform: [{rotate: '90deg'}],
                top: 130,
                left: -10,
              }}
            />
          </View>
        </View>
      )}
    </>
  );

  // }
};

export default CardNew;
