import React from 'react';
import {StyleSheet, View} from 'react-native';
import TextV2 from 'src/components/TextV2';
import {useTheme} from 'src/Theme/useTheme';

const Description = (props) => {
  const {AppStylesV2} = useTheme();
  return (
    <View style={[style.container, props.containerStyles]}>
      <TextV2
        align={'center'}
        weight={'regular'}
        size={'16'}
        color={AppStylesV2.content_inverted}>
        {props.description?.text ?? props.description}
        {(props.description?.subText || props.description.highlightedText) && (
          <TextV2
            align={'center'}
            size={'16'}
            color={AppStylesV2.content_secondary}>
            {props.description?.subText || props.description?.highlightedText}
          </TextV2>
        )}
      </TextV2>
    </View>
  );
};

const style = StyleSheet.create({
  container: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 34,
  },
});

export default Description;
