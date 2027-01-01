import React from 'react';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import Card from 'src/v2/components/atoms/card';
import { useStyle } from 'src/Theme/useStyle';
import styles from './styles';

export interface ICellSkeletonViewProps {
    /** Number of skeleton items to render */
    count?: number;
}

/**
 * Reusable skeleton view for CellView components
 * Used in Orders and Dashboard screens for loading states
 */
const CellSkeletonView: React.FC<ICellSkeletonViewProps> = ({
    count = 1,
}) => {
    const style = useStyle(styles);

    return (
        <>
            {Array.from({ length: count }).map((_, index) => (
                <View key={`skeleton-${index}`} style={style.skeletonItem}>

                    <View style={style.skeletonItemContent}>
                        <View style={style.leftContent}>
                            <View style={style.avatar} skeleton />
                            <View style={style.textContainer}>
                                <Text label="" style={style.textSkeleton} skeleton />
                                <Text label="" style={style.textSkeleton} skeleton />
                            </View>
                        </View>
                        <View skeleton style={style.buttonSkeleton} />
                    </View>

                </View>
            ))}
        </>
    );
};

export default CellSkeletonView;

