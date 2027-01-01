import {useCallback} from 'react';
import Clipboard from '@react-native-clipboard/clipboard';
import {useDispatch} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {SetToast} from 'src/redux/redux.actions';
import type {ConsentData} from '../consentDetailsBody/types';

export const useController = (data: ConsentData) => {
  const {t} = useTranslation();
  const dispatch = useDispatch();

  const consentId = data?.consentId || '';
  // Clamped: a 9-char id would otherwise call repeat(-1) and throw.
  const maskedConsentId =
    consentId.length > 8
      ? `${consentId.slice(0, 4)}${'*'.repeat(
          Math.max(0, consentId.length - 10)
        )}${consentId.slice(-4)}`
      : consentId;

  const onCopyConsentId = useCallback(() => {
    Clipboard.setString(consentId);
    dispatch(SetToast(t('Digitals.CodeCopied'), 'success'));
  }, [consentId, dispatch, t]);

  return {
    maskedConsentId,
    showCopyButton: !!consentId,
    onCopyConsentId,
  };
};
