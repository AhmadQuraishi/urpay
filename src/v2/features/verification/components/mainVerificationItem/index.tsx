import React from 'react';
import {Image, View} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import {Util} from 'urpay/utils/index';
import {IVerificationProps, VerificationScreenNames} from '../../types';
import Icon from 'src/v2/components/atoms/media/icon';
import CheckView from 'src/v2/components/atoms/checkView';
import Card from 'src/v2/components/atoms/card';
import {style} from './styles';
import Title from 'src/v2/components/atoms/title';
import SubTitle from 'src/v2/components/atoms/subTitle';

interface IProps {
  elm: IVerificationProps;
  expandedItem: VerificationScreenNames | null;
  setExpandedItem: (value: VerificationScreenNames | null) => void;
  stepper?: React.ReactNode;
  oneOption?: boolean;
}

const MainVerificationItem: React.FC<IProps> = ({
  elm,
  stepper,
  expandedItem,
  setExpandedItem,
  oneOption,
}) => {
  const isExpanded = expandedItem === elm.Page || oneOption;

  const styles = useStyle(style);

  const handlePress = () => {
    Util.Functions.LayoutAnimation('easeInEaseOut');
    setExpandedItem(isExpanded ? null : elm.Page);
  };

  return (
    <>
      <Card style={styles.headerSection}>
        <View style={styles.iconContainer}>
          {typeof elm.icon === 'string' ? (
            elm.useV2Icon ? (
              <Icon
                name={elm.icon}
                width={48}
                height={48}
                style={styles.icon}
              />
            ) : (
              <Image source={{uri: elm.icon}} style={styles.icon} />
            )
          ) : (
            <Image source={elm.icon} style={styles.icon} />
          )}
        </View>
        <View style={styles.headerContent}>
          <Title label={elm.title} />
          <SubTitle label={elm.description} textSize="XS" />
        </View>
        {!oneOption && (
          <CheckView
            style={styles.expandButton}
            disabled={oneOption}
            checked={!!isExpanded}
            onChange={handlePress}
            size="S"
          />
        )}
      </Card>

      {/* Expanded Content */}
      {isExpanded && stepper && <View>{stepper}</View>}
    </>
  );
};

export default MainVerificationItem;
