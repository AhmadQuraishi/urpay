// @flow

import getTestId from 'urpay/utils/getTestId';
import {useTranslation} from 'react-i18next';
import type {FamilyMemberType} from '../../../../../api/family.types';
import {FC} from 'react';
import {StyleSheet, TouchableOpacity, View} from 'react-native';
import {CheckBoxV2} from '../../../../../components/CheckboxV2';
import {CircleIconView} from '../../../../../components/CircleIconView';
import Text from '../../../../../components/TextV2';
import {Util} from 'urpay/utils';
import {getKidName} from 'src/container/family.wallet/utils';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  item: FamilyMemberType & {isSelected: boolean};
  isSelected?: boolean;
  onSelect: (value: FamilyMemberType) => Promise<void> | void;
  isDisabled?: boolean;
  index?: number;
};

export const FamilyListItem: FC<Props> = (props) => {
  const {AppStylesV2} = useTheme();
  const {i18n} = useTranslation();

  const {item, isSelected, onSelect, isDisabled} = props;

  const kidFullName = getKidName(item);

  return (
    <TouchableOpacity
      {...getTestId(
        'TouchableOpacity.19537be0-8ebd-47e8-aeff-d4c9e5bb37cb.' + props.index
      )}
      disabled={isDisabled}
      style={[styles.container, {opacity: isDisabled ? 0.4 : 1}]}
      activeOpacity={1}>
      <View
        {...getTestId(
          'View.dbe205cb-0fc0-4969-bae9-d60de863a461.' + props.index
        )}
        style={styles.checkboxContainer}>
        <CheckBoxV2
          index={props.index}
          {...getTestId(
            'CheckBoxV2.c4af60c3-d6ba-45a7-a216-1e8cf3492eb1.' + props.index
          )}
          color={AppStylesV2.primary}
          isActive={!!isSelected}
          size={20}
          isDisabled={isDisabled}
          onClick={() => onSelect(item)}
        />
      </View>
      <View
        {...getTestId(
          'View.51f82910-61a4-44b5-9856-517861d1f038.' + props.index
        )}
        style={styles.avatarContainer}>
        <CircleIconView
          {...getTestId(
            'CircleIconView.54633a02-8698-4be2-883a-9418a76ea1e6.' + props.index
          )}
          type={item.profilePicture ? 'img' : 'text'}
          icon={
            item.profilePicture
              ? {
                  name: Util.Functions.GetProfileImageURI(
                    item?.profilePicture,
                    'medium',
                    false
                  ),
                }
              : {name: '', color: AppStylesV2.content_inverted}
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
          'View.c9ebe3d4-4239-4465-9e71-471c0ae97fc6.' + props.index
        )}
        style={styles.contentContainer}>
        <Text
          {...getTestId(
            'Text.db63d749-405e-4b43-8dbe-30e75537540c.' + props.index
          )}
          size="16">
          {kidFullName}
        </Text>
        <Text
          {...getTestId(
            'Text.bd4b8ba6-40ad-45d7-9804-01f347db48d6.' + props.index
          )}
          size="12"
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
