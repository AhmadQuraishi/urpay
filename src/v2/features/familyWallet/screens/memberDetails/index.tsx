import React from 'react';
import View from 'src/v2/components/atoms/view';

import useController from './controller';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';

import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import ActionBar from 'src/v2/components/organisms/actionBar';
import CardDetailsWithTransactions from 'src/v2/components/organisms/cardDetailsWithTransactions';
import Avatar from 'src/v2/components/atoms/avatar';
import Tags from 'src/v2/components/atoms/tags';
import Title from 'src/v2/components/atoms/title';
import SubTitle from 'src/v2/components/atoms/subTitle';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import MissionCellView from '../../components/missionCellView';
import SectionHeader from 'src/v2/components/molecules/sectionHeader';

const MemberDetails = () => {
  const viewStyle = useStyle(styles);

  const {
    userName,
    walletBalance,
    mobileNumber,
    statusTag,
    actionItems,
    cardDetailsData,
    walletNumber,
    showSection,
    navToKidSettings,
  } = useController();

  return (
    <ScreenWithScroll
      headerProps={{
        closeIndicator: 'POP',
        headerLabel: {key: 'FWProspect.Profile.Header'},
        rightActions: [
          {
            iconName: 'settings',
            onPress: navToKidSettings,
          },
        ],
      }}
      style={viewStyle.containerStyle}
      >
      <View style={viewStyle.profileSection}>
        <Avatar text={userName} size="large" />

        <View style={viewStyle.viewStyle}>
          <Tags size="XS" type={statusTag.type} IconName={statusTag.iconName} label={statusTag.label} />
          <Title label={userName} />
        </View>

        <View style={viewStyle.viewStyle}>
          <SubTitle label={{key: 'dashboard.accountBalance'}} textSize="XS" />
          <AmountLabel
            amount={walletBalance}
            amountSize="L"
            currencySize="L"
            decimalSize="M"
          />
        </View>
      </View>

      <View style={viewStyle.actionButtonsContainer}>
        <ActionBar actionItems={actionItems} />
      </View>

      <View style={viewStyle.contentStyle}>

      {showSection && (
        <CardDetails cellType="KeyValCellView" data={cardDetailsData} />
      )}


      {mobileNumber && (
        <CardDetailsWithTransactions
          navigationConfig={{
            header: {
              title: {key: 'dashboard.transactions'},
            },
            params: {walletNum: walletNumber},
          }}
        />
      )}
      </View>
    </ScreenWithScroll>
  );
};

export default React.memo(MemberDetails);
