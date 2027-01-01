import React, {useState, useEffect, useRef} from 'react';
import {View} from 'react-native';
import {useNavigation, useRoute} from '@react-navigation/core';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import API from 'src/api';
import {TicketDataPdfViewer} from './components/TicketDataPdfViewer';
import PageContainer from 'src/components/PageContainer';
import {AppHeader} from 'src/components/AppHeaderV2';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import {styles} from './styles';
import RNFS from 'react-native-fs';
import {Platform} from 'react-native';

export const TicketDataViewer = () => {
  const {AppStylesV2} = useTheme();
  const _styles = useStyle(styles);
  const {goBack} = useNavigation();
  const {params} = useRoute();
  const {t} = useTranslation();
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [pdfUri, setPdfUri] = useState('');
  const [fileName, setFileName] = useState('');

  const {ticketId} = params || {};

  useEffect(() => {
    if (ticketId) {
      fetchTicketData();
    } else {
      setIsError(true);
      setLoading(false);
    }
  }, [ticketId]);

  const fetchTicketData = async () => {
    try {
      setLoading(true);
      setIsError(false);

      const response =
        await API.API_Calls.HelpCenterAndSupport.dataAccessTicketResultInquiry({
          ticketId,
        });

      if (response.withError === true) {
        setIsError(true);
        dispatch(
          SetToast(
            API.getErrorMessage(response?.header?.status?.description),
            'danger'
          )
        );
      } else {
        await createFileFromResponse(response);
      }
    } catch (error) {
      console.error('Error fetching ticket data:', error);
      setIsError(true);
    } finally {
      setLoading(false);
    }
  };

  const createFileFromResponse = async (response) => {
    try {
      // Extract file data from API response
      const base64Report = response.body?.body?.report || response.body?.report;
      const fileExtension = 'pdf';

      // Create a temporary file name
      const tempFileName = `ticket-data-${ticketId}-${Date.now()}.${fileExtension}`;
      setFileName(tempFileName);

      // Create file from the response data
      const tempPath = `${RNFS.CachesDirectoryPath}/${tempFileName}`;

      if (!base64Report) throw new Error('Missing report data');
      const base64Data = base64Report.startsWith('data:')
        ? base64Report.split(',')[1]
        : base64Report;
      await RNFS.writeFile(tempPath, base64Data, 'base64');

      setPdfUri(Platform.OS === 'android' ? tempPath : `file://${tempPath}`);
    } catch (error) {
      console.error('Error creating file from response:', error);
      setIsError(true);
    }
  };

  const handleDownloadSuccess = () => {
    dispatch(SetToast(t('General.DownloadSuccess'), 'success'));
  };

  const handlePressRetry = () => {
    fetchTicketData();
  };

  return (
    <PageContainer
      style={_styles.container}
      withPadding={false}
      bgColor={AppStylesV2.background_default}>
      <AppHeader
        leftIcon={{icon: 'ArrowLeft', action: goBack}}
        type="DEFAULT"
      />

      <View style={_styles.content}>
        <TicketDataPdfViewer
          loading={loading}
          isError={isError}
          pdfUri={pdfUri}
          fileName={fileName}
          onDownloadSuccess={handleDownloadSuccess}
          onPressRetry={handlePressRetry}
        />
      </View>
    </PageContainer>
  );
};

export default TicketDataViewer;
