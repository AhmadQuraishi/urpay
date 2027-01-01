import React from 'react';
import View from 'src/v2/components/atoms/view';
import Text, {LabelTranslationType} from 'src/v2/components/atoms/text';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import styles from './styles';

type DetailItemProps = {
  label: LabelTranslationType;
  value?: LabelTranslationType;
  pageSpace?: number;
};

const DetailItem: React.FC<DetailItemProps> = ({label, value, pageSpace}) => {
  const viewStyles = useStyle(styles);
  const {AppStylesV2} = useTheme();

  return (
    <View>
      <Text label={label} textSize="XS" color={AppStylesV2.content_paragraph} />
      <View style={viewStyles.valueSpace} />
      <Text
        label={value ?? ''}
        textSize="S"
        color={AppStylesV2.content_heading}
      />
      {pageSpace !== 0 ? (
        <>
          <View style={viewStyles.topSpace} />
          <View style={viewStyles.separator} />
          <View style={{height: pageSpace}} />
        </>
      ) : null}
    </View>
  );
};

export default React.memo(DetailItem);
