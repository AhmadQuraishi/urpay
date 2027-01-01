
import getTestId from 'urpay/utils/getTestId';
import React, { useCallback } from 'react'
import { Util } from 'urpay/utils/index'
import Carousel from '../Reanimated.Carousel/carousel';
import { View } from 'react-native';
import { useTheme } from 'src/Theme/useTheme';

type Props = {
  data: any,
  itemHeight : number,
  itemWidth: number,
  renderItem: any,
  start? : number,
  end? : number,
  isCenter? : boolean,
  onSnapToItem?: any,
  isGrid?: boolean,
  divider? : number,
  gap? : number,
  mode?:"parallax"|"default",
  modeConfig?:any,
  emptyView?: any
}

const StandardCarousel= ({
  data,
  itemHeight,
  itemWidth,
  renderItem,
  onSnapToItem,
  isGrid,
  divider,
  isCenter,
  start,
  end,
  gap,
  mode,
  modeConfig,
  emptyView
}: Props) => {

  const  { AppStylesV2 } = useTheme()
  const width = Util.Functions.GetDeviceDimensions().width;
  const calculatedSnapOffset = isCenter ? (width - ( itemWidth + divider)) / 2  : 0;

  const RenderItemWrapper = useCallback((item, index) => {
    return (
      <View {...getTestId(`View.996ab40c-3e31-4c44-9463-b5bdda671146.${index}`)} style = {{marginEnd : gap}}>
        {renderItem(item, index)}
      </View>
    );
  })

  return (
    <Carousel {...getTestId('Carousel.ff8df5b6-d2a3-4ba8-9777-2bc00be65e49')}
      contentContainerStyle={[{paddingLeft: start ??  AppStylesV2.page_padding, paddingRight: end ??  AppStylesV2.page_padding}]}
      data={data}
      renderItem={RenderItemWrapper}
      itemWidth={itemWidth}
      width = {width}
      height = {itemHeight}
      snapOffset={calculatedSnapOffset}
      onSnapToItem={onSnapToItem}
      isServices={isGrid}
      mode={mode}
      modeConfig={modeConfig}
      ListEmptyComponent={emptyView}
    />
  );
}
export default StandardCarousel;
