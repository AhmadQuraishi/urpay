import React, {
  useEffect,
  useImperativeHandle,
  forwardRef,
  useMemo,
  useRef,
  useCallback,
} from 'react';
import { FlatList, View as RNView } from 'react-native';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import Image from 'src/v2/components/atoms/media/image';
import Button from 'src/v2/components/atoms/button';
import BottomSheet from 'src/v2/components/organisms/bottomSheet';
import ChoiceBar from 'src/v2/components/organisms/choiceBar';
import Indicator from 'src/v2/components/atoms/indicator';
import {
  BUTTON_TYPES,
  BUTTON_APPEARANCE,
} from 'src/v2/components/atoms/button/constants';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';
import styles from './styles';
import { useHowItWorksController } from './controller';
import {
  IHowItWorksProps,
  IHowItWorksRef,
  HowItWorksTabId,
  IHowItWorksStep,
} from './types';
import { Util } from 'src/util';

/**
 * HowItWorks Bottom Sheet Component
 * Displays step-by-step instructions for installing eSIM via three methods:
 * Automatic, QR Code, and Manually
 */
const HowItWorks = forwardRef<IHowItWorksRef, IHowItWorksProps>(
  ({ isVisible, onClose }, ref) => {
    const { AppStylesV2 } = useTheme();
    const viewStyle = useStyle(styles);

    const {
      bottomSheetRef,
      currentStepIndex,
      steps,
      totalSteps,
      isLastStep,
      chipsList,
      initialTabIndex,
      selectedTabId,
      flatListRef,
      open,
      close,
      handleTabChange,
      handleNext,
      handleScrollEnd,
      onScrollToIndex,
    } = useHowItWorksController();

    const paddingHr = AppStylesV2.page_padding;
    const itemWidth = useMemo(
      () => Util.Functions.GetDeviceDimensions().width - 4 * paddingHr,
      [paddingHr]
    );

    useImperativeHandle(ref, () => ({
      open,
      close,
    }));

    useEffect(() => {
      if (isVisible) {
        open();
      }
    }, [isVisible, open]);

    const isMomentumActive = useRef(false);

    const onSwipeEnd = useCallback(
      (e: any) => {
        if (!isMomentumActive.current) {
          return;
        }
        const index = Math.round(e.nativeEvent.contentOffset.x / itemWidth);
        if (index >= 0 && index < totalSteps) {
          handleScrollEnd(index);
        }
        isMomentumActive.current = false;
      },
      [totalSteps, handleScrollEnd]
    );

    const renderStepItem = ({
      item,
      index,
    }: {
      item: IHowItWorksStep;
      index: number;
    }) => (
      <View style={{ width: itemWidth, flex: 1 }}>
        <View style={viewStyle.stepCounterRow}>
          <Text
            label={item.preTitle}
            textSize="XS"
            color={AppStylesV2.content_paragraph}
          />
          {totalSteps > 1 && (
            <Text
              label={`${index + 1}/${totalSteps}`}
              textSize="XS"
              color={AppStylesV2.content_paragraph}
            />
          )}
        </View>

        <Text
          label={item.title}
          textSize="L"
          weight="bold"
          color={AppStylesV2.content_heading}
          style={viewStyle.titleText}
        />

        <Text
          label={item.description}
          textSize="XS"
          color={AppStylesV2.content_paragraph}
          style={viewStyle.descriptionText}
          weight="medium"
        />

        <Image
          name={item.imageName}
          width={142}
          height={287}
          resizeMode="contain"
          style={{ alignSelf: 'center' }}
        />
      </View>
    );

    const getItemLayout = useCallback(
      (_: any, index: number) => ({
        length: itemWidth,
        offset: itemWidth * index,
        index,
      }),
      [itemWidth]
    );

    const keyExtractor = useCallback(
      (item: IHowItWorksStep) => item.id + selectedTabId,
      [selectedTabId]
    );

    const onScrollToIndexFailed = useCallback((info) => {
      setTimeout(() => {
        onScrollToIndex(info.index);
      }, 100);
    }, []);

    const renderTabContent = steps.length !== 0 && (
      <View style={viewStyle.contentContainer}>
        <FlatList
          onMomentumScrollBegin={() => {
            isMomentumActive.current = true;
          }}
          scrollEnabled={false}
          extraData={{ selectedTabId, steps }}
          ref={flatListRef}
          key={selectedTabId}
          horizontal
          pagingEnabled
          data={steps}
          keyExtractor={keyExtractor}
          renderItem={renderStepItem}
          showsHorizontalScrollIndicator={false}
          scrollEventThrottle={16}
          // onMomentumScrollEnd={onSwipeEnd}
          getItemLayout={getItemLayout}
          onContentSizeChange={() => {
            onScrollToIndex(0, false);
          }}
          bounces={false}
          onScrollToIndexFailed={onScrollToIndexFailed}
          snapToAlignment="center"
          decelerationRate="fast"
          style={{
            width: itemWidth,
          }}
        />
        {totalSteps > 1 && (
          <View style={viewStyle.paginationContainer}>
            <Indicator
              length={totalSteps}
              activeIndex={currentStepIndex}
              indicatorColor={AppStylesV2.primary}
              indicatorItemColor={AppStylesV2.primary}
            />
          </View>
        )}
      </View>
    );

    const footerComponent = (
      <View style={viewStyle.footerContainer}>
        <Button
          label={isLastStep ? { key: 'GotIt.Button' } : { key: 'General.Next' }}
          type={BUTTON_TYPES.PRIMARY_DEFAULT}
          appearance={BUTTON_APPEARANCE.LARGE}
          onPress={handleNext}
        />
      </View>
    );

    return (
      <BottomSheet
        ref={bottomSheetRef}
        closeButton={true}
        withDragHandle={true}
        scrollEnabled={false}
        panGestureEnabled={true}
        alwaysRendered={true}
        footerComponent={footerComponent}
        onClose={onClose}
      >
        <View
          style={[
            viewStyle.bottomSheetContent,
            { paddingHorizontal: paddingHr },
          ]}
        >
          <ChoiceBar
            contentStyle={viewStyle.tabContainer}
            chipsList={chipsList}
            initialIndex={initialTabIndex}
            onPress={(payload: HowItWorksTabId) => handleTabChange(payload)}
            isFullWidth={true}
          />
          {renderTabContent}
        </View>
      </BottomSheet>
    );
  }
);

export default React.memo(HowItWorks);
