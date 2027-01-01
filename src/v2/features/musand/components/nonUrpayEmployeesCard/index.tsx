import React from 'react';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import {ICellViewProps} from 'src/v2/components/molecules/cellView';

interface INonEmployeesCardProps {
  onHeaderPress?: () => void;
  nonUrPayEmployees: ICellViewProps[];
  loading: boolean;
}

const NonUrpayEmployeesCard: React.FC<INonEmployeesCardProps> = ({
  onHeaderPress = () => {},
  nonUrPayEmployees,
  loading,
}) => {
  if (!nonUrPayEmployees?.length) {
    return null;
  }

  return (
    <CardDetails
      data={nonUrPayEmployees}
      header={{
        label: {key: 'neoMusaned.Salaries.Section2'},
        onPress: onHeaderPress,
      }}
      skeleton={loading}
    />
  );
};

export default React.memo(NonUrpayEmployeesCard);
