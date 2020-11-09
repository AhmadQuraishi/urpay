import {StyleSheet} from 'react-native';
import {Util} from "../../util";
import {AppStyles} from "../../App.style";

const style = StyleSheet.create({
    mainContainer: {
        width: '100%',
        padding: 20,
        borderRadius: 10,
    },
    badgeContainer: {
        position: 'absolute',
        top: -1,
        right: 15,
        textAlign: 'center',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center'
    },
    textContainer: {
        flexDirection: 'column',
    },
    subTitle: {
        color: AppStyles.base_color_10,
        marginBottom: 10,
    },
    header: {
        color: AppStyles.base_color_10,
        marginBottom: 5
    },
    subHeader: {
        color: AppStyles.base_color_10,
    },
    actionsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 20,
        marginLeft: 'auto'
    },
    primaryAction: {
        width: '40%',
        marginLeft: 20,
    },
    secondaryAction: {
        color: '#fff',
    }
});

export default style
