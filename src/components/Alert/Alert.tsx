import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {
  Modal,
  StyleProp,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';

import {PageSpace} from '../PageSpace/pageSpace';
import Icon from '../IconsV2';
import Text from '../TextV2';
import ButtonV2 from '../ButtonV2';
import style from './Alert.style';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

type Props = {
  title: string;
  description: string;
  modalVisible: boolean;
  setModalVisible: (state: boolean) => void;
  isOneButton?: boolean;
  iconTitle?: string;
  modalPadding?: number;
  withTitleBorder?: boolean;
  titleComponent?: React.ReactNode;
  button1Text?: string;
  button2Text?: string;
  titleStyle?: StyleProp<ViewStyle>;
  descriptionStyle?: StyleProp<ViewStyle>;
  buttonContainerStyle?: StyleProp<ViewStyle>;
  buttonStyle?: StyleProp<ViewStyle>;
  children: React.ReactNode;
  primaryButtonAction: () => void;
  secondaryButtonAction: () => void;
  visible: boolean;
  onClose: () => void;
};

const Alert = ({
  visible,
  onClose,
  title,
  description,
  button1Text,
  button2Text,
  titleStyle,
  descriptionStyle,
  buttonContainerStyle,
  buttonStyle,
  children,
  primaryButtonAction,
  secondaryButtonAction,
  isOneButton = false,
  withTitleBorder = true,
  iconTitle,
  modalPadding = 35,
  titleComponent,
}: Props) => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  return (
    <Modal
      {...getTestId('Modal.448bec8d-057e-4c9e-8408-e4eaedd14b4b')}
      visible={visible}
      animationType="slide"
      transparent={true}>
      <View
        {...getTestId('View.75a6ba70-ea3c-4807-af4e-7b652ecaad40')}
        style={styles.centeredView}>
        <View
          {...getTestId('View.c50d23b0-7218-47ab-a14c-7c3b1a2d1b25')}
          style={[styles.modalView, {padding: modalPadding}]}>
          <View
            {...getTestId('View.16c560fa-c14e-48d8-a9c9-680038646b1b')}
            style={[
              {
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 10,
              },
              titleStyle,
            ]}>
            <View
              {...getTestId('View.7b41c43b-9193-4575-85bd-428f2d3febfe')}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              {typeof iconTitle === 'string' && (
                <Icon
                  {...getTestId('Icon.e522eb58-dd78-499e-b57c-99c77bd1a6db')}
                  name={iconTitle}
                  width={24}
                  height={24}
                  fill={AppStylesV2.content_heading}
                  style={{marginHorizontal: 5}}
                />
              )}
              {titleComponent ? (
                titleComponent
              ) : (
                <Text
                  {...getTestId('Text.55a39213-1cc8-483e-becc-f4bbaeb3a1ba')}
                  style={{fontSize: 20, fontWeight: 'bold'}}>
                  {title}
                </Text>
              )}
            </View>

            <TouchableOpacity
              {...getTestId(
                'TouchableOpacity.3f0ab47a-dc30-435e-9200-4834a0c8bcad'
              )}
              onPress={onClose}>
              <View
                {...getTestId('View.a1ba0a00-04e9-4ebf-8a2e-27b56f4b0c08')}
                style={[
                  styles.IconContainer,
                  {
                    backgroundColor: AppStylesV2.background_light,
                    padding: 13,
                  },
                ]}>
                <Icon
                  {...getTestId('Icon.40d3569d-1e3f-416b-b350-6f0cf4fc7678')}
                  name={'Cross'}
                  width={13}
                  height={13}
                  fill={AppStylesV2.primary}
                />
              </View>
            </TouchableOpacity>
          </View>
          <View
            {...getTestId('View.9bfb6d81-ac4f-43a8-988a-f5625a5c73a0')}
            style={{
              borderBottomWidth: withTitleBorder === true ? 0.5 : 0,
              borderBottomColor: AppStylesV2.border_default,
              marginBottom: 10,
            }}
          />
          {description && (
            <Text
              {...getTestId('Text.12f40037-46ef-4f82-9786-b17b81a4a56c')}
              style={[{fontSize: 16}, descriptionStyle]}>
              {description}
            </Text>
          )}

          {children}
          <PageSpace
            {...getTestId('PageSpace.8bb98640-b59f-4182-881c-814139115152')}
            size={30}
          />
          {isOneButton === true ? (
            <View
              {...getTestId('View.3853d318-14b8-4949-b5dd-ce24b16df7de')}
              style={{width: '100%'}}>
              {/*<TouchableOpacity*/}
              {/*  onPress={secondaryButtonAction ?? onClose}*/}
              {/*  style={[*/}
              {/*    styles.button,*/}
              {/*    styles.authorButton,*/}
              {/*    buttonStyle,*/}
              {/*    {width: '100%'},*/}
              {/*  ]}>*/}
              {/*  <Text style={styles.primaryButton}>{button2Text}</Text>*/}
              {/*</TouchableOpacity>*/}
              <ButtonV2
                {...getTestId('ButtonV2.291f7a9e-d4c1-4030-abc8-8e4f89d1a751')}
                label={button2Text || ''}
                action={secondaryButtonAction ?? onClose}
                size={'medium'}
              />
            </View>
          ) : (
            <View
              {...getTestId('View.f967d58e-e550-4fc8-99ed-044fc9ffbc69')}
              style={[styles.buttonContainer, buttonContainerStyle]}>
              <TouchableOpacity
                {...getTestId(
                  'TouchableOpacity.fbbe3d4b-c490-4a37-8485-f1bf0b2afe14'
                )}
                onPress={secondaryButtonAction ?? onClose}
                style={[styles.button, buttonStyle]}>
                <Text
                  {...getTestId('Text.3ffd404d-5312-4db4-93fb-a06b6ce4099a')}
                  style={styles.secondaryButton}>
                  {button1Text}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                {...getTestId(
                  'TouchableOpacity.1e57bc44-86e2-46d1-95ae-e099bf6d7329'
                )}
                style={[styles.button, styles.authorButton, buttonStyle]}
                onPress={primaryButtonAction}>
                <Text
                  {...getTestId('Text.6d62087b-812e-4b59-8ef1-f570f4f04a21')}
                  style={styles.primaryButton}>
                  {button2Text}
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    </Modal>
  );
};

export default Alert;
