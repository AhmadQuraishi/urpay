import { launchImageLibrary } from 'react-native-image-picker';
import { encodeToBase64 } from './encodeToBase64';

export const chooseImage = async (): Promise<
  null | 'FILE_SIZE_EXCEEDED' | Record<string, number | string>
> => {
  try {
    // 1. Use launchImageLibrary instead of ImagePicker.openPicker
    // This opens the SYSTEM picker which requires NO permissions
    const result = await launchImageLibrary({
      mediaType: 'photo',
      includeBase64: false, // Better to handle encoding separately as you do
      selectionLimit: 1,
    });

    if (result.didCancel || !result.assets || result.assets.length === 0) {
      return null;
    }

    const image = result.assets[0];

    // 2. Check File Size (result.assets[0].fileSize is in bytes)
    if (image.fileSize && image.fileSize > 5e6) {
      return 'FILE_SIZE_EXCEEDED';
    }

    // 3. Encode to Base64
    // Note: You may need to adjust your encodeToBase64 helper 
    // to accept the new image object structure
    const encodedImage = await encodeToBase64({
        path: image.uri,
        mime: image.type,
        ...image
    });

    return encodedImage || null;

  } catch (err) {
    console.error('Picker Error: ', err);
    return null;
  }
};