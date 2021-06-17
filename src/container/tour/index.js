// @flow
import * as React from 'react';
import {Text, TouchableOpacity} from 'react-native';
import Carousel from '../../components/Carousel';
import {AppStyles} from '../../App.style';
import Icon from '../../components/Icons';
import StandardButton from '../../components/Button';
import {useDispatch} from 'react-redux';
import {SetToast} from '../../redux/redux.actions/setToast';
import {Loader} from '../../components/Loader';
import AsyncStorage from '@react-native-community/async-storage';
import {Util} from '../../util';
import {MoreOptions} from '../auth.login.withCamera/MoreOption';
import {GradientContainer} from '../../components/GradientContainer';

type Props = {};
export const Tour = (props: Props) => {
  React.useEffect(() => {
    AsyncStorage.setItem(Util.Constants.ASYNC_STORAGE_KEYS.SHOW_TOUR, 'false');
  }, []);
  const [showMoreOptions, setShowMoreOptions] = React.useState(false);

  const onMenuToggle = React.useCallback(async () => {
    setShowMoreOptions(!showMoreOptions);
  }, [showMoreOptions]);
  const getStarted = React.useCallback(() => {
    props.navigation.push('Registration');
  }, []);

  return (
    <>

      <TouchableOpacity
        style={{position: 'absolute', top: 15, left: 10,zIndex:2}}
        onPress={onMenuToggle}>
        <Icon
          name={'side-menu'}
          width={30}
          height={30}
          fill={AppStyles.base_color_5}
        />
      </TouchableOpacity>
      <Carousel
        action={getStarted}
        data={[
          {
            img: require('../../assets/img/0-TourA.png'),
            title: 'No Hassle Payment',
            subTitle: 'Conveniently make payment for product and services',
          },
          {
            img: require('../../assets/img/0-TourB.png'),
            title: 'Send money fast',
            subTitle: 'Transfer money as simple as pulling up your contacts',
          },
          {
            img: require('../../assets/img/0-TourC.png'),
            title: 'Best of both worlds',
            subTitle: 'No compromise on your preferred payment method',
          },
        ]}
        indicatorColor={AppStyles.primary_color_2}
      />
      <MoreOptions showForget={false} show={showMoreOptions} close={onMenuToggle} />
    </>
  );
};
//0508017386
//2120568888
