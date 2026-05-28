export interface TypeCategory {
  id: number;
  name: string;
  slug: string;
}

export interface CategoryIcon {
  key: string;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  type_category: TypeCategory;
  icon: CategoryIcon;
}