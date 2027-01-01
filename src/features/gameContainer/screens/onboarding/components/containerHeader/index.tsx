import {View} from 'react-native';
import Text from 'src/components/TextV2/TextV2';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import styles from './styles';

type Props = {
  title: string;
};
const ContainerHeader = ({title}: Props) => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);

  return (
    <View style={style.container}>
      <View style={style.line} />
      <Text size={'18'} color={AppStylesV2.content_body}>
        {title}
      </Text>
      <View style={style.line} />
    </View>
  );
};

export default ContainerHeader;
