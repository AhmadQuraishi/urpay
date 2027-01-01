import { StyleSheet } from "react-native";

const styles = (AppStylesV2) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'transparent',
    height: '100%',
    width: '100%',
  },
  screenContent: {
    flex: 1,
    paddingVertical: 24,
    paddingHorizontal: 16,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  screenWrapper: {
    backgroundColor: 'transparent',
    paddingHorizontal: 0,
    paddingVertical: 0,
  },
  cardContainer: {
    // width: '100%',
    // maxWidth: 520,
    // paddingHorizontal: 16,
    paddingVertical: 24,
    marginTop: 60,
    // alignItems: 'center',
    // gap: 16,
    // overflow: 'hidden',
    // alignSelf: 'center',
    // borderRadius: 20,
  },
  secContent: {
    backgroundColor: 'transparent',
    flex: 1,
    
  },
  cardImage: {
    // borderRadius: 16,
    // width: '100%',
  },
  title: {
    marginBottom: 8,
  },
  avatar: {
    marginVertical: 16,
  },
  planText: {
    marginBottom: 2,
  },
  amountContainer: {
    alignItems: 'baseline',
    justifyContent: 'center',
    gap: 4,
    flexDirection: 'row',
  },
  divider: {
    marginTop: 20,
  },
  dividerColor: AppStylesV2.neutrals_200,
  detailsContainer: {
    width: '100%',
    gap: 16,
    alignSelf: 'center',
    paddingHorizontal: 16,
    marginTop: 30,
    marginBottom: 20,
  },
  detailItem: {
    width: '100%',
    gap: 4,
  },
  detailLabel: AppStylesV2.neutrals_500,
  vatText: AppStylesV2.neutrals_500,
  amountColor: AppStylesV2.content_heading,
  providerAvatarBg: AppStylesV2.lime_green,
  providerIconColor: AppStylesV2.background_light,
});

export default styles;