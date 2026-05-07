import type { MenuOptionType } from '../types/MenuOptionType';
import { ButtonMenu } from '../components/ButtonMenu';

const AVAILABLE_SERVICES: MenuOptionType[] = [
    {
        id: 'data-marketplace',
        title: 'Data Marketplace',
        description: 'Discover, access and manage data products to power your applications.',
        to: '/services/data-marketplace',
    },
    {
        id: 'another-service',
        title: 'Another Service',
        description: 'Random service option description.',
        to: undefined,
    },
];

export function ServicesMenu() {
    return <ButtonMenu MenuOptions={AVAILABLE_SERVICES} />;
};