// @flow

import * as React from 'react';

import type {DMPListEmptyComponentProps} from './types';
import {View} from 'react-native';
import IconsV2 from 'src/components/IconsV2';
import style from './styles';
import Text from 'src/components/TextV2/TextV2';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

const DMPListEmptyComponent = ({
  title,
  description,
  icon,
}: DMPListEmptyComponentProps): React.Node => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  return (
    <View
      
      style={styles.emptyContainer}>
      <View
        
        style={styles.emptyIconWrapper}>
        <IconsV2
          
          name={icon}
          width={56}
          height={56}
          stroke={AppStylesV2.content_paragraph}
        />
      </View>
      <Text
        
        size="24"
        align="center"
        color={AppStylesV2.content_paragraph}>
        {title}
      </Text>
      <Text
        
        weight="light"
        size="14"
        align="center"
        color={AppStylesV2.content_paragraph}
        style={styles.mt8}>
        {description}
      </Text>
    </View>
  );
};

export default DMPListEmptyComponent;
