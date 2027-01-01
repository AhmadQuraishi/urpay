import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {View, StyleSheet} from 'react-native';
import IconsV2 from '../../../components/IconsV2';
import TextV2 from '../../../components/TextV2';
import {useTheme} from 'src/Theme/useTheme';

const EmptyComponent = ({title, description, iconName, style}) => {
  const {AppStylesV2} = useTheme();

  return (
    <View
      {...getTestId('View.e17acb8e-6a37-4bae-b7e3-244d44bdace1')}
      style={[styles.container, style]}>
      <IconsV2
        {...getTestId('IconsV2.dfafd04d-9937-4d20-b87e-c6c73814398a')}
        name={iconName}
        width={62}
        height={62}
      />
      <TextV2
        {...getTestId('TextV2.cbaf8f3d-cf66-4653-a35f-f6920b8bede0')}
        style={styles.title}
        color={AppStylesV2.content_paragraph}
        size={24}>
        {title}
      </TextV2>
      <TextV2
        {...getTestId('TextV2.d7a4b768-d0ea-40ef-8ed7-d8dc578f3871')}
        style={styles.subtitle}
        size={14}
        weight={'light'}>
        {description}
      </TextV2>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  icon: {
    fontSize: 50, // Adjust size as needed
    marginBottom: 10, // Adjust spacing as needed
  },
  title: {
    fontSize: 22, // Adjust font size as needed
    marginVertical: 10, // Adjust spacing as needed
  },
  subtitle: {
    fontSize: 16, // Adjust font size as needed
  },
});

export default EmptyComponent;
