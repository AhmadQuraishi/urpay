import {useCallback, useEffect, useRef, useState} from 'react';
import {useNavigation} from '@react-navigation/core';
import {useRoute} from '@react-navigation/native';
import RNFS from 'react-native-fs';
import {useDispatch} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import API from 'src/api';

const useController = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const dispatch = useDispatch();

  const [pdfUri, setPdfUri] = useState<string>('');
  const [fileName, setFileName] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [isError, setIsError] = useState<boolean>(false);

  const pathToUnlink = useRef<string>();

  const item = route?.params?.item || {};
  const baseData: string | undefined = item?.baseData;
  const documentName: string = item?.documentName || 'document';

  const writeFile = useCallback(async () => {
    try {
      setLoading(true);
      setIsError(false);

      if (!baseData) {
        throw new Error('No data');
      }

      const path = `${RNFS.CachesDirectoryPath}/${documentName}.pdf`;
      await RNFS.writeFile(path, baseData, 'base64');
      setFileName(documentName);
      setPdfUri(path);
    } catch (e: any) {
      console.error('viewContract writeFile', e);
      setIsError(true);
      dispatch(
        SetToast(
          API.getErrorMessage(e?.errorCode) || 'Something went wrong',
          'danger'
        )
      );
    } finally {
      setLoading(false);
    }
  }, [baseData, documentName, dispatch]);

  useEffect(() => {
    writeFile();
    return () => {
      if (pathToUnlink.current) {
        RNFS.unlink(pathToUnlink.current).catch(() => {});
      }
    };
  }, [writeFile]);

  useEffect(() => {
    pathToUnlink.current = pdfUri;
  }, [pdfUri]);

  const onBackPress = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const onRetry = useCallback(() => {
    writeFile();
  }, [writeFile]);

  return {
    pdfUri,
    fileName,
    loading,
    isError,
    onBackPress,
    onRetry,
    setIsError,
  };
};

export default useController;
