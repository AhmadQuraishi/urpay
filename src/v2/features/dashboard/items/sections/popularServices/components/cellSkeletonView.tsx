// @flow

import * as React from 'react';
import _ from 'lodash';
import { useTheme } from 'src/Theme/useTheme';
import { getScreenWidth } from 'urpay/utils/dimensionsUtil';
import View from 'src/v2/components/atoms/view';

interface ISkeletonView {
  height: number;
  itemWidth?: number;
}

const CellSkeletonView: React.FC<ISkeletonView> = ({ height, itemWidth }) => {
  const { AppStylesV2 } = useTheme();
  return (
    <View>
      <View
        skeleton={true}
        style={
          { marginHorizontal: 16, 
            width: itemWidth ?? getScreenWidth() - 32, 
            height: height }
          }
      />
    </View>
  );
};

export default React.memo(CellSkeletonView);
