import React, { forwardRef, useImperativeHandle, useRef } from 'react';
import ViewShot, { captureRef } from 'react-native-view-shot';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import Divider from 'src/v2/components/atoms/divider';
import Image from 'src/v2/components/atoms/media/image';
import { PageSpace } from 'src/v2/components/molecules/pageSpace';
import { useStyle } from 'src/Theme/useStyle';
import { style } from './styles';
import { AppStylesV2 } from 'src/AppV2.style';

const circles = Array(40).fill(1);

export interface ShareableTransactionViewProps {
  title?: string;
  list?: Array<{
    id: string, label: string, value?: string, amount?: string | number, currency?: string;
  }>,
  savedFileName?: string;
  onCaptured?: (uri: string) => void;
};

export type ShareableTransactionViewRef = {
  capture: () => Promise<string>;
};

const ShareableTransactionView = forwardRef<ShareableTransactionViewRef, ShareableTransactionViewProps>(
  ({
    title = 'neopMusaned.Summary.Title',
    list,
    savedFileName,
    onCaptured,
  }, ref) => {
    const viewRef = useRef<View>(null);
    const viewStyle = useStyle(style);

    const generateRandomInteger = () => {
      const lowCeil = Math.ceil(10000);
      const highFloor = Math.floor(100000000);
      const randomFloat = lowCeil + Math.random() * (highFloor - lowCeil);
      return Math.floor(randomFloat);
    }

    useImperativeHandle(ref, () => ({
      capture: async () => {
        if (viewRef.current) {
          const uri = await captureRef(viewRef, {
            fileName: savedFileName || `urpay-${generateRandomInteger()}-details`,
            format: 'png',
            quality: 0.9,
          });
          onCaptured?.(uri);
          return uri;
        }
        throw new Error('View ref not found');
      },
    }));

    return (
      <ViewShot ref={viewRef} style={viewStyle.container}>
        <View style={viewStyle.viewContainer}>
          <View style={viewStyle.ticketTopContainer}>
            <View style={viewStyle.fullWidth}>
              <View style={viewStyle.centerAligned}>
                <View style={viewStyle.logoContainer}>
                  <Image
                    name='ThumbsUp'
                    width={92}
                    height={89}
                    resizeMode="contain"
                    fill={AppStylesV2.content_body}
                  />
                </View>
              </View>
              <View style={viewStyle.titleContainer}>
                <Text
                  weight="bold"
                  textSize="XXL"
                  color={AppStylesV2.content_body}
                  label={{ key: title }}
                />
              </View>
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
            <PageSpace size={20} />
            {list?.map((item, index) => (
              <View style={viewStyle.detailsView} key={item.id}>
                <View style={viewStyle.verticalPadding12}>
                  <Text
                    weight="regular"
                    textSize="XXS"
                    label={{ key: item.label }}
                    color={AppStylesV2.content_body}
                  />
                  <PageSpace size={4} />
                  {item?.amount !== undefined ? (
                    <AmountLabel
                      style={viewStyle.amountAlign}
                      amount={item.amount}
                      currency={item.currency}
                      amountSize="S"
                      currencySize="S"
                      decimalSize="S"
                    />
                  ) : (
                    <Text
                      weight="regular"
                      textSize="S"
                      label={item.value as any}
                      color={AppStylesV2.content_body}
                    />
                  )}
                </View>
              </View>
            ))}
          </View>
        </View>
      </ViewShot>
    );
  }
);

export default React.memo(ShareableTransactionView);
