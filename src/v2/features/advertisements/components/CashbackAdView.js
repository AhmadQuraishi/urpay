import {Keyboard, View} from 'react-native';
import React, {useCallback} from 'react';
import Card from 'src/components/CardV2';
import {useTheme} from 'src/Theme/useTheme';
import {TextV2} from 'urpay/components';
import ButtonV2 from 'src/components/ButtonV2';
import {useTranslation} from 'react-i18next';
import {getScreenWidth} from 'urpay/utils/dimensionsUtil';
import IconsV2 from 'urpay/components/IconsV2';

const CashbackAdView = (props) => {
  const {adDetails, bannerAction} = props;
  const {t} = useTranslation();
  const {AppStylesV2} = useTheme();
  const BANNER_WIDTH = getScreenWidth() - 2 * AppStylesV2.page_padding;
  const onClick = useCallback(() => {
    bannerAction(adDetails);
  }, [bannerAction, adDetails]);
  return (
    <Card
      withShadow={true}
      borderRadius={16}
      backgroundColor={AppStylesV2.background_light}
      style={[{padding: 16, marginTop: 20, width: BANNER_WIDTH}]}>
      <View style={{flexDirection: 'row', alignItems: 'center'}}>
        <View style={{flex: 1, marginEnd: 10}}>
          <View
            style={{
              flexDirection: 'row',
              marginBottom: 6,
              gap: 4,
              alignItems: 'center',
            }}>
            <IconsV2
              name={'Gift-Orange'}
              width={20}
              height={20}
              fill={AppStylesV2.content_warning}
            />
            <TextV2
              size={14}
              weight={'regular'}
              color={AppStylesV2.content_heading}
              style={{flex: 1}}>
              {t(`${adDetails?.text_banner?.title_key}`)}
            </TextV2>
          </View>
          <TextV2
            color={AppStylesV2.content_paragraph}
            size={12}
            weight={'regular'}>
            {t(`${adDetails?.text_banner?.subtitle_key}`)}
          </TextV2>
        </View>
        <ButtonV2
          size={'small'}
          type={'secondary'}
          label={t(`${adDetails?.text_banner?.action_text_key}`)}
          action={() => {
            Keyboard.dismiss();
            onClick();
          }}
        />
      </View>
    </Card>
  );
};

export default CashbackAdView;
