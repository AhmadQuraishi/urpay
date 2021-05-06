// @flow
import * as React from "react";
import { TouchableOpacity, View, Modal } from "react-native";
import Text from "../Text";
import Icon from "../Icons";
import { AppStyles } from "../../App.style";
import { Form } from "../Form";
import FormBody from "../FormBody";
import { Cards_CreditCard } from "../Cards.CreditCard";
import { Field } from "formik";
import InputField from "../inputFields/TextInputField";
import Switcher from "../inputFields/Switcher";
import Button from "../Button";
import { Util } from "../../util";
import type { CreditCardDetailsType } from "../../util/types";
import { useDispatch } from "react-redux";
import { SetToast } from "../../redux/redux.actions/setToast";
import { useTranslation } from "react-i18next";
import { Button_Icon } from "../Button.Icon";
import PageContainer from "../PageContainer";
import { AppHeader } from "../AppHeader";
import style from "../QRModal/style";
import { Pages_ScanQR } from "../Pages.scanQR";
// import style from '../../container/profile/style';


type Props = {
  close: ()=>void,
  onSubmit: (values: CreditCardDetailsType)=>void,
};

export const Pages_AddCreditCard = (props: Props) => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const [saveCard, setSaveCard] = React.useState(false);
    const refsList = { cardName: React.useRef(), expiry: React.useRef(), cvv: React.useRef(), cardAlies: React.useRef() };
  const [isCameraOpen, setIsCameraOpen] = React.useState(false);
  const [cardDetails, setCardDetails] = React.useState({ num: "", name: "" });
  const [previousCardInfo, setPreviousCardInfo] = React.useState(null);

  const onCardNumberRead= (setFieldValue,cardNumber)=>{
    console.log("this is add card page",cardNumber)
    console.log("this is a previous Number")
    setPreviousCardInfo(cardNumber)

    if(previousCardInfo === cardNumber) {
      console.log("inside in")
      setFieldValue('cardNumber', cardNumber);
      setIsCameraOpen(!isCameraOpen);
    }
  }
  /**
   * format expiry date
   * @type {function(*): (*|string)}
   */
  const expiryDateFormatter = React.useCallback((value, prevValue) => {
    //validate date format
    const checkNumber = new RegExp("^[0-9]*\/*[0-9]{0,2}$", "g");
    const isValidNumber = checkNumber.test(value.trim());
    if (isValidNumber === false) {
      return false;
    }
    const isRemoving = prevValue.length > value.length;

    if (value.length === 2 && !isRemoving) {
      return `${value}/`;
    } else if (value.length === 2 && isRemoving) {
      return `${value.substring(0, 1)}`;
    }
    return value;
  }, []);

  const cameraToggle = () => {
    setIsCameraOpen(!isCameraOpen);
  };


  const onSubmit = (values) => {
    console.log('here are values', values);const cardType = Util.Functions.GetCreditCardType(values.cardNumber);
    if (cardType === false) {
      dispatch(SetToast(t("topUp.messages.5"), "warning", false));
      return Promise.resolve();
    } else {
      console.log('here ');
            props.onSubmit({...values, saveCard: saveCard});
      return Promise.resolve();
    }
  };

  return (

      <PageContainer withPadding={false}>
        <AppHeader headerText={t("topUp.addNewCard")} rightIcon={[{ icon: "Cancel", action: props.close }]} />

            <Form initialValues={{
                cardHolderName: '',
                cardNumber: '',
                expiry: '',
                cvv: '',
                cardAlias: '',
                isPrimary: false,
                saveCard: saveCard,
            }} onSubmit={onSubmit} validateSchema={Util.FormValidations.addCard}>
                {
                    ({handleSubmit, isSubmitting, values, setFieldValue}) => {
                        return (
                            <FormBody handleKeyboard={true}>
                                <Cards_CreditCard cardNum={values.cardNumber || 'XXXXXXXXXXXXXXXX'}
                                                  userName={values.cardHolderName || 'ABCD'}/>
                                <View style={{flex: 1, marginTop: 15, paddingBottom: 100}}>
                                    <Field name={'cardHolderName'}
                                           component={InputField}
                                           blurOnSubmit={false}
                                           label={'Cardholder Name'}
                                           nextAutoSelectedRef={refsList.cardName}
                                           placeholder={'Please Enter'}
                                           style={{marginBottom: 10}}/>
                                    <Field forwardRef={refsList.cardName}
                                           name={'cardNumber'}
                                           component={InputField}
                                           label={'Cardholder Number'}
                                           blurOnSubmit={false}
                                           nextAutoSelectedRef={refsList.expiry}
                                           placeholder={'XXXX XXXX XXXX XXXX'}
                                           style={{marginBottom: 10}}
                                           keyboardType={'number-pad'} maxLength={16}/>
                                    <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                                        <Field forwardRef={refsList.expiry}
                                               name={'expiry'}
                                               component={InputField}
                                               label={'Expiry Date'}
                                               blurOnSubmit={false}
                                               nextAutoSelectedRef={refsList.cvv}
                                               fieldFormatter={expiryDateFormatter}
                                               maxLength={5}
                                               placeholder={'MM / YY'}
                                               keyboardType={'numeric'}
                                               style={{marginBottom: 10, flex: 1.5, marginRight: 5}}/>
                                        <Field forwardRef={refsList.cvv}
                                               name={'cvv'}
                                               component={InputField}
                                               label={'CVV'}
                                               keyboardType={'numeric'}
                                               maxLength={4}
                                               placeholder={'XXX'}
                                               style={{marginBottom: 10, flex: 1}}/>
                                    </View>
                                    <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                                        <Text size={6} weight={'light'} style={[style.label]}>save this card</Text>
                                        <Switcher
                                            value={saveCard}
                                            upperFunction={(value) => {
                                                setSaveCard(value);
                                            }}
                                        />
                                    </View>
                                    {saveCard && <Field forwardRef={refsList.cardAlias}
                                                        name={'cardAlias'}
                                                        component={InputField}
                                                        label={'Nik Name'}
                                                        disabled={!saveCard}
                                                        blurOnSubmit={false}
                                                        placeholder={'NikName'}
                                                        style={{marginBottom: 10}}
                                                        maxLength={16}/>}
                                    {saveCard && <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                                        <Text size={6} weight={'light'} style={[style.label]}>set it as Primary
                                            cards</Text>
                                        <Switcher
                                            disabled={!saveCard}
                                            value={values.isPrimary}
                                            upperFunction={(value) => {
                                                console.log('here is the value ', value);
                                                setFieldValue('isPrimary', value);
                                            }}
                                        />
                                    </View>}
                                    <Button label={'Submit'} action={handleSubmit} type={'primary'}
                                            style={{marginTop: 30, marginBottom: 30}}/>
                                    <View style={{flex: 1}}/>
                                </View>
                                <Modal visible={isCameraOpen}>
                                    <Pages_ScanQR showQRCode={false} scanningType={"card"} scannedCardInfo={onCardNumberRead.bind(this,setFieldValue)} >
                                        <AppHeader leftIcon={{ icon: "Cancel", action: cameraToggle }}
                                                   style={{ position: "absolute", top: 0, backgroundColor: "transparent" }} />
                                    </Pages_ScanQR>
                                </Modal>


                            </FormBody>
                        );
                    }
                }
            </Form>

        </PageContainer>
    );
};
