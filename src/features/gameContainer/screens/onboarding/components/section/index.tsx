import {View} from 'react-native';
import Text from 'src/components/TextV2/TextV2';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import IconsV2 from 'src/components/IconsV2';
import {t} from 'i18next';
import styles from './styles';
import SectionItem from '../sectionItem';
import {IHowToPlayInstruction} from 'src/features/gameContainer/interface/gameConfig.interface';

const Section = ({title, instructions}: IHowToPlayInstruction) => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);

  return (
    <>
      <View style={style.container}>
        <Text size={'18'} color={AppStylesV2.content_body}>
          {t(title)}
        </Text>
        <View style={style.line} />
      </View>
      <View style={style.items}>
        {instructions?.map((sectionDetails) => (
          <>
            <SectionItem {...sectionDetails} />
          </>
        ))}
      </View>
    </>
  );
};

export default Section;
