import {useTheme} from 'src/Theme/useTheme';
import View from 'src/v2/components/atoms/view';
import {getScreenWidth} from 'urpay/utils/dimensionsUtil';
import React from 'react';

interface ISkeletonView {
  height: number;
  itemWidth?: number;
}

const CellSkeletonView: React.FC<ISkeletonView> = ({height, itemWidth}) => {
  const {AppStylesV2} = useTheme();
  return (
    
      <View
        skeleton={true}
        style={{width: itemWidth ?? getScreenWidth() - 32, height}}
      />

  );
};

export default React.memo(CellSkeletonView);
