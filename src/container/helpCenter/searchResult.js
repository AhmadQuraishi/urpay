// import {useTranslation} from 'react-i18next';
// import {useDispatch} from 'react-redux';
// import {ScrollView, View} from 'react-native';
// import {AppStyles} from '../../App.style';
// import LinearGradient from "react-native-linear-gradient";
// import style from './style';
// import {AppHeader} from '../../components/AppHeader';
// import Text from '../../components/Text';
// import InputField from '../../components/inputFields/TextInputField';
// import {Footer} from './footer';
//
// export const SearchResult = (props) => {
//     const {t} = useTranslation();
//     const dispatch = useDispatch();
//     const goBack = () => {
//         props.navigation.goBack()
//     }
//     return(
//         <ScrollView showsVerticalScrollIndicator={false} style={{backgroundColor:AppStyles.body_bg_color_5}}>
//             <LinearGradient colors={AppStyles.gradiant_color_1} style={style.header}>
//                 <AppHeader style={{backgroundColor:'tranperant'}} headerText={"Help Center"} leftIcon={{icon: "Back", action:goBack}}/>
//                 <View style={style.searchContianer}>
//                     <Text size={6} style={{color:AppStyles.base_color_10}}>{t('helpCenter.messages.1')}</Text>
//                 </View>
//             </LinearGradient>
//             <View>
//                 <Text style={{color:'red'}}></Text>
//                 <Text style={{color:'red'}}></Text>
//             </View>
//             <Footer/>
//             }
//         </ScrollView>
//     )
// }


