import React from 'react';
import {View} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import {LabelTranslationType} from '../text';
import Button, {IButtonProps} from '../button';
import Title from '../title';
import SubTitle from '../subTitle';
import {Portal} from 'react-native-portalize';

interface IAlertBoxProps {
  visible: boolean;
  title?: LabelTranslationType;
  message?: LabelTranslationType;
  primaryButton?: {
    label: LabelTranslationType;
    onPress: (() => void | Promise<void>) | undefined;
    type?: IButtonProps['type'];
  };
  secondaryButton?: {
    label: LabelTranslationType;
    onPress: (() => void | Promise<void>) | undefined;
    type?: IButtonProps['type'];
  };
  children?: React.ReactNode;
}

const AlertBox: React.FC<IAlertBoxProps> = ({
  visible,
  title,
  message,
  primaryButton,
  secondaryButton,
  children,
}) => {
  const viewStyle = useStyle(styles);
  return (
    <Portal>
      {visible && (
        <View style={viewStyle.overlay}>
          <View style={viewStyle.container}>
            {title && (
              <Title label={title} align="center" weight="bold" textSize="XL" />
            )}
            {message && <SubTitle label={message} align="center" />}
            {children && <>{children}</>}
            {(secondaryButton || primaryButton) && (
              <View style={viewStyle.buttonsRow}>
                {secondaryButton && (
                  <Button
                    appearance="button_medium"
                    type="secondary_default"
                    style={viewStyle.buttonsStyle}
                    {...secondaryButton}
                  />
                )}
                {primaryButton && (
                  <Button
                    appearance="button_medium"
                    type="primary_default"
                    style={viewStyle.buttonsStyle}
                    {...primaryButton}
                  />
                )}
              </View>
            )}
          </View>
        </View>
      )}
    </Portal>
  );
};

export default AlertBox;
