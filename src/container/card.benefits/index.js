import * as React from 'react';
import {
  Animated,
  Easing,
  Modal,
  TouchableOpacity,
  View,
  // Text,
  DeviceEventEmitter,
} from 'react-native';
import CustomToast from '../../components/customToast';
import {BlurContainer} from '../../components/BlurContainer';
import style from '../topup.options/style';
import styles from '../topup.options/sectionsContainer.style';
import styling from '../topup.options/cardHeader.style';
import {Util} from '../../util';
import axios from 'axios';
import i18n from '../../i18next/i18n';
import Icon from '../../components/Icons';
import {AppStyles} from '../../App.style';
import {GradientContainer} from '../../components/GradientContainer';
import {Button_Icon} from '../../components/Button.Icon';

import Card from '../../components/Card';

import Text from '../../components/Text';
import {useTranslation} from 'react-i18next';

export const Cards_Benefit = (props: Props) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const animation1Ref = React.useRef(new Animated.Value(0)).current;
  const [cardsBenifits, setCardsBenifits] = React.useState();
  const [caption, setCaption] = React.useState();
  const [link, setLink] = React.useState();
  const {t, i18n} = useTranslation();

  React.useEffect(() => {
    console.log("I'm inside the benefits");
    getData();
    open();
  }, []);

  const getData = () => {
    axios
      .get(
        'https://strapi-second-test.herokuapp.com/resources/getresource?id=60b4c4af198e3100157158a7&lang=en',
      )
      .then((response) => {
        getKey(response.data.content);
      })
      .catch((error) => console.log('CATSEARCH', error));
  };
  const getKey = (content) => {
    const arr = [],
      obj = Object.keys(content);
    for (var x in obj) {
      if (
        obj[x] !== 'linkType' &&
        obj[x] !== 'linkValue' &&
        obj[x] !== `header_${i18n.language}`
      ) {
        arr.push(content[obj[x]]);
      } else if (obj[x] === `header_${i18n.language}`) {
        setCaption(content[obj[x]]);
      } else if (obj[x] === 'linkValue') {
        setLink(content[obj[x]]);
      }
      //console.log(obj[x]);
    }
    setCardsBenifits(arr);
    //   console.log(arr);
  };

  const open = () => {
    setIsOpen(true);
  };
  const close = () => {
    //clear data before close
    props.close(false);
    Util.Functions.LayoutAnimation('easeInEaseOut');
    setIsOpen(false);
  };

  return (
    <Modal visible={isOpen} transparent={true} animationType={'slide'}>
      <CustomToast isParent={false}>
        <BlurContainer
          blurAmount={1}
          type={'dark'}
          withBlure={true}
          style={{width: '100%', height: '100%', position: 'absolute'}}>
          <View
            style={{width: '100%', height: '100%', justifyContent: 'flex-end'}}>
            <TouchableOpacity
              style={{
                width: '100%',
                height: '100%',
                position: 'absolute',
                top: 0,
                left: 0,
              }}
              onPress={close}
            />

            <View style={[style.mainContainer]}>
              <View>
                <View style={styling.mainContainer}>
                  <View style={styling.topIconContainer}>
                    <Icon
                      name={'TopupCurve'}
                      width={200}
                      height={70}
                      fill={AppStyles.body_bg_color_4}
                    />
                    <GradientContainer
                      colors={AppStyles.gradiant_color_1}
                      style={styling.topIconCircle}>
                      <Icon
                        name={'ArrowDownWithLine'}
                        width={20}
                        height={20}
                        fill={AppStyles.base_color_10}
                      />
                    </GradientContainer>
                  </View>
                  <Text
                    size={8}
                    weight={'bold'}
                    color={AppStyles.base_color_1}
                    style={styling.title}>
                    Card Benefits
                  </Text>
                  <Button_Icon
                    icon={'Back'}
                    color={AppStyles.primary_color_3}
                    size={15}
                    style={{position: 'absolute', left: 20, top: 20}}
                    onPress={() => {
                      close();
                    }}
                  />
                </View>
                <Animated.View
                  style={[
                    styles.animationContainer,
                    {
                      width: Util.Functions.GetDeviceDimensions().width * 5,
                      transform: [
                        {
                          translateX: animation1Ref.interpolate({
                            inputRange: [0, 1],
                            outputRange: [
                              0,
                              -Util.Functions.GetDeviceDimensions().width,
                            ],
                          }),
                        },
                      ],
                    },
                  ]}>
                  <View style={[styles.mainContainer, {paddingHorizontal: 10}]}>
                    <>
                      {cardsBenifits ? (
                        <Card
                          style={{
                            padding: 40,
                            justifyContent: 'center',
                          }}>
                          <Text
                            size={3}
                            weight={'regular'}
                            color={AppStyles.base_color_1}
                            style={[styling.title, {padding: 10}]}>
                            {caption}
                          </Text>
                          {cardsBenifits.map((elm) => {
                            return (
                              <View
                                style={{
                                  flexDirection: 'row',
                                  alignItems: 'center',
                                }}>
                                <Button_Icon
                                  icon={'Back'}
                                  color={AppStyles.secondary_color_5}
                                  size={10}
                                  onPress={() => {
                                    DeviceEventEmitter.emit('eventKey');
                                  }}
                                />
                                <Text
                                  weight={'regular'}
                                  size={3}
                                  color={AppStyles.secondary_color_5}
                                  style={{
                                    paddingVertical: 5,
                                    paddingHorizontal: 10,
                                    // alignItems: 'center',
                                    // justifyContent: 'center',
                                  }}>
                                  {elm}
                                </Text>
                              </View>
                            );
                          })}
                          <Text
                            size={4}
                            weight={'bold'}
                            color={AppStyles.primary_color_3}
                            style={[
                              styling.title,
                              {
                                alignSelf: 'center',
                                justifyContent: 'center',
                                paddingVertical: 20,
                              },
                            ]}>
                            Need assistance? Let us help!
                          </Text>
                        </Card>
                      ) : null}
                    </>
                  </View>
                  <View
                    style={[
                      {
                        paddingHorizontal: 10,
                        width: Util.Functions.GetDeviceDimensions().width,
                      },
                    ]}
                  />
                </Animated.View>
              </View>
            </View>
          </View>
        </BlurContainer>
      </CustomToast>
    </Modal>
  );
};
