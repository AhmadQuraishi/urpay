// @flow

import getTestId from 'src/util/getTestId';
import React from 'react';
import {useAsset} from '../IconsV2/helper';

export type Props = {
  name: string,
  width?: number,
  height?: number,
  fill?: string,
  style?: Object,
  stroke?: string,
  colorFilters?: any,
};

function Images(props: Props): any {
  const {style, width, height, name = ''} = props;
  let iconName = 'img#' + name;
  const [IconView, source, customStyle] = useAsset({
    width,
    height,
    name: iconName,
    style,
  });
  return (
    // <View
    //   {...getTestId('View.417421dc-1b66-4dd1-8094-f8208c6b9cac.' + props.name)} style={[style, customStyle]} >
    <IconView
      {...getTestId(
        'ImagesView.9e27ff86-a596-44d3-a508-c45b27dfd032.' + props.name
      )}
      {...source}
      {...props}
      style={[style, customStyle]}
    />
    // </View>
  );
}
export default React.memo(Images);
