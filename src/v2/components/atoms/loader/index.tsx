import React, { useEffect, useMemo } from 'react';
import {LOADER_SIZE_LARGE, LOADER_SIZE_MEDIUM, LOADER_SIZE_SMALL} from './constants';
import {Keyboard, StyleProp, ViewStyle} from 'react-native';
import Lottie from '../media/lottie';
import { useStyle } from 'src/Theme/useStyle';
import styles from './styles';

type LoaderSize = typeof LOADER_SIZE_SMALL | typeof LOADER_SIZE_MEDIUM | typeof LOADER_SIZE_LARGE;
interface ILoaderProps {
  size?: LoaderSize;
  style?: StyleProp<ViewStyle>;
}

const Loader: React.FC<ILoaderProps> = ({size = 'small', style}) => {
  const viewStyle = useStyle(styles)

  useEffect(()=>{
    Keyboard.dismiss()
  },[])

 const combinedStyle =  useMemo(() => {
    return [viewStyle[size], style];
  }
  , [size, style]); 

  return (
    <Lottie name='UrpayLoading' style={combinedStyle}/>
  );
};

export default React.memo(Loader);
