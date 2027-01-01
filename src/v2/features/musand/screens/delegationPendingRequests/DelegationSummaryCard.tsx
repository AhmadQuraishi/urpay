import React from 'react';
import View from 'src/v2/components/atoms/view';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import {useTranslation} from 'react-i18next';
import Avatar from 'src/v2/components/atoms/avatar';
import Text from 'src/v2/components/atoms/text';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import {useTheme} from 'src/Theme/useTheme';
import {Util} from 'urpay/utils';
import {cardStyles as styles} from './styles';
import type {PendingRequestCardRow} from './types';

const MAX_PARTICIPANTS = 4;

interface Props {
  item: PendingRequestCardRow;
  dateValue: string;
  caption?: string;
  onPress: () => void;
}

export default function DelegationSummaryCard({
  item,
  dateValue,
  caption,
  onPress,
}: Props) {
  const {t} = useTranslation();
  const {AppStylesV2} = useTheme();

  const cardStyle = [
    styles.card,
    {
      borderRadius: AppStylesV2.page_padding,
      backgroundColor: AppStylesV2.background_light,
      paddingHorizontal: AppStylesV2.page_padding,
      paddingVertical: AppStylesV2.page_padding / 2,
    },
  ];

  const shownParticipants = item.participants.slice(0, MAX_PARTICIPANTS);

  return (
    <TouchableOpacity onPress={onPress} style={cardStyle} activeOpacity={0.7}>
      {/* Row 1: avatar + name / date */}
      <View style={styles.rowTop}>
        <View style={styles.leftProfile}>
          <Avatar
            imageName={item.fromImage || ''}
            size="medium"
            text={item.fromName}
            badgeIconName="UrpayBadge"
            backgroundColor={Util.Functions.GetNameBgColor(item.fromName)}
          />
          <View style={styles.nameBlock}>
            {caption ? (
              <Text
                label={caption}
                textSize="XS"
                weight="regular"
                color={AppStylesV2.content_paragraph}
                numberOfLines={1}
              />
            ) : null}
            <Text
              label={item.fromName}
              textSize="S"
              weight="medium"
              color={AppStylesV2.content_heading}
              numberOfLines={1}
            />
            {!caption && item.phone ? (
              <Text
                label={item.phone}
                textSize="XS"
                weight="regular"
                color={AppStylesV2.content_paragraph}
                numberOfLines={1}
              />
            ) : null}
          </View>
        </View>
        <View style={styles.rightDate}>
          <Text
            label={{key: 'neopMusaned.DeList.Label1'}}
            textSize="XS"
            weight="regular"
            color={AppStylesV2.content_paragraph}
          />
          <Text
            label={dateValue}
            textSize="S"
            weight="regular"
            color={AppStylesV2.content_heading}
          />
        </View>
      </View>

      {/* Row 2: amount / participant avatars */}
      <View style={styles.rowBottom}>
        <View>
          <Text
            label={{key: 'neopMusaned.DeList.Label2'}}
            textSize="XS"
            weight="regular"
            color={AppStylesV2.content_paragraph}
          />
          <AmountLabel
            amount={item.totalSalariesAmount}
            currency={t('general.sar')}
            amountSize="L"
            currencySize="L"
            decimalSize="S"
          />
        </View>
        {shownParticipants.length > 0 && (
          <View style={styles.avatarStack}>
            {shownParticipants.map((p, i) => (
              <Avatar
                key={p.id}
                size="small"
                imageName={p.image || ''}
                text={p.name}
                badgeIconName="UrpayBadge"
                backgroundColor={Util.Functions.GetNameBgColor(p.id)}
                style={i > 0 ? styles.stackOffset : undefined}
              />
            ))}
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}

