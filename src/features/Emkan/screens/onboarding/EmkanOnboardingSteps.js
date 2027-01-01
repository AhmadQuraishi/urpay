//@flow

import type {Node} from 'react';
import React, {Fragment} from 'react';
import {StyleSheet, View} from 'react-native';
import IconsV2 from 'src/components/IconsV2';
import Text from 'src/components/TextV2/TextV2';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  data: string[],
  type: 'text' | 'step',
};

export const EmkanOnboardingSteps = ({data, type}: Props): Node => {
  const styles = useStyle(style);
  const {AppStylesV2} = useTheme();

  return (
    <View style={styles.container}>
      {data.map((item, index, arr) => (
        <Fragment key={index.toString()}>
          <View style={styles.itemContainer}>
            {type === 'step' ? (
              <View style={[styles.stepperContainer, {backgroundColor: item}]}>
                <Text size="18" color={AppStylesV2.content_inverted}>
                  {index + 1}
                </Text>
              </View>
            ) : (
              <Text
                style={styles.text}
                align="center"
                color={AppStylesV2.content_paragraph}>
                {item}
              </Text>
            )}
          </View>
          {arr.length - 1 === index ? null : (
            <View style={styles.arrowIconContainer}>
              {type === 'text' ? null : (
                <IconsV2
                  name="ArrowRight"
                  fill={AppStylesV2.background_warning}
                  width={24}
                  height={24}
                />
              )}
            </View>
          )}
        </Fragment>
      ))}
    </View>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    text: {width: '100%'},
    arrowIconContainer: {flex: 1, alignItems: 'center'},
    stepperContainer: {
      borderRadius: 42,
      width: 42,
      height: 42,
      alignItems: 'center',
      justifyContent: 'center',
    },
    itemContainer: {flex: 1, alignItems: 'center'},
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-around',
      width: '80%',
    },
  });
