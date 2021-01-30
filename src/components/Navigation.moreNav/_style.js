import {StyleSheet} from 'react-native';
import {AppStyles} from '../../App.style';


const style = StyleSheet.create({
    //========== More Nav ===========
    container: {
    },
    mainTitleWrapper: {
        height: 50,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',

    },
    iconAndLabel: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingTop: 5,
        paddingBottom: 5,
        borderRadius: 5,
        flex: 1,
        justifyContent: 'flex-start',
    },
    activeTitle: {
        backgroundColor: AppStyles.primary_color_2,
    },
    versionContainer: {
        alignItems:'center',
        paddingHorizontal: AppStyles.page_padding,
        paddingBottom: 40,
    },
});

export default style;
