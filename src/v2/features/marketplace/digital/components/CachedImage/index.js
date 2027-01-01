// @flow

import React, {useState, useEffect} from 'react';
import {View, Image} from 'react-native';
import FastImage from 'react-native-fast-image';
import {SvgXml} from 'react-native-svg';

const CachedImage = ({uri, width, height, style}) => {
  const [svgContent, setSvgContent] = useState(null);
  const isRemoteUri = typeof uri === 'string';
  const isSvg = isRemoteUri && uri.toLowerCase().includes('.svg');

  useEffect(() => {
    if (isSvg) {
      fetch(uri)
        .then((response) => response.text())
        .then((text) => setSvgContent(text))
        .catch((error) => console.error('Error fetching SVG:', error));
    }
  }, [uri, isSvg]);

  if (isSvg) {
    return (
      <View
        
        style={[{width, height}, style]}>
        {svgContent ? (
          <SvgXml
            
            xml={svgContent}
            width="100%"
            height="100%"
          />
        ) : null}
      </View>
    );
  }

  if (isRemoteUri) {
    return (
      <View
        
        style={[{width, height}, style]}>
        <FastImage
          
          style={{width: '100%', height: '100%'}}
          source={{uri, priority: FastImage.priority.normal}}
          resizeMode={FastImage.resizeMode.contain}
        />
      </View>
    );
  }

  // Handle local image imports
  return (
    <View
      
      style={[{width, height}, style]}>
      <Image
        
        style={{width: '100%', height: '100%'}}
        source={uri}
        resizeMode="contain"
      />
    </View>
  );
};

export default CachedImage;
