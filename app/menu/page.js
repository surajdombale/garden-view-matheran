import MenuPage from '../../components/MenuPage';
import { site } from '../../site.config';

export const metadata = {
  title: `Menu | ${site.fullName}, ${site.place}`,
  description: 'Full pure veg menu of Garden View Restaurant, Matheran.',
};

export default function Page() {
  return <MenuPage />;
}
