import React, {useCallback, useMemo, useRef} from 'react';
import {Image, View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import Card from 'src/v2/components/atoms/card';
import Text from 'src/v2/components/atoms/text';
import Button from 'src/v2/components/atoms/button';
import Icon from 'src/v2/components/atoms/media/icon';
import {
  BottomSheet,
  BottomSheetRef,
} from 'src/v2/components/organisms/bottomSheet';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';
import proofStyles from './styles';

type ProofSectionProps = {
  hasProof: boolean;
  proofLoading: boolean;
  proofContent: string | null;
  pickerVisible: boolean;
  proofReviewVisible: boolean;
  onProofPress: () => void;
  onDelete: () => void;
  onRetake: () => void;
  onCamera: () => void;
  onGallery: () => void;
  setPickerVisible: (v: boolean) => void;
  setProofReviewVisible: (v: boolean) => void;
};

const ProofSection: React.FC<ProofSectionProps> = ({
  hasProof,
  proofLoading,
  proofContent,
  pickerVisible,
  proofReviewVisible,
  onProofPress,
  onDelete,
  onRetake,
  onCamera,
  onGallery,
  setPickerVisible,
  setProofReviewVisible,
}) => {
  const {AppStylesV2} = useTheme();
  const viewStyle = useStyle(proofStyles);
  const {t} = useTranslation();

  const pickerRef = useRef<BottomSheetRef>(null);
  const reviewRef = useRef<BottomSheetRef>(null);

  // Sync picker open/close with ref
  const openPicker = useCallback(() => pickerRef.current?.open(), []);
  const closePicker = useCallback(() => {
    pickerRef.current?.close();
    setPickerVisible(false);
  }, [setPickerVisible]);

  const openReview = useCallback(() => reviewRef.current?.open(), []);
  const closeReview = useCallback(() => {
    reviewRef.current?.close();
    setProofReviewVisible(false);
  }, [setProofReviewVisible]);

  // React to external visibility changes
  React.useEffect(() => {
    if (pickerVisible) openPicker();
  }, [pickerVisible, openPicker]);

  React.useEffect(() => {
    if (proofReviewVisible) openReview();
  }, [proofReviewVisible, openReview]);

  const pickerFooter = useMemo(
    () => (
      <View style={viewStyle.pickerFooter}>
        <Button
          type="primary_default"
          appearance="button_large"
          label={{key: 'imagePicker.camera'}}
          iconName="Camera"
          onPress={() => {
            closePicker();
            onCamera();
          }}
        />
        <PageSpace />
        <Button
          type="secondary_default"
          appearance="button_large"
          label={{key: 'Gallery.Button'}}
          iconName="Media"
          onPress={() => {
            closePicker();
            onGallery();
          }}
        />
      </View>
    ),
    [viewStyle, closePicker, onCamera, onGallery],
  );

  const reviewFooter = useMemo(
    () => (
      <View style={viewStyle.reviewFooter}>
        <Button
          type="secondary_default"
          appearance="button_medium"
          label={{key: 'DeletePhoto.Button'}}
          onPress={() => {
            closeReview();
            onDelete();
          }}
        />
        <PageSpace />
        <Button
          type="primary_default"
          appearance="button_medium"
          label={{key: 'RetakePhoto.Button'}}
          onPress={() => {
            closeReview();
            onRetake();
          }}
        />
      </View>
    ),
    [viewStyle, closeReview, onDelete, onRetake],
  );

  const proofUri = proofContent
    ? `data:image/png;base64,${proofContent}`
    : undefined;

  return (
    <>
      {/* Achievement Card */}
      <Text
        label={{key: 'FW.KidMDetails.Section3'}}
        textSize="XS"
        color={AppStylesV2.content_action}
        style={viewStyle.sectionTitle}
      />
      <Card style={viewStyle.card}>
        <View style={viewStyle.row}>
          <View style={viewStyle.iconCircle}>
            <Icon
              name="ReceiptSearch"
              width={17}
              height={17}
              fill={AppStylesV2.content_inverted}
            />
          </View>
          <View style={viewStyle.labels}>
            <Text
              label={{key: 'FW.KidMDetails.Title2'}}
              textSize="S"
              weight="regular"
            />
            <Text
              label={
                hasProof
                  ? t('FW.UploadPic.Label')
                  : t('FW.KidMDetails.Des3')
              }
              textSize="XXS"
              color={
                hasProof
                  ? AppStylesV2.content_positive
                  : AppStylesV2.content_paragraph
              }
              style={viewStyle.descText}
            />
          </View>
          <Button
            type="secondary_default"
            appearance="button_small"
            label={{key: hasProof ? 'View.Button' : 'Upload.Button'}}
            onPress={onProofPress}
            loading={proofLoading}
            disabled={!hasProof && proofLoading}
          />
        </View>
      </Card>

      {/* Image Picker Bottom Sheet */}
      <BottomSheet
        ref={pickerRef}
        title={{key: 'FW.UploadPic.Title'}}
        closeButton
        onClose={() => setPickerVisible(false)}
        sheetSize="S"
        footerComponent={pickerFooter}
      />

      {/* Proof Review Bottom Sheet */}
      <BottomSheet
        ref={reviewRef}
        title={{key: 'FW.Photo.Header'}}
        closeButton
        onClose={() => setProofReviewVisible(false)}
        sheetSize="L"
        footerComponent={reviewFooter}>
        {proofUri ? (
          <Image
            source={{uri: proofUri}}
            style={viewStyle.proofImage}
            resizeMode="contain"
          />
        ) : null}
      </BottomSheet>
    </>
  );
};

export default ProofSection;
