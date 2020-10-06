import React from 'react';
import { View, Text ,StyleSheet,TouchableOpacity, StatusBar} from 'react-native';
import {DrawerContentScrollView,DrawerItem} from '@react-navigation/drawer';
import Icon from '../../components/Icons';
import {AppStyles} from '../../App.style'
import {createStackNavigator} from "@react-navigation/stack";
import {moreNavFunction} from './config'
import {Util} from '../../util'
import KYC from '../KYC'


export const MoreNav = (props) => {
    const {navigation} = props

const StackNavigation = createStackNavigator();

    return (
        <StackNavigation.Navigator headerMode={'none'}>
            <StackNavigation.Screen name={'MoreTabNav'} component={MoreTabNav}/>
            <StackNavigation.Screen name={'Profile'} component={Profile}/>
            <StackNavigation.Screen name={'KYC'} component={KYC}/>
        </StackNavigation.Navigator>
    )

}

export const MoreTabNav = (props) => {

    const {navigation} = props

    return(
        <View style={style.container}>
            {/* <StatusBar backgroundColor={'white'} barStyle={'light-content'} /> */}
           <View style={style.head}>
                     <Text style={style.headerTxt}>More</Text>
                    </View>
                    {moreNavFunction(navigation).map((item, index) => {
                    return (
                    <TouchableOpacity
                            onPress={item.setFunction}
                            style={style.mainTitleWrapper}>
                            <View style={style.iconAndLabel} key={index}>
                                <Icon
                                    name={item.iconName}
                                    width={25}
                                    height={25}
                                    fill={AppStyles.icon_color_2}
                                />
                                <Text style={{color: '#000', marginLeft:15, fontSize: Util.FontSize(12)}}>
                                    {item.label}
                                </Text>
                            </View>
                            <Text
                                style={{
                                    color: AppStyles.font_colored,
                                    marginRight: 30,
                                    fontSize: Util.FontSize(12),
                                }}>
                                {item.leftText ? 'English' : ''}
                            </Text>
                              </TouchableOpacity>
                                            );
                                        })}
        </View>
    );
}

const style = StyleSheet.create({
    container:{
        backgroundColor:'#fff',
        flex:1
    },
    mainTitleWrapper: {
        height:50,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingLeft: 20,
        
    },
    iconAndLabel: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
        justifyContent: 'flex-start',
        
    },
    head:{
      height: 60,
      justifyContent: 'center',
      textAlign: 'center',
      backgroundColor:AppStyles.header_bg_color_1,
      marginBottom:20
    },
    headerTxt:{
        textAlign:'center',
        fontSize:Util.FontSize(18),
        color:AppStyles.font_white}

})

