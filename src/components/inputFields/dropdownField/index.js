import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Modal,
} from 'react-native';
import { onChange } from 'react-native-reanimated';
import {AppStyles} from '../../../App.style';
import RoundButton from '../../buttons/RoundButton';
import Icon from '../../Icons'
const Dropdown = (props) => {
  const {label, options,onChange, fullpage = false,HeaderText='',includeIcon=true,Width} = props;
  const [open, setOpen] = useState(false);
  const [selection, setSelection] = useState([{value: 'Select'}]);
  const toggle = () => setOpen(!open);

  function handleOnClick(item) {
    if (!selection.some((current) => current.id === item.id)) {
        setSelection([item]);
        onChange('name',item.value)
        setTimeout(()=>toggle(), 1000);
        
    } else {
      let selectionAfterRemoval = selection;
      selectionAfterRemoval = selectionAfterRemoval.filter(
        (current) => current.id !== item.id,
      );
      setSelection([...selectionAfterRemoval]);
    }
  }

  function isItemInSelection(item) {
    if (selection.some((current) => current.id === item.id)) {
      return true;
    }
    return false;
  }

  return (
    <View>
      <Text style={styles.labeltxt}>{label}</Text>
      <TouchableOpacity style={[styles.Dropdown,Width&&{width:Width}]} onPress={() => toggle(!open)}>
        <Text style={styles.labeltxt}>
          {selection[0].value}
        </Text>
        {includeIcon&&<Icon name='Profile' widht={15} height={15} fill={'#000'} />}
      </TouchableOpacity>
      {open && (
        <Modal
          onDismisson={() => setOpen(false)}
          onRequestClose={() => setOpen(false)}
          transparent={true}
          statusBarTranslucent={true}
          animationType={'slide'}
          visible={open}>
          <View
            style={[
              styles.transparentView,
              {backgroundColor: `rgba(0, 0, 0, 0.5)`},
            ]}>
            <View
              style={[
                styles.Modalcontainer,
                fullpage
                  ? {borderRadius: 0}
                  : {borderTopLeftRadius: 20, borderTopRightRadius: 20},
                {height: fullpage ? `100%` : `60%`},
              ]}>
              <View style={styles.modalHeader}>
                <View>
                  <RoundButton
                    icon="cancel"
                    action={() => setOpen(false)}
                    color="dark"
                    size={25}></RoundButton>
                </View>
                </View>
                <FlatList
                  data={options}
                  renderItem={({item}) => (
                    <TouchableOpacity
                      onPress={() => handleOnClick(item)}
                      style={styles.optionContainer}>
                      <Text style={styles.optionText}>{item.value}</Text>
                      <View
                        style={[
                          styles.optionBtn,
                          isItemInSelection(item) && {
                            borderColor: AppStyles.button_primary,
                            borderWidth: 5,
                          },
                        ]}></View>
                    </TouchableOpacity>
                  )}
                  keyExtractor={(item) => item.id}
                />
              
            </View>
          </View>
        </Modal>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  Dropdown: {
    borderColor: AppStyles.inputField_color_1,
    borderWidth: 1,
    fontSize: 14,
    borderRadius: 4,
    padding: 10,
    marginBottom: 10,
    flexDirection:'row',
    justifyContent:'space-between'
  },
  optionBtn: {
    borderRadius: 15,
    height: 20,
    width: 20,
    borderWidth: 1,
    borderColor: '#000',
  },
  transparentView: {
    flex: 1,
    borderWidth: 0,
    justifyContent: 'flex-end',
  },
  Modalcontainer: {
    backgroundColor: '#fff',
    paddingTop: 30,
    paddingHorizontal: 20,
    paddingBottom: 0,

  },
  modalHeader: {
    flexDirection: 'row',
    textAlign: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  optionContainer: {
    flexDirection: 'row',
    textAlign: 'center',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingHorizontal: 5,
    paddingBottom: 20,
    borderBottomColor: AppStyles.inputField_color_1,
    borderBottomWidth: 0.5,
    marginBottom: 5,
    height: 50,
  },
  optionText: {
    fontFamily: 'Gibson',
    fontSize: 16,
    fontWeight: 'bold',
    color: AppStyles.font_dark,
  },
  labeltxt:{
    color: AppStyles.font_light, 
    fontSize: 14},
});

export default Dropdown;
