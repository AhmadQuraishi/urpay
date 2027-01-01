import { useCallback, useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { SetToast } from 'src/redux/redux.actions';
import { Util } from 'src/util';
import { BottomSheetRef } from 'src/v2/components/organisms/bottomSheet';
import { ICellViewProps } from 'src/v2/components/molecules/cellView';
import { LabelTranslationType } from 'src/v2/components/atoms/text';
import {
  exportPersonalDataStatement,
  generatePersonalDataStatement,
  removePersonalDataStatement,
} from '../api/personalDataStatement';
import { dateFormatter } from 'src/util/dateUtil.ts';
import moment from 'moment/moment';

const usePersonalDataDownload = (
  personalInformation: ICellViewProps[],
  financialInformation: ICellViewProps[]
) => {
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();
  const previewRef = useRef<BottomSheetRef>(null);
  const busy = useRef(false);
  const mounted = useRef(true);
  const pendingExport = useRef<Promise<void>>(Promise.resolve());
  const [pdf, setPdf] = useState('');
  const [generating, setGenerating] = useState(false);
  const [exporting, setExporting] = useState(false);

  const showError = useCallback(() => {
    dispatch(
      SetToast(
        t('neopProfile.DataStatement.Error', {
          defaultValue: t('general.messages.generalError'),
        }),
        'danger'
      )
    );
  }, [dispatch, t]);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  useEffect(() => {
    if (pdf) {
      previewRef.current?.open();
      return () => {
        pendingExport.current
          .then(() => removePersonalDataStatement(pdf))
          .catch(() => {
            Util.Functions.Logging('PERSONAL_DATA_PDF_CLEANUP_FAILED', 'error');
          });
      };
    }
  }, [pdf]);

  const resolveLabel = useCallback(
    (label?: LabelTranslationType): string => {
      if (!label) {
        return t('neopProfile.DataInfo.NotAvailable');
      }
      return typeof label === 'string'
        ? label
        : t(label.key, label.interpolationMap);
    },
    [t]
  );

  const handleDownload = useCallback(async () => {
    if (busy.current) {
      return;
    }
    busy.current = true;
    setGenerating(true);
    try {
      const language = i18n.resolvedLanguage || i18n.language;
      const result = await generatePersonalDataStatement(
        {
          language,
          rtl: i18n.dir(language) === 'rtl',
          title: t('neopProfile.DataInfo.Header'),
          issued: `${t('neopProfile.DataState.Hint1')} ${dateFormatter(
            new Date(),
            false,
            'DD/MM/YYYY'
          )}`,
          disclaimer: t('neopProfile.DataState.Hint'),
          rightsReserved: t('neopProfile.DataState.Hint3'),
          sections: [
            {
              title: t('neopProfile.DataInfo.Section1'),
              rows: personalInformation.map((row) => ({
                label: resolveLabel(row.title),
                value: resolveLabel(row.subtitle),
              })),
            },
            {
              title: t('neopProfile.DataInfo.Section2'),
              rows: financialInformation.map((row) => ({
                label: resolveLabel(row.title),
                value: resolveLabel(row.subtitle),
              })),
            },
          ],
        }
      );
      if (mounted.current) {
        setPdf(result);
      } else {
        await removePersonalDataStatement(result);
      }
    } catch {
      Util.Functions.Logging('PERSONAL_DATA_PDF_GENERATION_FAILED', 'error');
      if (mounted.current) {
        showError();
      }
    } finally {
      busy.current = false;
      if (mounted.current) {
        setGenerating(false);
      }
    }
  }, [
    personalInformation,
    financialInformation,
    resolveLabel,
    t,
    i18n,
    showError,
  ]);

  const closePreview = useCallback(() => {
    previewRef.current?.close();
  }, []);

  const clearPreview = useCallback(() => {
    setPdf('');
  }, []);

  const handleExport = useCallback(async () => {
    if (busy.current) {
      return;
    }
    if (!pdf) {
      showError();
      return;
    }
    busy.current = true;
    setExporting(true);
    pendingExport.current = (async () => {
      try {
        await exportPersonalDataStatement(pdf);
      } catch {
        Util.Functions.Logging('PERSONAL_DATA_PDF_EXPORT_FAILED', 'error');
        if (mounted.current) {
          showError();
        }
      } finally {
        busy.current = false;
        if (mounted.current) {
          setExporting(false);
        }
      }
    })();
    await pendingExport.current;
  }, [pdf, showError]);

  const handlePreviewError = useCallback(() => {
    closePreview();
    clearPreview();
    showError();
  }, [closePreview, clearPreview, showError]);

  return {
    pdf,
    previewRef,
    generating,
    exporting,
    handleDownload,
    handleExport,
    closePreview,
    clearPreview,
    handlePreviewError,
  };
};

export default usePersonalDataDownload;
