// @flow

import React from 'react';
import {Modal, View} from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import styles from './styles';
import {useStyle} from 'src/Theme/useStyle';
import TextV2 from 'src/components/TextV2';
import useController from './controller';
import FooterButtons from '../components/footerButtons';
import {IFlexableDayPicker} from '../utils/interface';
import {t} from 'i18next';

export const NumberPicker = ({
  onSelect,
  isVisible,
  initialNumber,
  setIsVisible,
}: IFlexableDayPicker) => {
  const style = useStyle(styles);
  const {
    daysList,
    updateSelectedValue,
    checkIsSelected,
    handleSelect,
    handleCancel,
    isSelectionComplete,
  } = useController({onSelect, isVisible, setIsVisible, initialNumber});
  return (
    <View style={style.container}>
      <Modal
        visible={isVisible}
        animationType="fade"
        transparent
        style={style.modalStyle}>
        <View style={style.modalBackdrop}>
          <View style={style.modalContent}>
            {/* Header */}

            <View style={style.header}>
              <TextV2 size="20" weight="bold">
                {t('UrDates.Select.Title')}
              </TextV2>
            </View>

            {/* Content */}
            <>
              <View style={style.daysGrid}>
                {daysList.map((day, i) => {
                  const updateDay = day + 1;
                  const isSelected = checkIsSelected(updateDay);

                  return (
                    <View
                      style={[
                        style.cellContainer,
                        isSelected && style.selectedDayCell,
                      ]}>
                      <TouchableOpacity
                        key={i}
                        style={[style.dayCell]}
                        onPress={() => updateSelectedValue(updateDay)}>
                        <TextV2
                          style={[
                            style.dayText,
                            isSelected && style.selectedDayText,
                          ]}>
                          {updateDay}
                        </TextV2>
                      </TouchableOpacity>
                    </View>
                  );
                })}
              </View>
            </>
            {/* Footer */}
            <FooterButtons
              handleSelect={handleSelect}
              handleCancel={handleCancel}
              isDisabled={!isSelectionComplete}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
};
