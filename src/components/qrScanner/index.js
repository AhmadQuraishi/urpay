import React, {useState} from 'react';
import {
  StyleSheet,
  View,
  Dimensions,
  StatusBar,
} from 'react-native';
import _ from 'lodash';
import QRCodeScanner from 'react-native-qrcode-scanner';
import {RNCamera} from 'react-native-camera';


const Marker = () => {
  const SCREEN_HEIGHT = Dimensions.get('window').height;
  const SCREEN_WIDTH = Dimensions.get('window').width;
  const scanBarWidth = SCREEN_WIDTH * 0.65;
  const scanBarHeight = SCREEN_HEIGHT * 0.35;
  return (
    <View
      style={[
        styles.markerContainer,
        {width: scanBarWidth, height: scanBarHeight},
      ]}>
      <View style={styles.row}>
        <View style={styles.c1} />

        <View style={styles.c2} />
      </View>
      <View style={styles.row}>
        <View style={styles.c3} />

        <View style={styles.c4} />
      </View>
    </View>
  );
};

const QRSCANNER = (props) => {

  const [data, setData] = useState({
    merchantName: '',
    amount: '',
    terminalId: '',
    branchId: '',
    merchantId: '',
  });

  const setAmount = (amount) => {
    const result = parseFloat(amount);
    setData({...data, amount: result});
  };

  const onSuccess = async (e) => {
    console.log(e.data)
  };

  const screenHeight = Math.round(Dimensions.get('window').height);

  return (
    <View style={{flex: 1, backgroundColor: '#fff'}}>
      <StatusBar hidden={true}></StatusBar>
        <QRCodeScanner
          onRead={onSuccess}
          //reactivate={true}
          showMarker={true}
          customMarker={Marker}
          topViewStyle={{height: 0, flex: 0}}
          cameraStyle={{height: screenHeight}}
        />
    </View>
  );
};

const styles = StyleSheet.create({
  shadow: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 4,
  },
  modalContainer:{
    height: '40%',
    width: '100%',
    position: 'absolute',
    bottom: 0,
    backgroundColor: '#fff',
    alignItems:'center',
    paddingVertical: 20,
  },
  c1:{
    borderTopColor: 'white',
    borderTopWidth: 2,
    borderLeftColor: 'white',
    borderLeftWidth: 2,
    width: 50,
    height: 50,
    borderTopLeftRadius:5,
  },
  c2:{
    borderTopColor: 'white',
    borderTopWidth: 2,
    borderTopRightRadius:5,
    borderRightColor: 'white',
    borderRightWidth: 2,
    width: 50,
    height:50,
  },
  c3:{
    borderBottomColor: 'white',
    borderBottomWidth: 2,
    borderLeftColor: 'white',
    borderBottomLeftRadius:5,
    borderLeftWidth: 2,
    width: 50,
    height: 50,
  },
  c4:{
    borderBottomColor: 'white',
    borderBottomWidth: 2,
    borderRightColor: 'white',
    borderBottomRightRadius:5,
    borderRightWidth: 2,
    width: 50,
    height: 50,
  },
  row:{
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  markerContainer:{
    justifyContent: 'space-between',
  },
});
export default QRSCANNER;


