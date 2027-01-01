// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {Dimensions, View} from 'react-native';
import ViewShot from 'react-native-view-shot';
import Text from '../../components/TextV2';
import Icon from '../IconsV2';
import {style} from './styles';
import {PageSpace} from '../PageSpace/pageSpace';
import {PageDivider} from '../PageDivider';
import Images from 'src/components/images';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

const circles = Array(40).fill(1);
type Props = {
  onCaptureImage?: (uri: string) => void,
  list: Array<{label: string, value: string}>,
  withContactNumber?: boolean,
  savedFileName?: string,
  title?: string,
  withSocials?: boolean,
  topSectionSingleValue?: boolean,
  topSectionLabel?: string,
  topSectionValue?: string,
  logo?: any,
};
export const AccountViewShot = ({withContactNumber = false, withSocials = true, topSectionSingleValue = false, ...props}: Props): React.Node => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const viewRef = React.useRef<ViewShot | null>(null);

  React.useEffect(() => {
    setTimeout(async () => {
      if (viewRef.current && props?.onCaptureImage) {
        try {
          const uri = await viewRef.current.capture();
          props.onCaptureImage?.(uri);
        } catch (err) {
          console.error('onCaptureImage', err);
        }
      }
    }, 500);
  }, [props?.onCaptureImage]);

  function generateRandomInteger() {
    const lowCeil = Math.ceil(10000);
    const highFloor = Math.floor(100000000);
    const randomFloat = lowCeil + Math.random() * (highFloor - lowCeil);
    return Math.floor(randomFloat);
  }

  const captureOptions = {
    fileName: props.savedFileName || `urpay-${generateRandomInteger()}-details`,
    format: 'jpg',
    quality: 0.9,
  };

  const getBottomSection = () => {
    if (topSectionSingleValue) {
      return (
        <>
          <PageSpace
            {...getTestId('PageSpace.4a0560b7-2f40-4720-966a-a293f302d966')}
            size={20}
            isHorizontal={false}
          />
          {props.list.map((i, index) => {
            return (
              <View
                {...getTestId('View.5d40dfbd-57dc-4384-a507-b4b59b36f2e0')}
                style={styles.detailsView}
                key={index}>
                <View
                  {...getTestId('View.aa3c7e9a-b4c6-47a7-991f-b8dde93279fb')}
                  style={{paddingVertical: 12}}>
                  <Text
                    {...getTestId('Text.ee1ef6a3-3e54-487f-b069-f815791a2a4b')}
                    size={10}
                    weight={'regular'}
                    color={AppStylesV2.background_light_60}>
                    {i.label}
                  </Text>
                  <PageSpace
                    {...getTestId(
                      'PageSpace.6e43c0c5-2be9-4c17-a043-f3d1a37ccd49'
                    )}
                    size={4}
                  />
                  <Text
                    {...getTestId('Text.e9803e6e-3353-4e9f-b715-dee3a6c8c547')}
                    size={14}
                    weight={'regular'}
                    color={AppStylesV2.content_inverted}>
                    {i.value}
                  </Text>
                </View>
                {index !== props.list?.length - 1 && (
                  <PageDivider
                    {...getTestId(
                      'PageDivider.569f0068-c3df-415b-b644-03ec8e35d927'
                    )}
                    borderColor={AppStylesV2.background_light_10}
                  />
                )}
              </View>
            );
          })}
        </>
      );
    } else
      return (
        <>
          {withContactNumber && (
            <>
              <View
                {...getTestId('View.2cbeb3eb-c311-4f57-91ac-b095575bbb90')}
                style={styles.socialsContainer}>
                <View
                  {...getTestId('View.6ca14804-ff23-4763-9824-127a0ba07874')}
                  style={{alignItems: 'center'}}>
                  <Text
                    {...getTestId('Text.664ca175-af33-4d53-8577-8d2e8660ce12')}
                    color={AppStylesV2.primary}
                    size={12}>
                    To contact customer care:
                  </Text>
                  <PageSpace
                    {...getTestId(
                      'PageSpace.ab554ef0-a81f-4a34-9b60-a69481d407cd'
                    )}
                    size={8}
                  />
                  <Text
                    {...getTestId('Text.b4a81226-5d31-4faf-a10c-c2b6c377afdd')}
                    color={AppStylesV2.content_inverted}
                    size={24}>
                    800 1000 081
                  </Text>
                </View>
              </View>
              <View
                {...getTestId('View.65450b0b-a6eb-45e1-b4dd-0bdb79b3a4f0')}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                }}>
                {circles.map((item, index, arr) => (
                  <View
                    {...getTestId('View.57febba7-cb3a-41cc-a2d1-9af857fbbad2')}
                    key={index.toString()}
                    style={styles.dashedLine}
                  />
                ))}
              </View>
            </>
          )}
          {withSocials && (
            <View
              {...getTestId('View.a587a425-f958-4e78-b63c-79748e05cda2')}
              style={styles.socialsContainer}>
              <View
                {...getTestId('View.1a868973-4796-4bf7-833d-b74adb32b71c')}
                style={{alignItems: 'center'}}>
                <Icon
                  {...getTestId('Icon.16a0c568-7b1f-41f4-8e66-1412ae23fcb4')}
                  height={32}
                  width={32}
                  fill={AppStylesV2.content_inverted}
                  name={'Twitter'}
                />
                <PageSpace
                  {...getTestId(
                    'PageSpace.71768bb3-e351-4f64-8a3c-e22c23910a53'
                  )}
                  size={8}
                />
                <Text
                  {...getTestId('Text.7c7ab9bc-a0f0-485b-b941-e4b33644652a')}
                  color={AppStylesV2.content_inverted}
                  size={10}>
                  Follow us on twitter
                </Text>
              </View>
              <View
                {...getTestId('View.37803bec-fb21-4c8b-960d-11a368c6194c')}
                style={{alignItems: 'center'}}>
                <Icon
                  {...getTestId('Icon.a0400aaa-54c0-4a3c-b350-bba55d3b451c')}
                  height={32}
                  width={32}
                  fill={AppStylesV2.content_inverted}
                  name={'Instagram'}
                />
                <PageSpace
                  {...getTestId(
                    'PageSpace.d936abdd-b25b-4a28-bb88-7dfe6560e1d9'
                  )}
                  size={8}
                />
                <Text
                  {...getTestId('Text.357c172d-1f7a-406c-a99d-3a07c8a430e3')}
                  color={AppStylesV2.content_inverted}
                  size={10}>
                  Follow us on Instagram
                </Text>
              </View>
            </View>
          )}
        </>
      );
  };

  const topSection = () => {
    if (topSectionSingleValue) {
      return (
        <View
          {...getTestId('View.3e36e45e-ffb0-4fe5-8191-ab6f9e4d46d7')}
          style={{alignItems: 'center'}}>
          {props.logo && (
            <View
              {...getTestId('View.4c9d2166-d7f9-4f2c-b80e-3d02b9f222cd')}
              style={{
                justifyContent: 'center',
                alignItems: 'center',
                marginVertical: 10,
              }}>
              <Images
                {...getTestId('Image.129af290-3729-44ce-9fb7-50ea189d465g')}
                name={props.logo}
                style={{
                  width: 40,
                  height: 40,
                }}
              />
            </View>
          )}

          <Text
            {...getTestId('Text.7a94caf3-9034-4388-aa35-f5fb4c961abb')}
            color={AppStylesV2.primary}
            size={12}>
            {props.topSectionLabel}
          </Text>
          <PageSpace
            {...getTestId('PageSpace.07a1e018-7351-4a7e-bee3-64aeabe62d70')}
            size={8}
          />
          {React.isValidElement(props.topSectionValue) ? (
            props.topSectionValue
          ) : (
            <Text
              {...getTestId('Text.63833c0e-e633-420b-a91e-5f25bf5fe13b')}
              color={AppStylesV2.content_inverted}
              size={24}>
              {props.topSectionValue}
            </Text>
          )}
        </View>
      );
    } else
      return props.list.map((i, index) => {
        return (
          <View
            {...getTestId('View.f069bbb0-247a-49a9-83bf-9a2c69fa1765')}
            style={styles.detailsView}
            key={index}>
            <View
              {...getTestId('View.aceb52e1-14b8-435c-8cea-66da00099a2b')}
              style={{paddingVertical: 12}}>
              <Text
                {...getTestId('Text.ab288688-a2ee-49f8-89e0-348c1d363524')}
                size={10}
                weight={'regular'}
                color={AppStylesV2.background_light_60}>
                {i.label}
              </Text>
              <PageSpace
                {...getTestId('PageSpace.53f99bdf-5980-475d-b2dc-dd90abc08e2d')}
                size={4}
              />
              {React.isValidElement(i.value) ? (
                i.value
              ) : (
                <Text
                  {...getTestId('Text.d8b58f42-ebcd-4d92-8121-7bd51213587d')}
                  size={14}
                  weight={'regular'}
                  color={AppStylesV2.content_inverted}>
                  {i.value}
                </Text>
              )}
            </View>
            {index !== props.list?.length - 1 && (
              <PageDivider
                {...getTestId(
                  'PageDivider.fda14218-ce46-41ab-8342-3b6c1e967927'
                )}
                borderColor={AppStylesV2.background_light_10}
              />
            )}
          </View>
        );
      });
  };

  return (
    <ViewShot
      {...getTestId('ViewShot.2506f613-02b0-4888-9ddb-a522cafc0767')}
      ref={viewRef}
      style={styles.container}
      options={captureOptions}>
      <View
        {...getTestId('View.e49d8acd-9e8e-46b7-8b49-4c1376c2afde')}
        style={{paddingHorizontal: AppStylesV2.page_padding}}>
        <View
          {...getTestId('View.debcf072-4a96-432c-bbcb-f0d0374b52e4')}
          style={styles.ticketTopContainer}>
          <View style={{alignItems: 'center', width: '100%'}}>
            <Images
              {...getTestId('Images.d8811cad-cc1f-4749-be46-7478f811bc77')}
              name={'shareurpaylogo'}
              style={[styles.imgStyle]}
              height={Dimensions.get('screen').width * 0.255}
              width={Dimensions.get('screen').width * 0.255}
            />
          </View>
          <PageSpace
            {...getTestId('PageSpace.937700c5-fd18-498f-bae2-38c0402658ff')}
            size={50}
            isHorizontal={false}
          />
          <View
            {...getTestId('View.25c58b34-69ad-4167-9b6a-477ea7a42d3c')}
            style={{width: '100%'}}>
            <View
              {...getTestId('View.b6a5aa51-52bd-45dc-a93e-e14237c488c4')}
              style={styles.titleContainer}>
              <Text
                {...getTestId('Text.32e0531b-828c-4896-a527-680d0eb1b086')}
                size={24}
                weight={'bold'}
                color={AppStylesV2.content_inverted}>
                {props.title}
              </Text>
            </View>
            {topSection()}
          </View>
          <PageSpace
            {...getTestId('PageSpace.5744d190-f0f4-48d6-a875-89cfcc0705e2')}
            size={10}
            isHorizontal={false}
          />
          <View
            {...getTestId('View.f31bba83-54a5-4cba-8031-05d6e471462a')}
            style={[
              styles.circlesContainer,
              {position: 'absolute', bottom: 0},
            ]}>
            <View
              {...getTestId('View.8a2ff4e7-9d10-4222-98fb-3d32959c8628')}
              style={[styles.circle, styles.circleLeft]}
            />
            <View
              {...getTestId('View.ffbe6734-0998-484a-85e7-87fc15b92986')}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              {circles.map((item, index, arr) => (
                <View
                  {...getTestId('View.5af9c93f-eb39-4afd-8f50-abf3227c87cb')}
                  key={index.toString()}
                  style={styles.dashedLine}
                />
              ))}
            </View>
          </View>
        </View>
        <View
          {...getTestId('View.08bbe641-ff38-464b-83cc-c3d094445e43')}
          style={styles.ticketBottomContainer}>
          <View
            {...getTestId('View.8fec9f1a-f138-43a3-bd61-5b8961b6c1e9')}
            style={[styles.circlesContainer, {top: 0}]}>
            <View
              {...getTestId('View.829df595-b6f2-451d-941b-e2c413f10a38')}
              style={[styles.circle, styles.circleLeft]}
            />
            <View
              {...getTestId('View.c7129f4a-169a-46e9-a97c-a95fe3139d1b')}
              style={[styles.circle, styles.circleRight]}
            />
          </View>
          {getBottomSection()}
        </View>
      </View>
    </ViewShot>
  );
};
