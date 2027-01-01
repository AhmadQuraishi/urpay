import * as React from 'react';
import {useCallback} from 'react';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import ExpandingCardWitDetails from 'src/components/expandingCardWithDetails';
import style from './styles';
import {useStyle} from 'src/Theme/useStyle';
import {ItemSpec, ProductTechnicalSpecsProps} from './types';
import {ListView} from 'src/components/ListView';
import Divider from 'src/v2/components/atoms/divider';
import Text from 'src/v2/components/atoms/text';
import Card from 'src/v2/components/atoms/card';
import Icon from 'src/v2/components/atoms/media/icon';
import {useTheme} from 'src/Theme/useTheme';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';

const ProductTechnicalSpecs = ({
  specs,
  containerStyle,
}: ProductTechnicalSpecsProps) => {
  const styles = useStyle(style);
  const {AppStylesV2} = useTheme();
  const [isExpanded, setIsExpanded] = React.useState(false);
  const renderItem = useCallback(
    ({item, index}: {item: ItemSpec; index: number}) => {
      const isLastItem = index === specs.length - 1;
      return (
        <View>
          {index === 0 && <PageSpace size={16} />}
          <View style={styles.mb6}>
            <Text label={item.title} textSize="S" />
          </View>
          <Text
            label={item.description}
            textSize="XS"
            color={AppStylesV2.content_paragraph}
          />
          {isLastItem ? null : (
            <View style={styles.mv10}>
              <Divider type="cell_divider" />
            </View>
          )}
        </View>
      );
    },
    [specs?.length, styles]
  );

  if (!Array.isArray(specs) || specs.length < 1) {
    return null;
  }

  return (
    <Card
      style={containerStyle}
      type="L"
      onPress={() => setIsExpanded(!isExpanded)}>
      <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
        <Text label={{key: 'UrpayStore.Tech.Label3'}} textSize="M" />
        <Icon
          name="mpArrowDownV2"
          style={{transform: [{rotate: isExpanded ? '180deg' : '0deg'}]}}
          width={24}
          height={24}
          fill={AppStylesV2.content_paragraph}
        />
      </View>
      {isExpanded && specs?.map((item, index) => renderItem({item, index}))}
      {/* {isExpanded && (
        <ListView
          listStyle={styles.listWrapperStyles}
          data={specs}
          listContainerStyle={styles.listContainerStyles}
          renderComponent={renderItem}
          isNoLineSeperater={true}
          disableInlineRender
          isSectionList={false}
          extraData={false}
        />
      )} */}
    </Card>
  );
};

export default ProductTechnicalSpecs;
