import React from 'react';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';
import ScreenWithScroll from '../../../../components/templates/screens/screenWithScroll';
import View from '../../../../components/atoms/view';
import Image from '../../../../components/atoms/media/image';
import Avatar from '../../../../components/atoms/avatar';
import Title from '../../../../components/atoms/title';
import Text from '../../../../components/atoms/text';
import Link from '../../../../components/atoms/link';
import CheckView from '../../../../components/atoms/checkView';
import useWelcomeController from './controller';
import styles from './styles';

const DrahimWelcome: React.FC = () => {
  const viewStyle = useStyle(styles);
  const { AppStylesV2 } = useTheme();
  const {
    headerProps,
    footerProps,
    visual,
    title,
    description,
    extraTopSpacing,
    terms,
    checkedTermIds,
    onToggleTerm,
    isLoading,
  } = useWelcomeController();

  const termsNode = terms.length > 0 && (
    <View style={viewStyle.termsList}>
      {terms.map((term) => (
        <CheckView
          key={term.id}
          style={viewStyle.termCheckbox}
          checked={checkedTermIds.has(term.id)}
          onChange={() => onToggleTerm(term.id)}
        >
          <View style={viewStyle.termTextWrapper}>
            <Link label={term.title} link={term.url} textSize="S" />
          </View>
        </CheckView>
      ))}
    </View>
  );

  return (
    <ScreenWithScroll
      headerProps={headerProps}
      footerProps={isLoading ? undefined : footerProps && { ...footerProps, children: termsNode }}
    >
      <View
        style={[viewStyle.container, extraTopSpacing ? viewStyle.extraTopSpacing : undefined]}
      >
        {visual.type === 'avatar' ? (
          <Avatar
            iconName={visual.iconName}
            size="xlarge"
            fill={AppStylesV2.content_accent}
            backgroundColor={AppStylesV2.background_light_accent}
          />
        ) : (
          <Image
            name={visual.name}
            width={visual.width}
            height={visual.height}
            style={viewStyle.image}
            resizeMode="cover"
            skeleton={isLoading}
          />
        )}
        <View style={viewStyle.textContainer}>
          <Title
            label={title}
            textSize="XXL"
            style={viewStyle.title}
            skeleton={isLoading}
          />
          <Text
            label={description}
            textSize="S"
            style={viewStyle.description}
            skeleton={isLoading}
          />
        </View>
      </View>
    </ScreenWithScroll>
  );
};

export default React.memo(DrahimWelcome);
