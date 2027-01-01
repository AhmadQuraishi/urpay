import * as React from 'react';
import {View} from 'react-native';

import Card from 'src/components/CardV2';
import ExpandingCardWitDetails from 'src/components/expandingCardWithDetails';
import LabelValueColumn from 'src/components/LabelValueV2/LabelValueColumn';
import getTestId from 'src/util/getTestId';

type Props = {
  title:String,
  data:any[]
};
export const RequestDetailsSection = (props: Props) => {
  return (
    <View
      {...getTestId('View.ce20f306-b0b2-4dc4-b4eb-37576b56e4ea')}
      style={{paddingHorizontal: 16}}>
      <Card>
        <ExpandingCardWitDetails
          defaultExpanded={true}
          title={(props.title, props.title)}
          withDivider={false}>
          <LabelValueColumn data={props.data} />
        </ExpandingCardWitDetails>
      </Card>
    </View>
  );
};
