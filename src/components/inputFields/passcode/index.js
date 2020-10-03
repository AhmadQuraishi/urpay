import React, { Component } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
    Animated
} from 'react-native';
import {AppStyles} from '../../../App.style'

class PassCode extends Component {
  constructor(props) {
    super(props);
    this.shakeAnimation = new Animated.Value(0);
    this.state = {
      passCode: '',
      length:[1,2,3,4,5,6],
    };
  }

 startShake = () => {
    Animated.sequence([
      Animated.timing(this.shakeAnimation, { toValue: 10, duration: 100, useNativeDriver: true }),
      Animated.timing(this.shakeAnimation, { toValue: -10, duration: 100, useNativeDriver: true }),
      Animated.timing(this.shakeAnimation, { toValue: 10, duration: 100, useNativeDriver: true }),
      Animated.timing(this.shakeAnimation, { toValue: 0, duration: 100, useNativeDriver: true })
    ]).start();
 }

   
  onChangePassCode() {}

//   onEnterPassCode = (num) => {
//       let temp = passCode
//       for (let i=0;i<temp.length;i++){
//           if (temp[i]==""){
//               temp[i] = num;
//               break;
//           }
//           else {
//               continue
//           }
//       }
//       setPasscode(temp)
//   }

render(){
  
  return (
    <View style={styles.pad}>
      <View style={styles.title}>
        <Text style={styles.textBox}>{this.props.headerText}</Text>
      </View>
      <View style={styles.codeWrapper}>
        <View style={styles.passcodeEnter}>
          <TextInput
            secureTextEntry={true}
            style={styles.textBox}
            keyboardType='numeric'
            maxLength={6}
            autoFocus={true}
            onChange={this.onChangePassCode.bind(this)}
            onChangeText={passCode => this.setState({ passCode })}
          />
        </View>
        <Animated.View style={{ transform: [{translateX: this.shakeAnimation}] }}>
        <View style={styles.circleBlock}>
            { this.state.length.map((Code)=> {return(
                    <View
                    style={[
                      styles.circle,
                      this.state.passCode.length >= Code && styles.circleFill
                    ]}
                  ></View>
                    )
            })
        }
          </View>
          </Animated.View>
        </View>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  pad: {
    paddingTop: 75,
    margin: 5
  },
  title: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 90,
    paddingTop: 40
  },
  codeWrapper: {
    position: 'relative'
  },
  passcodeEnter: {
    height: '100%',
    opacity: 0,
    position: 'absolute',
    width: '100%',
    zIndex: 9
  },
  textBox: {
    fontSize: 20,
    textAlign: 'center'
  },
  circleBlock: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  circle: {
    borderRadius: 30,
    borderWidth: 1,
    borderColor: AppStyles.font_colored,
    height: 20,
    marginLeft: 15,
    marginRight: 15,
    width: 20
  },
  circleFill: {
    backgroundColor:  AppStyles.font_colored,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: AppStyles.font_colored,
    height: 20,
    marginLeft: 15,
    marginRight: 15,
    width: 20
  }
});

export default PassCode;