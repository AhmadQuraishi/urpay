//@flow

import {encodeToBase64} from './encodeToBase64';

import DocumentPicker from 'react-native-document-picker';

export const chooseFile = async (): Promise<
  null | 'FILE_SIZE_EXCEEDED' | Record<string, number | string>,
> => {
  try {
    const file = await DocumentPicker.pickSingle({
      type: [DocumentPicker.types.pdf, DocumentPicker.types.images],
    });

    if (file.size > 5e6) {
      return 'FILE_SIZE_EXCEEDED';
    } else {
      const data = {
        type: file.type,
        mime: file.type,
        uri: file.uri,
        path: file.uri,
        size: file.size,
        filename: file.name,
      };
      const encodedFile = await encodeToBase64(data);
      if (!encodedFile) {
        return null;
      }
      return encodedFile;
    }
  } catch (err) {
    console.error(err);
    return null;
  }
};
