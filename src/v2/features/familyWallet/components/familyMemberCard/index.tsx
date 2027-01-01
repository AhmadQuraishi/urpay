import React from 'react';
import {dateFormatter} from 'src/util/dateUtil';
import {FamilyMember} from '../../types/familyMember';
import Card from 'src/v2/components/atoms/card';
import FamilyMemberCell from './familyMemberCell';
import KeyValCellView from 'src/v2/components/molecules/KeyValCellView';
import View from 'src/v2/components/atoms/view';
import Button from 'src/v2/components/atoms/button';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';

interface FamilyMemberProps{
  memberDetails: FamilyMember,
  navToTopUp: ()=>void,
  navToMission: ()=>void,
  navToDetails: ()=>void,
}
const FamilyMemberCard: React.FC<FamilyMemberProps> = ({memberDetails, navToMission, navToTopUp, navToDetails}) => {
  const walletDetails = memberDetails.wallets[0]?.autoTopupDetails;
  const viewStyle = useStyle(styles);
  const isProspect = memberDetails.isProspect === true;
  return (
    <Card onPress={isProspect ? undefined : navToDetails}>
      <FamilyMemberCell {...memberDetails} />
      <View style={viewStyle.container}>
        {isProspect ? (
          <>
            <KeyValCellView
              id="FamilyWallets.Members.Label1"
              title={{key: 'FamilyWallets.Members.Label1'}}
              subtitle={
                memberDetails.creationDateAndTime
                  ? dateFormatter(memberDetails.creationDateAndTime, false, 'DD.MM.YYYY hh:mmA')
                  : ''
              }
            />
            <KeyValCellView
              id="FamilyWallets.Members.Label"
              title={{key: 'FamilyWallets.Members.Label'}}
              subtitle={memberDetails.mobileNumber}
            />
          </>
        ) : (
          <>
            {walletDetails && (
              <KeyValCellView
                id="neopFamilyWallet.SchedTop.Label2"
                title={{
                  key:'neopFamilyWallet.SchedTop.Label2'
                }}
                subtitle={walletDetails?.frequency}
              />
            )}
            {walletDetails?.amount.value && (
              <KeyValCellView
                id="neopFamilyWallet.SchedTop.Label3"
                title={{
                  key:'neopFamilyWallet.SchedTop.Label3'
                }}
                amountProps={{
                  amount: walletDetails?.amount.value || 0,
                  textColor: viewStyle.textColor,
                }}
              />
            )}
          </>
        )}
      </View>

      {!isProspect && (
        <View style={viewStyle.buttonContainer}>
          <Button
            label={{
              key: 'TopUp.Button',
            }}
            appearance="button_medium"
            type="secondary_default"
            style={viewStyle.button}
            onPress={navToTopUp}
          />
          <Button
            label={{
              key: 'Missions.Button',
            }}
            appearance="button_medium"
            type="secondary_default"
            style={viewStyle.button}
            onPress={navToMission}
          />
        </View>
      )}
    </Card>
  );
};

export default React.memo(FamilyMemberCard);
