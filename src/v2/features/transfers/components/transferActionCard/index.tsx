import React from 'react';
import { useStyle } from 'src/Theme/useStyle';
import Card from 'src/v2/components/atoms/card';
import CellView from 'src/v2/components/molecules/cellView';
import styles from './styles';
import { LabelTranslationType } from 'src/v2/components/atoms/text';
import VerticalCellView from 'src/v2/components/molecules/verticalCellView';

export type TransferActionCardProps = {
  title: LabelTranslationType;
  subtitle?: LabelTranslationType;
  iconName: string;
  onPress: () => void;
  ishorizontal?: boolean;
  pageKey?: string;
};

const TransferActionCard = ({
  title,
  subtitle,
  iconName,
  onPress,
  ishorizontal = false,
}: TransferActionCardProps) => {
  const style = useStyle(styles);

  return (
    <Card
      style={style.quickActionCard}
      onPress={onPress}
      analyticsLabel={title}>
      <VerticalCellView
        iconName={iconName}
        size={'small'}
        title={title}
        titleProps={{
          numberOfLines: 2,
          align: 'start',
          style: { width: '100%' },
        }}
        textSize="XS"
        subtitle={subtitle}
        subtitleProps={{ numberOfLines: 1, textSize: 'XS' }}
        onPress={onPress}
        mainContainerStyle={
          ishorizontal
            ? style.mainContainerHorizontalStyle
            : style.mainContainerVerticalStyle
        }
        containerStyle={style.containerStyle}
      />
    </Card>
  );
};

export default React.memo(TransferActionCard);
