import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import Text from '../../../../components/TextV2';
import IconsV2 from '../../../../components/IconsV2';
import { useTheme } from 'src/Theme/useTheme';

const NotificationBody = ({
  icon,
  title,
  date,
  description,
  titleColor,
  numberOfLines,
}) => {
  const { AppStylesV2 } = useTheme();
  return (
    <View style={styles.mainContainer}>
      <View
        {...getTestId('View.7272e094-ffa1-46a5-8247-40711d666040')}
        style={styles.container}
      >
        <View
          {...getTestId('View.cf81b100-1875-47f3-a077-818658fd39d7')}
          style={styles.iconContainer}
        >
          <IconsV2
            {...getTestId('IconsV2.5c53da11-db45-4ec8-956e-388f10c6e74c')}
            name={icon}
            color={titleColor}
          />
          <Text
            {...getTestId('Text.5f8d4150-a9d0-462e-8b75-82148d1c092f')}
            color={AppStylesV2.content_paragraph}
            size={14}
            weight="bold"
            style={styles.title}
          >
            {title}
          </Text>
        </View>
        <Text
          {...getTestId('Text.680e6ed2-b7bf-4a7b-99df-a9a46b1be02e')}
          size={11}
          color={AppStylesV2.content_paragraph}
          style={styles.date}
        >
          {date}
        </Text>
      </View>
      <Text
        {...getTestId('Text.e5c9d62f-c996-46cb-86a0-ec1c4b223a9e')}
        numberOfLines={numberOfLines}
        ellipsizeMode="tail"
        size={11}
        color={AppStylesV2.content_paragraph}
        style={styles.description}
      >
        {description}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: { paddingHorizontal: 16 },
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  iconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    marginHorizontal: 6,
  },
  date: {
    marginEnd: 8,
  },
  description: {
    marginTop: 4,
    fontWeight: '400',
  },
});

export default NotificationBody;
