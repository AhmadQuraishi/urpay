// @flow
import React from 'react';
import SvgIcon from 'react-native-svg-icon';
import svgs from '../../assets/icons/collection';


 type props={
    defaultViewBox?: string,
    fill: string,
    fillRule?: string,
    height: number|string,
    name: string,
    stroke?: string,
    strokeWidth?: number| string,
    style?: array| object,
    svgs: object,
    width: number|string,
    viewBox?: string,
 }


const Icon = (props) => <SvgIcon {...props} svgs={svgs} />;

 
export default Icon;