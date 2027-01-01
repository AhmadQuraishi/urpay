//
import * as React from 'react';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import {useStyle} from 'src/Theme/useStyle';
import style from './styles';
import {useTheme} from 'src/Theme/useTheme';
import Image from 'src/v2/components/atoms/media/image';
import View from 'src/v2/components/atoms/view';
import Avatar from 'src/v2/components/atoms/avatar';
import Text from 'src/v2/components/atoms/text';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';
import CellView from 'src/v2/components/molecules/cellView';
import VerticalCellView from 'src/v2/components/molecules/verticalCellView';
import {getScreenWidth} from 'urpay/utils/dimensionsUtil';

const ItemOptionButton = ({
  item,
  onOptionPressed,
  index,
  isSelected,
  isLoading,
}) => {
  const styles = useStyle(style);
  const colorPalette = React.useMemo(
    () => ['#FF6B8A', '#2F66F6', '#1CC88A', '#52C1FF', '#7E5BEF'],
    []
  );
  const backgroundColor = colorPalette[index % colorPalette.length];
  return (
    <VerticalCellView
      key={index}
      title={item?.name || '          '}
      analyticsLabel={item?.id ? `Category.${item.id}` : undefined}
      skeleton={isLoading}
      fill="white"
      imageName={item?.image} // TODO: images need to be white and can be edited from backend
      onPress={() => {
        onOptionPressed?.(isSelected ? {} : item);
      }}
      backgroundColor={backgroundColor} //TODO: Add background color from backend
      textSize="S"
      iconStyle={styles.iconStyle}
      mainContainerStyle={{width: getScreenWidth(20)}}
      titleProps={{numberOfLines: 2, skeleton: isLoading}}
    />
  );
};

export default ItemOptionButton;
