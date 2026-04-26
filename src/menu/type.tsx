
export interface MenuItemType {
    title: string;
    path?: string;
    icon?: string;
    permission?: string[];
}

export interface SubMenuItemType extends MenuItemType{
    children?: MenuItemType[]
}

export interface MenuItemsType extends  SubMenuItemType{
    children?: SubMenuItemType[]
  }
  