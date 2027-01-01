import * as React from 'react';
import {ICellViewProps} from 'src/v2/components/molecules/cellView';
import {IDropDownOption} from 'src/v2/components/organisms/form/dropDownListField';
import remoteConfig from 'urpay/utils/remoteConfig';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Util} from 'urpay/utils';
import languageUtil from 'urpay/utils/languageUtil';
import {useDispatch} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import {useTranslation} from 'react-i18next';
import {LanguageT} from 'urpay/utils/types.remote-config';
import {BottomSheetRef} from 'src/v2/components/organisms/bottomSheet';
import {useRef} from 'react';
import {getCurrentAppTheme} from 'src/Theme/util';
import {useNavigation} from '@react-navigation/native';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

const useController = () => {
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const navigation = useNavigation<any>();

  // Language sheet state
  const ref = useRef<BottomSheetRef>(null);

  const [selectedLanguage, setSelectedLanguage] = React.useState<
    IDropDownOption | undefined
  >(undefined);
  const [currentThemeName, setCurrentThemeName] = React.useState<
    string | undefined
  >(undefined);
    const theme = getCurrentAppTheme();


  // Load current theme name on mount
  React.useEffect(() => {
    if (theme?.titleKey) {
      setCurrentThemeName(theme.titleKey);
    }
  }, [theme]);

  const [loading, setLoading] = React.useState(false);

  const availableLanguagesRef = React.useRef<LanguageT[]>(
    remoteConfig.getAvailableLanguages()
  );
  const originalLanguageRef = React.useRef<string | null>(null);

  // Load current language on mount
  React.useEffect(() => {
    const loadCurrentLanguage = async () => {
      try {
        const currentLangCode =
          (await AsyncStorage.getItem(
            Util.Constants.ASYNC_STORAGE_KEYS.LANG
          )) || 'en';
        originalLanguageRef.current = currentLangCode;

        const langs = availableLanguagesRef.current;
        const currentLang = langs.find((lang) => lang.code === currentLangCode);
        if (currentLang) {
          setSelectedLanguage({
            label: currentLang.name.toString(),
            value: currentLang.code.toString(),
            icon: currentLang.iconUrl,
          });
        }
      } catch (error) {
        // Handle error silently
      }
    };
    loadCurrentLanguage();
  }, []);

  // Convert languages to dropdown options with iconUrl
  const languageOptions: (IDropDownOption & {iconUrl?: string})[] =
    React.useMemo(() => {
      return availableLanguagesRef.current.map((lang) => ({
        label: lang.name.toString(),
        value: lang.code.toString(),
        iconUrl: lang.iconUrl,
      }));
    }, [selectedLanguage]);

  const openLanguageSheet = React.useCallback(() => {
    ref.current?.open();
  }, []);

  const closeLanguageSheet = React.useCallback(() => {
    // ref.current?.close();
  }, []);

  const handleLanguageSelect = React.useCallback((option: IDropDownOption) => {
    setSelectedLanguage(option);
  }, []);

  const saveLanguage = React.useCallback(
    async (option: IDropDownOption) => {
      if (!option || option.value === originalLanguageRef.current) {
        closeLanguageSheet();
        return;
      }

      try {
        setLoading(true);
        const result: any = await languageUtil.ChangeLanguage(option.value);
        const success = result?.success;
        const restart = result?.restart;

        if (success) {
          if (restart) {
            // App will restart via languageUtil.ChangeDirection → RNRestart
            return;
          }
          originalLanguageRef.current = option.value;
          setSelectedLanguage(option);
          dispatch(SetToast(`${t('profile.messages.25')}`, 'success'));
          closeLanguageSheet();
        }
      } catch (error) {
        // Handle error silently
      } finally {
        setLoading(false);
      }
    },
    [dispatch, t, closeLanguageSheet]
  );

  const items: ICellViewProps[] = React.useMemo(
    () =>
      [
        {
          id: '1',
          title: {key: 'neopProfile.LangThem.Label1'},
          subtitle: {
            key: currentThemeName,
          },
          avatar: {
            imageName: 'themeAvatar#revamp',
            // fill: 'transparent',
            sourceType: 'image',
            imageResizeMode: 'stretch',
          },
          withArrow: true,
          onPress: () => {
            navigation.navigate(PrivateRoutes.DASHBOARD.THEMES);
          },
        },
        {
          id: '2',
          title: {key: 'neopProfile.LangThem.Label2'},
          subtitle: selectedLanguage?.label,
          withArrow: true,
          avatar: {
            imageName: selectedLanguage?.icon,
            sourceType: 'image',
          },
          onPress: openLanguageSheet,
        },
      ] as ICellViewProps[],
    [currentThemeName, selectedLanguage, navigation, openLanguageSheet]
  );

  return {
    items,
    // Language sheet props
    ref,
    closeLanguageSheet,
    languageOptions,
    selectedLanguage,
    handleLanguageSelect,
    saveLanguage,
    loading,
  };
};

export default useController;
