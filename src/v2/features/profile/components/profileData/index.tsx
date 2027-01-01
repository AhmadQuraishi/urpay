import View from 'src/v2/components/atoms/view';
import Text, {LabelTranslationType} from 'src/v2/components/atoms/text';
import Card from 'src/v2/components/atoms/card';
import Icon from 'src/v2/components/atoms/media/icon';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import Title from 'src/v2/components/atoms/title';
import SubTitle from 'src/v2/components/atoms/subTitle';
import {memo} from 'react';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';

export interface IProfileDataViewProps {
  id?: string;
  iconName: string;
  title: LabelTranslationType;
  subTitle: LabelTranslationType;
  iconColor?: string;
  iconSize?: {width: number; height: number};
  skeleton?: boolean;
  onPress?: (id: string) => void;
  badgeText?: LabelTranslationType;
}

const ProfileDataView: React.FC<IProfileDataViewProps> = ({
  id,
  iconName,
  title,
  subTitle,
  iconColor,
  iconSize,
  skeleton,
  onPress,
  badgeText,
}) => {
  const viewStyle = useStyle(styles);

  const content = (
    <Card style={viewStyle.container}>
      <Icon
        name={iconName}
        width={iconSize?.width || 26}
        height={iconSize?.height || 20}
        fill={iconColor}
      />
      <View>
        <Title label={title} textSize="S" skeleton={skeleton} />
        {badgeText ? (
          <View style={viewStyle.badge}>
            <Icon
              name="starRevamp"
              width={14}
              height={14}
              fill={viewStyle.badgeIconColor}
            />
            <Text
              label={badgeText}
              textSize="XS"
              color={viewStyle.badgeTextColor}
              weight="medium"
            />
          </View>
        ) : (
          <SubTitle label={subTitle} textSize="XS" skeleton={skeleton} />
        )}
      </View>
    </Card>
  );

  if (onPress && id) {
    return (
      <TouchableOpacity
        style={viewStyle.touchableOpacity}
        onPress={() => onPress(id)}
        activeOpacity={0.7}>
        {content}
      </TouchableOpacity>
    );
  }

  return content;
};

export default memo(ProfileDataView);
