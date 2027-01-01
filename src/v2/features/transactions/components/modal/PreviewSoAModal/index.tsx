import React, {
  useRef,
  useImperativeHandle,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { BackHandler } from 'react-native';
import Share from 'react-native-share';
import Pdf from 'react-native-pdf';
import RNFS from 'react-native-fs';
import { useStyle } from 'src/Theme/useStyle';
import BottomSheet, {
  BottomSheetRef,
} from 'src/v2/components/organisms/bottomSheet';
import View from 'src/v2/components/atoms/view';
import Text, { LabelTranslationType } from 'src/v2/components/atoms/text';
import Icon from 'src/v2/components/atoms/media/icon';
import { Util } from 'src/util';
import styles from './style';
import ButtonBase from 'src/v2/components/atoms/base/buttonBase';

interface PreviewSoAModalOptions {
  headerTitle?: LabelTranslationType;
  onClose?: () => void;
  footerComponent?: React.ReactNode;
  withHeader?: boolean;
  panGestureEnabled?: boolean;
  headerComponent?: React.ReactNode;
  cache?: boolean;
  withDragHandle?: boolean;
  onError?: () => void;
}
type IPreviewSoAModalProps = PreviewSoAModalOptions &
  ({ link: string; sourceUri?: never } | { sourceUri: string; link?: never });

export const PreviewSoAModal = React.forwardRef<
  BottomSheetRef,
  IPreviewSoAModalProps
>(
  (
    {
      link,
      sourceUri,
      footerComponent,
      withDragHandle = true,
      headerTitle,
      onClose,
      withHeader = true,
      panGestureEnabled = false,
      headerComponent,
      cache = true,
      onError,
    },
    ref
  ) => {
    const modalRef = useRef<BottomSheetRef>(null);
    const viewStyle = useStyle(styles);
    const [isOpen, setIsOpen] = useState(false);

    const open = useCallback(() => {
      modalRef.current?.open();
      setIsOpen(true);
    }, []);

    const close = useCallback(() => {
      modalRef.current?.close();
      setIsOpen(false);
    }, []);

    useImperativeHandle(
      ref,
      () => ({
        open,
        close,
        scrollTop: () => modalRef.current?.scrollTop(),
        scrollTo: (y: number) => modalRef.current?.scrollTo(y),
      }),
      [open, close]
    );

    const handleClose = useCallback(() => {
      close();
    }, [close]);

    const handleClosed = useCallback(() => {
      setIsOpen(false);
      onClose?.();
    }, [onClose]);

    // Back handler effect
    useEffect(() => {
      if (!isOpen) {
        return;
      }

      const onBackPress = () => {
        handleClose();
        return true;
      };

      const subscription = BackHandler.addEventListener(
        'hardwareBackPress',
        onBackPress
      );

      return () => {
        subscription.remove();
      };
    }, [isOpen, handleClose]);

    // Share function
    const shareFile = useCallback(async () => {
      const path = `${
        Util.Functions.IsIOS()
          ? RNFS.DocumentDirectoryPath
          : RNFS.DownloadDirectoryPath
      }/${headerTitle}`;

      try {
        const pdfContent = sourceUri
          ? await RNFS.readFile(sourceUri.replace(/^file:\/\//, ''), 'base64')
          : link;
        if (!pdfContent) {
          throw new Error('PDF_SOURCE_MISSING');
        }
        await RNFS.writeFile(path, pdfContent, 'base64');
        await Share.open({
          filename: (headerTitle as string)?.replace('.pdf', ''),
          url: Util.Functions.IsIOS()
            ? path
            : `data:application/pdf;base64,${pdfContent}`,
        });
      } catch (e) {
        Util.Functions.Logging(`shareFile ${e}`, 'error');
      }
    }, [link, headerTitle, sourceUri]);

    const snapPoint = useMemo(() => {
      return Util.Functions.GetDeviceDimensions().height * 0.9;
    }, []);

    return (
      <BottomSheet
        ref={modalRef}
        snapPoint={snapPoint}
        closeClickOutSide={true}
        panGestureEnabled={panGestureEnabled}
        adjustToContentHeight={false}
        withDragHandle={withDragHandle}
        footerComponent={footerComponent}
        onClose={handleClosed}
        sheetSize="L"
      >
        {headerComponent ??
          (withHeader && (
            <View style={viewStyle.header}>
              <ButtonBase style={viewStyle.closeButton} action={handleClose}>
                <Text
                  weight="bold"
                  textSize="M"
                  color={viewStyle.content_action}
                  label={{ key: 'general.done' }}
                />
              </ButtonBase>

              <Text
                weight="bold"
                textSize="M"
                color="content_heading"
                align="center"
                numberOfLines={1}
                style={viewStyle.title}
                label={headerTitle || ''}
              />

              <ButtonBase style={viewStyle.shareButton} action={shareFile}>
                <Icon
                  name="uploadV2"
                  width={22}
                  height={22}
                  fill={viewStyle.content_action}
                />
              </ButtonBase>
            </View>
          ))}

        <View style={viewStyle.content}>
          {!!(sourceUri || link) && (
            <Pdf
              source={{
                uri: sourceUri ?? `data:application/pdf;base64,${link}`,
                cache,
              }}
              onError={onError}
              style={viewStyle.pdf}
            />
          )}
        </View>
      </BottomSheet>
    );
  }
);
export default React.memo(PreviewSoAModal);
