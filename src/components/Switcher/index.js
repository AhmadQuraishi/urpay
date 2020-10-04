// @flow
import React,{useEffect} from 'react';
import {Switch}from 'react-native'


 type props={
   style?:object,
   value:Boolean,
   upperFunction:()=>void
 }


const Switcher = (props) => {
const {upperFunction,style,value} = props
useEffect(()=>{},[value])

 
return (
<Switch 
style={[style]}
trackColor={{ false: "#767577", true: "#81b0ff" }}
thumbColor={"#f4f3f4"}
ios_backgroundColor="#3e3e3e"
onValueChange={()=> upperFunction(!value)}
value={value}
/>)
}
Switcher.defaultProps = {
   style:{},
   value:false,
   upperFunction:(value)=>console.log(value)
};
 
export default Switcher;