import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {Dimensions, View, TouchableOpacity, ScrollView} from 'react-native';
import styles from './style';
import Text from '../../components/Text';
import {useTranslation} from 'react-i18next';
import API from '../../api';
import {SetToast} from 'urpay/redux/redux.actions';
import {useDispatch} from 'react-redux';
import languageUtil from 'urpay/utils/languageUtil';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

export const Categories = (props) => {
  const {t, i18n} = useTranslation();
  const dispatch = useDispatch();
  let [Cat, setCategory] = React.useState(null);
  const [activeIndex, setActive] = React.useState(0);

  React.useEffect(() => {
    async function getCategories() {
      let array = [{name: i18n.language === 'ar' ? 'الكل' : 'All', id: ''}];
      try {
        let response = await API.API_Calls.HelpCenter.getCategories({});
        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          return;
        }

        response?.body?.map((category) => {
          if (category.published_at) {
            array.push({
              id: category.category,
              name: languageUtil.translate(category.text),
            });
          }
        });
        setCategory(array);
      } catch (e) {
        console.error(e);
      }
    }

    getCategories();
  }, []);

  const setCategories = async (index, id) => {
    await props.getDatabyCategory(id);
    setActive(index);
  };

  return (
    <ScrollView
      {...getTestId('ScrollView.db1c8d21-e27b-424c-bf72-214ae1d32be5')}
      horizontal
      showsHorizontalScrollIndicator={false}>
      {Cat !== null && (
        <View
          {...getTestId('View.d78ef924-62ad-410b-b036-a97efe2c1612')}
          style={{flexDirection: 'row'}}>
          {Cat?.map((category, index) => {
            return (
              <CategoryCards
                {...getTestId(
                  'CategoryCards.65a1f5fe-cd07-4716-9299-c4a89b35c1bd'
                )}
                key={`Category-Cards-${index}`}
                setCategories={setCategories}
                activeIndex={activeIndex}
                index={index}
                id={category.id}
                item={category.name}
              />
            );
          })}
        </View>
      )}
    </ScrollView>
  );
};

const CategoryCards = (props) => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const {item, setCategories, id, index, activeIndex} = props;
  const _deviceWidth = Dimensions.get('window').width;
  const _cardWidth = _deviceWidth / 4;

  return (
    <TouchableOpacity
      {...getTestId('TouchableOpacity.76d2bd2b-5c91-462e-8d16-019b467a4240')}
      onPress={() => setCategories(index, id)}
      style={[
        style.CATcontainer,
        {
          minWidth: _cardWidth - 15,
          height: _cardWidth - 63,
        },
        activeIndex === index ? style.active : style.inactive,
      ]}>
      <Text
        {...getTestId('Text.44f9d35e-0a81-461c-9345-4cce79055dcb')}
        size={3}
        weight={'bold'}
        style={{
          color:
            activeIndex === index
              ? AppStylesV2.content_inverted
              : AppStylesV2.content_paragraph,
        }}>
        {item}
      </Text>
    </TouchableOpacity>
  );
};
