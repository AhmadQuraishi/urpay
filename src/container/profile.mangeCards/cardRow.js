import React from 'react';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {SetToast} from '../../redux/redux.actions/setToast';
import {useNavigation} from '@react-navigation/native';
import {
  Animated,
  Easing,
  View,
  I18nManager,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {Util} from '../../util';
import {AppStyles} from '../../App.style';
import API from '../../api';
import style from '../../components/TopupProcess/style';
import Icon from '../../components/Icons';
import Text from '../../components/Text';
import {AppHeader} from '../../components/AppHeader';
import {useTranslation} from 'react-i18next';
import {ActionSheet} from '../../components/ActionSheet';
import Switcher from '../../components/inputFields/Switcher';

export const CardRow = (props: Props) => {
  const [openMoreOption, setOpenMoreOption] = React.useState(false);
  const [savedCards, setSavedCards] = React.useState([]);
  const reduxState: ReducerTypes = useSelector((state) => state);
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const menuOptions = [
    {
      label: 'update',
      action: () => {
        updateNickname();
      },
      id: 0,
    },
    {
      label: 'delete',
      action: () => {
        removeCard();
      },
      id: 1,
    },
  ];
  const update = React.useCallback((info) => {
    setOpenMoreOption(false);
    props.update(info);
  }, []);
  const setDefault = (value) => {
    console.log('wegot the valuse', value);
    props.setDefault(props.element.savedCardId, value);
  };
  const updateNickname = () => {
    console.log('we are', props);
    props.updateCardName(props.element.savedCardId);
  };
  const removeCard = () => {
    props.cardRemoveAlert(props.element);
  };
  const getActionsList = () => {
    return [
      {label: 'update', action: updateNickname},
      {
        label: 'delete',
        action: removeCard,
      },
    ];
  };

  return (
    <View
      style={{
        borderBottomWidth: 1,
        borderBottomColor: AppStyles.base_color_8,
        paddingBottom: 15,
        paddingTop: 15,
      }}>
      <View
        style={{
          justifyContent: 'space-between',
          flexDirection: 'row',
          flex: 1,
        }}>
        <View>
          <Text
            size={5}
            weight={'regular'}
            style={{color: AppStyles.base_color_1, marginBottom: 5}}>
            {props.element.cardAlias}
          </Text>
          <Text
            size={3}
            weight={'light'}
            style={{color: AppStyles.base_color_5}}>
            {props.element.maskedCardNumber}
          </Text>
        </View>

        <View style={{alignItems: 'center', flexDirection: 'row'}}>
          <Icon
            name={'Visa'}
            width={50}
            height={50}
            fill={'black'}
            style={{marginRight: 5}}
          />

          {getActionsList() === null ? null : (
            <ActionSheet
              type={'native'}
              iconWidth={15}
              actions={getActionsList()}
            />
          )}
        </View>
      </View>

      {props.element.isPrimary ? (
        <Text size={3}>Default</Text>
      ) : (
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          <Text size={3}>Set as default</Text>
          <Switcher
            value={props.element.isPrimary}
            upperFunction={setDefault}
          />
        </View>
      )}
    </View>
  );
};
