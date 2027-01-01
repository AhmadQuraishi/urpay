import React, {useEffect, useRef, useState} from 'react';
import {Animated, View} from 'react-native';
import Avatar from 'src/v2/components/atoms/avatar';
import useController from './controller';
import Text from 'src/v2/components/atoms/text';
import Icon from 'src/v2/components/atoms/media/icon';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import {useNavigation} from '@react-navigation/core';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

interface ILeftComponentProps {
  isRefresh: boolean;
}
const ITEM_HEIGHT = 15;
const MAX_CYCLES = 2;

const LeftComponent: React.FC<ILeftComponentProps> = ({isRefresh}) => {
  const {mokafaaPoints, fullUserName,firstNameTranslated, isMokafaaEntitled} = useController({isRefresh});
  const style = useStyle(styles);
  const navigation = useNavigation<any>();

  const translateY = useRef(new Animated.Value(0)).current;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cycles, setCycles] = useState(0);

  const combinedStyle = React.useMemo(() => {
    return [style.mokafaa, {height: ITEM_HEIGHT}];
  }, [style.mokafaa]);

  useEffect(() => {
    if (cycles >= MAX_CYCLES) return; // stop after MAX_CYCLES swaps

    const timeout = setTimeout(() => {
      const nextIndex = currentIndex === 0 ? 1 : 0;

      Animated.timing(translateY, {
        toValue: -ITEM_HEIGHT * nextIndex,
        duration: 400,
        useNativeDriver: true,
      }).start(() => {
        setCurrentIndex(nextIndex);
        setCycles((prev) => prev + 1); // count the cycle
      });
    }, 3000);

    return () => clearTimeout(timeout);
  }, [currentIndex, cycles, translateY]);

  const navToProfile = () => {
    navigation.navigate(PrivateRoutes.DASHBOARD.PROFILE);
  };

  return (
    <View style={style.container}>
      {/* Avatar */}
      <Avatar
        badgeSize="small"
        text={fullUserName}
        size="small"
        onPress={navToProfile}
      />
 <View style={!isMokafaaEntitled ? style.subContainerKid : style.subContainer}>
     
      </View>
     
      {/* Text Column */}
      <View style={style.subContainer}>
           {!isMokafaaEntitled ? (
          <View style={style.greetingContainer}>
           
            <Text
              label={firstNameTranslated}
              textSize="M"
               color={style.useName.color}
            />
          </View>
        ):
        <>
        <Text
          label={{
            key: 'neopDashboard.TurnOn.Label1',
          }}
          textSize="M"
          color={style.useName.color}
        />

        {/* Vertical Swap Row */}
        <View style={style.verticalSwap}>
          <Animated.View style={{transform: [{translateY}]}}>
            {/* Amount Row */}

            <View style={combinedStyle}>
              <Icon name="MokafaaIconV2" width={12} height={12}/>
              <Text
                label={`${mokafaaPoints.amount}`}
                color={style.mokafaa.color}
                textSize="XXS"
              />
            </View>

            {/* Balance Row */}
            <View style={combinedStyle}>
              <Icon name="Money" width={12} height={12}/>
              <Text
                label={`${mokafaaPoints.balance}`}
                color={style.mokafaa.color}
                textSize="XXS"
              />
            </View>
          </Animated.View>
          </View>
        </>
        }
      </View>
    </View>
  );
};

export default React.memo(LeftComponent);
