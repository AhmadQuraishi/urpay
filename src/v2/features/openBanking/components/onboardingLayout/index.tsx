import * as React from 'react';
import View from 'src/v2/components/atoms/view';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import Title from 'src/v2/components/atoms/title';
import SubTitle from 'src/v2/components/atoms/subTitle';
import Icon from 'src/v2/components/atoms/media/icon';
import type {LabelTranslationType} from 'src/v2/components/atoms/text';
import {useController} from './controller';
import styles from './styles';

export interface IOnboardingLayoutProps {
  illustrationName: string;
  title: LabelTranslationType;
  labels: LabelTranslationType[];
  bulletVariant?: 'tick' | 'dot';
}

// Body-only content (illustration + title + checklist). The enclosing screen owns the
// header via the Screen template's headerProps, unlike the legacy version which bundled
// its own AppHeader.
const OnboardingLayout: React.FC<IOnboardingLayoutProps> = ({
  illustrationName,
  title,
  labels,
  bulletVariant = 'tick',
}) => {
  const {AppStylesV2} = useTheme();
  const viewStyle = useStyle(styles);
  const {illustrationSize, isDotBullet} = useController({bulletVariant});

  return (
    <View style={viewStyle.content}>
      <View style={viewStyle.illustrationContainer}>
        <Icon
          name={illustrationName}
          width={illustrationSize}
          height={illustrationSize}
        />
      </View>

      <View style={viewStyle.textSection}>
        <Title
          textSize="XL"
          align="center"
          label={title}
          style={viewStyle.title}
          weight='bolder'
        />

        <View style={viewStyle.labelsContainer}>
          {labels.map((label, index) => (
            <View key={index} style={viewStyle.row}>
              {isDotBullet ? (
                <View style={viewStyle.bulletDot} />
              ) : (
                <View style={viewStyle.tickCircleContainer}>
                  <Icon
                    name="TickCircle"
                    width={20}
                    height={20}
                    fill={AppStylesV2.content_inverted}
                  />
                </View>
              )}
              <SubTitle textSize="S" label={label} color={AppStylesV2.content_heading} />
            </View>
          ))}
        </View>
      </View>
    </View>
  );
};

export default React.memo(OnboardingLayout);
