import React, {
  forwardRef,
  useImperativeHandle,
  useRef,
  useState,
  useCallback,
  useMemo,
} from 'react';
import {View} from 'react-native';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import {
  BottomSheet,
  BottomSheetRef,
} from 'src/v2/components/organisms/bottomSheet';
import Button from 'src/v2/components/atoms/button';
import Icon from 'src/v2/components/atoms/media/icon';
import InputField from 'src/v2/components/atoms/inputField';
import Text from 'src/v2/components/atoms/text';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {BUTTON_TYPES} from 'src/v2/components/atoms/button/constants';
import styles from './styles';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';

interface IRejectBottomSheetProps {
  onConfirm: (comment: string) => void;
  onClose?: () => void;
  isSubmitting?: boolean;
}

export interface RejectBottomSheetRef {
  open: () => void;
  close: () => void;
}

const RejectBottomSheet = forwardRef<
  RejectBottomSheetRef,
  IRejectBottomSheetProps
>(({onConfirm, onClose, isSubmitting = false}, ref) => {
  const {AppStylesV2} = useTheme();
  const viewStyles = useStyle(styles);
  const bottomSheetRef = useRef<BottomSheetRef>(null);
  const insets = useSafeAreaInsets();
  const [comment, setComment] = useState('');
  const commentRef = useRef('');

  useImperativeHandle(
    ref,
    () => ({
      open: () => {
        if (bottomSheetRef.current) {
          commentRef.current = '';
          setComment('');
          bottomSheetRef.current.open();
        }
      },
      close: () => {
        if (bottomSheetRef.current) {
          setComment('');
          commentRef.current = '';
          bottomSheetRef.current.close();
        }
      },
    }),
    []
  );

  const handleCommentChange = useCallback((value: string) => {
    commentRef.current = value;
     setComment(value);
  }, []);

  const handleConfirm = useCallback(() => {
    if (onConfirm) {
      onConfirm(commentRef.current);
    }
    if (bottomSheetRef.current) {
      bottomSheetRef.current.close();
    }
  }, [onConfirm]);

  const handleClose = useCallback(() => {
    if (bottomSheetRef.current) {
      bottomSheetRef.current.close();
    }
    if (onClose) {
      onClose();
    }
  }, [onClose]);

  // Memoize footer without isSubmitting dependency
  const footerComponent = useMemo(
    () => (
      <View
        style={[
          viewStyles.footerContainer,
          {marginBottom: insets.bottom + AppStylesV2.page_padding},
        ]}>
        <Button
          type={BUTTON_TYPES.SECONDARY_DEFAULT}
          appearance="button_medium"
          label={{key: 'NoThanks.Button'}}
          onPress={handleClose}
          style={viewStyles.cancelButton}
          disabled={isSubmitting}
        />
        <Button
          type={BUTTON_TYPES.PRIMARY_DEFAULT}
          appearance="button_medium"
          label={{key: 'Reject.Button'}}
          onPress={handleConfirm}
          style={viewStyles.confirmButton}
          loading={isSubmitting}
          disabled={isSubmitting}
        />
      </View>
    ),
    [
      handleConfirm,
      handleClose,
      isSubmitting,
      viewStyles,
      insets.bottom,
      AppStylesV2.page_padding,
    ]
  );

  return (
    <BottomSheet
      ref={bottomSheetRef}
      sheetSize="S"
      footerComponent={footerComponent}
      onClose={onClose}
      withDragHandle>
      <View style={viewStyles.modalContent}>
        <View style={viewStyles.iconContainer}>
          <Icon
            name="squareWarning_revamp"
            width={32}
            height={32}
            fill={AppStylesV2.primary}
          />
        </View>

        <Text textSize="XXL" label={{key: 'neopMoneyReq.Reject.Title'}} />
        <PageSpace />
        <Text textSize="M" label={{key: 'neopMoneyReq.Reject.Description'}} />
        <PageSpace size={24} />

        <InputField
          value={comment}
          onTextChange={handleCommentChange}
          placeholder={{key: 'neopMoneyReq.Reject.Placeholder'}}
          numberOfLines={3}
          maxLength={150}
          containerStyle={viewStyles.inputContainer}
          inputStyle={viewStyles.inputStyle}
        />
      </View>
    </BottomSheet>
  );
});

export default React.memo(RejectBottomSheet);
