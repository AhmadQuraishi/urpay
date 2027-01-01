import React from 'react';
import OrderDetailsCardHeader from 'src/v2/features/marketplace/physical/components/OrderDetailsCardHeader';
import DigitalStoreOrderItemCard from '../../components/DigitalStoreOrderItemCard';

interface PhysicalOrderItemProps {
  item: any;
  isItemSelected: (id: string | number | undefined) => boolean;
  onSelect: (item: any) => void;
}

const PhysicalOrderItem: React.FC<PhysicalOrderItemProps> = ({
  item,
  isItemSelected,
  onSelect,
}) => {
  if (item.groupedItems) {
    return (
      <>
        <OrderDetailsCardHeader
          item={{
            item_id: item?.groupedItems[0]?.item_id,
            estimated_delivery: item.groupedItems[0]?.estimate_delivery || '',
            shipment_status:
              item.groupedItems[0]?.shipment_status ||
              item.groupedItems[0]?.item_status,
            shipment_number: item.groupedItems[0]?.shipment_number,
          }}
        />
        {item.groupedItems.map((groupedItem, index) => (
          <DigitalStoreOrderItemCard
            key={`${groupedItem.item_id}_${index}`}
            item={groupedItem}
            selected={isItemSelected(item.item_id)}
            onSelect={onSelect}
          />
        ))}
      </>
    );
  }
  return (
    <>
      <OrderDetailsCardHeader
        item={{
          item_id: item?.item_id,
          estimated_delivery: item.estimate_delivery || '',
          shipment_status: item.shipment_status || item?.item_status,
          shipment_number: item.shipment_number,
        }}
      />
      <DigitalStoreOrderItemCard
        item={item}
        selected={isItemSelected(item.item_id)}
        onSelect={onSelect}
      />
    </>
  );
};

export default PhysicalOrderItem;
