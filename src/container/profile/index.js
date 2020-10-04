import React, {useState} from 'react';
import {
  Text,
  View,
  Image,
  StatusBar,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import Title from '../../components/Typogrphy/Title';
import Icon from '../../components/Icons';
import Switcher from '../../components/Switcher';
import {AppStyles} from '../../App.style';

const Profile = (props) => {
  const {navigation} = props;

  const [location, setLocation] = useState(false);
  const [notifications, setNotification] = useState(false);

  const ConfigProfile = [
    {
      label: 'Personal Information',
      icon: 'Profile',
      action: () => console.log('clicked'),
    },
    {
      label: 'My Pefrences',
      icon: 'Profile',
      action: () => console.log('clicked'),
    },
  ];

  const configPrivacy = [
    {
      label: 'Location',
      icon: 'Profile',
      action:(value) => setLocation(value),
      value:location,
    },
    {
      label: 'Notification',
      icon: 'Profile',
      action:(value) => setNotification(value),
      value:notifications,
    },
  ];

  const configSecurity = [
    {
      label: 'Fingerprint Authentication',
      subText: null,
      icon: 'Profile',
      action: () => console.log('clicked'),
    },
    {
      label: 'QR Payment',
      subText: 'Enable before login',
      icon: 'Profile',
      action: () => console.log('clicked'),
    },
    {
      label: 'NFC Payments',
      subText: 'Enable before login',
      icon: 'Profile',
      action: () => console.log('clicked'),
    },
  ];
  return (
    <View style={{backgroundColor:AppStyles.header_bg_color_1,flex:1}}>
      <StatusBar
        backgroundColor={AppStyles.bg_color_2}
        barStyle={'light-content'}
      />
      <View
        style={{
          height: 60,
          backgroundColor:AppStyles.header_bg_color_1,
          flexDirection: 'row',
          alignItems: 'center',
          paddingHorizontal: 15,
        }}>
        <Icon
          name="Back"
          width={30}
          height={20}
          fill={AppStyles.icon_color_1}></Icon>
        <Text
          style={{color:AppStyles.font_white, fontSize:16, marginLeft:10}}>
          Profile
        </Text>
      </View>

      <View style={style.header}>
        <Image
          source={{
            uri:
              'https://icon-library.com/images/anonymous-avatar-icon/anonymous-avatar-icon-25.jpg',
          }}
          style={[style.imgstyle]}
        />
        <Title
          style={{color: AppStyles.font_white, marginTop: 10}}
          text={'Ali Bashiti'}
        />
        <View style={{position:'absolute',right:22,top:88}}>
       <Icon
          name="Profile"
          fill={AppStyles.icon_color_1}
          height={30}
          width={30}
          ></Icon>
      </View>
      </View>
      <View style={style.main}>
        <View style={{marginTop: 20}}>
          <Text style={{color: AppStyles.font_light}}>PROFILE</Text>
          {ConfigProfile.map((data,index) => {
            return (
              <View key={index} style={style.row}>
                <Icon
                  style={{marginRight:20}}
                  name={data.icon}
                  width={20}
                  height={20}
                  fill={AppStyles.icon_color_2}
                />
                <TouchableOpacity
                  style={[style.txtContianer]}
                  onPress={data.action}>
                  <Text style={{marginBottom:10}}>{data.label}</Text>
                  <View style={{marginRight:35}}>
                  <Icon
                    name={'Back'}
                    width={15}
                    height={15}
                    fill={AppStyles.icon_color_3}
                  />
                  </View>
                </TouchableOpacity>
              </View>
            );
          })}
        </View>

        <View style={{marginVertical: 10}}>
          <Text style={{color: AppStyles.font_light}}>PRIVACY</Text>
          {configPrivacy.map((data,index) => {
            return (
              <View key={index} style={style.row}>
                <Icon
                  name={data.icon}
                  width={20}
                  height={20}
                  fill={AppStyles.icon_color_2}
                />
                <View style={style.txtContianer}>
                  <Text style={{marginBottom:10}}>{data.label}</Text>
                  <Switcher
                  value={data.value}
                    upperFunction={data.action}
                    style={{marginRight: 25}}
                  />
                </View>
              </View>
            );
          })}
        </View>

        <View style={{marginVertical: 10}}>
          <Text style={{color: AppStyles.font_light}}>SECURITY</Text>
          {configSecurity.map((data,index) => {
            return (
              <View key={index} style={style.row}>
                <Icon
                  style={{marginRight: 10}}
                  name={data.icon}
                  width={20}
                  height={20}
                  fill={AppStyles.icon_color_2}
                />
                <View style={style.txtContianer}>
                  <View style={{marginBottom:10}}>
                    <Text>{data.label}</Text>
                    {data.subText&&<Text style={{fontSize: 12, color:AppStyles.icon_color_3}}>
                      {data.subText}
                    </Text>}
                  </View>
                  <Switcher 
                  upperFunction={data.action}
                  style={{marginRight: 25}} />
                </View>
              </View>
            );
          })}
        </View>
      </View>
    </View>
  );
};

const style = StyleSheet.create({
  header: {
    alignItems: 'center',
    minHeight: '20%',
    backgroundColor: AppStyles.header_bg_color_1,
  },
  row: {
    flexDirection: 'row',
    height: 60,
    alignItems: 'center',
  },
  imgstyle: {
    borderRadius: 40,
    width: 80,
    height: 80,
  },
  main: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingLeft: 25,
    backgroundColor: '#fff',
    flex:1
  },
  txtContianer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flex: 1,
    borderBottomColor:'gray',
    borderBottomWidth: 0.5,
    height:40,
    marginLeft:10
  },
});
export default Profile;
