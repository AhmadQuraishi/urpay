//flow
import {View} from 'react-native';
import style from './style';
import SectionHeader from '../../sectionHeader';

type Props = {
  title?: string;
  viewAll?: () => void;
  hide?: boolean;
  children: any;
};

const DashboardItemView = (props: Props) => {
  if (props.hide) return null;
  return (
    <View style={{...style}}>
      <SectionHeader title={props?.title} viewAll={props?.viewAll} />
      {props.children}
    </View>
  );
};

export default DashboardItemView;
