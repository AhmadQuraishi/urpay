import * as React from 'react';
import View from 'src/v2/components/atoms/view';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import Title from 'src/v2/components/atoms/title';
import SubTitle from 'src/v2/components/atoms/subTitle';
import Text from 'src/v2/components/atoms/text';
import DetailsCard from '../detailsCard';
import type {ConsentData} from '../consentDetailsBody/types';
import {useController} from './controller';
import styles from './styles';

export interface IDataPermissionsCardProps {
  data: ConsentData;
  titleKey: string;
  defaultExpanded: boolean;
}

const DataPermissionsCard: React.FC<IDataPermissionsCardProps> = ({
  data,
  titleKey,
  defaultExpanded,
}) => {
  const {AppStylesV2} = useTheme();
  const viewStyle = useStyle(styles);
  const {groups} = useController(data);

  return (
    <DetailsCard
      title={{key: titleKey}}
      chevronColor={AppStylesV2.button_action}
      defaultExpanded={defaultExpanded}>
      <View style={viewStyle.groupsContainer}>
        {groups.map((group) => (
          <View key={group.key} style={viewStyle.groupBlock}>
            <Title textSize="S" weight="bold" label={group.title} />
            {group.isBulletList ? (
              <View style={viewStyle.bulletList}>
                {group.items.map((name, detailIndex) => (
                  <View key={detailIndex} style={viewStyle.bulletRow}>
                    <Text
                      label="•"
                      textSize="S"
                      color={AppStylesV2.content_paragraph}
                      style={viewStyle.bulletDot}
                    />
                    <SubTitle
                      textSize="S"
                      label={name}
                      style={viewStyle.bulletTextItem}
                    />
                  </View>
                ))}
              </View>
            ) : group.hasSingleItem ? (
              <SubTitle textSize="S" label={group.items[0]} />
            ) : null}
          </View>
        ))}
      </View>
    </DetailsCard>
  );
};

export default React.memo(DataPermissionsCard);
