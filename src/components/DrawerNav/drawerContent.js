import React from 'react';
import {
    View,
    Text,
    Image,
    TouchableOpacity,
    StyleSheet,
    TouchableHighlight,
} from 'react-native';
import {DrawerContentScrollView, DrawerItem} from '@react-navigation/drawer';
import Icon from '../Icons';
import {drawerFunction, botttomDrawerFunction} from './DrawerNavConfig';
import {AppStyles} from '../../App.style';
import App from '../../../App';
import {Util} from "../../util";

export const DrawerContent = (props) => {
    const {navigation} = props;
    const [state, setDrawer] = React.useState({
        Beneficiary: false,
        Accounts: false,
    });
    const setState = (name) => {
        setDrawer({...state, [name]: !state[name]});
    };
    return (
        <View style={{flex: 1}}>
            <View style={style.userInfoSection}>
                <Image
                    style={style.profileImg}
                    source={{
                        uri:
                            'https://images.unsplash.com/photo-1601393961815-17bad25fb4ea?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=1101&q=80',
                    }}
                />
            </View>
            <View style={{paddingBottom: 1}}>
                {
                    drawerFunction(navigation).map((item, index) => {
                    return (
                        // <View key={index} style={style.DrawerSection}>
                        //                                  <TouchableHighlight underlayColor={AppStyles.button_primary} onPress={item.setFunction} style={style.mainTitleWrapper1}>
                        //                                     <View style={style.iconAndLabel}>
                        //                                     <Icon name={'Profile'} width={20} height={20} fill={'red'}/>
                        //                                     <Text style={{color: '#000', marginLeft: 30}}>{item.label}</Text>
                        //                                     </View>
                        //                                  </TouchableHighlight>
                        //                              </View>
                        <DrawerItem
                            icon={() => (
                                <Icon
                                    fill={'#1838B6'}
                                    width={20}
                                    height={20}
                                    name={'Profile'}
                                />
                            )}
                            label={item.label}
                            onPress={item.setFunction}
                            activeBackgroundColor={AppStyles.button_primary}
                            inactiveBackgroundColor={'#fff'}
                            activeTintColor={'#fff'}
                            inactiveTintColor={'#000'}
                            style={{
                                justifyContent: 'center',
                            }}
                            labelStyle={{fontSize: Util.FontSize(10),fontWeight:"300"}}
                        />
                    );
                })}
            </View>
            <View style={style.bottomDrawerSection}>
                {botttomDrawerFunction(navigation).map((item, index) => {
                    return (
                        <TouchableOpacity
                            onPress={item.setFunction}
                            style={style.mainTitleWrapper}>
                            <View style={style.iconAndLabel}>
                                <Icon
                                    name={'Profile'}
                                    width={20}
                                    height={20}
                                    fill={'#1838B6'}
                                />
                                <Text style={{color: '#000', marginLeft: 30, fontSize: Util.FontSize(10)}}>
                                    {item.label}
                                </Text>
                            </View>
                            <Text
                                style={{
                                    color: AppStyles.font_colored,
                                    marginRight: 30,
                                    fontSize: Util.FontSize(10),
                                }}>
                                {item.leftText ? 'English' : ''}
                            </Text>
                        </TouchableOpacity>
                    );
                })}
            </View>
        </View>
    );
};

const style = StyleSheet.create({
    drawerContent: {
        flex: 1,
    },
    userInfoSection: {
        backgroundColor: AppStyles.header_bg_color_1,
        height: 80,
        justifyContent: 'center',
    },
    profileImg: {
        width: '100%',
        height: 80,
    },

    DrawerSection: {
        backgroundColor: '#fff',
        justifyContent: 'center',
    },
    bottomDrawerSection: {
        paddingTop: 5,
        backgroundColor: '#f4f4f4',
        flex: 1,
    },
    //   mainTitleWrapper1: {
    //     flexDirection: 'row',
    //     alignItems: 'center',
    //     justifyContent: 'space-between',
    //   },
    mainTitleWrapper: {
        height: 40,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingLeft: 20,
        // borderColor:'red',borderWidth:3
    },
    iconAndLabel: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
        justifyContent: 'flex-start',
    },
});
