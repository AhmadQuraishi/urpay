import React, { memo, useCallback, useMemo, useState } from 'react';
import { useStyle } from 'src/Theme/useStyle';
import Card from 'src/v2/components/atoms/card';
import Link from 'src/v2/components/atoms/link';
import CardWithDetails, { CardDetailsProps } from 'src/v2/components/organisms/cardDetails';
import styles from './styles';

export interface IExpandableDetailsCardProps {
  header: CardDetailsProps['header'];
  data: NonNullable<CardDetailsProps['data']>;
  tailIcon?: CardDetailsProps['tailIcon'];
  collapsedCount?: number;
}

const ExpandableDetailsCard: React.FC<IExpandableDetailsCardProps> = ({
  header,
  data,
  tailIcon,
  collapsedCount = 5,
}) => {
  const viewStyle = useStyle(styles);
  const [expanded, setExpanded] = useState(false);

  const canExpand = data.length > collapsedCount;
  const visibleData = useMemo(
    () => (canExpand && !expanded ? data.slice(0, collapsedCount) : data),
    [canExpand, expanded, data, collapsedCount]
  );

  const onToggle = useCallback(() => {
    setExpanded((prev) => !prev);
  }, []);

  return (
    <Card>
      <CardWithDetails
        withCard={false}
        header={header}
        data={visibleData}
        cellType="keyValCellView"
        tailIcon={tailIcon}
      />
      {canExpand && (
        <Link
          label={{ key: expanded ? 'ViewLess.Button' : 'ViewMore.Button' }}
          onPress={onToggle}
          textSize="S"
          style={viewStyle.toggleLink}
        />
      )}
    </Card>
  );
};

export default memo(ExpandableDetailsCard);
