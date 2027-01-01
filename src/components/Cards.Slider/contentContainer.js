// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View} from 'react-native';

type Props = {
  content: React.Node,
  index: number,
};
export const CardSliderContentContainer = (props: Props): * => {
  if (props.content?.length > props.index) {
    const Node = props?.content?.[props.index];
    return (
      <>
        <View
          {...getTestId('View.178fb4a2-12f9-43e3-8488-dd47537512ea')}
          style={{width: '100%'}}>
          {!!Node ? (
            <Node
              {...getTestId('Node.8ac4766d-147e-4625-8d20-ecd82b439856')}
              index={props.index}
            />
          ) : null}
        </View>
      </>
    );
  } else {
    return <></>;
  }
};
