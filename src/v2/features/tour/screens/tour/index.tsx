import React, {useMemo} from 'react';
import {View} from 'react-native';
import Carousel from 'react-native-snap-carousel';
import OnBoardingSlide from 'src/v2/features/tour/components/onBoardingSlide';
import style from 'src/v2/features/tour/screens/tour/styles';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import {useController} from './useController';
import Screen from 'src/v2/components/templates/screens/screen';
import {IScreenFooterProps} from 'src/v2/components/molecules/screenFooter';
import Indicator from 'src/v2/components/atoms/indicator';
import Header from 'src/v2/components/atoms/header';
import SubTitle from 'src/v2/components/atoms/subTitle';

const Tour: React.FC = () => {
  const styles = useStyle(style);
  const {AppStylesV2} = useTheme();
  const {
    width,
    onBoardingData,
    BOARDING_SCREEN_LENGTH,
    selectedIndex,
    setSelected,
    next,
    onScroll,
    isGetStarted,
    textFadeAnimation,
    textFadeInAnimation,
    skip,
  } = useController();

  const renderSliderItem = ({item, index}) => {
    return (
      <OnBoardingSlide
        key={`OnBoardingSlide-${index}`}
        data={item}
        textFadeAnimation={textFadeAnimation}
      />
    );
  };

  const footerProps: IScreenFooterProps = useMemo(
    () => ({
      secondaryButton: isGetStarted
        ? undefined
        : {
            label:
              selectedIndex === 0 ? {key: 'Skip.Button'} : {key: 'Back.Button'},
            onPress:
              selectedIndex === 0 ? skip : () => setSelected(selectedIndex - 1),
          },
      primaryButton: {
        label: isGetStarted
          ? {key: 'GetStarted.Button'}
          : {key: 'General.Next'},
        onPress: next,
      },
      horizontal: true,
    }),
    [selectedIndex, isGetStarted, skip, next, setSelected]
  );

  return (
    <Screen
      contentStyle={styles.container}
      footerProps={footerProps}
      headerProps={{
        type:"default"
      }}
      skipScreenPaddingTop>
      {/* Image Section */}
      <View style={styles.imageContainer}>
        <Carousel
          data={onBoardingData}
          vertical={false}
          renderItem={renderSliderItem}
          sliderWidth={width}
          itemWidth={width}
          hasParallaxImages={true}
          firstItem={selectedIndex}
          loop={false}
          onScroll={onScroll}
          onMomentumScrollEnd={() => {
            textFadeInAnimation.start();
          }}
          containerCustomStyle={styles.carouselContainer}
          contentContainerCustomStyle={styles.CarouselContentContainer}
          autoplay={false}
          onSnapToItem={setSelected}
          inactiveSlideOpacity={1}
        />
      </View>

      {/* Content Section */}
      <View style={styles.content}>

        <SubTitle
          textSize="M"
          label={{key: onBoardingData[selectedIndex]?.description}}
          style={styles.description}
          align='center'
        />

        {/* Pagination */}
        <View style={styles.paginationContainer}>
          <Indicator
            indicatorItemColor={AppStylesV2.button_primary}
            activeIndex={selectedIndex}
            indicatorColor={AppStylesV2.button_secondary}
            length={BOARDING_SCREEN_LENGTH}
          />
        </View>
      </View>
    </Screen>
  );
};

export default Tour;
