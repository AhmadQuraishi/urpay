import React, {useRef, useEffect} from 'react';
import {Dimensions} from 'react-native';
import ViewShot from 'react-native-view-shot';
import {useStyle} from 'src/Theme/useStyle';
import Text from 'src/v2/components/atoms/text';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';
import styles from './style';
import View from 'src/v2/components/atoms/view';
import Divider from 'src/v2/components/atoms/divider';
import Image from 'src/v2/components/atoms/media/image';
import { AppStylesV2 } from 'src/AppV2.style';

const circles = Array(40).fill(1);

export type AccountViewShotProps = {
  onCaptureImage?: (uri: string) => void;
  list: Array<{label: string; value: string | React.ReactNode}>;
  title?: string;
  savedFileName?: string;
  topSectionLabel?: string;
  topSectionValue?: string | React.ReactNode;
  logo?: string;
};

const AccountViewShot: React.FC<AccountViewShotProps> = ({
  onCaptureImage,
  list,
  title,
  topSectionLabel,
  topSectionValue,
  logo,
  savedFileName
}) => {
  const viewStyle = useStyle(styles);
  const viewRef = useRef<ViewShot>(null);

  const generateRandomInteger = () => {
    const lowCeil = 10000;
    const highFloor = 100000000;
    return Math.floor(lowCeil + Math.random() * (highFloor - lowCeil));
  };

  const captureOptions = {
    fileName: savedFileName || `urpay-${generateRandomInteger()}-details`,
    format: 'jpg' as const,
    quality: 0.9,
  };

  useEffect(() => {
    let cancelled = false;
    const timer = setTimeout(async () => {
      const current = viewRef.current;
      if (current && onCaptureImage && !cancelled) {
        try {
          const uri = await current.capture();
          if (!cancelled) {
            onCaptureImage(uri);
          }
        } catch (err) {
          console.error('AccountViewShot capture failed:', err);
        }
      }
    }, 500);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [onCaptureImage]);

 const renderBottomSection = () => (
  <>
    <PageSpace size={20} />
    {list.map((item, index) => (
      <View style={viewStyle.detailsView} key={index}>
        <View style={viewStyle.verticalPadding12}>
          <Text weight="regular" textSize="S" label={{key: item.label}} color={AppStylesV2.content_paragraph}/>
          <PageSpace size={4} />
          {typeof item.value === 'string' ? (
            <Text weight="regular" textSize="M" label={{key: item.value}} color={AppStylesV2.content_body}/>
          ) : (
            item.value
          )}
        </View>
        {/* {index !== list.length - 1 && <Divider type="cell_divider" />} */}
      </View>
    ))}
  </>
);

const renderTopSection = () => (
  <View style={viewStyle.centerAligned}>
    {logo && (
      <View style={viewStyle.logoContainer}>
        <Image name={logo} width={92} height={89} resizeMode="contain" fill={AppStylesV2.content_body}/>
      </View>
    )}
    <Text textSize="XS" label={{key: topSectionLabel || ''}} color={AppStylesV2.content_body}/>
    <PageSpace size={8} />
    {typeof topSectionValue === 'string' ? (
      <Text textSize="XXL" label={{key: topSectionValue}} color={AppStylesV2.content_body}/>
    ) : (
      topSectionValue
    )}
  </View>
);

  return (
    <ViewShot
      ref={viewRef}
      style={viewStyle.container}
      options={captureOptions}>
      <View style={viewStyle.viewContainer}>
        <View style={viewStyle.ticketTopContainer}>
          
          <View style={viewStyle.fullWidth}>
            <View style={viewStyle.titleContainer}>
              <Text
                weight="bold"
                textSize="XXL"
                color={AppStylesV2.content_body}
                label={{key: title || ''}}
              />
            </View>
            {renderTopSection()}
          </View>
          <PageSpace size={10} />
          <View
            style={[
              viewStyle.circlesContainer,
              {position: 'absolute', bottom: 0},
            ]}>
            <View style={[viewStyle.circle, viewStyle.circleLeft]} />
            <View style={viewStyle.rowCenter}>
              {circles.map((_, i) => (
                <View key={i} style={viewStyle.dashedLine} />
              ))}
            </View>
          </View>
        </View>

        <View style={viewStyle.ticketBottomContainer}>
          <View style={[viewStyle.circlesContainer, {top: 0}]}>
            <View style={[viewStyle.circle, viewStyle.circleLeft]} />
            <View style={[viewStyle.circle, viewStyle.circleRight]} />
          </View>
          {renderBottomSection()}
        </View>
      </View>
    </ViewShot>
  );
};

export default React.memo(AccountViewShot);
