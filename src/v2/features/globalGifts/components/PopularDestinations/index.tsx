import React, {useCallback} from 'react';
import {useStyle} from 'src/Theme/useStyle';
import View from 'src/v2/components/atoms/view';
import Text, {LabelTranslationType} from 'src/v2/components/atoms/text';
import Flag from 'src/v2/components/molecules/flag';
import ScrollContainer from 'src/v2/components/atoms/scrollContainer';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import styles from './styles';

export interface IPopularDestination {
  code: string;
  name: string;
}

export interface IPopularDestinationsProps {
  titleLabel: LabelTranslationType;
  destinations: IPopularDestination[];
  onSelect: (code: string) => void;
}

const PopularDestinations: React.FC<IPopularDestinationsProps> = ({
  titleLabel,
  destinations,
  onSelect,
}) => {
  const viewStyle = useStyle(styles);

  const renderItem = useCallback(
    (item: IPopularDestination) => (
      <TouchableOpacity
        key={item.code}
        style={viewStyle.item}
        onPress={() => onSelect(item.code)}>
        <Flag
          countryIsoCode={item.code}
          type="flat"
          size={40}
          style={viewStyle.flag}
        />
        <Text
          label={item.name}
          textSize="XS"
          weight="medium"
          align="center"
          style={viewStyle.label}
        />
      </TouchableOpacity>
    ),
    [onSelect, viewStyle]
  );

  if (!destinations?.length) {
    return null;
  }

  return (
    <View style={viewStyle.container}>
      <Text label={titleLabel} textSize="L" weight="bold" />
      <ScrollContainer isHorizontal contentStyle={viewStyle.list}>
        {destinations.map(renderItem)}
      </ScrollContainer>
    </View>
  );
};

export default React.memo(PopularDestinations);
