//@flow

import {Platform} from 'react-native';
import RNFS from 'react-native-fs';
import uuid from 'react-native-uuid';

export type ImageOrVideo = {
  type?: string,
  mime?: string,
  uri: string,
  path?: string,
  size: number,
  filename?: string,
};

export const encodeToBase64 = async (
  response: ImageOrVideo,
): Promise<null | Record<string, number | string>> => {
  const fileType = response?.type ?? response?.mime;
  const result: Record<string, number | string> = {};
  if (fileType) {
    result.extension = fileType.substr(fileType.indexOf('/') + 1);
    const realURI = Platform.select({
      android: response?.uri ?? response?.path,
      ios: decodeURI(response?.uri ?? response?.path),
    });

    if (realURI) {
      result.path = Array.isArray(uuid.v4()) ? uuid.v4().join() : uuid.v4();
      result.size = response.size;
      result.type = fileType?.split('/')[1].toUpperCase();
      result.Base64Document = await RNFS.readFile(realURI, 'base64');
      result.filename = response.filename?.replace('.HEIC', '.JPG') || '';
      return result;
    } else {
      return null;
    }
  } else {
    return null;
  }
};
