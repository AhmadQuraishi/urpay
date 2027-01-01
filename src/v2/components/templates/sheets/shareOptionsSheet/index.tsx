import React, {
  useMemo,
  useCallback,
  forwardRef,
  useImperativeHandle,
  useRef,
} from 'react';
import { useTranslation } from 'react-i18next';
import { useStyle } from 'src/Theme/useStyle';
import {
  BottomSheet,
  BottomSheetRef,
} from 'src/v2/components/organisms/bottomSheet';
import Text from 'src/v2/components/atoms/text';
import Button from 'src/v2/components/atoms/button';
import {
  BUTTON_TYPES,
  BUTTON_APPEARANCE,
} from 'src/v2/components/atoms/button/constants';
import View from 'src/v2/components/atoms/view';
import Card from 'src/v2/components/atoms/card';
import Icon from 'src/v2/components/atoms/media/icon';
import styles from './styles';

export interface ShareOption {
  iconName: string;
  labelKey: string;
  onPress: () => void;
}

export interface ShareOptionsSheetProps {
  onShareText?: () => void;
  onShareImage?: () => void;
  onSharePDF?: () => void;
  customOptions?: ShareOption[];
  showTextOption?: boolean;
  showImageOption?: boolean;
  showPDFOption?: boolean;
  customTitleKey?: string;
}

export interface ShareOptionsSheetRef {
  open: () => void;
  close: () => void;
}

interface ShareItemProps {
  iconName: string;
  labelKey: string;
  onPress: () => void;
}

const ShareItem: React.FC<ShareItemProps> = ({
  iconName,
  labelKey,
  onPress,
}) => {
  const viewStyle = useStyle(styles);

  return (
    <Card style={viewStyle.shareItem} onPress={onPress}>
      <Icon name={iconName} width={32} height={32} />
      <Text
        label={{ key: labelKey }}
        textSize="XS"
        color={viewStyle.textColor}
      />
    </Card>
  );
};

const ShareOptionsSheet = forwardRef<
  ShareOptionsSheetRef,
  ShareOptionsSheetProps
>(
  (
    {
      onShareText,
      onShareImage,
      onSharePDF,
      customOptions,
      showTextOption = true,
      showImageOption = true,
      showPDFOption = true,
      customTitleKey,
    },
    ref
  ) => {
    const { t } = useTranslation();
    const viewStyle = useStyle(styles);
    const bottomSheetRef = useRef<BottomSheetRef>(null);

    useImperativeHandle(ref, () => ({
      open: () => {
        bottomSheetRef.current?.open();
      },
      close: () => {
        bottomSheetRef.current?.close();
      },
    }));

    const handleClose = useCallback(() => {
      bottomSheetRef.current?.close();
    }, []);

    const handleShareText = useCallback(() => {
      bottomSheetRef.current?.close();
      onShareText?.();
    }, [onShareText]);

    const handleShareImage = useCallback(() => {
      bottomSheetRef.current?.close();
      onShareImage?.();
    }, [onShareImage]);

    const handleSharePDF = useCallback(() => {
      bottomSheetRef.current?.close();
      onSharePDF?.();
    }, [onSharePDF]);

    const shareOptions = useMemo((): ShareOption[] => {
      if (customOptions) {
        return customOptions;
      }

      const options: ShareOption[] = [];

      if (showPDFOption && onSharePDF) {
        options.push({
          iconName: 'PdfFile',
          labelKey: 'PDF.Button',
          onPress: handleSharePDF,
        });
      }

      if (showImageOption && onShareImage) {
        options.push({
          iconName: 'ImageFile',
          labelKey: 'Image.Button',
          onPress: handleShareImage,
        });
      }

      if (showTextOption && onShareText) {
        options.push({
          iconName: 'TextFile',
          labelKey: 'Text.Button',
          onPress: handleShareText,
        });
      }

      return options;
    }, [
      customOptions,
      showPDFOption,
      showImageOption,
      showTextOption,
      onSharePDF,
      onShareImage,
      onShareText,
      handleSharePDF,
      handleShareImage,
      handleShareText,
    ]);

    const content = useMemo(() => {
      return (
        <View style={viewStyle.content}>
          {shareOptions.map((option, index) => (
            <ShareItem
              key={index}
              iconName={option.iconName}
              labelKey={option.labelKey}
              onPress={option.onPress}
            />
          ))}
        </View>
      );
    }, [shareOptions, viewStyle.content]);

    const footer = useMemo(() => {
      return (
        <Button
          label={{ key: 'Close.Button' }}
          type={'primary_default'}
          appearance={'button_medium'}
          onPress={handleClose}
          style={viewStyle.footerButton}
        />
      );
    }, [handleClose, viewStyle.footerButton]);

    return (
      <BottomSheet
        ref={bottomSheetRef}
        adjustToContentHeight={true}
        closeClickOutSide={true}
        footerComponent={footer}
      >
        <View style={viewStyle.container}>
          <View style={viewStyle.header}>
            <Text
              weight="bold"
              textSize="XL"
              label={{ key: customTitleKey || 'neopRemitt.ShareSS.Title1' }}
            />
          </View>
          {content}
        </View>
      </BottomSheet>
    );
  }
);

ShareOptionsSheet.displayName = 'ShareOptionsSheet';

export default React.memo(ShareOptionsSheet);
