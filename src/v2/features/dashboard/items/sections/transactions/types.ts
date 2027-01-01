// types.ts

export type Category = {
  id: string;
  name: string;
};

export type MediaGalleryEntry = {
  file: string;
  media_type: string;
  entity_id: string;
  label: string | null;
  position: string;
  disabled: string;
  types: string[];
  id: string;
};

export type Product = {
  id: number;
  sku: string;
  name: string;
  price: number;
  categories: Category[];
  type_id: string;
  created_at: string;
  updated_at: string;
  media_gallery_entries: MediaGalleryEntry[];
  is_in_stock: boolean;
  family:
    | string
    | {
        title: string;
        label: string;
        code: string;
      };
  image: string;
  thumbnail: string;
  bestseller: string;
  bestseller_rank: string;
  latest_child_created_at: string;
  is_virtual_product: string;
  discount_rate: string | null;
  child_sku: string;
  child_entity_id: string;
  cashback_value: number;
  cashback_type: number;
  name_ar: string;
};

export type ProductsList = {products: Product[]; total_count: number};
