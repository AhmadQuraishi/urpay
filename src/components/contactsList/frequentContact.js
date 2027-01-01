//@flow

import getTestId from 'urpay/utils/getTestId';
import React, {memo, useMemo} from 'react';
import {useTranslation} from 'react-i18next';
import {FlatList, View} from 'react-native';

import {ActivityIndicator} from '../ActivityIndicator';
import {PageSpace} from 'urpay/components';
import Text from '../TextV2';
import {EmptyView} from '../emptyView';
import {ContactsItem, contactItemType} from './contactItem';

import {
  getUserConsumerName,
  getUserMobile,
  getUserProfilePic,
} from 'urpay/redux/redux.selectors';
import {useSelector} from 'react-redux';
import {FilterDataWithSearchKey} from './Util';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  onPress: any,
  userNumberFirst?: boolean,
  search?: string,
  containerStyle?: Object,
  freqUsers?: Array<contactItemType>,
  userDetails?: contactItemType,
  contactList?: Array,
};

const FrequentContact = (props: Props): React.Node => {
  const {AppStylesV2} = useTheme();
  const {search = '', contactList = [], loading} = props || {};

  const {t} = useTranslation();
  const consumerName = useSelector(getUserConsumerName);

  const userMobile = useSelector(getUserMobile);
  const userProfilePic = useSelector(getUserProfilePic);

  const filtered = useMemo(() => {
    return FilterDataWithSearchKey(contactList, ['fullName', 'mobile'], search);
  }, [search, contactList]);

  const emptyComponent = () => {
    if (!props.userNumberFirst || (search && !filtered?.length)) {
      return (
        <EmptyView
          {...getTestId('EmptyView.a9065f5d-3b73-4088-b69e-bb75896eb21f')}
          icon={{name: 'ProfileUser', withBackground: true, iconSize: 56}}
          title={t('Telecom.EmptyState.Title')}
          description={t('Telecom.EmptyState.Description')}
          containerStyle={{flex: 1, padding: 30}}
        />
      );
    }
    return null;
  };

  return (
    <View
      {...getTestId('View.a46138b8-31ec-440b-8ce0-a732ecbaeb89')}
      style={[props.containerStyle]}>
      {loading ? (
        <ActivityIndicator
          {...getTestId(
            'ActivityIndicator.e5f4a869-9296-40d2-969c-e6f5957fca8f'
          )}
        />
      ) : (
        <FlatList
          {...getTestId('FlatList.9efaaacb-9882-4ae5-a72c-6124c9573e46')}
          data={filtered}
          // removeClippedSubviews={true}
          showsVerticalScrollIndicator={false}
          keyboardDismissMode={'on-drag'}
          ListEmptyComponent={emptyComponent}
          ListHeaderComponent={
            <>
              {!props.userNumberFirst && (
                <>
                  <View
                    {...getTestId('View.61a4412d-92e0-42ac-a58e-ea537b991906')}
                    style={{marginLeft: 4}}>
                    <PageSpace
                      {...getTestId(
                        'PageSpace.dc4dc032-3465-44d8-85d3-24ae5e1bd52f'
                      )}
                      size={16}
                    />
                    <Text
                      {...getTestId(
                        'Text.47245909-3967-4875-855c-8998acbceb3a'
                      )}
                      size="14"
                      weight={'regular'}
                      color={AppStylesV2.content_paragraph}>
                      {t('Contacts.Hint1')}
                    </Text>
                  </View>
                  <ContactsItem
                    {...getTestId(
                      'ContactsItem.35ca43a1-8ea4-4e7d-8b8d-490623e219bd'
                    )}
                    item={{
                      name: {
                        ar: consumerName?.ar,
                        en: consumerName?.en,
                      },
                      value: consumerName?.en,
                      mobile: userMobile,
                      profilePic: userProfilePic,
                      isUrpay: true,
                    }}
                    onPress={props.onPress}
                  />
                </>
              )}
              <View
                {...getTestId('View.6d4414ec-f977-42f2-b583-b20debb8a8a5')}
                style={{marginLeft: 4}}>
                <PageSpace
                  {...getTestId(
                    'PageSpace.ef14be1d-1106-42fd-95e7-490918291ed3'
                  )}
                  size={16}
                />
                <Text
                  {...getTestId('Text.245e9b64-0d98-4461-90fb-0737476e28d4')}
                  size="14"
                  weight={'regular'}
                  color={AppStylesV2.content_paragraph}>
                  {t('Contacts.Hint2')}
                </Text>
              </View>
            </>
          }
          onEndReached={() => {}}
          onEndReachedThreshold={0.1}
          renderItem={({item, index}) => {
            return (
              <ContactsItem
                {...getTestId(
                  'ContactsItem.a9e0e887-5e91-421f-af85-9ef246efd75a'
                )}
                item={item}
                onPress={props.onPress}
                key={`frequent-${index}`}
              />
            );
          }}
        />
      )}
    </View>
  );
};

export default memo(FrequentContact, (prevProps, nextProps) => {
  return (
    prevProps.search === nextProps.search &&
    prevProps.contactList?.length === nextProps.contactList?.length &&
    prevProps.loading === nextProps.loading
  );
});
