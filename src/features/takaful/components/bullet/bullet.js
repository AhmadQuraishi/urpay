import {useStyle} from 'src/Theme/useStyle';
import style from './styles';
import {View} from 'react-native';
const Bullet = () => {
  const styles = useStyle(style);
  return <View style={styles.bulletContainer} />;
};

export default Bullet;
