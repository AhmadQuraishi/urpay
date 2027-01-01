import React from 'react';
import Avatar from 'src/v2/components/atoms/avatar';
import Title from 'src/v2/components/atoms/title';
import SubTitle from 'src/v2/components/atoms/subTitle';
import {FamilyMember} from '../../types/familyMember';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import {useFamilyMemberStatusConfig} from './types';
import languageUtil from 'urpay/utils/languageUtil';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import View from 'src/v2/components/atoms/view';

const FamilyMemberCell = (memberDetails: FamilyMember) => {
  const statusConfig = useFamilyMemberStatusConfig(
    memberDetails.status,
    memberDetails.freezed,
    memberDetails.isProspect
  );

  const name = languageUtil.translate({
    en: memberDetails.nameEn.firstName + ' ' + memberDetails.nameEn.familyName,
    ar: memberDetails.nameAr.firstName + ' ' + memberDetails.nameAr.familyName,
  });
  const viewStyle = useStyle(styles);

  return (
    <View style={viewStyle.cellContainer}>
      <View style={viewStyle.startSection}>
        <Avatar text={name} size="small" />
        <View>
          <Title label={name} textSize="M" />
          <SubTitle
            label={{
              key: statusConfig.label,
            }}
            textSize="XS"
            color={statusConfig.color.textColor}
          />
        </View>
      </View>
      {!memberDetails.isProspect && (
        <View>
          <SubTitle
            label={{
              key: 'neopFamilyWallet.SchedTop.Label1',
            }}
            textSize="XS"
          />
          <AmountLabel
            amount={memberDetails.wallets[0]?.availableBalance}
            amountSize="S"
            currencySize="S"
            decimalSize='XS'
            textColor={viewStyle.amountColor}
          />
        </View>
      )}
    </View>
  );
};

export default FamilyMemberCell;
