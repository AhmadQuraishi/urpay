import React from 'react';
import {SliderModalV2} from 'src/components/SliderModalV2/sliderModalV2';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import Button from 'src/v2/components/atoms/button';
import {useTranslation} from 'react-i18next';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';

type Props = {
  onAccept: () => void;
  onReject: () => void;
  closeModalRef: any;
};

const CloseModal: React.FC<Props> = ({onAccept, onReject, closeModalRef}) => {
  const {t} = useTranslation();
  const viewStyle = useStyle(styles);

  return (
    <SliderModalV2 onClose={onReject} maxHeight={400} ref={closeModalRef} Icon="Alert">
      <View style={viewStyle.modalContainer}>
        <View style={viewStyle.modalTextContainer}>
          <Text
            label={t('Eidiya.Exit.Title')}
            textSize="L"
            weight="bold"
            align="center"
          />
          <Text
            label={t('Eidiya.Exit.Description')}
            textSize="S"
            align="center"
          />
        </View>
        <View style={viewStyle.modalButtonsContainer}>
          <Button
            type="secondary_default"
            appearance="button_large"
            label={t('Cancel.Button')}
            onPress={() => {
              onReject();
              closeModalRef.current?.close();
            }}
            style={viewStyle.modalButton}
          />
          <Button
            type="primary_default"
            appearance="button_large"
            label={t('Exit.Button')}
            onPress={() => {
              onAccept();
              closeModalRef.current?.close();
            }}
            style={viewStyle.modalButton}
          />
        </View>
      </View>
    </SliderModalV2>
  );
};

export default React.memo(CloseModal);

