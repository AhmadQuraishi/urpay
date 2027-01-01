//@flow
import { TouchableOpacity } from 'react-native';
import getTestId from 'src/util/getTestId';
import React, { useCallback } from 'react';
import FastImage from 'react-native-fast-image';
import { useFocusEffect } from '@react-navigation/native';
import Const from '../constant';

type Props = {
  adDetails: any,
};
function AdView(props: Props) {
  const { adDetails, bannerAction, logViewEvent, width, height } = props;
  useFocusEffect(
    React.useCallback(() => {
      async function callLogViewEvent() {
        if (!adDetails) {
          return;
        }
        if (logViewEvent) {
          await logViewEvent(adDetails);
        }
      }
      callLogViewEvent();
    }, [])
  );

  const onClick = useCallback(() => {
    bannerAction(adDetails);
  }, [bannerAction, adDetails]);
  if (!adDetails?.img_url) {
    return null;
  }

  return (
    <TouchableOpacity
      {...getTestId('View.dceaa398-d6ae-4995-b509-9dfb27610fef')}
      onPress={onClick}
      activeOpacity={0.9}
      style={{
        paddingHorizontal: 0,
        height: height,
        width: '100%',
        zIndex: 1000000,
      }}
    >
      <FastImage
        {...getTestId('Image.c97b6fb6-67ca-4f50-bc0d-2576948c1edf')}
        resizeMode={'cover'}
        source={{ uri: adDetails.img_url }}
        style={{
          borderRadius: 16,
          alignSelf: 'center',
          width: width,
          height: height,
        }}
      />
    </TouchableOpacity>
  );
}

export default React.memo(AdView);
