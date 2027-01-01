// @flow
import * as React from 'react';
import {TextInput, TouchableOpacity, View} from 'react-native';
import styles from './searchInput.style';
import Icon from '../Icons';
import {useTranslation} from 'react-i18next';
import IconsV2 from '../IconsV2';
import getTestId from 'urpay/utils/getTestId';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

type Props = {
  onChange: (value: string) => void,
  placeholder?: string,
  withBorder?: boolean,
  style?: any,
  editable?: boolean,
  clearColor?: string,
};
export const SearchInput = ({withBorder = false, placeholder = 'Please enter', ...props}: Props): React.Node => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);

  const {t, i18n} = useTranslation();
  const searchRef = React.useRef();
  const [withClear, setWithClear] = React.useState(false);
  const clear = () => {
    searchRef.current.clear();
    onChange('');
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
    <View
      style={[
        style.searchContainer,
        withBorder === true ? style.withBorder : null,
        props.style,
      ]}>
      <IconsV2
        name={'Search'}
        width={20}
        height={20}
        fill={AppStylesV2.content_paragraph}
        style={style.searchIcons}
      />
      <TextInput
        {...getTestId('search-field')}
        onChangeText={onChange}
        style={[
          style.searchInput,
          {
            ...(withClear ? {marginRight: 16} : {}),
          },
          {
            textAlign: i18n.language === 'ar' ? 'right' : 'left',
            writingDirection: i18n.language === 'ar' ? 'rtl' : 'ltr',
          },
        ]}
        placeholder={
          placeholder ? placeholder : t('splitBill.messages.3')
        }
        placeholderTextColor={AppStylesV2.content_paragraph}
        ref={searchRef}
        editable={props.editable}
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
            name={'Cancel'}
            width={12}
            height={12}
            fill={props.clearColor || AppStylesV2.content_paragraph}
            style={{}}
          />
        </TouchableOpacity>
      )}
    </View>
  );
};