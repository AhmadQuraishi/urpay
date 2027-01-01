import React from 'react';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import Icon from 'src/v2/components/atoms/media/icon';
import Loader from 'src/v2/components/atoms/loader';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import styles from './styles';

type EmptyRequestListProps = {
  isSubmitting: boolean;
  selectedTabIndex: number;
};

const EmptyRequestList: React.FC<EmptyRequestListProps> = ({
  isSubmitting,
  selectedTabIndex,
}) => {
  const viewStyles = useStyle(styles);
  const {AppStylesV2} = useTheme();

  if (isSubmitting) {
    return <Loader />;
  }

  const isPending = selectedTabIndex === 0;

  return (
    <View style={viewStyles.container}>
      <Icon name="EmptyEidya" width={120} height={120} />
      <Text
        label={{
          key: isPending
            ? 'FWRevamp.RejectSuccess.Title'
            : 'FWRevamp.Colsed.Title',
        }}
        color={AppStylesV2.content_paragraph}
        textSize="XL"
        align="center"
        style={viewStyles.title}
      />
      <Text
        label={{
          key: isPending
            ? 'FWRevamp.RejectSuccess.Description'
            : 'FWRevamp.Colsed.Description',
        }}
        color={AppStylesV2.content_paragraph}
        textSize="S"
        weight="light"
        align="center"
        style={viewStyles.description}
      />
    </View>
  );
};

export default React.memo(EmptyRequestList);
