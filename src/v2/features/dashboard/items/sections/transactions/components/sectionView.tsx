// import React, {useMemo} from 'react';
// import {useStyle} from 'src/Theme/useStyle';
// import {View} from 'react-native';
// import MarketPlaceCell from 'src/v2/components/organisms/marketPlaceCell';
// import {sliceArray} from 'src/v2/features/dashboard/utils/util';
// import {Product} from '../types';
// import styles from '../style';
// import CarouselWithIndicator from 'src/v2/features/dashboard/components/templates/carouselWithIndicator';

// interface ISectionProps {
//   productsList: Product[];
//   itemWidth: number;
//   itemHeight: number;
//   onItemPress?: (item?: Product | undefined, index?: number) => void;
//   handleMedia: (
//     media: Product['media_gallery_entries'] | null | undefined
//   ) => string | undefined;
// }

// const SectionView: React.FC<ISectionProps> = ({
//   productsList,
//   itemHeight,
//   itemWidth,
//   onItemPress,
//   handleMedia,
// }) => {
//   const viewStyle = useStyle(styles);

//   const updatedProductsList = sliceArray<Product>(productsList, 2);
//   const updatedStyle = useMemo(() => {
//     return [
//       viewStyle.productContainer,
//       {width: itemWidth - 16, height: itemHeight},
//     ];
//   }, [viewStyle.productContainer, itemHeight, itemWidth]);

//   return (
//     <CarouselWithIndicator<Product[]>
//       withPagination
//       start={2}
//       end={40}
//       itemWidth={itemWidth * 2}
//       itemHeight={itemHeight}
//       data={updatedProductsList}
//       renderItem={(items) => {
//         const products: Product[] = items['item'] || [];
//         return (
//           <View style={viewStyle.carousel}>
//             {products.map((product, idx) => {
//               product.image = handleMedia(product.media_gallery_entries) ?? '';
//               return (
//                 <View style={updatedStyle}>
//                   <MarketPlaceCell product={product} onPress={onItemPress} />
//                 </View>
//               );
//             })}
//           </View>
//         );
//       }}
//     />
//   );
// };

// export default React.memo(SectionView);
