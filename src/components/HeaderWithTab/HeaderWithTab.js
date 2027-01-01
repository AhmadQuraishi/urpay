// @flow

import getTestId from 'urpay/utils/getTestId';
import {StyleSheet, View} from 'react-native';
import React from 'react';
import {AppHeader} from '../AppHeaderV2';
import {useNavigation} from '@react-navigation/core';
import Button from '../ButtonV2';
import type {Node} from 'react';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

type IProps = {
  activeIndex: number,
  onTabChange: any,
  headerTitle?: string,
  tabs: string[],
  backAction?: () => void,
  rightIcon?: any,
};

const HeaderWithTab = ({
  activeIndex,
  onTabChange,
  headerTitle,
  tabs,
  backAction,
  rightIcon,
}: IProps): Node => {
  const styles = useStyle(style);
  const {AppStylesV2} = useTheme();

  const navigation = useNavigation();

  return (
    <React.Fragment>
      <AppHeader
        type="ACTION"
        headerText={headerTitle}
        leftIcon={{
          icon: 'ArrowLeft',
          fill: AppStylesV2.content_inverted,
          action: () => (backAction ? backAction() : navigation.goBack()),
        }}
        rightIcon={rightIcon}
      />
      <View
        {...getTestId('View.c857692f-d9ed-48c3-8aaa-fcce1fd78706')}
        style={styles.tabBackgroundContainer}>
        {tabs.map((item, index) => {
          const isActive = index === activeIndex;
          return (
            <View
              {...getTestId('View.59843283-dbce-4203-aa3d-290975db142d')}
              key={`HeaderWithTab-${index}`}
              style={styles.tabContainer}>
              <Button
                type={isActive ? 'primary' : 'transparent'}
                size={'medium'}
                fontStyle={{
                  color: AppStylesV2.content_inverted,
                  fontSize: 14,
                }}
                label={item}
                action={() => {
                  onTabChange(index);
                }}
                style={{}}
                cornerRadius={12}
              />
            </View>
          );
        })}
      </View>
    </React.Fragment>
  );
};

export default HeaderWithTab;

const style = (AppStylesV2) =>
  StyleSheet.create({
    headerContainer: {
      backgroundColor: AppStylesV2.primary,
      borderBottomLeftRadius: 20,
      borderBottomRightRadius: 20,
    },
    tabBackgroundContainer: {
      flexDirection: 'row',
      backgroundColor: AppStylesV2.background_light_10,
      marginHorizontal: 16,
      marginTop: 24,
      borderRadius: 16,
      padding: 4,
    },
    tabContainer: {
      flex: 1,
    },
  });
