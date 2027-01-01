import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {
  View,
  Dimensions,
  Animated,
  TouchableOpacity,
  TextInput,
  Text as NativeText,
  PanResponder,
  // KeyboardAvoidingView,
} from 'react-native';
import * as d3Shape from 'd3-shape';
import Svg, { G, Text, TSpan, Path } from 'react-native-svg';
import { styles } from './styles';
import Images from 'src/components/images';
import { ThemeContext } from 'src/Theme/themeProvider';
import Sound from 'react-native-sound';
const { width, height } = Dimensions.get('screen');
const AnimatedSvg = Animated.createAnimatedComponent(Svg);

class WheelOfFortune extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      enabled: false,
      finished: false,
      winner: null,
      isSpinning: false,
      gameScreen: new Animated.Value(width - 20),
      tappedIndex: 0,
      rotationDirection: 'left',
      rewardValues:
        props.rewards ||
        Array.from({ length: props.contactsLimit }, (v, k) => 0),
      angle: 0,
      xPos: 0,
      yPos: 0,
      rotateStart: false,
    };
    this.prepareWheel();
    this.angle = 0;
    this.rotateStepAngle = 0;
    this.ding = null;
    // this._onRotateGestureEvent = Animated.event(
    //   [{ nativeEvent: { rotation: this._angle }}],
    //   { useNativeDriver: true }
    // );
    //  Gustrue
    this.panResponder = PanResponder.create({
      onMoveShouldSetPanResponder: () => true,
      onPanResponderMove: (evt, gestureState) => {
        const { moveX, moveY, dx, dy } = gestureState;
        if (this.state.rotateStart === false) {
          this.setState({
            isSpinning: true,
          });

          if (moveX < 200) {
            this.setState({ rotationDirection: 'left' });
            this._angle.setValue(moveY);
          } else {
            // this.rotationDirection = "left"
            this.setState({ rotationDirection: 'right' });
            this._angle.setValue(moveY);
          }
        }

        // this._angle.setValue(moveY - 50);
        // this._onPress();
      },
      onPanResponderRelease: (evt, gesture) => {
        if (this.state.rotateStart === false) {
          this._onPress();
          this.setState({ rotateStart: true });
        }
      },
    });
  }
  static contextType = ThemeContext;

  prepareWheel = () => {
    this.RewardCount = this.state.rewardValues.length;
    this.numberOfSegments = this.RewardCount;
    this.fontSize = this.props.titleFontSize || 20;
    this.descFontSize = this.props.descFontSize || 10;
    this.oneTurn = 360;
    this.angleBySegment = this.oneTurn / this.numberOfSegments;
    this.angleOffset = this.angleBySegment / 2;
    this.winner =
      this.props.winner ?? Math.floor(Math.random() * this.numberOfSegments);
    this._angle = new Animated.Value(0);
    this._wheelPaths = this.makeWheel();

    this.props.onRef(this);
  };

  resetWheelState = () => {
    this.setState({
      enabled: false,
      finished: false,
      winner: null,
      isSpinning: false,
      gameScreen: new Animated.Value(width - 20),
      rotationDirection: 'left',
    });
  };

  _tryAgain = () => {
    this.prepareWheel();
    this.resetWheelState();
    this.angleListener();
    this._onPress();
  };

  angleListener = () => {
    this._angle.addListener((event) => {
      if (this.state.enabled) {
        this.setState({
          enabled: false,
          finished: false,
        });
      }

      this.angle = event.value;
    });
  };

  componentWillUnmount() {
    this.props.onRef(undefined);
  }

  componentDidMount() {
    // TODO: PLAY THE SOUND

    Sound.setCategory('Playback');

    this.ding = new Sound('wheel1.mp3', Sound.MAIN_BUNDLE, (error) => {
      if (error) {
        return;
      }
      // if loaded successfully
    });

    this.angleListener();
  }

  makeWheel = () => {
    const data = Array.from({ length: this.numberOfSegments }).fill(1);
    const arcs = d3Shape.pie()(data);
    var colors = this.props.colors
      ? this.props.colors
      : [
          '#E07026',
          '#E8C22E',
          '#ABC937',
          '#4F991D',
          '#22AFD3',
          '#5858D0',
          '#7B48C8',
          '#D843B9',
          '#E23B80',
          '#D82B2B',
        ];
    return arcs.map((arc, index) => {
      const instance = d3Shape
        .arc()
        .padAngle(0)
        .outerRadius((width - this.props.borderWidth) / 2)
        .innerRadius(this.props.innerRadius || 100);
      const innerInstance = d3Shape
        .arc()
        .padAngle(0)
        .outerRadius((width - (this.props.borderWidth + 40)) / 2)
        .innerRadius(this.props.innerRadius || 100);
      return {
        path: instance(arc),
        innerPath: innerInstance(arc),
        color: colors[index % colors.length],
        innerColor: colors[index % colors.length],
        value: this.props.rewards[index],
        desc: this.props.contacts[index] || null,
        centroid: instance.centroid(arc),
        unit: this.props.unit[index],
      };
    });
  };

  _getWinnerIndex = () => {
    const deg = Math.abs(Math.round(this.angle % this.oneTurn));
    // wheel turning counterclockwise
    if (this.angle < 0) {
      return Math.floor(deg / this.angleBySegment);
    }
    // wheel turning clockwise
    return (
      (this.numberOfSegments - Math.floor(deg / this.angleBySegment)) %
      this.numberOfSegments
    );
  };

  _onPress = () => {
    this.ding.play();
    this.setState(
      { isSpinning: true, rotationDirection: 'right', rotateStart: true },
      () => {
        this.animateWheel();
      }
    );
  };

  animateWheel = async () => {
    const duration = this.props.duration || 10000;
    Animated.timing(this._angle, {
      toValue:
        365 -
        this.winner * (this.oneTurn / this.numberOfSegments) +
        360 * (duration / 100),
      duration: duration,
      useNativeDriver: true,
    }).start(() => {
      const winnerIndex = this._getWinnerIndex();
      this.setState({
        finished: true,
        winner: this._wheelPaths[winnerIndex].value,
      });
      if (this.props.getWinner) {
        this.props.getWinner(this._wheelPaths[winnerIndex].value, winnerIndex);
        this.ding.stop();
      } else {
        this.props.options?.getWinner?.(
          this._wheelPaths[winnerIndex].value,
          winnerIndex
        );
      }
    });
  };

  _rotateAngle = (indx) => {
    const partitionAngle = 360 / this.props.contactsLimit;
    this.rotateStepAngle = indx * partitionAngle;
  };

  renderText = (x, y, number, i, isSubTextPresent = false, color) => {
    const { AppStylesV2 } = this.context;
    const fontSize = 14;
    const descSize = 10;
    const bgColor = color.toLowerCase();
    // let modifiedString = number.replace(" ",'\n');
    let modifiedString = number; //.replace(/ +/g, "");
    // let text1 = //modifiedString[0]
    // let text2 = undefined ///modifiedString[1]
    return (
      <>
        <Text
          {...getTestId('Text.9908e761-6d28-47f2-ace0-47ced60d9e6f')}
          //x={text2 ? x - number.length * 1.8 : x - number.length * 3.7}
          x={x - modifiedString.length * 3.4}
          y={y}
          fill={
            this.props.textColor
              ? this.props.textColor
              : AppStylesV2.content_inverted
          }
          fontSize={isSubTextPresent ? descSize : fontSize}
          // ref={ref => textRef = ref}
          fontWeight={'600'}
        >
          {Array.from({ length: modifiedString.length }).map((_, j) => {
            const tranY = y - (isSubTextPresent ? -20 : 20);
            return (
              <TSpan
                {...getTestId('TSpan.6cc2f08e-a09c-4447-9548-5f18c3fe23a0')}
                y={tranY - 62}
                dx={fontSize * 0.07}
                key={`arc-${i}-slice-${j}`}
                fontWeight={'600'}
                fill={
                  modifiedString?.substring(0, 4) === 'Lulu'
                    ? '#00a950'
                    : bgColor === '#ed7422'
                    ? '#fff'
                    : bgColor !== '#070707'
                    ? AppStylesV2.content_heading
                    : AppStylesV2.content_inverted
                }
              >
                {modifiedString.charAt(j)}
              </TSpan>
            );
          })}
        </Text>
        {/*{*/}
        {/*text2 && (*/}
        {/*<Text*/}
        {/*    x={x - number.length * 1.8}*/}
        {/*    y={y - 100}*/}
        {/*    fill={this.props.textColor ? this.props.textColor : '#fff'}*/}
        {/*    fontSize={isSubTextPresent ? descSize : fontSize}*/}
        {/*    fontWeight={'600'}*/}
        {/*    // ref={ref => textRef = ref}*/}
        {/*>*/}
        {/*    {*/}
        {/*            Array.from({length: text2?.length}).map((_, j) => {*/}
        {/*              const tranY = y - (isSubTextPresent ? -30 : 20);*/}
        {/*              return (*/}
        {/*                  <TSpan
{...getTestId('TSpan.c017523e-1917-4e57-b6ea-15b4fa8fa978')}
  y={tranY-58} dx={fontSize * 0.07} fontWeight={'600'} key={`arc-${i}-slice-${j}`} fill={text1 === 'Lulu'? '#00a950' : bgColor !== '#070707' ? AppStylesV2.content_heading : '#fff'}>*/}
        {/*                    {text2.charAt(j)}*/}
        {/*                  </TSpan>*/}
        {/*              )*/}
        {/*            })*/}
        {/*    }*/}
        {/*</Text>*/}
        {/*    )}*/}
      </>
    );
  };

  _textRender = (x, y, number, i, isSubText = false, color) => {
    const { AppStylesV2 } = this.context;
    const bgColor = color.toLowerCase();
    return (
      <Text
        {...getTestId('Text.d77129af-ece1-470a-a1fb-7409da031121')}
        x={x - number.length * 5}
        y={y - 80}
        fill={
          this.props.textColor
            ? this.props.textColor
            : AppStylesV2.content_inverted
        }
        textAnchor="middle"
        fontWeight="bold"
        fontSize={isSubText ? this.descFontSize : this.fontSize}
        ref={(ref) => (this.textRef = ref)}
      >
        {Array.from({ length: number.length }).map((_, j) => {
          // Render reward text vertically
          if (this.props.textAngle === 'vertical') {
            return (
              <TSpan
                {...getTestId('TSpan.2b344267-ce88-4cd1-b28c-2ab2181e1594')}
                dy={isSubText ? this.descFontSize : this.fontSize}
                key={`arc-${i}-slice-${j}`}
              >
                {number.charAt(j)}
              </TSpan>
            );
          }
          // Render reward text horizontally
          else {
            return (
              <TSpan
                {...getTestId('TSpan.866b4052-b852-4ffb-bc4e-e4ad0fc406ed')}
                y={y}
                fontSize={32}
                fontWeight={'600'}
                fill={
                  bgColor === '#fcef0a'
                    ? AppStylesV2.content_heading
                    : bgColor !== '#fff'
                    ? AppStylesV2.content_inverted
                    : AppStylesV2.content_heading
                }
                dx={isSubText ? this.descFontSize : this.fontSize * 0.07}
                key={`arc-${i}-slice-${j}`}
              >
                {number.charAt(j)}
              </TSpan>
            );
          }
        })}
      </Text>
    );
  };

  _subtextRender = (x, y, unit, i, isSubText = true, color) => {
    const { AppStylesV2 } = this.context;
    const bgColor = color.toLowerCase();
    return (
      <Text
        {...getTestId('Text.bf05868f-942b-4a61-b777-f1a3248c3944')}
        x={x - unit.length * 4.5}
        y={y - 10}
        //fill={this.props.textColor ? this.props.textColor : '#fff'}
        textAnchor="middle"
        fontWeight="bold"
        fontSize={isSubText ? this.descFontSize : this.fontSize}
        ref={(ref) => (this.textRef = ref)}
      >
        {Array.from({ length: unit.length }).map((_, j) => {
          return (
            <TSpan
              {...getTestId('TSpan.0bcac996-22f8-4ee9-af66-c317d9186e95')}
              y={y + 20}
              fontSize={12}
              fill={
                bgColor === '#fcef0a'
                  ? AppStylesV2.background_dark_20
                  : bgColor === '#fff'
                  ? AppStylesV2.background_dark_20
                  : AppStylesV2.background_light_60
              }
              dx={this.fontSize * 0.14}
              key={`arc-${i}-slice-${j}`}
            >
              {unit.charAt(j)}
            </TSpan>
          );
        })}
      </Text>
    );
  };

  // render Wheel here:

  _renderSvgWheel = () => {
    const { AppStylesV2 } = this.context;
    const { angle, xPos, yPos } = this.state;

    return (
      <View
        {...getTestId('View.872d448f-bb36-4717-88b7-5afc6c0c53fe')}
        style={styles.container}
      >
        {this._renderKnob()}

        <Animated.View
          {...getTestId('Animated.View.9130a0d1-fe09-4b56-b606-1c90ef6cdc6c')}
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            transform: [
              {
                rotate: !this.state.isSpinning
                  ? `-${this.rotateStepAngle}deg`
                  : this._angle.interpolate({
                      inputRange: [-this.oneTurn, 0, this.oneTurn],
                      outputRange:
                        this.state.rotationDirection === 'right'
                          ? [
                              `-${this.oneTurn}deg`,
                              '0deg',
                              `${this.oneTurn}deg`,
                            ]
                          : [
                              `${this.oneTurn}deg`,
                              '0deg',
                              `-${this.oneTurn}deg`,
                            ],
                    }),
              },
            ],
            backgroundColor: this.props.backgroundColor
              ? this.props.backgroundColor
              : AppStylesV2.background_light,
            width: width,
            height: width,
            borderRadius: width / 2,
            borderWidth: this.props.borderWidth ? this.props.borderWidth : 2,
            borderColor: this.props.borderColor
              ? this.props.borderColor
              : AppStylesV2.background_light,
            opacity: 1,
          }}
          {...this.panResponder.panHandlers}
        >
          <AnimatedSvg
            {...getTestId('AnimatedSvg.dee6479b-0127-4f8b-be99-564c2568c239')}
            width={this.state.gameScreen}
            height={this.state.gameScreen}
            viewBox={`0 0 ${width} ${width}`}
            style={{
              transform: [{ rotate: `-${this.angleOffset}deg` }],
              margin: 10,
            }}
          >
            <G
              {...getTestId('G.170f4fe9-a3fb-4f07-b398-b6fd4afb5b31')}
              y={width / 2}
              x={width / 2}
            >
              {this._wheelPaths.map((arc, i) => {
                const [x, y] = arc.centroid;
                const number = arc.value.toString();
                const desc = arc.desc;
                const unit = arc.unit;
                const color = arc.color;
                return (
                  <G
                    {...getTestId('G.e8d894df-c0c1-40df-af8c-308f0a268447')}
                    key={`arc-${i}`}
                  >
                    <Path
                      {...getTestId(
                        'Path.2f6669d9-b448-4c8a-831c-6268d3c76d4e'
                      )}
                      d={arc.path}
                      strokeWidth={2}
                      fill={arc.color}
                    />
                    <Path
                      {...getTestId(
                        'Path.8c8d4923-c8a4-4f4c-9a1c-cede8a8c8d54'
                      )}
                      d={arc.innerPath}
                      strokeWidth={2}
                      fill={'rgba(255,255,255,0.11)'}
                    />
                    <G
                      {...getTestId('G.60c37980-af37-4f9c-b316-b8af272d96ca')}
                      rotation={
                        (i * this.oneTurn) / this.numberOfSegments +
                        this.angleOffset
                      }
                      origin={`${x}, ${y}`}
                    >
                      {this._textRender(x, y, number, i, false, color)}
                      {this._subtextRender(x, y, unit, i, true, color)}
                      {this.renderText(x, y, desc, i, true, color)}
                    </G>
                  </G>
                );
              })}
            </G>
          </AnimatedSvg>
        </Animated.View>
      </View>
    );
  };

  renderInputFeild = () => {
    return (
      <TextInput
        {...getTestId('TextInput.97ceadf5-88ab-4bb1-bdc0-619375d0c0bf')}
        style={{ width: 30, height: 40, backgroundColor: 'red' }}
      />
    );
  };

  _renderKnob = () => {
    const knobSize = this.props.knobSize ? this.props.knobSize : 20;

    return (
      <View
        {...getTestId('View.92e967cf-6581-4a75-9f9f-33768365597c')}
        style={{
          width: knobSize,
          height: knobSize,
          justifyContent: 'flex-end',
          zIndex: 1,
        }}
      >
        <Svg
          {...getTestId('Svg.c7352288-c589-4247-9f8e-c9def3d93904')}
          width={knobSize}
          height={(knobSize * 100) / 57}
          viewBox={'0 0 57 100'}
          style={{
            transform: [{ translateY: knobSize * 1.75 }],
          }}
        >
          <Images
            {...getTestId('Images.0003aee0-c908-4969-9ea4-2f1977a7ae19')}
            name={this.props.knobSource ? this.props.knobSource : 'knob'}
            style={{ width: knobSize, height: (knobSize * 100) / 57 }}
          />
        </Svg>
      </View>
    );
  };

  _renderTopToPlay() {
    return (
      <TouchableOpacity
        {...getTestId('TouchableOpacity.3cef1144-96ae-4eaf-974f-1673ff7c4aea')}
        onPress={() => this._onPress()}
        disabled={this.state.rotateStart}
      >
        {this.props.playButton()}
      </TouchableOpacity>
    );
  }

  // componentDidMount() {
  //   this.clearInput();
  // }

  handleValueChange = (val) => {
    if (this.state.tappedIndex < this.props.contactsLimit) {
      let rewards = [...this.state.rewardValues];
      rewards[this.state.tappedIndex] = Number(val);
      this.setState(
        {
          rewardValues: rewards,
        },
        () => {
          this.prepareWheel();
        }
      );
    }
  };

  clearInput = () => {
    // this.inputRef.focus();
    // this.inputRef.clear();
  };

  handleNext = () => {
    if (this.state.tappedIndex < this.props.contactsLimit) {
      this.setState(
        {
          tappedIndex: this.state.tappedIndex + 1,
        },
        () => {
          this._rotateAngle(this.state.tappedIndex);
          this.props.getValues(this.state.rewardValues);
        }
      );
      this.clearInput();
    }
  };

  // _onRotateGestureEvent = Animated.event(
  //   [{ nativeEvent: { rotation: this._angle  } }],
  //   { useNativeDriver: true }
  // );

  _onRotateHandlerStateChange = (event) => {
    if (event.nativeEvent.oldState === this.state.ACTIVE) {
      // this._lastRotate += event.nativeEvent.rotation;
      // this._rotate.setOffset(this._lastRotate);
      // this._angle.setValue(0);
      this._onPress();
    }
  };

  render() {
    return (
      <View
        {...getTestId('View.a3c1b9ff-f6a2-4507-b1dc-db9bc22de9a0')}
        style={styles.container}
      >
        <View
          {...getTestId('View.8ddce70e-a821-45ee-9513-93f8358102a5')}
          style={styles.innerContainer}
        >
          <Animated.View
            {...getTestId('Animated.View.47f2d9ce-75aa-4e41-a4d4-f6e4e5feb457')}
            style={[styles.content, { paddingTop: 5 }]}
          >
            {this._renderSvgWheel()}
          </Animated.View>
          <View
            {...getTestId('View.675f51b8-92c2-49d7-b2cb-74f63bf40def')}
            style={{
              position: 'absolute',
              bottom: width / 2 - 60,
              opacity: this.state.rotateStart === true ? 0.8 : 1,
            }}
          >
            {this.props.playButton ? this._renderTopToPlay() : null}
          </View>
        </View>
        <View
          {...getTestId('View.2d24cde4-9a82-40aa-815d-fb82b075f902')}
          style={styles.bottomBox}
        >
          {/*<TextInput*/}
          {/*  ref={ref => this.inputRef= ref}*/}
          {/*  style={styles.input}*/}
          {/*  onChangeText = {val => this.handleValueChange(val)}*/}
          {/*  keyboardType={"numeric"}*/}
          {/*/>*/}
          {/*<TouchableOpacity onPress={() => this.handleNext()} style={styles.nextButton}>*/}
          {/* <NativeText style={{color: '#fff', fontSize: 16, lineHeight: 19, fontWeight: '500'}}>Next</NativeText> */}
          {/*</TouchableOpacity>*/}
        </View>
      </View>
    );
  }
}

export default WheelOfFortune;
