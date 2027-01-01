import React from 'react';
import {useTranslation} from 'react-i18next';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import CellView, {ICellViewProps} from 'src/v2/components/molecules/cellView';
import SubTitle from 'src/v2/components/atoms/subTitle';
import {
  BUTTON_TYPES,
  BUTTON_APPEARANCE,
} from 'src/v2/components/atoms/button/constants';
import {IPromoCodeItem} from '../../hooks/useAvailablePromoCodes';
import {styles} from './styles';
import moment from 'moment-hijri';

export interface IPromoCodeItemProps {
  item: IPromoCodeItem;
  onPress: (promoCode: string) => void;
}

const PromoCodeItem: React.FC<IPromoCodeItemProps> = ({item, onPress}) => {
  const {t} = useTranslation();
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);

  const hasUsageLimit = item.usageLimit !== undefined;
  const remainingUses = hasUsageLimit
    ? (item.usageLimit || 0) - (item.usedCount || 0)
    : undefined;

  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    try {
      return moment(dateString).locale('en').format('DD MMM YYYY');
    } catch {
      return dateString;
    }
  };

  const subtitle = item.validUntil
    ? t('IntTransfer.PromoCode.ValidUntil', {
        date: formatDate(item.validUntil),
      })
    : undefined;

  const subtitle2CustomComponent =
    hasUsageLimit && remainingUses !== undefined ? (
      <SubTitle
        label={t('IntTransfer.PromoCode.UsageLimit', {
          used: item.usedCount || 0,
          limit: item.usageLimit,
        })}
        textSize="S"
        color={
          remainingUses > 0
            ? AppStylesV2.content_warning
            : AppStylesV2.content_negative
        }
        style={style.usageLimitText}
      />
    ) : undefined;

  const cellViewProps: ICellViewProps = {
    id: item.promoCode,
    item: item,
    onPress: () => onPress(item.promoCode),
    avatar: {
      iconName: 'Tag',
      size: 'small' as const,
    },
    title: item.promoCode,
    titleSize: 'M',
    subtitle: subtitle,
    subtitle2CustomComponent: subtitle2CustomComponent,
    button: {
      label: {key: 'Apply.Button'},
      onPress: () => onPress(item.promoCode),
      type: BUTTON_TYPES.SECONDARY_DEFAULT,
      appearance: BUTTON_APPEARANCE.SMALL,
      id: `apply-${item.promoCode}`,
    },
    cellViewStyle: style.promoCodeCard,
  };

  return <CellView {...cellViewProps} />;
};

export default React.memo(PromoCodeItem);

