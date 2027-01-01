//@flow
import {Dimensions, StyleSheet} from 'react-native';

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

const VerificationStyle = (AppStylesV2) => {
  return {
    Main: StyleSheet.create({
      pageIcon: {
        height: windowHeight / 4,
        width: windowWidth,
        alignSelf: 'center',
        marginTop: 50,
      },
      titleContainer: {
        paddingHorizontal: 20,
      },
      itemContainer: {
        backgroundColor: AppStylesV2.background_light,
        borderRadius: 16,
        width: '100%',
        height: 91,
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignContent: 'center',
        paddingVertical: 10,
        paddingHorizontal: 16,
        marginBottom: 5,
      },
      innerContainer: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
      },
      iconContainer: {},
      infoSection: {
        flex: 1,
        flexDirection: 'column',
        marginLeft: 10,
      },
      itemTitleContainer: {
        paddingVertical: 5,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
      },
      itemTitle: {},
      itemDescription: {
        marginBottom: 5,
        color: AppStylesV2.content_paragraph,
      },
      itemStatusContainer: {
        justifyContent: 'flex-start',
      },
      itemStatus: (isVerified) => {
        return {
          color: !isVerified
            ? AppStylesV2.content_negative
            : AppStylesV2.background_positive,
        };
      },
    }),

    Nafath: StyleSheet.create({
      pageContainer: {
        height: '98%',
        justifyContent: 'space-between',
      },
      isInRegistration: (isInRegistration) => {
        return {
          height: isInRegistration ? '96%' : '98%',
          justifyContent: 'space-between',
        };
      },
      itemGroupContainer: {
        alignItems: 'center',
        justifyContent: 'space-between',
      },
      circle: {
        borderRadius: Math.round(windowWidth + windowHeight) / 2,
        width: windowWidth * 0.3,
        height: windowWidth * 0.3,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: AppStylesV2.background_dark_10,
      },
      randomNumber: {
        marginLeft: 18,
        marginRight: 18,
      },
      stepsContainer: {
        paddingLeft: 15,
        paddingRight: 15,
      },
      button: {
        alignSelf: 'center',
      },
    }),
  };
};
export default VerificationStyle;
