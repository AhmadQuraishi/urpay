
import getTestId from 'urpay/utils/getTestId';
import {ImageBackground} from 'react-native';
import React, {useEffect, useState} from 'react';

const AsyncImageBackgorund = (props: {
  asyncFunction: Function,
  style: any,
  children: any,
}) => {
  const {asyncFunction, style, source, rest} = props;
  const [result, setResult] = useState();

  useEffect(() => {
    if (props.asyncFunction) {
      props.asyncFunction().then(setResult);
    }
  }, [props.asyncFunction]);

  return (
    <ImageBackground
{...getTestId('ImageBackground.1dc20970-8c4d-4a16-9661-ffbbd70c0b98')}
 {...rest} style={props.style} source={{uri: result}}>
      {props.children}
    </ImageBackground>
  );
};

export default AsyncImageBackgorund;
