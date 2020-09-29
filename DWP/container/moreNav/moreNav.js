import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from 'react-native';
import {DrawerContentScrollView, DrawerItem} from '@react-navigation/drawer';
import Icon from '../../module/components/Icons';
import {tabNavFunction} from './config/index'
export const MoreNav = (props) => {
    const {navigation} = props
    const [state,setDrawer] = React.useState({Beneficiary:false,Accounts:false})
     const setState = (name) => {
       setDrawer({...state,[name]:!state[name]})
     }

  return (
    <View style={{flex: 1}}>
      <StatusBar backgroundColor={'white'} barStyle={'dark-content'} />
      <View style={style.head}>
        <Text style={{textAlign: 'center', fontSize: 26}}>More</Text>
      </View>
      <DrawerContentScrollView contentContainerStyle={{flex: 1}} {...props}>
        <View style={style.drawerContent}>
        {tabNavFunction(state,setState,navigation).map((item,index) => {  return(
    <View key={index} style={style.DrawerSection}>
    <TouchableOpacity onPress={item.setFunction} style={style.mainTitleWrapper1}> 
    <View style={style.iconAndLabel}>
    <Icon fill={'#000'} width={25} height={25} name={item.iconName} />
    <Text style={{color:'#000',marginLeft:30}}>{item.label}</Text>
    </View>
    {item.rightArrow&&
    <Icon fill={'gray'} width={15} height={15} style={style.arrowIcon} name={item.state?'down_arrow':'next'} />}
    </TouchableOpacity>
    {item.sub ?
    item.state&&<View style={style.collapse}>
    {
        item.sub.map((item,index) => {  return<DrawerItem 
            key={index}
            style={style.innerContent}
            labelStyle={{color:'#000'}}
                    label={item.sublabel}
                    onPress={() => {props.navigation.navigate(item.subNav)}}
                />
    })}
    
      </View>
      : null
}
      </View>
)

})} 
          <View style={style.bottomDrawerSection}>
            <View style={style.lang}>
              <DrawerItem
                icon={() => (
                  <Icon
                    fill={'#000'}
                    width={30}
                    height={30}
                    name={'language'}
                  />
                )}
                label="Language"
                style={style.singleItem}
                labelStyle={{color: '#000'}}
                onPress={() => {
                  console.log('lang');
                }}
              />
              <Text>English</Text>
            </View>

            <DrawerItem
              icon={() => (
                <Icon fill={'#000'} width={30} height={30} name={'signout'} />
              )}
              label="Sign Out"
              style={style.singleItem}
              labelStyle={{color: '#000'}}
              onPress={() => {
                props.navigation.navigate('SignOut');
              }}
            />
          </View>
        </View>
      </DrawerContentScrollView>
    </View>
  );
};

const style = StyleSheet.create({
    mainTitleWrapper1:{
        height: 50,
          flexDirection:'row',
          alignItems:'center',
          justifyContent:'space-between',
          paddingLeft:20,
      },
      iconAndLabel:{
        flexDirection:'row',
          alignItems:'center',
          flex:1,
          justifyContent:'flex-start',
      },
  collapse: {
    backgroundColor: 'gray',
  },
  singleItem: {
    justifyContent: 'center',
  },

  DrawerSection: {
    borderBottomColor: '#f4f4f4',
    borderBottomWidth: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
  },
  bottomDrawerSection: {
    paddingTop: 10,
    borderBottomColor: '#f4f4f4',
    borderBottomWidth: 1,
    backgroundColor: 'gray',
    flex: 1,
  },

  arrowIcon: {
    marginRight: 15,
  },
  mainTitleWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  lang: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginRight: '10%',
    height: 40,
  },
  innerContent:{
    height: 30,
    marginLeft: '28%',
    justifyContent: 'center',
    },
});
