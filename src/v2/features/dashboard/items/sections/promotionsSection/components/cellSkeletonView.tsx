// @flow

import * as React from 'react';


import _ from 'lodash';

import View from 'src/v2/components/atoms/view';

const CellSkeletonView = ({ height, itemWidth }) => {
  return (

    <View
      skeleton={true}
      style={{ width: itemWidth, height: height }}
    />
  );
};

export default React.memo(CellSkeletonView);
