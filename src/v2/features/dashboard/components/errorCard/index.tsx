import React, {useMemo} from 'react';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import {useTheme} from 'src/Theme/useTheme';
import {memo} from 'react';
import Icon from 'src/v2/components/atoms/media/icon';
import Text from 'src/v2/components/atoms/text';
import SubTitle from 'src/v2/components/atoms/subTitle';
import Card from 'src/v2/components/atoms/card';
import Button from 'src/v2/components/atoms/button';

interface IErrorCardProps {
  height: number;
  onRetry?: () => Promise<void>;
}

const ErrorCard: React.FC<IErrorCardProps> = ({height, onRetry}) => {
  const style = useStyle(styles);
  const {AppStylesV2} = useTheme();

  const viewStyle = useMemo(() => {
    return [style.container, {height: height}];
  }, [style.container, height]);

  return (
    <Card style={viewStyle}>
      <Icon
        name="warningIcon"
        fill={AppStylesV2.content_paragraph}
        height={24}
        width={24}
      />

      <Text
        textSize="XL"
        label={{key: 'neopDashboard.Reload.Title'}}
        weight="bold"
        color={AppStylesV2.content_body}
        align="center"
      />

      <SubTitle
        label={{key: 'neopDashboard.Reload.Description'}}
        align="center"
      />

      <Button
        appearance="button_small"
        type="tertiary_default"
        onPress={onRetry}
        iconName="reloadArrow"
        label={{key: 'Retry.Button'}}
      />
    </Card>
  );
};

export default memo(ErrorCard);
