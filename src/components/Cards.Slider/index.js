// @flow
import * as React from 'react';
import {View, ScrollView, FlatList, Animated} from 'react-native';
import style from './style';
import {Util} from '../../util';
import Text from '../Text';
import {AppStyles} from '../../App.style';
import {Indicator} from './indicator';
import {CardSliderContentContainer} from './contentContainer';

type Props = {
    cardHeight: number,
    cardsList: React.Node[],
    initialCardSelectionIndex?: number,
    contentList: React.Node[],
    onCardChange: (index: number)=>void,
    style: any,
};
export const CardsSlider = (props: Props): * => {
    const [selectedIndex, setSelectedIndex] = React.useState(props.initialCardSelectionIndex || 0);
    const screenWidth = React.useRef(Util.Functions.GetDeviceDimensions().width).current;
    const topCardWidth = screenWidth * 0.6;
    const flatListRef = React.useRef();
    const scrollAnimationRef = React.useRef(new Animated.Value(0)).current;
    const lastScrollOffset = React.useRef(0);
    const offsetDirection = React.useRef<'right' | 'left'>('right');

    React.useEffect(() => {
        if (typeof props.onCardChange === 'function') {
            props.onCardChange(selectedIndex);
        }
    }, [selectedIndex]);

    React.useEffect(() => {
        if (flatListRef) {
            flatListRef.current?.scrollToIndex({animated: true, index: 1, viewPosition: 0.5});
        }
    }, [flatListRef]);

    const renderItem = ({item, index}) => {
            const itemLocation = topCardWidth * index;
            const padding = (screenWidth - topCardWidth) / 2;
            const Item = item.component;
            return (
                <Animated.View style={
                    [
                        style.itemContainer,
                        {
                            width: topCardWidth,
                            height: props.cardHeight || 100,
                            transform: [{
                                scale: scrollAnimationRef.interpolate({
                                    inputRange: [itemLocation - (padding * 2), (itemLocation - padding), itemLocation + (padding * 2)],
                                    outputRange: [0.8, 1, 0.8],
                                    extrapolate: 'clamp',
                                }),
                            }],
                        },
                    ]}>
                    <Item id={item.id}/>
                </Animated.View>
            );
        }
    ;

    const getItemLayout = (data, index) => {
            return ({length: topCardWidth, offset: topCardWidth * index, index});
        }
    ;

    const setDirection = (({nativeEvent}) => {
            if (nativeEvent.contentOffset.x > lastScrollOffset.current) {
                offsetDirection.current = 'right';
            } else {
                offsetDirection.current = 'left';
            }
            lastScrollOffset.current = nativeEvent.contentOffset.x;
        }
    );

    const onScrollEnd = ({nativeEvent}) => {
            const padding = ((screenWidth - topCardWidth) / 2);
            const xPosition = nativeEvent.contentOffset.x;
            let index;
            if (offsetDirection.current === 'left') {
                //going left. round down
                index = Math.floor((xPosition + padding) / (topCardWidth));
            } else {
                index = Math.ceil((xPosition + padding) / (topCardWidth));
            }

            const lastCardIndex = props.cardsList.length - 1;
            Util.Functions.LayoutAnimation('easeInEaseOut');
            if (index > lastCardIndex) {
                flatListRef.current?.scrollToIndex({animated: true, index: lastCardIndex, viewPosition: 0.5});
                setSelectedIndex(lastCardIndex);
            } else {
                flatListRef.current?.scrollToIndex({animated: true, index: index < 0 ? 0 : index, viewPosition: 0.5});
                setSelectedIndex(index < 0 ? 0 : index);
            }
        }
    ;

    const RenderCardsList = () => {
            if (props.cardsList.length === 1) {
                return (renderItem({item: props.cardsList[0], index: 0}));
            }
            return (
                <FlatList ref={flatListRef}
                          showsHorizontalScrollIndicator={false}
                          scrollEventThrottle={16}
                          onScroll={Animated.event([{nativeEvent: {contentOffset: {x: scrollAnimationRef}}}], {
                              listener: setDirection,
                              useNativeDriver: false,
                          })}
                          onScrollEndDrag={onScrollEnd}
                          horizontal={true}
                          disableIntervalMomentum={false}
                          decelerationRate={'fast'}
                          contentContainerStyle={{alignItems: 'center'}}
                          data={props.cardsList}
                          getItemLayout={getItemLayout}
                          renderItem={renderItem}
                          keyExtractor={(item) => item.id}/>
            );
        }
    ;


    return (
        <View style={[style.mainContainer, props.style]}>
            <View style={{zIndex: 5, alignItems: 'center'}}>
                {RenderCardsList()}
            </View>
            {
                props.cardsList.length > 1 &&
                <Indicator animationVar={scrollAnimationRef} length={props.cardsList.length} indicatorColor={'#000000'}
                           width={topCardWidth - ((screenWidth - topCardWidth) / 2)}/>
            }
            <CardSliderContentContainer content={props.contentList} index={selectedIndex}/>
        </View>
    );
};
