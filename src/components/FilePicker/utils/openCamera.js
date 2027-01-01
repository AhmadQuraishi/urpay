import { launchCamera } from 'react-native-image-picker';
import RNFS from 'react-native-fs';

export const openCamera = async (): Promise<
  null | 'FILE_SIZE_EXCEEDED' | Record<string, number | string>
> => {
  try {
    const result = await launchCamera({
      mediaType: 'photo',
      saveToPhotos: false, // CRITICAL: Setting this to true requires storage permissions. Keep it false.
      quality: 0.8,
      includeExtra: true,
    });

    if (result.didCancel || !result.assets || result.assets.length === 0) {
      return null;
    }

    const image = result.assets[0];

    // Check File Size
    if (image.fileSize && image.fileSize > 5e6) {
      return 'FILE_SIZE_EXCEEDED';
    }

    // Read file as Base64 using RNFS
    // image.uri on Android usually starts with 'file://'
    const filePath = image.uri?.replace('file://', '') || '';
    const image64 = await RNFS.readFile(filePath, 'base64');

    return {
      path: image.uri || '',
      size: image.fileSize || 0,
      type: image.type?.split('/')[1].toUpperCase() || 'JPG',
      Base64Document: image64,
      filename: image.fileName || `camera_photo_${Date.now()}.jpg`,
    };

  } catch (err) {
    console.error('Camera Error:', err);
    return null;
  }
};