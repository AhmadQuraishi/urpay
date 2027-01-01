import {useCallback, useEffect, useRef, useState} from 'react';
import {useNavigation} from '@react-navigation/core';
import {useRoute} from '@react-navigation/native';
import {useDispatch} from 'react-redux';
import {useTranslation} from 'react-i18next';
import RNFS from 'react-native-fs';
import API from 'src/api';
import {SetIsTabsShowing, SetToast} from 'src/redux/redux.actions';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

const useController = () => {
  const {i18n} = useTranslation();
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const dispatch = useDispatch();

  const [pdfUri, setPdfUri] = useState('');
  const [fileName, setFileName] = useState('');
  const [loading, setLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  const pathToUnlink = useRef<string>();

  const {transactionId} = route?.params || {};

  // Fetch PDF file on mount
  const onFetchFile = useCallback(async () => {
    try {
      setLoading(true);
      setIsError(false);
      const response = await API.API_Calls.AccountStatement.generateInvoicePDF({
        transactionId: transactionId,
        language: i18n.language === 'ar' ? 'A' : 'E',
      });

      const {pdfContent, fileName: responseName = ''} = response?.body || {};

      if (response.withError === true || !pdfContent) {
        throw response;
      }

      const path = `${RNFS.CachesDirectoryPath}/${responseName}.pdf`;
      await RNFS.writeFile(path, pdfContent, 'base64');

      setFileName(responseName);
      setPdfUri(path);
    } catch (e: any) {
      console.error('generateInvoicePDF', e);
      setIsError(true);
      dispatch(SetToast(API.getErrorMessage(e?.errorCode), 'danger'));
    } finally {
      setLoading(false);
    }
  }, [dispatch, i18n.language, transactionId]);

  useEffect(() => {
    dispatch(SetIsTabsShowing(false));
    onFetchFile();

    return () => {
      if (pathToUnlink.current) {
        RNFS.unlink(pathToUnlink.current);
      }
    };
  }, [dispatch, onFetchFile]);

  useEffect(() => {
    pathToUnlink.current = pdfUri;
  }, [pdfUri]);

  // Navigation handlers
  const onCrossPress = useCallback(() => {
    navigation.navigate(PrivateRoutes.DASHBOARD.DASHBOARD);
  }, [navigation]);

  const onBackPress = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const onRetry = useCallback(() => {
    onFetchFile();
  }, [onFetchFile]);

  return {
    pdfUri,
    fileName,
    loading,
    isError,
    onCrossPress,
    onBackPress,
    onRetry,
    setIsError,
  };
};

export default useController;
