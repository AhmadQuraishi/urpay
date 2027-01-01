import React from 'react';
import {StyleSheet} from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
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
    <TouchableOpacity
      
      onPress={onPress}
      style={styles.container}
    >
      <CachedImage
        uri={imageUrl}
        width={width}
        height={height}
        style={styles.image}
      />
    </TouchableOpacity>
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
