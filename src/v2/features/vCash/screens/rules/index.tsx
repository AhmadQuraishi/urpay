import React, { useCallback } from 'react';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import Card from 'src/v2/components/atoms/card';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import Title from 'src/v2/components/atoms/title';
import Image from 'src/v2/components/atoms/media/image';
import VCashAvatar from '../../components/vCashAvatar';
import useController from './controller';
import styles from './styles';

const Rules = () => {
  const { rules } = useController();
  const viewStyle = useStyle(styles);
  const { AppStylesV2 } = useTheme();
  const renderRule = useCallback(
    (rule: (typeof rules)[number]) => (
      <View key={rule.id} style={viewStyle.rule}>
        <VCashAvatar iconName={rule.iconName} />
        <View style={viewStyle.copy}>
          <Title label={rule.title} textSize="S" />
          <Text
            label={rule.description}
            textSize="S"
            color={AppStylesV2.content_paragraph}
          />
        </View>
      </View>
    ),
    [AppStylesV2.content_paragraph, viewStyle]
  );

  return (
    <ScreenWithScroll
      style={viewStyle.content}
      headerProps={{
        closeIndicator: 'POP',
        headerLabel: { key: 'neopVirtualMoney.Rules.Header' },
        subTitleLabel: { key: 'neopVirtualMoney.Rules.Description1' },
      }}
    >
      <View style={viewStyle.illustration}>
        <Image name="VCashHero" width={175} height={175} resizeMode="cover" />
      </View>
      <Card style={viewStyle.card}>
        <Title label={{ key: 'neopVirtualMoney.Rules.Section' }} textSize="L" />
        {rules.map(renderRule)}
      </Card>
    </ScreenWithScroll>
  );
};

export default React.memo(Rules);
