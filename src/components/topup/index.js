//@flow
import React, {useEffect,useRef} from 'react'
import {TextInput, View,Platform,KeyboardAvoidingView,TouchableWithoutFeedback} from 'react-native';
 import {style} from './style'
import Text from '../Text'
 import {AppHeader} from '../AppHeader'
import Button from '../Button'
type Props = {
  balacne: string,
  max: string,
  currency: string,
  remaning: string,
  action: () => void,
};

const TopUp = (props: Props) => {
    const textRef=useRef(null)
  const [amount, setAmount] = React.useState('0.00');
  const changingAmount = (value) => {
      console.log(value)
      let newAmount = value.toString().replace(/[^0-9]/g, "")
     newAmount = newAmount.replace('.', '')
      console.log("concatenated amount",newAmount)
    newAmount = [
      newAmount.slice(0, newAmount.length - 2),
      '.',
      newAmount.slice(newAmount.length - 2),
    ].join("");

      if (value.length <= amount.length && amount.length == 4) {
          newAmount = '0'.concat(value);
      }
      else{
          if(newAmount.indexOf(0)=="0"){
              newAmount=newAmount.substring(1);
          }

      }

      setAmount(newAmount);
  };

  return (
    <View  style={style.container}>
      <AppHeader headerText={'TopUp'} />

        <TextInput
            style={style.textinput}
            autoFocus={true}
            value={amount}
            ref={textRef}
            onBlur={()=>textRef.current.focus()}
            blurOnSubmit={false}
            keyboardType={Platform.OS=="android" ?"numeric" : "number-pad"}
            onChangeText={changingAmount}
        />

      <View style={style.moneyContainer}>
      <Text size={10} style={{textAlign:"center"}} weight={'bold'}>
        Enter Amount here{' '}
      </Text>
          <TouchableWithoutFeedback onPress={()=>textRef.current.focus()}>
      <View style={{flexDirection:"row",justifyContent:"center"}}>

        <Text size={15} style={style.money} weight={'bold'}>
          {amount}
        </Text>

        <Text size={5} style={style.money} weight={'bold'}>
          {props.currency}
        </Text>

      </View>
          </TouchableWithoutFeedback>
      </View>
      <View style={style.infoContainer}>
        <View style={style.row}>
          <View style={style.cell}>
            <Text size={5} style={{}} weight={'bold'}>
              Remaining Balance:{" "}
            </Text>
            <Text size={5} s weight={'bold'}>
              {props.balacne}
            </Text>
          </View>
          <View style={style.cell}>
            <Text  size={5} weight={'bold'}>
              max:{" "}
            </Text>
            <Text size={5} style={{}} weight={'bold'}>
              {props.max}
            </Text>
          </View>
        </View>
        <View style={style.row}>
          <View style={style.cell}>
            <Text size={5} style={{}} weight={'bold'}>
              Current Balance
            </Text>
          </View>
          <View style={style.cell}>
            <Text size={5}  weight={'bold'}>
              {props.balacne}
            </Text>
            <Text size={5} weight={'bold'}>
              {props.currency}
            </Text>
          </View>
        </View>

        <Button style={{marginTop:20,width:"95%",alignSelf:"center"}} label={'submit'} action={()=>props.action(amount)}  />

      </View>

    </View>
  );
};

export default TopUp;
TopUp.defaultProps = {
    currency:"SAR"
}
