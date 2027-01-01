// @flow

import getTestId from 'urpay/utils/getTestId';
import {useTranslation} from 'react-i18next';
import type {FamilyMemberType} from '../../../../../../api/family.types';
import * as React from 'react';
import {StyleSheet, TouchableOpacity, View} from 'react-native';
import {CheckBoxV2} from '../../../../../../components/CheckboxV2';
import {CircleIconView} from '../../../../../../components/CircleIconView';
import {Util} from '../../../../../../util';
import Text from '../../../../../../components/TextV2';
import {MultiStepFlowContext} from '../../../../../../components/MultiStepFlow/multiStepFlow';
import {getKidName} from 'src/container/family.wallet/utils';
import {useTheme} from 'src/Theme/useTheme';

const amounts = ['50', '100', '200', '300'];

type Props = {
  item: FamilyMemberType,
  isSelected?: boolean,
  onSelect: (value: FamilyMemberType) => Promise<void> | void,
  isDisabled?: boolean,
};

const keyExtractor = (item: FamilyMemberType) => item.consumerId;

export const FamilyListItem = (props: Props): React.Node => {
  const {AppStylesV2} = useTheme();
  const {i18n} = useTranslation();

  const {item, isSelected, onSelect, isDisabled} = props;

  const state =
    React.useContext<FamilyWalletAutoTopupContext>(MultiStepFlowContext);

  const {doesAutoTopupExist} = state;

  const kidFullName = getKidName(item);

  return (
    <TouchableOpacity
      {...getTestId(
        'TouchableOpacity.5249e68d-5ad2-461c-a3dc-2672025043c0.' + props.index
      )}
      disabled={isDisabled}
      style={[styles.container, {opacity: isDisabled ? 0.4 : 1}]}
      activeOpacity={1}>
      {doesAutoTopupExist ? null : (
        <View
          {...getTestId(
            'View.0060f876-e1a2-40b7-960e-e686d6624de8.' + props.index
          )}
          style={styles.checkboxContainer}>
          <CheckBoxV2
            index={props.index}
            {...getTestId(
              'CheckBoxV2.1ab0b285-a2f8-4de0-95a9-1f80d5ff132c.' + props.index
            )}
            color={AppStylesV2.primary}
            isActive={!!isSelected}
            size={20}
            isDisabled={isDisabled}
            onClick={() => onSelect(item)}
          />
        </View>
      )}
      <View
        {...getTestId(
          'View.1224ddf4-638c-4dd2-aaa9-800cac40fa6c.' + props.index
        )}
        style={styles.avatarContainer}>
        <CircleIconView
          {...getTestId(
            'CircleIconView.7761d2d8-1d3a-43e6-93c4-598ee45583d6.' + props.index
          )}
          type={item.profilePicture ? 'img' : 'text'}
          icon={
            item.profilePicture
              ? {
                  name: Util.Functions.GetProfileImageURI(item?.profilePicture),
                }
              : {color: AppStylesV2.content_inverted}
          }
          size={45}
          ratio={1}
          bg={Util.Functions.GetNameBgColor(
            i18n.language === 'ar' ? item.nameAr.fullName : item.nameEn.fullName
          )}
          label={kidFullName}
          withUrPayLogo={false}
        />
      </View>
      <View
        {...getTestId(
          'View.918f5405-f231-4728-8dbf-18e96eba9515.' + props.index
        )}
        style={styles.contentContainer}>
        <Text
          {...getTestId(
            'Text.6285015e-8dd9-47f5-b0a1-ea082bb1e1a5.' + props.index
          )}
          size={16}>
          {kidFullName}
        </Text>
        <Text
          {...getTestId(
            'Text.42382e8f-4343-47d4-afa0-8468eec39ec5.' + props.index
          )}
          size={12}
          style={{marginTop: 2}}
          color={AppStylesV2.content_paragraph}>
          {item.mobileNumber}
        </Text>
      </View>
    </TouchableOpacity>
  );
};
const styles = StyleSheet.create({
  avatarContainer: {width: '15%'},
  checkboxContainer: {width: '8%'},
  contentContainer: {
    alignItems: 'flex-start',
    width: '75%',
    height: '100%',
    justifyContent: 'center',
  },
  container: {
    flexDirection: 'row',
    marginVertical: 5,
    height: 65,
    alignItems: 'center',
  },
});
