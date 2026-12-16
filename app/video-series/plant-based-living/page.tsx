import { buildMetadata } from '@/lib/nextMetadata';
import { plantBasedTalk } from '@/data/plantBasedTalk';
import PlantBasedTalk from '@/views/PlantBasedTalk';

export const generateMetadata = () => buildMetadata(plantBasedTalk);

export default PlantBasedTalk;
