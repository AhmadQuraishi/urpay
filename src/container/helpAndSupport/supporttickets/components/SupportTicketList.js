import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {StyleSheet, View, TouchableOpacity, FlatList} from 'react-native';
import {useTranslation} from 'react-i18next';

import Text from '../../../../components/TextV2';
import ButtonV2 from '../../../../components/ButtonV2';
import IconsV2 from '../../../../components/IconsV2';
import Tags from '../../../../components/TagsV2';
import {dateFormatter, displayCategory} from '../../utils/functions';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

const style = (AppStylesV2) =>
  StyleSheet.create({
    cardContainer: {
      borderRadius: 16,
      backgroundColor: AppStylesV2.background_light,
      marginHorizontal: 16,
      marginTop: 1,
      marginBottom: 18,
      paddingBottom: 18,
    },
    ticketContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginHorizontal: 16,
      marginVertical: 16,
    },
    ticketDetails: {
      justifyContent: 'space-between',
      //marginRight: 5,
    },

    viewDetailsBtn: {
      flexDirection: 'row-reverse',
    },
    warningBg: {
      width: 120,
      height: 120,
      borderRadius: 60,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: AppStylesV2.background_dark_5,
    },
  });

const EmptyComponent = () => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {t} = useTranslation();

  return (
    <View
      {...getTestId('View.3f435911-f2ef-4a56-ae1e-2d2c8d84a96a')}
      style={{
        marginTop: 150,
        justifyContent: 'center',
        alignItems: 'center',
      }}>
      <View
        {...getTestId('View.e9dc7cbc-52e7-4c7a-ac86-cd711e41780f')}
        style={styles.warningBg}>
        <IconsV2
          {...getTestId('IconsV2.a0c96b9c-be60-401e-aa6b-691ab669c8ad')}
          name={'Warning2'}
          width={48}
          height={48}
          fill={AppStylesV2.content_inverted}
        />
      </View>
      <View
        {...getTestId('View.c2590f5c-8c18-416a-9e92-e28393241037')}
        style={{marginTop: 24}}>
        <Text
          {...getTestId('Text.1e6c9246-8dd8-498d-bf55-f85926929134')}
          size={24}
          weight={'regular'}
          color={AppStylesV2.content_paragraph}
          style={{textAlign: 'center'}}>
          {t('Help.EmptyState.Title')}
        </Text>
        <Text
          {...getTestId('Text.b05169b9-ffb0-4d5c-b74a-c73e3f184818')}
          size={14}
          weight={'light'}
          color={AppStylesV2.content_paragraph}
          style={{textAlign: 'center', marginTop: 8}}>
          {t('Help.EmptyState.Description')}
        </Text>
      </View>
    </View>
  );
};

const SupportTicketList = ({data, navigateToDetails, onEndReached}) => {
  const renderTickets = ({item}) => {
    return (
      <TicketCard
        {...getTestId('TicketCard.d17a81f5-be38-4758-8f9b-0e3901371704')}
        ticketId={item.Ticket}
        status={item.Status}
        date={item.CreationDate}
        serviceCategory={item.ServiceCategory}
        issueType={item.IssueType}
        onClick={navigateToDetails}
      />
    );
  };
  return (
    // <View

    // {...getTestId('View.829b6fc1-81b2-4a33-9163-385d7e0f9e37')}
    //   style={{
    //     flex: 1,
    //     //paddingBottom: 30,
    //     justifyContent: 'center',
    //     alignItems: 'center',
    //   }}>
    <FlatList
      {...getTestId('FlatList.c97035ec-fd91-4fb0-98d8-3627de34bde0')}
      scrollEnabled={true}
      showsVerticalScrollIndicator={false}
      showsHorizontalScrollIndicator={false}
      data={data}
      ListEmptyComponent={<EmptyComponent />}
      renderItem={renderTickets}
      onEndReached={onEndReached}
      keyExtractor={(item) => item.value}
      contentContainerStyle={{
        flexGrow: 1,
        paddingTop: 10,
        paddingBottom: 81,
      }}
    />
    // </View>
  );
};

