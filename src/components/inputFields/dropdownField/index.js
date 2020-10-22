import React, {useState} from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    FlatList,
    Modal,
} from 'react-native';
import {Util} from '../../../util';
import {AppStyles} from '../../../App.style';
import RoundButton from '../../buttons/RoundButton';
import Icon from '../../Icons';

const Dropdown = (props) => {
    const {
        label,
        options,
        OnChange,
        fullpage = false,
        HeaderText = '',
        name,
        includeIcon = true,
        disabled,
        validationMetheod,
        Width,
    } = props;
    const [open, setOpen] = useState(false);
    const [selection, setSelection] = useState([{value: ''}]);
    const [validationMessage, setValidationMessage] = React.useState(null);

    const toggle = () => setOpen(!open);

    function handleOnClick(item) {
        if (!selection.some((current) => current.id === item.id)) {
            setSelection([item]);
            OnChange(name, item.value);
            setValidationMessage(null);
            setTimeout(() => toggle(), 200);
        } else {
            let selectionAfterRemoval = selection;
            selectionAfterRemoval = selectionAfterRemoval.filter(
                (current) => current.id !== item.id,
            );
            setSelection([...selectionAfterRemoval]);
        }
    }

    const onBlur = () => {
        if (typeof validationMetheod === 'function') {
            const validation = validationMetheod(name);
            setValidationMessage(validation);
        }
    }

    function isItemInSelection(item) {
        if (selection.some((current) => current.id === item.id)) {
            return true;
        }
        return false;
    }

    const Cancel = () => {
        onBlur()
        setOpen(false)


    }

    return (
        <View style={{marginBottom: 10}}>
            <Text style={styles().labeltxt}>{label}</Text>
            <TouchableOpacity
                disabled={disabled}
                style={[styles(validationMessage === null, disabled).Dropdown, Width && {width: Width}]}
                onPress={() => toggle(!open)}>
                <Text style={styles().selectiontxt}>{selection[0].value}
                </Text>
                {includeIcon && (
                    <View style={{position: 'absolute', right: 4, width: 30, top: 12}}>
                        <Icon name="DownArrow" widht={20} height={15} fill={AppStyles.icon_color_3}/>
                    </View>
                )}
            </TouchableOpacity>
            {
                validationMessage ?
                    <Text style={[styles().errorMessage]}>
                        {validationMessage}
                    </Text>
                    : null
            }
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
                            styles().transparentView,
                            {backgroundColor: `rgba(0, 0, 0, 0.5)`},
                        ]}>
                        <View
                            style={[
                                styles().Modalcontainer,
                                fullpage
                                    ? {borderRadius: 0}
                                    : {borderTopLeftRadius: 20, borderTopRightRadius: 20},
                                {height: fullpage ? `100%` : `60%`},
                            ]}>
                            <View style={styles().modalHeader}>
                                <TouchableOpacity onPress={Cancel} style={{
                                    width: 25,
                                    height: 25,
                                    borderRadius: 25/2,
                                    backgroundColor: AppStyles.button_primary,
                                    justifyContent: 'center',
                                    alignItems: 'center'
                                }}>
                                    <Icon name={'Cancel'} width={10} height={10} fill={'#fff'}/>
                                </TouchableOpacity>
                            </View>
                            <FlatList
                                data={options}
                                renderItem={({item}) => (
                                    <TouchableOpacity
                                        onPress={() => handleOnClick(item)}
                                        style={styles().optionContainer}>
                                        <Text style={styles().optionText}>{item.value}</Text>
                                        <View
                                            style={[
                                                styles().optionBtn,
                                                isItemInSelection(item) && {
                                                    borderColor: AppStyles.button_primary,
                                                    borderWidth: 5,
                                                },
                                            ]}/>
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

const styles = (isValid, disabled) =>
    StyleSheet.create({
        Dropdown: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            borderColor:
                isValid === false
                    ? AppStyles.inputField_warning
                    : 'transparent',
            shadowColor:
                isValid === false
                    ? AppStyles.inputField_warning
                    : AppStyles.inputField_selected_border,
            shadowOffset: {width: 0, height: 0},
            shadowOpacity: isValid === false ? 0.5 : 0,
            shadowRadius: 5,
            color: AppStyles.inputField_selected_border,
            opacity: disabled === true ? 0.5 : 1,
            elevation: 5,
            borderWidth: 1,
            height: 40,
            backgroundColor: '#fff',
            borderRadius: 4,
            paddingHorizontal: 3,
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
            // fontFamily: 'Gibson',
            fontSize: Util.Functions.FontSize(12),
            fontWeight: "400",
            color: AppStyles.font_dark,
        },
        labeltxt: {
            color: AppStyles.font_light,
            fontSize: Util.Functions.FontSize(13),
            marginTop: 10,
            marginBottom: 5
        },
        selectiontxt: {
            fontSize: Util.Functions.FontSize(12),
            alignSelf: 'center',
            color: AppStyles.font_colored
        },
        errorMessage: {
            marginTop: 5,
            marginLeft: 3,
            textAlign: 'left',
            fontWeight: "300",
            fontSize: Util.Functions.FontSize(9),
            color: AppStyles.inputField_warning
        },
    });

export default Dropdown;
