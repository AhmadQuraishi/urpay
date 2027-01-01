
import * as React from 'react';
import {useTranslation} from 'react-i18next';
import Text from 'src/v2/components/atoms/text';
import style from './styles';
import {useTheme} from 'src/Theme/useTheme';
import type {PromoCardProps} from './types';
import {formateDate} from 'src/v2/features/marketplace/digital/util';
import {useStyle} from 'src/Theme/useStyle';
import Card from 'src/v2/components/atoms/card';
import Button from 'src/v2/components/atoms/button';
import View from 'src/v2/components/atoms/view';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';
import {GetDMPInquiryResItemType} from 'src/v2/features/marketplace/api/marketplace.types';

const PromoCard = ({
  promoData,
  onPressItem,
  skeleton = false,
  actionTitle = {key: 'CopyCode.Button'},
}: PromoCardProps) => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {t} = useTranslation();

  const promoDate = promoData?.expiration_date
    ? formateDate(promoData?.expiration_date)
    : t('Digitals.Promos.Unlimited', 'unlimited');

  return (
    <Card style={styles.cardContainer}>
      <View style={styles.textContainerWrapper} skeleton={skeleton}>
        <View style={styles.textContainer}>
          <Text
            textSize={'S'}
            numberOfLines={1}
            color={AppStylesV2.content_body}
            label={promoData?.label || ''}
            skeleton={skeleton}
          />
          <PageSpace size={4} />
          <View style={{flexDirection: 'row'}}>
            <Text
              textSize={'XS'}
              weight={'regular'}
              numberOfLines={1}
              color={AppStylesV2.content_paragraph}
              style={{maxWidth: '80%'}}
              label={promoData?.code || ''}
              skeleton={skeleton}
            />
            <PageSpace size={4} isHorizontal />
            <Text
              textSize={'XS'}
              weight={'regular'}
              numberOfLines={1}
              color={AppStylesV2.secondary_yellow}
              skeleton={skeleton}
              label={`${promoData?.current_number_of_use}/${promoData?.total_number_of_use} ${t('//TODO:', 'Used')}`}
            />
          </View>
          <PageSpace size={4} />
          <View style={{flexDirection: 'row'}} skeleton={skeleton}>
            <Text
              textSize={'XS'}
              weight={'regular'}
              align="center"
              color={AppStylesV2.content_paragraph}
              skeleton={skeleton}
              label={{key: 'offers.validTo'}}
            />
            <PageSpace size={4} isHorizontal />
            <Text
              textSize={'XS'}
              weight={'regular'}
              align="center"
              skeleton={skeleton}
              color={AppStylesV2.content_paragraph}
              label={promoDate}
            />
          </View>
        </View>
      </View>
      <PageSpace size={4} isHorizontal />
      <View style={styles.validDateContainer} skeleton={skeleton}>
        <Button
          type="tertiary_default"
          label={actionTitle}
          skeleton={skeleton}
          onPress={() =>
            onPressItem &&
            onPressItem(promoData || ({} as GetDMPInquiryResItemType))
          }
        />
      </View>
    </Card>
  );
};

export default PromoCard;
