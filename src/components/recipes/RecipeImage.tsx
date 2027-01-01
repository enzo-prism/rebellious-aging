import type { Recipe } from '@/data/recipes';

const sizes = {
  detail: 'w-full rounded-2xl object-cover',
  list: 'h-48 w-full object-cover',
  small: 'h-40 w-full object-cover',
};

export default function RecipeImage({ recipe, size }: { recipe: Recipe; size: keyof typeof sizes }) {
  if (!recipe.image) return null;
  return (
    <figure className="print:hidden">
      <img src={recipe.image} alt={recipe.imageAlt ?? recipe.title} className={sizes[size]}
        loading={size === 'detail' ? 'eager' : 'lazy'} />
      {recipe.illustrated && (
        <figcaption className="px-3 py-2 text-center text-sm text-gray-600">AI-generated recipe illustration</figcaption>
      )}
    </figure>
  );
}
