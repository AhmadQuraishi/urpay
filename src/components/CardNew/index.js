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

  return ((
    // <TouchableOpacity
    //   onPress={() => {}}
    //   style={{flex: 1, flexDirection: 'column'}}>
    //   {props.front?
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
          // flexDirection: 'column',

          // backgroundColor: 'yellow',
          //flex: 1,
          // flexDirection: 'column',
          //justifyContent: 'center',
          // alignItems: 'center',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,

          //  overflow: 'hidden',
        }}>
        <Backround
          source={require('../../assets/img/1-BGFull-b.svg')}
          resizeMode={'center'} // or cover
          height={200}
          width={319.2}
          style={{
            overflow: 'hidden',
            position: 'absolute',
            // top: 0,
            // left: 0,
            // bottom: 0,
            // right: 0,
            // opacity: 0.3,
            // justifyContent: 'center',
          }}
        />
        {/*<TouchableOpacity*/}
        {/*  onPress={() => {}}*/}
        {/*  style={{*/}
        {/*    flexDirection: 'column',*/}
        {/*    width: '100%',*/}
        {/*    height: '100%',*/}
        {/*  }}>*/}
        <Icon name={'GrayBar'} fill={'white'} height={70} width={319.2} />
        {/*<Icon name={'GrayBar'} fill={'white'} height={'100%'} width={'100%'} />*/}
        {/*<View style={{alignItems: 'flex-end'}}>*/}
        <Icon
          name={'Contactless'}
          fill={'white'}
          height={'10%'}
          width={'10%'}
          style={{marginTop: '7%', position: 'absolute', top: '20%', right: 20}}
        />
        {/*<View style={style.cardHolderContainer}>*/}
        {/*<Text size={0} weight={'bold'} style={style.cardHolderName}>*/}
        {/*  {'Authorized Signature'}*/}
        {/*</Text>*/}

        <View
          style={{
            //backgroundColor: 'yellow',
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
                    //top: -2 * index,
                    margin: 4,
                    //  alignItems: 'center',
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
          <View style={{flexDirection: 'row', justifyContent: 'flex-start'}}>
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
        {/*</View>*/}

        {/*<View style={style.card}>*/}
        {/*  <View style={style.data}>*/}
        {/*<View style={style.dateContainer}>*/}
        {/*<View>*/}
        {/*  <Text size={1} weight={'light'} style={style.expires}>*/}
        {/*    {'EXP.'}*/}
        {/*  </Text>*/}
        {/*  <Text size={1} weight={'light'} style={style.expires}>*/}
        {/*    {'DATE'}*/}
        {/*  </Text>*/}
        {/*</View>*/}

        {/*<Text size={6} weight={'light'} style={style.data}>*/}
        {/*  {props.expireyDate ? <>{date()}</> : null}*/}
        {/*</Text>*/}
        {/*</View>*/}

        {/*<View style={style.dateContainer}>*/}
        {/*<View>*/}
        {/*  <Text size={0} weight={'light'} style={style.expires}>*/}
        {/*    {'SECURITY'}*/}
        {/*  </Text>*/}
        {/*  <Text size={0} weight={'light'} style={style.expires}>*/}
        {/*    {'CODE'}*/}
        {/*  </Text>*/}
        {/*</View>*/}
        {/*<View>*/}
        {/*  <Text weight={'light'}> </Text>*/}
        {/*</View>*/}
        {/*<Text size={6} weight={'light'} style={style.data}>*/}
        {/*  {props.securityCode}*/}
        {/*</Text>*/}
        {/*    </View>*/}
        {/*  </View>*/}
        {/*</View>*/}
        {/*</TouchableOpacity>*/}
      </View>
    </View>
  ): null);
  // }
};

export default CardNew;
