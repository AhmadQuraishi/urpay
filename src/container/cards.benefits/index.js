import * as React from 'react';
import {Animated, View} from 'react-native';
import {useTranslation} from 'react-i18next';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useDispatch, useSelector} from 'react-redux';
// import axios from "axios";
import {AppStyles} from '../../App.style';
import {AppHeader} from '../../components/AppHeader';
import Text from '../../components/Text';
import axios from 'axios';
import Card from '../../components/Card';

export const Cards_Benefits = (props: Props) => {
  const reduxState: ReducerTypes = useSelector((state) => state);
  const {t} = useTranslation();
  const [cardsBenifits, setCardsBenifits] = React.useState();
  const [caption, setCaption] = React.useState();
  const [link, setLink] = React.useState();
  const dispatch = useDispatch();

  React.useEffect(() => {
    getData();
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

  const goBack = () => {
    props.navigation.goBack();
  };
  const getKey = (content) => {
    const arr = [],
      obj = Object.keys(content);
    for (var x in obj) {
      if (
        obj[x] !== 'linkType' &&
        obj[x] !== 'linkValue' &&
        obj[x] !== `header_${'en'}`
      ) {
        arr.push(content[obj[x]]);
      } else if (obj[x] === `header_${'en'}`) {
        setCaption(content[obj[x]]);
      } else if (obj[x] === 'linkValue') {
        setLink(content[obj[x]]);
      }
      //console.log(obj[x]);
    }
    setCardsBenifits(arr);
    //   console.log(arr);
  };
  return (
    <View style={{flex: 1, backgroundColor: AppStyles.body_bg_color_4}}>
      <AppHeader
        headerText={t('cards.benefits')}
        leftIcon={{icon: 'Back', action: goBack}}
        style={{backgroundColor: AppStyles.primary_color_2}}
      />
      <View>
        <View style={{paddingVertical: 20}}>
          {cardsBenifits ? (
            <Card>
              {console.log(cardsBenifits)}
              {cardsBenifits.map((elm) => {
                return (
                  <Text weight={'regular'} size={4}>
                    {'\u2B24'}
                    {elm}
                    {link}
                    {caption}
                  </Text>
                );
              })}
              {/*<Text weight={'regular'} size={4}>*/}
              {/*  {cardsBenifits.content.benefit2_en}*/}
              {/*</Text>*/}
              {/*<Text weight={'regular'} size={4}>*/}
              {/*  {cardsBenifits.content.benefit1_en}*/}
              {/*</Text>*/}
              {/*<Text weight={'regular'} size={4}>*/}
              {/*  {cardsBenifits.content.benefit3_en}*/}
              {/*</Text>*/}
              {/*<Text weight={'regular'} size={4}>*/}
              {/*  {cardsBenifits.content.benefit4_en}*/}
              {/*</Text>*/}
            </Card>
          ) : null}
          <Text weight={'regular'} size={4} />
        </View>
      </View>
    </View>
  );
};
