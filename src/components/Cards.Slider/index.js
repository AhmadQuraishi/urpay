// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {Animated, View} from 'react-native';
import {Util} from 'urpay/utils';
import {Indicator} from './indicator';
import style from './style';
import Carousel from '../Reanimated.Carousel/carousel';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  cardHeight: number,
  cardsList: React.Node[],
  initialCardSelectionIndex?: number,
  contentList: React.Node[],
  showIndicator?: boolean,
  onCardChange: (index: number) => void,
  animationStyle?: 'stack' | 'default',
  style: any,
};
export const CardsSlider = ({animationStyle = 'default', showIndicator = true, ...props}: Props): * => {
  const {AppStylesV2} = useTheme();
  const [selectedIndex, setSelectedIndex] = React.useState(
    props.initialCardSelectionIndex || 0
  );
  const screenWidth = React.useRef(
    Util.Functions.GetDeviceDimensions().width
  ).current;
  const topCardWidth = screenWidth * 0.6;
  const scrollAnimationRef = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    setSelectedIndex(props.initialCardSelectionIndex);
  }, [props.initialCardSelectionIndex]);

  const renderItem = ({item, index}) => {
    const Item = item.component;
    return (
      <View
        {...getTestId('View.5af301b3-eb99-419c-aba8-b0d09504a61b')}
        key={index}
        style={[
          style.itemContainer,
          {
            width: '100%',
            // paddingHorizontal: -10,
            height: props.cardHeight - 10 || 100,
            paddingStart: index == 0 ? 20 : 0,
            paddingEnd: index == props.cardsList.length - 1 ? 20 : 0,
          },
        ]}>
        <Item
          {...getTestId('Item.d0d0aca5-2fa9-49f9-9b74-9fcfbfe47da1')}
          id={item.id}
        />
      </View>
    );
  };
  const selectedItem = (index: number) => {
    setSelectedIndex(index);
    if (typeof props.onCardChange === 'function') {
      props.onCardChange(index);
    }
  };

  return (
    <View
      {...getTestId('View.94cbdd4b-b614-429e-ae83-72d282f4b783')}
      style={[style.mainContainer, props.style]}>
      <View
        {...getTestId('View.7e1d3ff8-2e53-42bc-9151-f13661603fb1')}
        style={{
          zIndex: 5,
          alignItems: 'center',
          elevation: 5,
          marginBottom: 10,
        }}>
        {props?.cardsList && props?.cardsList?.length ? (
          <Carousel
            {...getTestId('Carousel.a1d317a6-f91f-4f47-95ac-9a12556e452d')}
            useScrollView={true}
            firstItem={0}
            data={props.cardsList}
            layout={animationStyle}
            renderItem={renderItem}
            sliderWidth={Util.Functions.GetDeviceDimensions().width}
            itemWidth={Util.Functions.GetDeviceDimensions().width - 70}
            onSnapToItem={selectedItem}
            loop={false}
            inactiveSlideScale={0.88}
            inactiveSlideOpacity={1}
            height={props?.sliderHeight ?? props.cardHeight}
            width={Util.Functions.GetDeviceDimensions().width}
            mode="parallax"
          />
        ) : null}
      </View>
      {props?.cardsList?.length > 1 &&
        props?.showIndicator === true &&
        (props?.account ? null : (
          <Indicator
            {...getTestId('Indicator.78be0c6b-dae8-4e69-920f-3997687a2f53')}
            activeIndex={selectedIndex}
            animationVar={scrollAnimationRef}
            length={props.cardsList.length}
            indicatorcolor={AppStylesV2.content_heading}
            width={topCardWidth - (screenWidth - topCardWidth) / 2}
          />
        ))}
    </View>
  );
};
