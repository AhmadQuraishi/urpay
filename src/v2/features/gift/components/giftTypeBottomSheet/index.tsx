import React, {useCallback, useState} from 'react';
import {useNavigation} from '@react-navigation/native';
import {useDispatch} from 'react-redux';
import {PrivateRoutes as PRV_Routes} from 'src/v2/routes/RoutesList';
import {
  BottomSheet,
  BottomSheetRef,
} from 'src/v2/components/organisms/bottomSheet';
import CellView from 'src/v2/components/molecules/cellView';
import View from 'src/v2/components/atoms/view';
import {useGiftContext} from 'src/v2/features/gift/context';
import {SetSendGiftAction} from 'urpay/redux/redux.actions';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import {SendGiftType} from 'urpay/redux/types';
import {startGiftMode} from 'src/v2/features/marketplace/util';

interface GiftTypeBottomSheetProps {
  onClose?: () => void;
}

const GiftTypeBottomSheet = React.forwardRef<
  BottomSheetRef,
  GiftTypeBottomSheetProps
>(({onClose}, ref) => {
  const viewStyle = useStyle(styles);
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const {resetGiftData} = useGiftContext();

  const handleCashPress = useCallback(() => {
    // Set giftTypeKey to store
    dispatch(SetSendGiftAction({giftTypeKey: 'Cash' as SendGiftType}));
    // Reset gift data
    resetGiftData();
    // Close bottom sheet
    if (typeof ref !== 'function' && ref?.current) {
      ref.current.close();
    }
    // Navigate to contact selection
    navigation.navigate(PRV_Routes.GIFT.CONTACT_SELECTION);
    onClose?.();
  }, [navigation, resetGiftData, onClose, ref, dispatch]);

  const handleStoreItemPress = useCallback(() => {
    startGiftMode();
    resetGiftData();
    if (typeof ref !== 'function' && ref?.current) {
      ref.current.close();
    }
    navigation.navigate(PRV_Routes.GIFT.CONTACT_SELECTION);
    onClose?.();
  }, [resetGiftData, ref, navigation, onClose]);

  return (
    <BottomSheet
      ref={ref}
      title={{key: 'neopGifts.Type.Title'}}
      subtitle={{key:"neopGifts.Type.Description"}}
      onClose={onClose}
      sheetSize="S">
      <View style={viewStyle.container}>
        <CellView
          id="cash"
          type="bordered-primary"
          cellViewStyle={viewStyle.cellStyle}
          avatar={{
            iconName: 'RevampGiftCashType',
            iconStyle: viewStyle.iconStyle,
            size: 'small',
          }}
          title={{key:"neopGifts.Type.Option1"}}
          onPress={handleCashPress}
          contentStyle={viewStyle.cellContentStyle}
        />
        <CellView
          id="store"
          type="bordered-primary"
          cellViewStyle={viewStyle.cellStyle}
          avatar={{
            iconName: 'RevampGiftItemType',
            iconStyle: viewStyle.iconStyle,
            size: 'small',
          }}
          title={{key:"neopGifts.Type.Option2"}}
          onPress={handleStoreItemPress}
          contentStyle={viewStyle.cellContentStyle}
        />
      </View>
    </BottomSheet>
  );
});

export default React.memo(GiftTypeBottomSheet);
