// Maps a manifest file name to its optimised asset. Alt text and credits come from src/data/images.json.
import type { ImageMetadata } from 'astro';
import manifest from '../data/images.json';
import heroDiningRoom from '../assets/images/hero-dining-room.jpg';
import widePlates from '../assets/images/wide-plates.jpg';
import interiorMain from '../assets/images/interior-main.jpg';
import interiorTable from '../assets/images/interior-table.jpg';
import reserveTable from '../assets/images/reserve-table.jpg';
import dishSmallPlates from '../assets/images/dish-small-plates.jpg';
import dishTandoor from '../assets/images/dish-tandoor.jpg';
import dishMains from '../assets/images/dish-mains.jpg';
import dishDessert from '../assets/images/dish-dessert.jpg';
import dishDrinks from '../assets/images/dish-drinks.jpg';
import tastingPlate from '../assets/images/tasting-plate.jpg';
import privateDining from '../assets/images/private-dining.jpg';
import galleryChef from '../assets/images/gallery-chef.jpg';
import gallerySpices from '../assets/images/gallery-spices.jpg';

export const photos: Record<string, ImageMetadata> = {
  'hero-dining-room.jpg': heroDiningRoom,
  'wide-plates.jpg': widePlates,
  'interior-main.jpg': interiorMain,
  'interior-table.jpg': interiorTable,
  'reserve-table.jpg': reserveTable,
  'dish-small-plates.jpg': dishSmallPlates,
  'dish-tandoor.jpg': dishTandoor,
  'dish-mains.jpg': dishMains,
  'dish-dessert.jpg': dishDessert,
  'dish-drinks.jpg': dishDrinks,
  'tasting-plate.jpg': tastingPlate,
  'private-dining.jpg': privateDining,
  'gallery-chef.jpg': galleryChef,
  'gallery-spices.jpg': gallerySpices,
};

type Entry = (typeof manifest.images)[number];
const entry = (file: string): Entry => {
  const e = manifest.images.find((i) => i.file === file);
  if (!e) throw new Error(`Unknown image ${file}: add it to src/data/images.json`);
  return e;
};
export const alt = (file: string): string => entry(file).alt;
export const credit = (file: string): string | undefined => (entry(file) as Entry & { credit?: string }).credit;
// Photos whose licence requires a visible credit (CC BY-SA). Shown in the footer.
export const attributions = manifest.images.filter((i) => i.licence.includes('attribution required')) as (Entry & { credit: string; creditUrl: string })[];
