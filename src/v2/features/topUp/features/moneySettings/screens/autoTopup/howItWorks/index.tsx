import React, {useCallback, useMemo, useRef} from 'react';
import {FlatList, View} from 'react-native';

import Screen from 'src/v2/components/templates/screens/screen';
import {IScreenFooterProps} from 'src/v2/components/molecules/screenFooter';
import {useStyle} from 'src/Theme/useStyle';

import  styles  from './styles';
import useController from './controller';
import Slide from 'src/v2/features/topUp/features/moneySettings/components/slide';
import StepProgress from 'src/v2/features/topUp/features/moneySettings/components/stepProgress';

const HowItWorks: React.FC = () => {
  const viewStyle = useStyle(styles);

  const {
    width,
    slides,
    selectedIndex,
    setSelected,
    onScroll,
    onNext,
    headerProps,
    listRef,
    itemWidth,
    onNextPress,
    stepLabels,
  } = useController();

  
  
  const renderItem = useCallback(({item}) => {
    return (
      <View style={viewStyle.slideritemStyle}>
        <Slide source={item.image} />
      </View>
    );
  }, [width]);

  const keyExtractor = useCallback((item, index) => String(item.id ?? index), []);




  const footerProps: IScreenFooterProps = useMemo(
    () => ({
      primaryButton: {
        label: {key: 'General.Next'},
        onPress: onNextPress,
      },
    }),
    [onNextPress]
  );



  return (
    <Screen headerProps={headerProps} footerProps={footerProps}>
      <View style={viewStyle.container}>
        <FlatList
          ref={listRef}
          data={slides}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
          onScroll={onScroll}
          scrollEventThrottle={16}
          contentContainerStyle={viewStyle.listContent}
          snapToInterval={itemWidth}
          snapToAlignment={'start'}
          getItemLayout={(data, index) => ({length: itemWidth, offset: itemWidth * index, index})}
          decelerationRate="fast"
        />

        <StepProgress
          style={viewStyle.stepper}
          current={selectedIndex}
          labels={stepLabels}
        />
      </View>
    </Screen>
  );
};

export default React.memo(HowItWorks);


