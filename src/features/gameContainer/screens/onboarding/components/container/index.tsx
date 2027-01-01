import Section from '../section';
import {View} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import {IHowToPlayInstructionList} from 'src/features/gameContainer/interface/gameConfig.interface';

const Container = ({instructions}: IHowToPlayInstructionList) => {
  const style = useStyle(styles);
  return (
    <View style={style.container}>
      {instructions?.map((item) => <Section {...item} />)}
    </View>
  );
};

export default Container;
