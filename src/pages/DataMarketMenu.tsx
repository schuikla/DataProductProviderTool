import type { MenuOptionType } from "../types/MenuOptionType";
import { ButtonMenu } from "../components/ButtonMenu";

export const AVAILABLE_SERVICES: MenuOptionType[] = [
    {
        id: 'data-product-provider-tool',
        title: 'Data Product Provider Tool',
        description: 'Manage your data products.',
        to: '/services/data-marketplace/data-product-provider-tool',
    },
    {
        id: 'data-shop',
        title: 'Data Shop',
        description: 'Explore and purchase data products.',
        to: undefined,
    },
    {
        id: 'another-service',
        title: 'Another Service',
        description: 'Random service option description.',
        to: undefined,
    },
];

export function DataMarketMenu() {
    return <ButtonMenu MenuOptions={AVAILABLE_SERVICES} />;
}