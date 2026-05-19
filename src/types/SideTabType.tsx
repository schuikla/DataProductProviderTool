import type { JSX } from "react";

export type SideTabType = {
    id: string;
    label: string;
    component: () => JSX.Element;
    subTabs?: SideTabType[]; 
};