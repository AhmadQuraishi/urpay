// @flow
import * as React from 'react';
import {Image} from 'react-native';
import Env from 'urpay/env';
import Images from 'src/components/images';

export const Avatar_Img = (props): * => {
  const [avatarError, setAvatarError] = React.useState(false);
  if (props.isLocalImg) {
    return (
      <Images
        name={props.name ?? 'defaultImgOption2'}
        height={props.size}
        width={props.size}
        style={{borderRadius: props.size}}
      />
    );
  }
  const headers = {
    'X-IBM-Client-Id': '',
    // Env.XIBMCLIENT_ID,
  };
  return !avatarError && props.name ? (
    <Image
      source={{
        uri: props.name,
        headers: {
          ...(props.imageHeaders
            ? {'X-IBM-Client-Id': headers['X-IBM-Client-Id']}
            : {}),
        },
      }}
      onError={() => {
        if (props.handleError) {
          setAvatarError(true);
        }
      }}
      style={{width: '100%', height: '100%', borderRadius: props.size}}
      resizeMode={props.imgResizeMode}
    />
  ) : (
    <Images
      name={'defaultImgOption2'}
      height={props.size}
      width={props.size}
      style={{borderRadius: props.size}}
    />
  );
};
