// @flow
import * as React from 'react';
import {Animated, FlatList, View} from 'react-native';
import style from './style';
import {Util} from '../../util';
import {Indicator} from './indicator';
import {CardSliderContentContainer} from './contentContainer';
import Carousel from 'react-native-snap-carousel';

type Props = {
  cardHeight: number,
  cardsList: React.Node[],
  initialCardSelectionIndex?: number,
  contentList: React.Node[],
  onCardChange: (index: number) => void,
  style: any,
};
export const CardsSlider = (props: Props): * => {
  const [selectedIndex, setSelectedIndex] = React.useState(
    props.initialCardSelectionIndex || 0,
  );
  const screenWidth = React.useRef(Util.Functions.GetDeviceDimensions().width)
    .current;
  const topCardWidth = screenWidth * 0.6;
  const scrollAnimationRef = React.useRef(new Animated.Value(0)).current;
  const lastScrollOffset = React.useRef(0);
  const offsetDirection = React.useRef<'right' | 'left'>('right');

  React.useEffect(() => {
    if (typeof props.onCardChange === 'function') {
      props.onCardChange(selectedIndex);
    }
  }, [selectedIndex]);

  const renderItem = ({item, index}) => {
    const itemLocation = topCardWidth * index;
    const padding = (screenWidth - topCardWidth) / 2;
    const Item = item.component;
    return (
      <Animated.View
        style={[
          style.itemContainer,
          {
            width: '100%',
            height: props.cardHeight || 100,
            // transform: [
            //   {
            //     scale: scrollAnimationRef.interpolate({
            //       inputRange: [
            //         itemLocation - padding * 2,
            //         itemLocation - padding,
            //         itemLocation + padding * 2,
            //       ],
            //       outputRange: [0.8, 1, 0.8],
            //       extrapolate: 'clamp',
            //     }),
            //   },
            // ],
          },
        ]}>
        <Item id={item.id} />
      </Animated.View>
    );
  };
  const selectedItem = (index: number) => {
    setSelectedIndex(index);
    props.onCardChange(index);
  };

  const RenderCardsList = () => {
    return (
      <Carousel
        data={props.cardsList}
        renderItem={renderItem}
        sliderWidth={Util.Functions.GetDeviceDimensions().width}
        itemWidth={Util.Functions.GetDeviceDimensions().width * 0.6}
        onSnapToItem={selectedItem}
        loop={true}
      />
    );
  };

  return (
    <View style={[style.mainContainer, props.style]}>
      <View style={{zIndex: 5, alignItems: 'center'}}>
        <RenderCardsList />
      </View>
      {props.cardsList.length > 1 && (
        <Indicator
          activeIndex={selectedIndex}
          animationVar={scrollAnimationRef}
          length={props.cardsList.length}
          indicatorColor={'#000000'}
          width={topCardWidth - (screenWidth - topCardWidth) / 2}
        />
      )}
      <CardSliderContentContainer
        content={props.contentList}
        index={selectedIndex}
      />
    </View>
  );
};
