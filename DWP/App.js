/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 * @flow strict-local
 */
import 'react-native-gesture-handler';
import React from 'react';
import {
  SafeAreaView,
  StyleSheet,
  ScrollView,
  View,
  Text,
  StatusBar,
} from 'react-native';
import {MoreNav} from './container/moreNav/moreNav'
import {createStackNavigator} from '@react-navigation/stack';
import {NavigationContainer} from '@react-navigation/native';
import Navigation from './module/components/Navigation/index';
import TabNav from './container/tabNav/tabNav'
import Icon from './module/components/Icons'
import RText from './module/components/Typogrphy/RText'
const Stack = createStackNavigator();

const Dashboard =() => {
  return (
    <View>
      <RText text='text'/>
      <Icon name='back' fill={'black'} height={20} width={20}/>
    </View>
  )
}

const App = () => {
  return (
    <>
      <NavigationContainer>
    <Stack.Navigator>
        <Stack.Screen name="mainPage">
{props=><Navigation {...props} RouteList={[{name:'Dashboard',component:Dashboard,iconName:'dashboard2',label:'Dashboard'},
{name:'More' ,component:MoreNav,iconName:'more',label:'More'}]} 
isNative={false}  NavigationType={'tab'} TabContent={TabNav}
></Navigation> }
  </Stack.Screen>
  
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
};



export default App;
