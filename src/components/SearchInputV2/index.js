// @flow
import * as React from 'react';
import {TextInput, TouchableOpacity, View} from 'react-native';
import styles from './style';
import Icon from '../IconsV2';
import {useTranslation} from 'react-i18next';
import {TextInputProps} from 'react-native';
import getTestId from 'urpay/utils/getTestId';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

type Props = {
  onChange: (value: string) => void,
  placeholder?: string,
  withBorder?: boolean,
  style?: any,
  editable?: boolean,
  pointerEvents?: string,
  textInputProps?: TextInputProps,
  returnKeyType?: 'done' | 'go' | 'next' | 'search' | 'send' | string,
  onContainerPress: () => void,
};
export const SearchInputV2 = ({withBorder = false, placeholder = 'Please enter', returnKeyType = 'done', ...props}: Props): React.Node => {
  const style = useStyle(styles);
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const searchRef = React.useRef();
  const [withClear, setWithClear] = React.useState(false);
  const clear = () => {
    searchRef.current.clear();
    onChange('');
    props.onClear?.();
  };

  const onChange = (str) => {
    if (str !== '' && !withClear) {
      setWithClear(true);
    }
    if (str === '' && withClear) {
      setWithClear(false);
    }
    props.onChange(str);
  };
  return (
    <TouchableOpacity
      activeOpacity={1}
      onPress={() =>
        props?.onContainerPress
          ? props?.onContainerPress?.()
          : searchRef.current.focus()
      }
      style={style.mainContainer}>
      <View
        {...getTestId('Search-Input-Container')}
        style={[
          style.searchContainer,
          withBorder === true ? style.withBorder : null,
          props.style,
        ]}>
        <Icon
          name={'Search'}
          width={20}
          height={20}
          fill={AppStylesV2.content_paragraph}
          style={style.searchIcons}
        />
        <TextInput
          {...getTestId('Search-Input')}
          onChangeText={onChange}
          style={style.searchInput}
          placeholder={placeholder}
          placeholderTextColor={AppStylesV2.content_paragraph}
          ref={searchRef}
          editable={props.editable}
          pointerEvents={props.pointerEvents}
          returnKeyType={returnKeyType}
          autoCorrect={false}
          {...props.textInputProps}
        />
        {withClear === true && (
          <TouchableOpacity
            {...getTestId('clear-search-field')}
            hitSlop={{top: 5, bottom: 5, left: 5, right: 5}}
            onPress={clear}
            style={{
              position: 'absolute',
              right: 10,
            }}>
            <Icon
              name={'CircleCross2'}
              width={22}
              height={22}
              fill={AppStylesV2.content_paragraph}
              style={{}}
            />
          </TouchableOpacity>
        )}
      </View>
    </TouchableOpacity>
  );
};