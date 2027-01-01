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
    <>
      <SectionHeader title={props?.title} viewAll={props?.viewAll} />
      {props.children}
    </>
  );
};

export default DashboardItemView;
