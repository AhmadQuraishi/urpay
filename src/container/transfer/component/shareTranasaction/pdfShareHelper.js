import {useCallback} from 'react';
import API from 'src/api';
import RNFS from 'react-native-fs';
import {Util} from 'src/util';
import {SetToast} from 'src/redux/redux.actions';
import {useDispatch} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {Platform} from 'react-native';

export const useSharePDFHelper = (transactionDetails, pdfShareData) => {
  const dispatch = useDispatch();
  const {t} = useTranslation();
  return useCallback(async () => {
    try {
      let response;
      switch (transactionDetails?.transactionRequestType) {
        case Util.Constants.TRANSACTION_REQUEST_TYPES.WORKER_SALARY_TRANSFER:
          response = await API.API_Calls.Musand.getMusanedTransactionPDF(
            transactionDetails.urpayReference
          );
          break;
        default:
          switch (transactionDetails?.source) {
            case 'result':
              response =
                await API.API_Calls.Transfers.generatePDFRevamp(pdfShareData);
              break;
            default:
              response = await API.API_Calls.Transfers.generatePDF({
                trxRefNum: transactionDetails.urpayReference,
              });
              break;
          }
      }

      if (!response.withError) {
        const pdfFileName = new Date().getTime();
        const pdfContent = response.body.receipt;
        let path = `${RNFS.CachesDirectoryPath}/${pdfFileName}.pdf`;
        path = Platform.select({ios: path, android: `file://${path}`});

        await RNFS.writeFile(path, pdfContent, 'base64');

        Util.Functions.ShareImage(t('ShareAsPDF.Button'), path);
        return;
      }
      dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
    }
  }, [transactionDetails]);
};
