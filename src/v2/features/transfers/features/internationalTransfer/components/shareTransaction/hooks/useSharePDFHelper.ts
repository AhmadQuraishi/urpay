/**
 * Hook for handling PDF sharing functionality
 */

import {useCallback} from 'react';
import API from 'src/api';
import RNFS from 'react-native-fs';
import {Util} from 'src/util';
import {SetToast} from 'src/redux/redux.actions';
import {useDispatch} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {Platform} from 'react-native';
import {ITransactionDetails} from 'src/v2/features/transfers/business/types';
import {IPdfShareData} from '../../../utils/transferUtils';
import {isMusanedTransaction} from '../../../utils/shareTransactionUtils';

/**
 * PDF API response type
 */
type PDFResponse = {
  withError: boolean;
  errorCode?: string;
  body?: {receipt: string};
};

/**
 * Generate PDF file path
 */
const generatePDFPath = (): string => {
  const pdfFileName = new Date().getTime();
  const path = `${RNFS.CachesDirectoryPath}/${pdfFileName}.pdf`;
  return Platform.select({ios: path, android: `file://${path}`}) || path;
};

/**
 * Write PDF file to filesystem
 */
const writePDFFile = async (pdfContent: string): Promise<string> => {
  const path = generatePDFPath();
  await RNFS.writeFile(path, pdfContent, 'base64');
  return path;
};

/**
 * Handle PDF generation for Musaned transactions
 */
const generateMusanedPDF = async (
  urpayReference: string | undefined
): Promise<PDFResponse> => {
  if (!urpayReference) {
    return {withError: true, errorCode: 'MISSING_REFERENCE'};
  }
  return await API.API_Calls.Musand.getMusanedTransactionPDF(urpayReference);
};

/**
 * Handle PDF generation for international transfers
 */
const generateInternationalPDF = async (
  transactionDetails: ITransactionDetails,
  pdfShareData?: IPdfShareData,
  walletNumber?: string
): Promise<PDFResponse> => {
  // Use pdfShareData if available (new revamp API)
  if (pdfShareData) {
    return await API.API_Calls.Transfers.generatePDFRevamp(pdfShareData);
  }

  // Fallback to legacy API
  if (!transactionDetails.urpayReference) {
    return {withError: true, errorCode: 'MISSING_REFERENCE'};
  }

  if (!walletNumber) {
    return {withError: true, errorCode: 'MISSING_WALLET_NUMBER'};
  }

  return await API.API_Calls.Transfers.generatePDF({
    walletNumber,
    trxRefNum: transactionDetails.urpayReference,
  });
};

/**
 * Share PDF file
 */
const sharePDFFile = async (
  pdfPath: string,
  shareLabel: string
): Promise<void> => {
  Util.Functions.ShareImage(shareLabel, pdfPath);
};

/**
 * Handle PDF generation errors
 */
const handlePDFError = (
  errorCode: string | undefined,
  dispatch: ReturnType<typeof useDispatch>
): void => {
  const errorMessage = API.getErrorMessage(errorCode);
  dispatch(SetToast(errorMessage, 'danger'));
};

export const useSharePDFHelper = (
  transactionDetails: ITransactionDetails,
  pdfShareData?: IPdfShareData,
  walletNumber?: string
) => {
  const dispatch = useDispatch();
  const {t} = useTranslation();

  return useCallback(async () => {
    try {
      const isMusaned = isMusanedTransaction(transactionDetails);
      const response = isMusaned
        ? await generateMusanedPDF(transactionDetails.urpayReference)
        : await generateInternationalPDF(
            transactionDetails,
            pdfShareData,
            walletNumber
          );

      if (!response.withError && response.body?.receipt) {
        const pdfPath = await writePDFFile(response.body.receipt);
        await sharePDFFile(pdfPath, t('ShareAsPDF.Button'));
        return;
      }

      handlePDFError(response.errorCode, dispatch);
    } catch (e: unknown) {
      const error = e as {errorCode?: string};
      handlePDFError(error.errorCode, dispatch);
    }
  }, [transactionDetails, pdfShareData, walletNumber, dispatch, t]);
};
