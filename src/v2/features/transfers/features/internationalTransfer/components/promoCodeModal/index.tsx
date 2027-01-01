import React, {forwardRef, useImperativeHandle, useRef} from 'react';
import {useTranslation} from 'react-i18next';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import BottomSheet, {
  BottomSheetRef,
} from 'src/v2/components/organisms/bottomSheet';
import Text from 'src/v2/components/atoms/text';
import View from 'src/v2/components/atoms/view';
import {FlatList} from 'react-native';
import {styles} from './styles';
import {
  useAvailablePromoCodes,
  IPromoCodeItem,
} from '../../hooks/useAvailablePromoCodes';
import PromoCodeItem from './promoCodeItem';
import Loader from 'src/v2/components/atoms/loader';
import EmptyView from 'src/v2/components/molecules/emptyView';

export interface IPromoCodeModalProps {
  onPromoCodeSelect?: (promoCode: string) => void;
}

export interface IPromoCodeModalRef {
  open: () => void;
  close: () => void;
}

const PromoCodeModal = forwardRef<IPromoCodeModalRef, IPromoCodeModalProps>(
  ({onPromoCodeSelect}, ref) => {
    const {t} = useTranslation();
    const {AppStylesV2} = useTheme();
    const style = useStyle(styles);
    const bottomSheetRef = useRef<BottomSheetRef>(null);
    const {promoCodes, loading, error} = useAvailablePromoCodes();

    useImperativeHandle(ref, () => ({
      open: () => bottomSheetRef.current?.open(),
      close: () => bottomSheetRef.current?.close(),
    }));

    const handlePromoCodePress = (promoCode: string) => {
      onPromoCodeSelect?.(promoCode);
      bottomSheetRef.current?.close();
    };

    const renderPromoCodeItem = ({item}: {item: IPromoCodeItem}) => (
      <PromoCodeItem item={item} onPress={handlePromoCodePress} />
    );

    return (
      <BottomSheet ref={bottomSheetRef} snapPoint={600}>
        <View style={style.container}>
          <View style={style.header}>
            <Text
              label={t('IntTransfer.PromoCode.ModalTitle', {
                defaultValue: 'Promo codes',
              })}
              textSize="XXL"
              weight="medium"
              align="center"
              color={AppStylesV2.content_heading}
              style={style.title}
            />
            <Text
              label={t('IntTransfer.PromoCode.ModalSubtitle', {
                defaultValue: 'Select from the available promo codes below',
              })}
              textSize="M"
              align="center"
              color={AppStylesV2.content_paragraph}
              style={style.subtitle}
            />
          </View>

          {loading ? (
            <View style={style.loaderContainer}>
              <Loader />
            </View>
          ) : error ? (
            <View style={style.emptyStateContainer}>
              <Text
                label={error}
                textSize="M"
                color={AppStylesV2.content_negative}
              />
            </View>
          ) : promoCodes.length === 0 ? (
            <EmptyView
              iconFill={AppStylesV2.content_paragraph}
              iconSize={64}
              titleKey={{key: 'IntTransfer.PromoCode.NoPromoCode'}}
              subTitleKey={{
                key: 'IntTransfer.PromoCode.NoPromoCodesDescription',
              }}
              style={style.emptyStateContainer}
            />
          ) : (
            <FlatList
              data={promoCodes}
              renderItem={renderPromoCodeItem}
              keyExtractor={(item) => item.promoCode}
              contentContainerStyle={style.listContainer}
              showsVerticalScrollIndicator={false}
            />
          )}
        </View>
      </BottomSheet>
    );
  }
);

PromoCodeModal.displayName = 'PromoCodeModal';

export default React.memo(PromoCodeModal);
