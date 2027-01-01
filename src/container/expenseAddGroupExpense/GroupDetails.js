//@flow

import getTestId from 'urpay/utils/getTestId';
import {Platform, View} from 'react-native';
import React from 'react';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import {launchImageLibrary} from 'react-native-image-picker';
import {Util} from 'urpay/utils';
import PageContainer from '../../components/PageContainer';
import {CircleIconView} from '../../components/CircleIconView';
import {debounce} from 'lodash';
import InputField from '../../components/inputFields/TextInputField';
import {ListView} from '../../components/ListView';
import {useSelector, useDispatch} from 'react-redux';

import API from '../../api';
import {SetToast} from 'urpay/redux/redux.actions';
import {useTranslation} from 'react-i18next';
import Text from '../../components/Text';
import {Loader} from '../../components/Loader';
import {Form} from '../../components/Form';
import {Field, useFormikContext} from 'formik';
import Card from '../../components/Card';
import {Button_Icon} from '../../components/Button.Icon';
import {Dashboard_HeaderText} from '../dashboard/headerText';
import {
  getUserConsumerId,
  getUserMobile,
  getUserWallets,
} from 'urpay/redux/redux.selectors';
import {useTheme} from 'src/Theme/useTheme';

type Props = {};
type validationErrorType = {
  image: string,
  members: string,
  name: string,
};
export const GroupDetails = (props: Props) => {
  const {AppStylesV2} = useTheme();
  const {t, i18n} = useTranslation();

  const MultiStepContext =
    React.useContext<AddGroupContextType>(MultiStepFlowContext);
  const [loader, setLoader] = React.useState(false);
  const [users, setUsers] = React.useState(
    MultiStepContext.getCurrentGroupMembersRef()
  );
  const consumerId = useSelector(getUserConsumerId);
  const wallets = useSelector(getUserWallets);
  const dispatch = useDispatch();

  React.useEffect(() => {
    // getMembersInfo();
  }, []);
  React.useEffect(() => {}, []);

  const getMembersInfo = () => {
    const members = MultiStepContext.getCurrentGroupMembersRef();
    setUsers(members);
  };

  const onChange = (text) => {};

  const uploadImage = async (img) => {
    return new Promise(async (resolve, reject) => {
      try {
        if (img === undefined || img?.length == 0) {
          return resolve({status: 'empty'});
        }
        const formData = new FormData();
        formData.append('files', {
          uri: img,
          name: `group_${consumerId}.png`,
          type: 'image/png',
        });
        const uploadResponse =
          await API.API_Calls.General.updateProfileImg(formData);
        const imgUrl = `${uploadResponse[0].hash}${uploadResponse[0].ext}`;
        resolve({status: 'success', data: imgUrl});
      } catch (e) {
        setLoader(false);
        console.error(e);
        resolve({status: 'failed', message: t('profile.messages.12')});
      }
    });
  };
  const createGroup = async (groupName, image) => {
    return new Promise(async (resolve, reject) => {
      try {
        let createResponseObject = {
          groupCurrency: 'SAR',
          groupName: groupName,
          groupOwnerWalletId: wallets[0].id,
        };
        if (image !== undefined) {
          createResponseObject.groupAvatar = image;
        }

        const createResponse =
          await API.API_Calls.Splitwise.createExpenseGroup(
            createResponseObject
          );

        if (createResponse.withError === true) {
          setLoader(false);
          resolve({
            status: 'failed',
            message: API.getErrorMessage(createResponse.errorCode),
          });
        }
        resolve({status: 'success', data: createResponse.body.id});
      } catch (e) {
        reject(e);
      }
    });
  };
  const getMembers = () => {
    return MultiStepContext.getCurrentGroupMembersRef().map((element) => {
      let obj = {
        mobile: element.mobile,
        memberType: 'USER',
      };
      if (element.isURPay !== true || element.newContact === true) {
        obj.nickName = element.fullName;
      }

      return obj;
    });
  };
  const addMembers = async (groupId) => {
    return new Promise(async (resolve, reject) => {
      try {
        const memberList = getMembers();
        const addResponse =
          await API.API_Calls.Splitwise.addMemberToExpenseGroup({
            groupId: groupId,
            addMembersList: memberList,
          });
        if (addResponse.withError === true) {
          resolve({
            status: 'failed',
            message: API.getErrorMessage(addResponse.errorCode),
          });
        }
        resolve({status: 'success', data: null});
      } catch (e) {
        reject(e);
      }
    });
  };
  const onSubmit = async (values) => {
    return new Promise(async (resolve, reject) => {
      setLoader(true);
      try {
        const image = await uploadImage(values.img);
        if (image?.status === 'failed') {
          //relaxation upon image
          // return dispatch(SetToast(image.message, 'danger'));
        }
        const groupId = await createGroup(values.groupName, image.data);
        if (groupId.status === 'failed') {
          //relaxation upon image
          //return dispatch(SetToast(groupId.message, 'danger'));
        }
        const addedMembers = await addMembers(groupId.data);
        if (addedMembers.status === 'failed') {
          return dispatch(SetToast(addedMembers.message, 'danger'));
        }

        setLoader(false);
        dispatch(
          SetToast(t('expenses.messages.successGroupSuccess'), 'success')
        );
        MultiStepContext.onGroupCreation(groupId.data);
        MultiStepContext.close();

        resolve();
      } catch (e) {
        setLoader(false);
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        reject();
      }
    });
  };

  const removeFromGroupMember = (item) => {
    MultiStepContext.updateGroupMember(item);
    getMembersInfo();
  };

  return (
    <PageContainer
      {...getTestId('PageContainer.95c7a581-e560-4cde-b2cd-fb2903bf1c90')}
      style={{
        backgroundColor: AppStylesV2.background_light,
        alignItems: 'center',
      }}>
      <Form
        {...getTestId('Form.988f0f4e-2d7c-4285-b951-7c22df254f02')}
        onSubmit={onSubmit}
        initialValues={{img: '', groupName: ''}}
        validateSchema={Util.FormValidations.createGroupExpense}>
        {({handleSubmit, isSubmitting, values}) => {
          MultiStepContext.setCreatActionRef(handleSubmit);
          return (
            <View
              {...getTestId('View.05f5c855-412d-4d96-a033-6cd151727b5d')}
              style={{
                alignItems: 'center',
                flex: 1,
                width: '100%',
              }}>
              <ImageSelector
                {...getTestId(
                  'ImageSelector.806ca133-1921-4afc-8b6d-dd09c529a7cc'
                )}
                setLoader={setLoader}
                name={values.groupName}
              />
              <Field
                {...getTestId('Field.fc0c9654-575f-41d7-841f-092d402dec9b')}
                style={{width: '90%'}}
                onChange={onChange}
                label={t('expenses.groupName')}
                maxLength={30}
                name={'groupName'}
                inputFieldStyle={{height: 40}}
                component={InputField}
              />
              <ListView
                {...getTestId('ListView.70c03782-f9b4-460b-a6c1-f08acb90981b')}
                renderHeader={() => (
                  <Dashboard_HeaderText
                    {...getTestId(
                      'Dashboard_HeaderText.d25cc9ed-0b92-415c-b0a8-59aa5eb3a5a9'
                    )}
                    title={t('expenses.contacts')}
                    seeAllAction={() => MultiStepContext.setActiveStep(0)}
                    iconName={'AddCircle'}
                    iconText={t('expenses.addNewContact')}
                    style={{margin: 0}}
                  />
                )}
                listStyle={{padding: 0, margin: 0}}
                listContainerStyle={{padding: 0, margin: 0}}
                data={users}
                renderComponent={({item, index}) => (
                  <GroupMemberConfirm
                    index={index}
                    {...getTestId(
                      'GroupMemberConfirm.d0b5a487-29a4-44ea-ac2c-f9a021ac322d' +
                        index
                    )}
                    item={item}
                    onDelete={removeFromGroupMember}
                  />
                )}
                onLoadMore={() => Promise.resolve()}
              />
            </View>
          );
        }}
      </Form>
      <Loader
        {...getTestId('Loader.e9cb059a-0133-431f-90d8-275f6cfef0bc')}
        visible={loader}
      />
    </PageContainer>
  );
};

