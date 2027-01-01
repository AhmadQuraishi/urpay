
import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';
import {Util} from 'urpay/utils';
import API from '../../api';
import {SetToast} from 'urpay/redux/redux.actions';
import PageContainer from '../../components/PageContainer';
import {AppHeader} from '../../components/AppHeader';
import {View} from 'react-native';
import styles from './style';
import {CircleIconView} from '../../components/CircleIconView';
import Text from '../../components/Text';
import {SliderModalV2} from '../../components/SliderModalV2/sliderModalV2';
import {Form} from '../../components/Form';
import FormBody from '../../components/FormBody';
import {Field} from 'formik';
import InputField from '../../components/inputFields/TextInputField';
import Button from '../../components/ButtonV2';
import Icon from '../../components/Icons';
import Switcher from '../../components/inputFields/Switcher';
import type {FamilyMemberType} from '../../api/family.types';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';

type ParentKidProfileProps = {
  kid: FamilyMemberType,
  updateMember: () => void,
};
const ParentFreezeKid = (props: ParentKidProfileProps) => {

  const {AppStylesV2} = useTheme()
  const style = useStyle(styles)
  const member = props.kid;
  const numberControlRef = React.useRef();
  const {t, i18n} = useTranslation();
  const dispatch = useDispatch();
  const [buttonDisabled, setButtonDisabled] = React.useState(false);
  const [isFreezed, setIsFreezed] = React.useState(false);
  React.useEffect(() => {
    if (member?.blocks?.length > 0) {
      blockedByFamilyHead();
    }
  }, []);

  const blockedByFamilyHead = () => {
    const memberCheck = member?.blocks?.every(
      (item) =>
        item.blockReason !==
        Util.Constants.FAMILY_BLOCKS_ITEMS.FREEZE_MEMBER_ACCOUNT,
    );
    setIsFreezed(!memberCheck);
  };

  const freezeAccount = async () => {
    setButtonDisabled(true);
    try {
      const response = await API.API_Calls.Family.updateFamilyStatusMember({
        familyMemberConsumerId: member?.consumerId,
        action: 'FREEZE',
      });

      if (response.withError === true) {
        return dispatch(
          SetToast(API.getErrorMessage(response.errorCode), 'danger'),
        );
      }
      numberControlRef.current.close();
      setIsFreezed(true);
      setButtonDisabled(false);
      dispatch(
        SetToast(t('parentKidProfile.messages.freezeSuccess'), 'success'),
      );
    } catch (e) {
      setButtonDisabled(false);
      return dispatch(SetToast(API.getErrorMessage(e), 'danger'));
    }
  };

  const unFreezAccount = async () => {
    try {
      const response = await API.API_Calls.Family.updateFamilyStatusMember({
        familyMemberConsumerId: member?.consumerId,
        action: 'UNFREEZE',
      });
      if (response.withError === true) {
        return dispatch(
          SetToast(API.getErrorMessage(response.errorCode), 'danger'),
        );
      }
      setIsFreezed(false);
    } catch (e) {
      console.error('unFreezAccount', e);
      return dispatch(SetToast(API.getErrorMessage(e), 'danger'));
    }
  };

  return (
    <View
{...getTestId('View.28da8b90-9fb3-480e-830c-1854f0975a64')}
>
      <View
{...getTestId('View.41a93938-6225-44bf-a52f-b4ebd902adec')}
 style={style.listContainer}>
        <View
{...getTestId('View.c02d97c2-b753-4b04-9d2a-74b097c83cba')}
 style={[style.mainRowContainer]}>
          <View
{...getTestId('View.c4b4b330-31eb-4eb3-895d-089cc661bac9')}
 style={style.row}>
            <Icon

{...getTestId('Icon.2a82b8ba-5e11-42ca-a903-ab2c5588980f')}
              name={'Lock'}
              width={30}
              height={30}
              style={{padding: 5, marginRight: 6}}
            />
            <Text

{...getTestId('Text.128e72b2-bed7-436f-a47f-1fd35ff4ddbb')}
              weight={'regular'}
              color={ AppStylesV2.new_color_52 }
              size={8}
              style={style.mainUserName}>
              {t('parentKidProfile.switcher')}
            </Text>
          </View>
          <Switcher

{...getTestId('Switcher.9d92891f-59e3-4a56-91e4-66dc09e1fae6')}
            value={isFreezed}
            upperFunction={
              isFreezed
                ? unFreezAccount
                : () => numberControlRef.current.open('top')
            }
          />
        </View>
        <View
{...getTestId('View.7cbb50a0-6cd5-4bc2-b0bf-5025ed6910bf')}
 style={[style.mainRowContainer]}>
          <View
{...getTestId('View.94b89dfa-3dde-452c-a1db-2f48e8e99c9e')}
 style={style.row}>
            <Icon

{...getTestId('Icon.6815b9e0-9155-4043-817d-29761b47eb4b')}
              name={'Notifications'}
              width={30}
              fill={AppStylesV2.secondary_yellow}
              height={30}
              style={{padding: 5, marginRight: 6}}
            />
            <Text

{...getTestId('Text.4709d973-ab0b-479b-b687-5d9202d3d103')}
              weight={'regular'}
              color={AppStylesV2.new_color_52}
              size={8}
              style={style.mainUserName}>
              {t('parentKidProfile.swis')}
            </Text>
          </View>
          <Switcher

{...getTestId('Switcher.bebc7f74-d924-4c62-9664-60ff8c5bb962')}
            value={props.kid.notifyFamilyHead}
            upperFunction={props.updateNotifyMe}
          />
        </View>
      </View>
      <SliderModalV2

{...getTestId('SliderModalV2.eb93211f-ce14-4afb-9710-c84554772e5b')}
        ref={numberControlRef}
        onClose={() => {}}
        // bgColor={AppStylesV2.background_light}
        maxHeight={450}
        scrollEnabled={false}
        withPaddingBottom={false}>
        <View

{...getTestId('View.3a01c4c7-5981-46fe-aed9-67ff28764aff')}
          style={{
            justifyContent: 'space-around',
            alignItems: 'center',
            marginHorizontal: 35,
            bottom: 0,
            top: 0,
          }}>
          <Text
{...getTestId('Text.25b81c7a-2200-4053-8b92-63e578a0bea3')}
 style={{fontSize: 28}}>
            {t('parentKidProfile.frozenTitle')}
          </Text>
          <Text

{...getTestId('Text.e960fdc1-c23f-4687-b952-4be7f2405163')}
            weight={'light'}
            style={{
              fontSize: 16,
              color: AppStylesV2.new_background_color_34,
              textAlign: 'center',
              marginTop: 8,
            }}>
            {t('parentKidProfile.frozenDesc')}
          </Text>
          <Text

{...getTestId('Text.368aca43-d398-46de-9707-4280d2e00723')}
            weight={'light'}
            style={{
              fontSize: 18,
              textAlign: 'center',
              marginHorizontal: 40,
              marginTop: 40,
              marginBottom: 100,
            }}>
            {t('parentKidProfile.frozenConfirmation')}
          </Text>
          <Button
            label={t('parentKidProfile.frozenButton')}
            action={freezeAccount}
            disabled={buttonDisabled}
            type={'cancel'}
            loading={buttonDisabled}
          />
        </View>
      </SliderModalV2>
    </View>
  );
};

export default ParentFreezeKid;
