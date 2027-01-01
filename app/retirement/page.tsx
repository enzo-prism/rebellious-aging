import { buildMetadata } from '@/lib/nextMetadata';
import { getSeoRouteByPath } from '@/data/seoRoutes';
import Retirement from '@/views/Retirement';

export const generateMetadata = () => buildMetadata(getSeoRouteByPath('/retirement')!);
export default Retirement;
