//@flow

import type {EmkanDocument} from '../../../../api/emkan.types';
import type {SliderRefProps} from '../../../../container/transactions.list/accountListDetails/index.type';
import type {UploadEmkanDocumentReqType} from '../../api/mutation/uploadEmkanDocument/quryType';
import type {EmkanContext} from '../../types';
import type {Node} from 'react';

import IconsV2 from '../../../../components/IconsV2';
import {FileViewerModal} from '../../components/FileViewerModal';
import {ScrollViewWrapper} from '../../components/ScrollViewWrapper';
import {useApplication} from '../../hooks/useApplication';
import {UploadFileItem} from './UploadFileItem';
import {useRoute} from '@react-navigation/core';

import has from 'lodash/has';
import * as React from 'react';
import {
  Fragment,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {useTranslation} from 'react-i18next';
import {I18nManager, StyleSheet, View} from 'react-native';
import {Gesture} from 'react-native-gesture-handler';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {FilePickerSheet} from 'src/components/FilePicker';
import {Loader} from 'src/components/Loader/Loader.tsx';
import {MultiStepFlowContextV2} from 'src/components/MultiStepFlowV2/multiStepFlowV2';
import {PageSpace} from 'src/components/PageSpace';
import Text from 'src/components/TextV2/TextV2';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

export const RequiredFiles = (): Node => {
  const {t} = useTranslation();
  const {params} = useRoute();
  const {applicationLoading, getRequiredDocuments, uploadEmkanDocument} =
    useApplication();
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);

  const {applicationId} = params || {};
  const {setRequiredFiles, requiredFiles, requestId, files, setFiles} =
    useContext<EmkanContext>(MultiStepFlowContextV2);

  const emkanApplicationId = useMemo(
    () => applicationId || requestId,
    [applicationId, requestId]
  );

  useEffect(() => {
    (async () => {
      if (emkanApplicationId) {
        const filesResponse = await getRequiredDocuments(emkanApplicationId);
        if (filesResponse) {
          setFiles(filesResponse);
        }
      }
    })();
  }, [emkanApplicationId]);

  const [selectedFile, setSelectedFile] = useState<EmkanDocument | null>(null);
  const [filesGroup, setFilesGroup] = useState<
    Record<string, {uri: string, filename: string}>,
  >({});

  const {bottom} = useSafeAreaInsets();
  const pinch = Gesture.Pinch();

  const filePickerRef = useRef<SliderRefProps>(null);
  const imagePreviewRef = useRef<SliderRefProps>(null);

  const openPicker = useCallback(() => filePickerRef.current?.open(), []);
  const closePicker = useCallback(() => filePickerRef.current?.close(), []);
  const openImagePreview = useCallback(
    () => imagePreviewRef.current?.open(),
    []
  );
  const closeImagePreview = useCallback(
    () => imagePreviewRef.current?.close(),
    []
  );

  const handleFilePicker = useCallback(
    async (value: Record<string, number | string>) => {
      if (typeof value.Base64Document === 'string') {
        if (!value?.Base64Document || !selectedFile) {
          return;
        }

        setFilesGroup((prevState) => ({
          ...prevState,
          [selectedFile.docID]: {
            uri: `data:${value.type === 'PDF' ? 'application/pdf' : 'image/jpeg'};base64,${value.Base64Document}`,
            filename: value.filename,
          },
        }));

        const data: UploadEmkanDocumentReqType = {
          applicationId: emkanApplicationId,
          document: String(value.Base64Document),
          fileName: `${emkanApplicationId}-${selectedFile.docID}.${value?.type?.toString().toUpperCase()}`,
          docId: selectedFile?.docID?.toString(),
          fileExtension: (String(value?.type): any),
        };
        const uploadDocResponse = await uploadEmkanDocument(data);
        closePicker();
        if (uploadDocResponse) {
          setFiles((item) => {
            if (!item) {
              return null;
            }
            return {
              documents: item?.documents?.map((document) => ({
                ...document,
                uploaded:
                  selectedFile?.docID === document.docID
                    ? true
                    : document.uploaded,
              })),
            };
          });
        }
      }
    },
    [selectedFile, emkanApplicationId, closePicker]
  );

  const onRetakePhoto = useCallback(() => {
    closeImagePreview();
    setTimeout(() => openPicker(), 700);
  }, [closeImagePreview, openPicker]);

  const handleUploadButtonAction = useCallback(
    (item: EmkanDocument) => {
      setSelectedFile(item);
      openPicker();
    },
    [openPicker]
  );

  const handleEditDocument = useCallback(
    (item: EmkanDocument) => {
      setSelectedFile(item);
      openImagePreview();
    },
    [openImagePreview]
  );

  return (
    <ScrollViewWrapper>
      <Text
        style={styles.listHeaderText}
        size="24"
        weight="bold"
        align="center">
        {t('Emkan.ReqFiles.Description1')}
      </Text>

      {files?.documents.map((item) => {
        return (
          <Fragment key={item.docID}>
            <PageSpace size={14} />
            <UploadFileItem
              icon="Document"
              description={item.docDescription}
              buttonLabel={t('UploadID.Button')}
              buttonAction={() => handleUploadButtonAction(item)}
              filename={
                has(filesGroup, item.docID)
                  ? filesGroup[item.docID].filename
                  : ''
              }
              onPressEdit={() => handleEditDocument(item)}
            />
          </Fragment>
        );
      })}

      <View style={styles.hintContainer}>
        <IconsV2
          name="Warning2"
          width={24}
          height={24}
          fill={AppStylesV2.content_paragraph}
        />
        <Text
          style={styles.hintText}
          size="16"
          weight="regular"
          color={AppStylesV2.content_paragraph}>
          {t('Emkan.ReqFiles.Hint')}
        </Text>
      </View>

      <FilePickerSheet
        ref={filePickerRef}
        onChooseFile={handleFilePicker}
        fileSizeExceedErrorMsg={t('Emkan.Larg.ErrorMsg')}
      />
      <FileViewerModal
        ref={imagePreviewRef}
        uri={
          has(filesGroup, selectedFile?.docID)
            ? filesGroup[selectedFile.docID]?.uri
            : ''
        }
        onRetakePhoto={onRetakePhoto}
      />
      <Loader visible={applicationLoading} />
    </ScrollViewWrapper>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    hintText: {maxWidth: '90%'},
    hintContainer: {flexDirection: 'row', gap: 6},
    listStyle: {backgroundColor: 'transparent'},
    listHeaderText: {marginBottom: 20},
    itemContainer: {
      backgroundColor: AppStylesV2.light,
      borderRadius: 10,
      marginTop: AppStylesV2.page_padding,
      paddingHorizontal: AppStylesV2.page_padding,
    },
    inputTextFieldStyle: {
      marginLeft: I18nManager.isRTL ? 4 : 0,
      marginRight: I18nManager.isRTL ? 0 : 4,
      marginTop: 16,
    },
    container: {
      paddingTop: AppStylesV2.page_padding,
    },
  });