const TicketCard = ({
  ticketId,
  status,
  date,
  serviceCategory,
  issueType,
  onClick,
}) => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {t} = useTranslation();
  let dateText;

  if ((status === 'Created') | (status === 'Processing')) {
    dateText = t('Help.MyTickets.Label');
  } else {
    dateText = t('Help.MyTickets.Label2');
  }

  const displayStatus = () => {
    let textColor;
    let bgColor;
    let statusTxt;
    if (status === 'Created') {
      textColor = AppStylesV2.primary;
      bgColor = AppStylesV2.new_background_color_16;
      statusTxt = t('Created.Status');
    } else if (status === 'Processing') {
      textColor = AppStylesV2.content_positive;
      bgColor = AppStylesV2.new_color_27;
      statusTxt = t('Processing.Status');
    } else if (status === 'Cancelled') {
      textColor = AppStylesV2.content_negative;
      bgColor = AppStylesV2.new_background_color_17;
      statusTxt = t('Canceled.Status');
    } else {
      textColor = AppStylesV2.content_paragraph;
      bgColor = AppStylesV2.new_background_color_18;
      statusTxt = t('Resolved.Status');
    }

    return (
      <Tags
        {...getTestId('Tags.82470808-b10b-43c8-bbed-ee6780f566c3')}
        text={statusTxt}
        textColor={textColor}
        bgColor={bgColor}
        textSize={12}
      />
    );
  };

  // const displayCategory = () => {
  //   if (serviceCategory === INTERNATIONAL_TRANSFER) {
  //     return t('Help.InternationalTransfer');
  //   } else if (serviceCategory === LOCAL_TRANSFER) {
  //     return t('Help.LocalTransfer');
  //   } else if (serviceCategory === WALLET_MANAGEMENT) {
  //     return t('Help.WalletManagment');
  //   } else {
  //     return t('Help.Cards');
  //   }
  // };

  return (
    <View
      {...getTestId('View.429fc725-d5ad-4090-8be0-7bb279bf3826')}
      style={styles.cardContainer}>
      <View
        {...getTestId('View.2e013047-8bba-4d55-b208-48c07060fdbf')}
        style={styles.ticketContainer}>
        <View
          {...getTestId('View.8bd44f7b-de14-4f25-9acd-cd0fb5af0d29')}
          style={styles.ticketDetails}>
          <Text
            {...getTestId('Text.acfa99cf-fa1e-4d8b-80a1-bf9906768baa')}
            style={{width: 200}}
            size="16"
            numberOfLines={2}
            weight={'regular'}
            color={AppStylesV2.content_heading}>
            {displayCategory(serviceCategory, t)}
          </Text>
          <View
            {...getTestId('View.b53c735e-832c-41e3-b6a6-6808fb521e30')}
            style={{
              flexDirection: 'row',
            }}>
            <Text
              {...getTestId('Text.410acf50-f30e-46b3-99b5-205e38035413')}
              size="16"
              weight={'regular'}
              color={AppStylesV2.content_heading}>
              {t('Help.TicketDetails.Label3') + ' - '}
            </Text>
            <Text
              {...getTestId('Text.b9a7b0e1-d97d-48f5-9121-2a0840f64c65')}
              size="16"
              //style={styles.label}
              weight={'regular'}
              color={AppStylesV2.content_heading}>
              {ticketId}
            </Text>
          </View>
          <Text
            {...getTestId('Text.b3289710-c457-4865-aa0c-f9029dab3e61')}
            size="12"
            style={{marginTop: 5}}
            weight={'regular'}
            color={AppStylesV2.content_paragraph}>
            {dateText + ' ' + dateFormatter(date)}
          </Text>
        </View>
        <View {...getTestId('View.36f7b8a4-5eda-4f36-8151-68f6c32a3499')}>
          {displayStatus()}
        </View>
      </View>
      <View
        {...getTestId('View.de747f75-aad5-4a65-8357-bc88ef82479c')}
        style={styles.viewDetailsBtn}>
        <ButtonV2
          {...getTestId('ButtonV2.c9255078-2413-4501-9cdf-af5d2d9415b5')}
          label={t('ViewDetails.Button')}
          action={() => {
            onClick(ticketId, date);
          }}
          style={{marginHorizontal: 32}}
          containerStyle={{marginRight: 16}}
          type={'secondary'}
          size={'medium'}
        />
      </View>
    </View>
  );
};

export default SupportTicketList;
