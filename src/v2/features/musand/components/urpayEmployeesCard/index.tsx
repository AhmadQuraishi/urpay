import React from 'react';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import {ICellViewProps} from 'src/v2/components/molecules/cellView';

interface IEmployeesCardProps {
  onHeaderPress?: () => void;
  urPayEmployees: ICellViewProps[];
  loading: boolean;
}

const UrpayEmployeesCard: React.FC<IEmployeesCardProps> = ({
  onHeaderPress = () => {},
  urPayEmployees,
  loading,
}) => {
  
  return (
    <CardDetails
      data={urPayEmployees}
      header={{
        label: {key: 'neoMusaned.Salaries.Section3'},
        onPress: onHeaderPress,
      }}
      skeleton={loading}
    />
  );
};

export default React.memo(UrpayEmployeesCard);
