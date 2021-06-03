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
    // <TouchableOpacity
    //   onPress={() => {}}
    //   style={{flex: 1, flexDirection: 'column'}}>
    <View
      style={{
        flexDirection: 'column',
        width: 600,
        height: 375,
        backgroundColor: 'yellow',
        //  overflow: 'hidden',
        // borderTopRightRadius: 10,
        // borderTopLeftRadius: 10,
        // borderBottomRightRadius: 10,
        // borderBottomLeftRadius: 90,
      }}>
      <Backround
        source={require('../../assets/img/1-BGFull-b.svg')}
        resizeMode={'cover'} // or cover
        style={{
          //width: '100%',
          //  height: '100%',
          borderTopRightRadius: 10,
          borderTopLeftRadius: 10,
          borderBottomRightRadius: 10,
          borderBottomLeftRadius: 90,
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
      {/*<Icon name={'GrayBar'} fill={'white'} height={'100%'} width={'100%'} />*/}
      {/*<Icon name={'GrayBar'} fill={'white'} height={'100%'} width={'100%'} />*/}
      {/*<View style={{alignItems: 'flex-end'}}>*/}
      {/*<Icon*/}
      {/*  name={'Contactless'}*/}
      {/*  fill={'white'}*/}
      {/*  height={'15%'}*/}
      {/*  width={'15%'}*/}
      {/*  style={{marginTop: '7%'}}*/}
      {/*/>*/}
      {/*<View style={style.cardHolderContainer}>*/}
      {/*  /!*<Text size={0} weight={'bold'} style={style.cardHolderName}>*!/*/}
      {/*  /!*  {'Authorized Signature'}*!/*/}
      {/*  /!*</Text>*!/*/}
      {/*  <View style={style.signature} />*/}
      {/*<Text size={0} weight={'normal'} style={style.cardHolderName}>*/}
      {/*  {props.cardHolderName}*/}
      {/*</Text>*/}
      {/*</View>*/}
      {/*<Icon*/}
      {/*  name={'Line'}*/}
      {/*  fill={'white'}*/}
      {/*  height={'50%'}*/}
      {/*  width={'50%'}*/}
      {/*  style={{marginTop: '7%'}}*/}
      {/*/>*/}
      <Text size={8} weight={'bold'} style={style.cardNumber}>
        {props.cardNum.split('').map((num, index) => {
          if ((index + 1) % 4 === 0) {
            return (
              <>
                {num + '\n'}
                <Icon
                  name={'Line'}
                  fill={'white'}
                  height={90}
                  width={90}
                  style={{
                    transform: [{rotate: '-90deg'}],
                    //  margin: 7,
                  }}
                />
              </>
            );
          }
          return num;
        })}
      </Text>
      {/*</View>*/}

      {/*<View style={style.card}>*/}
      {/*  <View style={style.data}>*/}
      {/*<View style={style.dateContainer}>*/}
      {/*<View>*/}
      {/*  <Text size={0} weight={'light'} style={style.expires}>*/}
      {/*    {'EXP.'}*/}
      {/*  </Text>*/}
      {/*  <Text size={0} weight={'light'} style={style.expires}>*/}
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
  );
};

export default CardNew;
