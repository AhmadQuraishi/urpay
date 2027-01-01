import getTestId from 'urpay/utils/getTestId';
import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react';
import {useTranslation} from 'react-i18next';
import {
  Dimensions,
  Image,
  StyleSheet,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import {
  FamilyMissionTheme,
  FamilyMissionType,
} from '../../../../../hooks/useFamilyMissionTypes';
import {AppHeader} from '../../../../../components/AppHeaderV2';
import Button from '../../../../../components/ButtonV2';
import IconsV2 from '../../../../../components/IconsV2';
import {PageSpace} from '../../../../../components/PageSpace/pageSpace';
import {SliderModalV2} from '../../../../../components/SliderModalV2/sliderModalV2';
import Text from '../../../../../components/TextV2';
import {FamilyMission} from '../../../../../api/family.types';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

type Props = {
  presetImages?: FamilyMissionTheme[];
  onSelectImage?: (image: FamilyMissionTheme) => void;
  style?: ViewStyle;
  leftButtonAction: () => void;
  rightButtonAction: () => void;
  missionType: FamilyMission['missionType'] | null;
  missionTypes: FamilyMissionType[];
  onSave: (id: string) => void;
  missionIconId: string;
  isEdit?: boolean;
};

export type PresetImagesRefProps = {
  open: () => void;
  close: () => void;
  clear: () => void;
} | null;

const {height} = Dimensions.get('window');

export const PresetImagesModal = forwardRef((props: Props, ref) => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(pageStyle);
  const {
    style,
    leftButtonAction,
    rightButtonAction,
    missionType,
    missionTypes,
    onSave,
    missionIconId,
    isEdit,
  } = props;

  const [iconId, setIconId] = useState(missionIconId);

  const {t, i18n} = useTranslation();

  useEffect(() => {
    setIconId(missionIconId);
  }, [missionIconId]);

  const presetImages = useMemo(() => {
    const {themes} =
      missionTypes.find((item) => item.key === missionType) || {};
    return themes;
  }, [missionType, missionTypes]);

  const image = useMemo(() => {
    const {themes} =
      missionTypes.find((item) => item.key === missionType) || {};
    return iconId
      ? themes?.find(({id}) => id === iconId)?.url
      : themes?.[0].url;
  }, [missionType, missionTypes, iconId]);

  const onSelectImage = (theme: FamilyMissionTheme) => {
    setIconId(theme.id);
  };

  const leftIcon = useMemo(
    () => ({
      icon: 'ArrowLeft',
      action: leftButtonAction,
      size: 16,
      style:
        i18n.language === 'ar' ? {transform: [{rotateY: '180deg'}]} : undefined,
    }),
    [leftButtonAction, i18n.language]
  );

  const rightIcon = {
    icon: 'Cancel',
    action: rightButtonAction,
    fill: AppStylesV2.primary,
    size: 28,
    padding: 2,
  };

  const modalRef = useRef<PresetImagesRefProps>(null);

  useImperativeHandle(ref, () => ({
    clear: () => modalRef.current?.clear(),
    open: () => modalRef.current?.open(),
    close: () => modalRef.current?.close(),
  }));

  const familyMissionType = missionTypes.find(
    ({key}) => key.toUpperCase() === missionType?.toUpperCase()
  );

  return (
    <SliderModalV2
      {...getTestId('SliderModalV2.0f613431-0ad0-42dc-b2c9-05d1eb4dcbce')}
      ref={modalRef}
      onClose={() => {}}
      withHeader={false}
      maxHeight={height}
      snapPoint={height}
      bgColor={AppStylesV2.background_default}>
      <View
        {...getTestId('View.149d67d0-6f89-48e9-b9d1-d1c76e641292')}
        style={styles.main}>
        <AppHeader
          rightIcon={[rightIcon]}
          leftIcon={leftIcon}
          headerText={
            t(isEdit ? 'FW.EditMission.Header' : 'FW.NewMission.Header') || ''
          }
          headerTextStyle={styles.headerTextStyle}
          style={styles.headerStyle}
        />

        <View
          {...getTestId('View.5998db6d-107f-468d-ba47-7c466a861313')}
          style={styles.mainContainer}>
          <View
            {...getTestId('View.d634f988-3664-48cf-8693-b15bdcfc7eab')}
            style={styles.center}>
            <Image
              {...getTestId('Image.eda99422-21e0-4831-9ec9-9f9962348575')}
              source={{uri: image}}
              style={styles.img}
            />
            <View
              {...getTestId('View.2ab47d29-670e-4c8a-b48c-a224722b4b82')}
              style={styles.editContainer}>
              <IconsV2
                {...getTestId('IconsV2.1b74a560-85c8-4331-9df4-19345c069b69')}
                name="EditV2"
                width={16}
                height={16}
              />
            </View>
          </View>
          <PageSpace
            {...getTestId('PageSpace.e675339a-f4da-45db-90ae-ce3d828c9146')}
          />
          <Text
            {...getTestId('Text.bbe9b96a-7c6b-46b8-9f4f-ca63ad530ec4')}
            size="18"
            align="center">
            {familyMissionType?.label ? t(familyMissionType?.label) : ''}
          </Text>

          <PageSpace
            {...getTestId('PageSpace.eb59929c-5ec9-4020-9e1e-855d44d5e5bb')}
            size={30}
          />
          <View
            {...getTestId('View.b0fd82b5-ce41-499d-9c9f-a3cb2276029e')}
            style={[styles.container, style]}>
            <View
              {...getTestId('View.616ef7eb-8451-4de8-9066-d7c4e0fd7da4')}
              style={styles.rowSpaceBetween}>
              <Text
                {...getTestId('Text.79c4b748-1ad2-4940-b71c-2f0148390625')}
                size="18"
                align="center">
                {t('FW.EditPic.Title')}
              </Text>
              <TouchableOpacity
                {...getTestId(
                  'TouchableOpacity.f8629996-d2b9-4a29-8eb4-2d5c14b600a4'
                )}
                onPress={() => {
                  modalRef.current?.close();
                  setIconId(missionIconId);
                }}>
                <IconsV2
                  {...getTestId('IconsV2.760b5ae8-597a-43fd-adcb-88270819ac67')}
                  name="Cancel"
                  width={28}
                  height={28}
                />
              </TouchableOpacity>
            </View>
            <PageSpace
              {...getTestId('PageSpace.32726abe-9718-46f9-905a-d8a1bb786da4')}
            />
            <View
              {...getTestId('View.6a7ba350-7b1c-4371-b55e-b7549a2f65e9')}
              style={styles.itemContainer}>
              {presetImages?.map((item, index) => (
                <TouchableOpacity
                  {...getTestId(
                    'TouchableOpacity.7d08a19d-4c68-4a8e-8ccb-c4a2bccfa838.' +
                      index
                  )}
                  style={styles.item}
                  onPress={() => onSelectImage(item)}>
                  <Image
                    {...getTestId(
                      'Image.0e11ee6c-b94b-458c-8ee4-0ecfd17c4a9a.' + index
                    )}
                    key={item.id}
                    source={{uri: item.url}}
                    style={styles.image}
                  />
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <PageSpace
            {...getTestId('PageSpace.b476b1ae-f35f-46b9-acae-ac309ed8b86c')}
            size={40}
          />
        </View>

        <View
          {...getTestId('View.33015c37-504f-4f4e-8cc8-60a698f61661')}
          style={styles.bottomContainer}>
          <Button
            label={t('Save.Button')}
            action={() => onSave(iconId)}
            disabled={iconId === missionIconId}
          />
        </View>
      </View>
    </SliderModalV2>
  );
});

const pageStyle = (AppStylesV2) =>
  StyleSheet.create({
    main: {
      backgroundColor: AppStylesV2.background_default,
      height,
      paddingBottom: AppStylesV2.tabs_height,
    },
    editContainer: {
      borderRadius: 32,
      width: 32,
      height: 32,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 4,
      borderColor: AppStylesV2.border_default,
      position: 'absolute',
      bottom: 0,
      right: 0,
      zIndex: 5,
      backgroundColor: AppStylesV2.primary,
    },
    bottomContainer: {
      flex: 1,
      justifyContent: 'flex-end',
      paddingHorizontal: AppStylesV2.page_padding,
    },
    img: {borderRadius: 16, width: 88, height: 88},
    center: {alignItems: 'center', alignSelf: 'center'},
    mainContainer: {
      flex: 1,
      marginTop: 32,
      paddingHorizontal: AppStylesV2.page_padding,
    },
    contentContainerStyle: {
      minHeight: height * 0.9,
      paddingBottom: 36,
    },
    headerStyle: {paddingTop: 0},
    headerTextStyle: {
      color: AppStylesV2.content_heading,
      fontWeight: 'normal',
      fontSize: 16,
    },
    item: {width: '32%'},
    image: {width: 100, height: 142, borderRadius: 10, margin: 5},
    itemContainer: {
      flex: 1,
      flexDirection: 'row',
      flexWrap: 'wrap',
      alignItems: 'flex-start',
      columnGap: 6,
    },
    container: {
      backgroundColor: AppStylesV2.background_light,
      padding: AppStylesV2.page_padding,
    },
    rowSpaceBetween: {
      justifyContent: 'space-between',
      flexDirection: 'row',
      alignItems: 'center',
    },
  });