type ImageProp = {
  setLoader: (state: boolean) => void,
  name: string,
};
const ImageSelector = (props: ImageProp) => {
  const {AppStylesV2} = useTheme();
  const dispatch = useDispatch();

  const {validate, errors, values, setFieldValue} = useFormikContext();
  const onItemDelete = (item) => {
    MultiStepContext.updateGroupMember(item, false);
  };

  const {t, i18n} = useTranslation();
  const MultiStepContext =
    React.useContext<AddGroupContextType>(MultiStepFlowContext);
  const selectImg = React.useCallback(() => {
    launchImageLibrary(
      {
        mediaType: 'photo',
        quality: 0.8,
        includeBase64: false,
      },
      onImageSelected
    );
  }, []);
  const onImageSelected = async (response) => {
    if (response.didCancel) {
      return;
    }
    try {
      const imgUrl =
        Platform.OS === 'ios'
          ? response.uri.replace('file://', '/private')
          : response.uri;
      setFieldValue('img', imgUrl);
    } catch (e) {
      dispatch(SetToast(t('profile.messages.12'), 'danger'));
      console.error(e);
    }
  };

  return (
    <View
      {...getTestId('View.8f547fc2-49c7-4dde-be3c-fb100b2db164')}
      style={{alignItems: 'center'}}>
      <CircleIconView
        {...getTestId('CircleIconView.e1cd4942-a715-4c13-95f7-f9dc31da373b')}
        type={values.img.length === 0 ? 'icon' : 'img'}
        icon={{
          name: values.img.length === 0 ? 'Camera' : values.img,
          size: 0.8,
        }}
        icon2={{name: 'Plus', color: AppStylesV2.secondary_yellow}}
        type2={'icon'}
        bg2={AppStylesV2.background_light}
        onPress={debounce(selectImg, 500, {leading: true, trailing: false})}
        style={{marginBottom: 10, marginTop: 10}}
        size={50}
        ratio={2}
        bg={
          values.img.length === 0
            ? AppStylesV2.new_color_60
            : Util.Functions.GetNameBgColor(props.name)
        }
      />
      {/*relaxation upon image*/}
      {/*<Text*/}
      {/*  style={{marginBottom: errors.img === null ? 0 : AppStylesV2.page_padding}}*/}
      {/*  size={3}*/}
      {/*  align={'center'}>*/}
      {/*  {errors.img}*/}
      {/*</Text>*/}
    </View>
  );
};
type GroupMemberConfirmProps = {
  item: any,
  onDelete: (item: any) => void,
};
const GroupMemberConfirm = (props: GroupMemberConfirmProps) => {
  const {AppStylesV2} = useTheme();
  const mobile = useSelector(getUserMobile);
  const {t} = useTranslation();
  const nickName =
    mobile === props.item.mobile
      ? props.item.fullName + t('expenses.me')
      : props.item.fullName;
  return (
    <Card
      style={{
        flexDirection: 'row',
        alignItems: 'center',

        paddingHorizontal: 0,
        marginBottom: 5,
        borderColor: AppStylesV2.secondary_yellow,
        width: '100%',
      }}>
      <CircleIconView
        {...getTestId('CircleIconView.aa0ee929-8a19-47d0-bd5c-1bf785bbb9b7')}
        type={props.item.img ? 'img' : 'text'}
        icon={
          props.item.img
            ? {name: props.item.img}
            : {color: AppStylesV2.content_inverted}
        }
        size={50}
        ratio={1}
        withUrPayLogo={
          props.item.isURPay || props.item?.userPartyId !== undefined
        }
        bg={Util.Functions.GetNameBgColor(props.item.fullName)}
        label={nickName}
      />
      <View
        {...getTestId('View.039872cb-b883-4189-bd32-dd6823eb6e7b')}
        style={{
          flex: 1,
          flexDirection: 'column',
          marginStart: 10,
          paddingEnd: 20,
        }}>
        <Text
          {...getTestId('Text.438d6ca2-f690-429f-bb5d-27c21551450e')}
          size={5}
          numberOfLines={1}
          weight={'regular'}
          style={{color: AppStylesV2.primary_600}}>
          {nickName}
        </Text>
        <Text
          {...getTestId('Text.e8b5768e-5305-4124-aae3-2e22b3f1fd12')}
          size={3}
          numberOfLines={1}
          weight={'regular'}
          style={{color: AppStylesV2.content_paragraph}}>
          {props.item.mobile}
        </Text>
      </View>

      <View
        {...getTestId('View.fe535b4a-c1d4-4278-bf8a-4b69deaec70c')}
        style={{
          marginStart: 'auto',
          // flexDirection: 'row',
          alignItems: 'flex-end',
        }}>
        {props.item.mobile === mobile ? (
          <Text
            {...getTestId('Text.c36d7a84-6f64-4fd5-bead-017b6b6666fa')}
            size={4}
            numberOfLines={1}
            weight={'light'}
            color={AppStylesV2.secondary_yellow}>
            {t('expenses.admin')}
          </Text>
        ) : (
          <Button_Icon
            color={AppStylesV2.secondary_yellow}
            icon={'Cancel'}
            onPress={() => props.onDelete(props.item)}
            size={10}
          />
        )}
      </View>
    </Card>
  );
};
