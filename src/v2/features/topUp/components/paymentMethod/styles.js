import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    amountColor: AppStylesV2.content_paragraph,
    cardContainer:{ flexDirection: 'row', minHeight: 76, alignItems: 'center', flex: 1, justifyContent: 'space-between', paddingVertical: 12, gap: 12 },
    amountContainer: {gap:4,flexDirection:'row',alignItems:'center'},
    iconsContainer: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'flex-end', gap: 8, flexShrink: 1, minWidth: 50 },
    iconWrapper: { borderRadius: 4, borderColor: AppStylesV2.new_color_30, borderWidth: 1 },
    iconStyle: { alignSelf: 'center', marginHorizontal: 8, marginVertical: 8 },
    titleContainer: {gap:8, flex: 1}
  });

export default styles;