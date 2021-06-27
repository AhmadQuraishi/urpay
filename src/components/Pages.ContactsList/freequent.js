import {Util} from '../../util';
import {View, ScrollView, Dimensions} from 'react-native';
import React from 'react';
import Card from '../Card';
import style from '../Section.Container/style';
import {CircleIconView} from '../CircleIconView';
import Text from '../Text';
import API from '../../api';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useSelector} from 'react-redux';
import _ from 'lodash';
import {AppStyles} from '../../App.style';
type Props = {
  action: () => void,
};

const Frequent = (props: Props) => {
  const windowWidth = Dimensions.get('window').width;
  const [data, setData] = React.useState(null);
  const reduxState: ReducerTypes = useSelector((state) => state);

  React.useEffect(() => {
    console.log('inside frequent');
    getMostFrequent();
  }, []);

  const getMostFrequent = async () => {
    console.log('besm allah', reduxState.UserDetails);
    try {
      const frequentContact =
        await API.API_Calls.General.consumerFrequentContactsDetailsInquir({
          walletId: reduxState.UserDetails.wallets[0].id,
        });
      if (frequentContact.withError === true) {
        console.log(API.getErrorMessage(frequentContact.withError));
      } else {
        console.log('here is my function ', frequentContact.body.contacts);
        const newData = frequentContact.body.contacts.splice(0, 5);

        setData(newData);
      }
    } catch (e) {
      console.log(e);
    }
  };
  const mapToPropsAction = (item) => {
    return props.onContactClick({
      id: item.mobile,
      name: item.otherWalletNameEn,
      mobile: item.mobile,
    });
  };
  if(data === null||data===[]){
    return null
  }
  return (
    <View>
      <View style={{padding: AppStyles.page_padding}}>
        <Text
          weight={'regular'}
          numberOfLines={1}
          size={7}
          style={{color: AppStyles.base_color_5}}>
          Frequent Contact
        </Text>
      </View>
      <ScrollView
        horizontal
        contentContainerStyle={{paddingBottom: 20}}
        showsHorizontalScrollIndicator={false}>
        {data === null ? (
          <View />
        ) : (
          data.map((element) => (
            <Card
              style={[
                style.mainContainer,
                {
                  paddingHorizontal: 10,
                  marginLeft: 20,
                  width: windowWidth * 0.25,
                  height: 130,
                  justifyContent: 'space-between',
                },
              ]}
              onPress={() => mapToPropsAction(element)}>
              <CircleIconView
                type={element.profilePicture ? 'img' : 'text'}
                size={(54 / 375) * windowWidth}
                icon={
                  element.profilePicture
                    ? {
                        name: Util.Functions.GetProfileImageURI(
                          element.profilePicture,
                          'small',
                        ),
                      }
                    : {color: '#fff'}
                }
                bg={Util.Functions.GetNameBgColor(element.otherWalletNameEn)}
              />
              <View style={[style.info]}>
                <Text
                  weight={'regular'}
                  numberOfLines={2}
                  size={4}
                  style={style.name}>
                  {element.otherWalletNameEn}
                </Text>
              </View>
            </Card>
          ))
        )}
      </ScrollView>
    </View>
  );
};

export default Frequent;
