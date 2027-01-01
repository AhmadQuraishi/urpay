//@flow
import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {TouchableOpacity, View} from 'react-native';

import {Avatar} from 'src/components/Avatar';
import Images from 'src/components/images';
import {SliderModalV2} from 'src/components/SliderModalV2/sliderModalV2';
import Text from 'src/components/TextV2/TextV2';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import {Util} from 'src/util';

import styles from './styles';
import {useController} from './useController';

const deviceHeight = Util.Functions.GetDeviceDimensions().height;

type Instruction = {
  children: string,
  color?: string,
  weight?: string,
};

export type Props = {
  modalRef: any,
  onClose?: () => void,
};

type InstructionItemProps = {
  image: string,
  title: string,
  instruction: Instruction[],
};

const InstructionItem = ({image, title, instruction}: InstructionItemProps) => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);

  return (
    <View style={style.item}>
      <Images width={50} height={50} name={image} style={{marginRight: 12}} />
      <View style={style.instructions}>
        <Text size={16} color={AppStylesV2.content_heading}>
          {title}
        </Text>
        <Text>
          {instruction.map((item, i) => (
            <Text
              key={i}
              size={12}
              color={AppStylesV2.content_body}
              {...item}
            />
          ))}
        </Text>
      </View>
    </View>
  );
};

export const InstructionsModal = (props: Props): React.Node => {
  const {onClose, modalRef} = props;

  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const style = useStyle(styles);

  const {closeModal, PRIZE_INSTRUCTIONS, CASHBACK_INSTRUCTIONS} =
    useController(props);

  return (
    <SliderModalV2
      ref={modalRef}
      onClose={onClose}
      snapPoint={0}
      withPaddingBottom={false}
      panGestureEnabled={false}
      withHeader={false}
      modalHeight={deviceHeight}
      backgroundColor={'transparent'}>
      <TouchableOpacity
        activeOpacity={1}
        onPress={closeModal}
        style={style.overlay}>
        <View style={style.body}>
          <View style={style.container}>
            <Text size={16} weight={'regular'}>
              {t('neoCards.HowWork.Header')}
            </Text>
            <View style={style.divider} />
            <Avatar
              size={34}
              type={'icon'}
              name={'CrossV4'}
              color={AppStylesV2.content_tabBar}
              bgColor={AppStylesV2.background_light}
              onPress={() => modalRef.current?.close()}
            />
          </View>
          <View style={style.items}>
            {CASHBACK_INSTRUCTIONS.map(InstructionItem)}
          </View>
          <View style={style.container}>
            <Text size={16} weight={'regular'}>
              {t('neoCards.HowWork.Header2')}
            </Text>
            <View style={style.divider} />
          </View>
          <View style={style.items}>
            {PRIZE_INSTRUCTIONS.map(InstructionItem)}
          </View>
        </View>
      </TouchableOpacity>
    </SliderModalV2>
  );
};
