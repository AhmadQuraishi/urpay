// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View, Image, TouchableOpacity} from 'react-native';
import styles from './style';
import Text from '../../TextV2';
import {useTranslation} from 'react-i18next';
import {Util} from 'urpay/utils';
import IconsV2 from '../../IconsV2';
import Tags from '../../TagsV2';
import IconV2 from '../../IconsV2';
import TextV2 from '../../TextV2';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

const defaultImage = require('../../../assets/img/defaultImgOption1.png');

export const MapCard = (props) => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const {t, i18n} = useTranslation();
  const [backgroundImageError, setBackgroundImageError] = React.useState(false);

  const onItemOpen = () => {
    if (props.navigateTo) {
      props.navigateTo();
    }
  };

  return (
    <>
      <TouchableOpacity
        {...getTestId(
          'TouchableOpacity.4ff3316b-5296-4d71-ac70-6635fb419cb7.' + props.index
        )}
        style={[style.mainContainer, props.style]}
        onPress={onItemOpen}>
        <View
          {...getTestId(
            'View.60972484-1d09-450b-9f0b-48654e6f11c6.' + props.index
          )}
          style={style.detailContainer}>
          <View
            {...getTestId(
              'View.94f99998-00ed-409c-8715-2553dc10be23.' + props.index
            )}
            style={{padding: 8}}>
            <Image
              {...getTestId(
                'Image.22b2d984-5c65-482d-88e1-754f0baf457a.' + props.index
              )}
              style={style.resImage}
              source={
                !backgroundImageError && props.image
                  ? {uri: props.image}
                  : defaultImage
              }
              onError={() => setBackgroundImageError(true)}
            />
          </View>
          <View
            {...getTestId(
              'View.ee55bb6b-257e-4b20-894f-c985223efb9f.' + props.index
            )}
            style={style.secRow}>
            <View
              {...getTestId(
                'View.8006483d-ea9e-4cbc-a46a-460ff9a6d668.' + props.index
              )}
              style={style.secRowHolder}>
              <View
                {...getTestId(
                  'View.ee67f6f9-b19d-4d94-adea-7add7da2618f.' + props.index
                )}
                style={style.headerRow}>
                <View
                  {...getTestId(
                    'View.ff2ff385-1e5a-466f-9e7d-01d1838d0c01.' + props.index
                  )}
                  style={{width: '75%'}}>
                  <Text
                    {...getTestId(
                      'Text.eceba0d4-a66a-431b-9b75-60fc70eff112.' + props.index
                    )}
                    weight={'regular'}
                    numberOfLines={1}
                    size={'16'}
                    color={AppStylesV2.content_heading}
                    style={style.resNam}>
                    {props.title}
                  </Text>
                </View>

                {props.status !== undefined ? (
                  <View
                    {...getTestId(
                      'View.f8b170ff-ab01-4474-ad31-2e6fe7aaaabf.' + props.index
                    )}
                    style={[
                      style.status,
                      {
                        backgroundColor: `rgba(${Util.Functions.HexToRgb(
                          AppStylesV2.background_positive
                        )},0.1)`,
                      },
                    ]}>
                    <Text
                      {...getTestId(
                        'Text.5fa6cda4-bcae-445f-8a29-1ce97f69c361.' +
                          props.index
                      )}
                      size={'12'}
                      weight={'light'}
                      numberOfLines={1}
                      color={AppStylesV2.background_positive}>
                      {t(`foodPickup.open`)}
                    </Text>
                  </View>
                ) : null}
              </View>
              <View
                {...getTestId(
                  'View.16789678-b9bb-4ae1-83fa-d19d6616b0dd.' + props.index
                )}
                style={{
                  flexDirection: 'row',
                  width:
                    props.rate?.show_rating && props.rate?.rate_count
                      ? '53%'
                      : '75%',
                }}>
                {props.rate?.show_rating && props.rate?.rate_count ? (
                  <>
                    <View
                      {...getTestId(
                        'View.aee71c67-c9b6-4108-8b6f-9912ee82fbc2.' +
                          props.index
                      )}
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                      }}>
                      <IconV2
                        {...getTestId(
                          'IconV2.1a375e09-e154-4aad-81b0-3881194ca08e'
                        )}
                        name={'filledStar'}
                        width={14}
                        height={13}
                        style={{marginRight: 3}}
                      />

                      <TextV2
                        {...getTestId(
                          'TextV2.b7fc7906-de60-45e7-a2b0-ef4df034a8ab.' +
                            props.index
                        )}
                        color={AppStylesV2.primary}
                        size={'12'}>
                        {i18n.language === 'ar'
                          ? `(${props.rate?.rate_count}) ${
                              Math.round(props.rate?.rate_value * 10) / 10
                            }`
                          : `${Math.round(props.rate?.rate_value * 10) / 10} (${
                              props.rate?.rate_count
                            })`}
                      </TextV2>
                    </View>
                    <Text
                      {...getTestId(
                        'Text.6187045b-b74c-48c9-ad1e-935f209ad002.' +
                          props.index
                      )}
                      weight={'regular'}
                      numberOfLines={1}
                      size={'12'}
                      color={AppStylesV2.content_paragraph}
                      style={[style.resType, {marginRight: 1}]}>
                      .
                    </Text>
                  </>
                ) : null}
                <Text
                  {...getTestId(
                    'Text.adf3965f-4cf8-40da-ae7c-d0ab67d69039.' + props.index
                  )}
                  weight={'regular'}
                  numberOfLines={1}
                  ellipsizeMode={'tail'}
                  size={'12'}
                  color={AppStylesV2.content_paragraph}
                  style={style.resType}>
                  {props.cuisines}
                </Text>
              </View>
              <View
                {...getTestId(
                  'View.4f71075d-0355-4cd1-8dfe-028cb8e41448.' + props.index
                )}
                style={style.distanceRow}>
                {props.hasOffer ? (
                  <Tags
                    {...getTestId(
                      'Tags.2a64e40f-26ff-4102-8130-96730bcb4138.' + props.index
                    )}
                    style={{marginRight: 4, padding: 6}}
                    text={t('foodPickup.offer', 'Offer')}
                    textColor={AppStylesV2.solid_color_10}
                    icon={'offer'}
                    type={'orange'}
                  />
                ) : null}
                <View
                  {...getTestId(
                    'View.1750d814-bd22-4b97-983b-c4a9d644a15d.' + props.index
                  )}
                  style={style.statusHolder}>
                  <IconsV2
                    {...getTestId(
                      'IconsV2.e058d74f-9755-4a89-bd04-0d975ba4e85c'
                    )}
                    name={'Location'}
                    height={14}
                    fill={AppStylesV2.primary}
                    style={{marginEnd: 2}}
                    width={14}
                  />
                  <Text
                    {...getTestId(
                      'Text.a375eb06-b206-42c8-bc10-074f9c15ddc1.' + props.index
                    )}
                    weight={'regular'}
                    numberOfLines={1}
                    size={'12'}
                    color={AppStylesV2.content_heading}
                    style={style.resNam}>
                    {props.distance}
                  </Text>
                </View>
                <View
                  {...getTestId(
                    'View.3a10b064-a954-4544-9e28-c5d287491ea8.' + props.index
                  )}
                  style={style.statusHolder}>
                  <IconsV2
                    {...getTestId(
                      'IconsV2.dcfc9229-cda4-4760-ac7a-63569869a5d4.' +
                        props.index
                    )}
                    name={'BagFilled'}
                    height={14}
                    fill={AppStylesV2.primary}
                    style={{marginEnd: 2}}
                    width={14}
                  />
                  <Text
                    {...getTestId(
                      'Text.953759ee-f1b6-4cef-8635-f63ef47b6c16.' + props.index
                    )}
                    weight={'regular'}
                    numberOfLines={1}
                    size={'12'}
                    color={AppStylesV2.content_heading}
                    style={style.resNam}>
                    {props.prepTime}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </>
  );
};
