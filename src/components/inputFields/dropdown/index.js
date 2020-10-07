import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  Animated,
  StyleSheet,
  Modal,
  TouchableOpacity,
} from 'react-native';
import Sass from '../../../App.scss';
import style from './style.scss';
import Title from '../../Typogrphy/Title';
import BoxInputField from '../BoxInputField';
import RoundButton from '../../buttons/RoundButton';
import Icon from '../../Icons';

type DropDownProps = {
  label: string,
  name: String,
  initialValue?: string,
  OnChange: () => void,
  icon?: string,
  keyboardType: 'default' | 'numeric' | 'email-address',
  modalHeight: Number,
  opacity: Number,
  optionHeaderText: string,
  options: Array<{label: string, value: any}>,
  fullpage: Boolean,
  searchable: Boolean,
  searchPlaceholder: string,
};

const DropDown = (props: DropDownProps) => {
  const {
    label,
    name,
    initialValue,
    modalHeight,
    opacity,
    optionHeaderText,
    options,
    fullpage,
    searchable,
    searchPlaceholder,
    OnChange,
  } = props;

  const [FieldValue, setFieldValue] = useState(
    initialValue ? initialValue : '',
  );
  const [modalToggle, setModalToggle] = useState(false);
  const [optionList, setOptions] = useState([]);

  let _labelAnitmation = new Animated.Value(FieldValue === '' ? 0 : 1);
  useEffect(() => {
    Animated.timing(_labelAnitmation, {
      toValue: FieldValue !== '' ? 1 : 0,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [FieldValue]);

  const labelStyle = {
    position: 'absolute',
    left: 2,
    top: _labelAnitmation.interpolate({
      inputRange: [0, 1],
      outputRange: [-10, -25],
    }),
    color: _labelAnitmation.interpolate({
      inputRange: [0, 1],
      outputRange: [Sass.inputFieldColor, Sass.black],
    }),
  };

  const search = (name, value) => {
    if (value !== '') {
      //passing the inserted text in textinput
      const newData = optionList.filter(function (item) {
        //applying filter for the inserted text in search bar
        const itemData = item[0].label
          ? item[0].label.toUpperCase()
          : ''.toUpperCase();
        const textData = value.toUpperCase();
        return itemData.indexOf(textData) > -1;
      });
      setOptions(newData);
    } else {
      const a = options.map((option) => [option, false]);
      setOptions(a);
    }
  };

  useEffect(() => {
    const fillArray = async () => {
      try {
        const a = await options.map((option) => [option, false]);
        setOptions(a);
      } catch (e) {
        console.log(e);
      }
    };
    fillArray();
  }, []);

  const pick = (name, value, label, i) => {
    setFieldValue(label);
    let newOptionsList = [...optionList];
    newOptionsList.map((newO) => {
      if (newO === newOptionsList[i]) {
        newO[1] = true;
      } else newO[1] = false;
    });
    setOptions(newOptionsList);
    OnChange(name, value);
  };

  const toggleModal = () => {
    setModalToggle(true);
  };

  return (
    <View style={style.container}>
      <Animated.Text style={[labelStyle, style.label]}>{label}</Animated.Text>

      <TouchableOpacity onPress={toggleModal}>
        <Icon
          name={'downArrow'}
          width={15}
          height={15}
          fill={Sass.inputFieldColor}
          style={style.icon}
        />
        <View style={[style.DropDown, styles.borderColor]}>
          <Text style={style.dropDownInput}>{FieldValue}</Text>
        </View>
      </TouchableOpacity>

      <Modal
        onDismisson={() => setModalToggle(false)}
        onRequestClose={() => setModalToggle(false)}
        transparent={true}
        statusBarTranslucent={true}
        animationType={'slide'}
        visible={modalToggle}>
        <View
          style={[
            style.transparentView,
            {backgroundColor: `rgba(0, 0, 0, ${opacity})`},
          ]}>
          <View
            style={[
              style.Modalcontainer,
              fullpage
                ? {borderRadius: 0}
                : {borderTopLeftRadius: 20, borderTopRightRadius: 20},
              {height: fullpage ? `100%` : `${modalHeight}%`},
            ]}>
            <View style={style.modalHeader}>
              <View>
                <RoundButton
                  icon="cancel"
                  action={() => setModalToggle(false)}
                  color="dark"
                  size={25}
                  iconSize={10}></RoundButton>
              </View>
              <Title text={optionHeaderText} style={style.modalHeaderText} />
              <View></View>
            </View>
            {searchable && (
              <View style={{paddingHorizontal: 10}}>
                <BoxInputField
                  OnChange={search}
                  placeholder={searchPlaceholder}></BoxInputField>
              </View>
            )}
            <View stye={{flex: 1}}>
              {optionList.map((option, index) => {
                return (
                  <TouchableOpacity
                    disabled={option[0].disabled}
                    onPress={() =>
                      pick(name, option[0].value, option[0].label, index)
                    }>
                    <View key={index} style={style.optionContainer}>
                      <Text
                        style={[
                          style.optionText,
                          option[0].disabled ? {color: Sass.gray} : '',
                        ]}>
                        {option[0].label}
                      </Text>
                      <OptionButton change={option[1]} />
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  borderColor: {
    borderBottomColor: Sass.inputFieldColor,
  },
  optionBtn1: {
    borderColor: Sass.primary,
    borderWidth: 4,
  },
  optionBtn2: {
    borderColor: '#000',
    borderWidth: 1,
  },
});

DropDown.defaultProps = {
  label: '',
  OnChange: () => console.log('default'),
  name: '',
  initialValue: '',
  opacity: 0.5,
  modalHeight: 70,
  searchable: false,
  fullpage: false,
  optionHeaderText: 'Select',
  searchPlaceholder: 'Search',
};

export default DropDown;

const OptionButton = (props) => {
  return (
    <View
      style={[
        style.optionBtn,
        props.change === true
          ? {borderColor: Sass.primary, borderWidth: 5}
          : {borderColor: '#000', borderWidth: 1},
      ]}></View>
  );
};
