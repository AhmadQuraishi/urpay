//@flow
import React from 'react';
import {StyleSheet, View} from 'react-native';
import CachedImage from 'src/v2/features/marketplace/digital/components/CachedImage';
//checking pret
type CardFrontProps = {
  imageUrl: string,
  onPress: () => void,
  width: number,
  height: number,
};

export const CardFront = ({
  imageUrl,
  onPress,
  width,
  height,
}: CardFrontProps) => {
  return (
    <View
      
      style={[styles.container, {paddingTop: 4}]}>
      <CachedImage
        uri={imageUrl}
        width={width}
        height={height}
        style={styles.image}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: '100%',
    borderRadius: 20,
    overflow: 'hidden',
  },
  image: {
    borderRadius: 20,
  },
});
