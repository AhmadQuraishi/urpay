// @flow

import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import IconsV2 from 'src/components/IconsV2';
import Text from 'src/components/TextV2/TextV2';
import {PageSpace} from 'urpay/components';
import styles from './styles';
import {useTheme} from 'src/Theme/useTheme';

export const ExpandingListWrapper = (props: any): any => {
  const {AppStylesV2} = useTheme();
  const {expanded, setExpanded, children} = props ?? {};
  const {t} = useTranslation();

  const handleExpand = () => {
    setExpanded((pre) => !pre);
  };

  if (!children || !children?.length) {
    return <></>;
  }

  return (
    <View >
      {children[0]}
      {!expanded && children?.length > 1 && (
        <View
          
          style={styles.collapseContainer}>
          {children[1]}
        </View>
      )}
      {expanded
        ? children.slice(1).map((child) => {
            return child;
          })
        : null}
      {children.length > 1 && (
        <TouchableOpacity
          
          onPress={handleExpand}
          style={styles.collapseExpandButton}>
          <Text
            
            size={'14'}
            color={AppStylesV2.button_primary}>
            {expanded ? t('Hide.Button') : t('ViewAll.Button')}
          </Text>
          <PageSpace
            
            isHorizontal={true}
            size={4}
          />
          <IconsV2
            
            name={expanded ? 'dmpSplit-arrow-up' : 'dmpSplit-arrow-down'}
            width={20}
            height={20}
            fill={AppStylesV2.button_primary}
          />
        </TouchableOpacity>
      )}
    </View>
  );
};
