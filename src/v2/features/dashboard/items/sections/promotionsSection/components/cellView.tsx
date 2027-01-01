import * as React from 'react';
import {View} from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import _ from 'lodash';
import FastImage from 'react-native-fast-image';
import {useStyle} from 'src/Theme/useStyle';
import styles from '../style';
import Text from 'src/v2/components/atoms/text';

const CellView = ({item, index, height, onItemPress}) => {
  const viewStyle = useStyle(styles);

  const combinedStyle = React.useMemo(() => {
    return [viewStyle.mainContainer, {height: height}];
  }, [viewStyle.mainContainer, height]);

  const clickableCombinedStyle = React.useMemo(() => {
    return [viewStyle.clickableView, {height: height}];
  }, [viewStyle.clickableView, {height: height}]);

  const containerCombinedStyle = React.useMemo(() => {
    return [viewStyle.mainContainer, {height: height}];
  }, [viewStyle.mainContainer, height]);

  const onPress = React.useCallback(
    async () => await onItemPress(item, index),
    [onItemPress, item, index]
  );

  return (
    <View key={index} style={containerCombinedStyle}>
      <TouchableOpacity
        activeOpacity={1}
        onPress={onPress}
        key={index}
        style={clickableCombinedStyle}>
        <FastImage
          resizeMode={'cover'}
          onLoadStart={() => {
            //setLoader(true);
          }}
          onLoadEnd={() => {
            //setLoader(false);
          }}
          source={{
            uri: item?.bg,
          }}
          style={combinedStyle}
        />
        <View style={viewStyle.textContainer}>
          <Text
            label={item?.text1}
            textSize="XS"
            weight="bold"
            style={viewStyle.firstText}
            color={viewStyle.firstText.color}
          />
          <Text
            label={item?.text2}
            textSize="XXS"
            weight="regular"
            style={viewStyle.secondText}
            color={viewStyle.secondText.color}
          />
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default React.memo(CellView);
