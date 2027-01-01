import React, {useMemo} from 'react';
import Card from '../../atoms/card';
import SectionHeader, {
  ISectionHeaderProps,
} from '../../molecules/sectionHeader';
import CellView, {ICellViewProps} from '../../molecules/cellView';
import {CARD_SHADOW_STYLES} from '../../atoms/card/constants';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';

type CardProps = Omit<React.ComponentProps<typeof Card>, 'children'>;

interface ICardWithCellProps {
  cardProps?: CardProps;
  sectionHeaderProps?: ISectionHeaderProps;
  cellViewProps: ICellViewProps;
}

const CardWithCell: React.FC<ICardWithCellProps> = ({
  cardProps = {
    type: CARD_SHADOW_STYLES.M,
  },
  sectionHeaderProps,
  cellViewProps,
}) => {
  const viewStyle = useStyle(styles);

  const mergedContentStyle = useMemo(() => {
    const defaultStyle = viewStyle.defaultContentStyle;
    const providedStyle = cellViewProps.contentStyle;

    if (!providedStyle) {
      return defaultStyle;
    }

    if (Array.isArray(providedStyle)) {
      return [defaultStyle, ...providedStyle];
    }

    return [defaultStyle, providedStyle];
  }, [cellViewProps.contentStyle, viewStyle.defaultContentStyle]);

  return (
    <Card {...cardProps}>
      {sectionHeaderProps && <SectionHeader {...sectionHeaderProps} />}

      <CellView {...cellViewProps} contentStyle={mergedContentStyle} />
    </Card>
  );
};

export default React.memo(CardWithCell);
