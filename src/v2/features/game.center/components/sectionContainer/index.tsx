import React from 'react';
import View from 'src/v2/components/atoms/view';
import SectionHeader from 'src/v2/components/molecules/sectionHeader';
import {useStyle} from 'src/Theme/useStyle';
import {LabelTranslationType} from 'src/v2/components/atoms/text';
import styles from './styles';
import { PageSpace } from 'src/v2/components/molecules/pageSpace';

export interface SectionContainerProps<T> {
  // header: {
  //   label: LabelTranslationType;
  //   onPress?: () => void;
  // };
  tailIcon?: {
    name: string;
    onPress: () => void;
  };
  items: T[];
  renderItem: (item: T, index: number) => React.ReactNode;
  keyExtractor: (item: T, index: number) => string;
}

function SectionContainer<T>({
  // header,
  tailIcon,
  items,
  renderItem,
  keyExtractor,
}: SectionContainerProps<T>) {
  const viewStyle = useStyle(styles);

  return (
    <View style={viewStyle.container}>
      {/* <SectionHeader
        header={header}
        tailIcon={
          tailIcon
            ? {
                name: tailIcon.name,
                onPress: tailIcon.onPress,
              }
            : undefined
        }
        style={viewStyle.header}
      
      /> */}
      <PageSpace/>
      <View style={viewStyle.children}>
        {items.map((item, index) => (
          <View key={keyExtractor(item, index)} style={viewStyle.child}>
            {renderItem(item, index)}
          </View>
        ))}
      </View>
    </View>
  );
}

export default React.memo(SectionContainer);
