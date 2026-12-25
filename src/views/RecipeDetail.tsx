import PageBreadcrumbs from '@/components/seo/PageBreadcrumbs';
import React from 'react';
import Link from 'next/link';
import { ChefHat, Clock, Snowflake, Users } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Seo from '@/components/seo/Seo';
import PageShareButton from '@/components/share/PageShareButton';
import PageTopUtilityRow from '@/components/share/PageTopUtilityRow';
import { getRecipePairings, recipes, slugifyRecipeTitle } from '@/data/recipes';
import { getAllRecipeIngredients, getAllRecipeInstructions, getRecipeSections } from '@/lib/recipeSections';
import { buildMetaDescription, getCanonicalUrl } from '@/lib/seo';
import { buildRecipeJsonLd } from '@/lib/structuredData';
import { IngredientChecklist, RecipePrintButton } from '@/components/recipes/RecipeCookingTools';

interface RecipeDetailProps {
  slug?: string;
}

const RecipeDetail = ({ slug }: RecipeDetailProps) => {
  const recipe = recipes.find((item) => slugifyRecipeTitle(item.title) === slug);
  const canonicalPath = slug ? `/recipes/${slug}` : '/recipes';

  if (!recipe) {
    const fallbackDescription = buildMetaDescription(
      'The recipe you are looking for does not exist. Explore more plant-powered recipes in our collection.'
    );
    const canonicalUrl = getCanonicalUrl(canonicalPath);

    return (
      <div className="min-h-screen bg-background px-4 py-12 max-w-3xl mx-auto">
        <Seo
          title="Recipe Not Found"
          description={fallbackDescription}
          canonicalPath={canonicalPath}
          canonicalUrl={canonicalUrl}
          noindex
        />
        <Link href="/recipes" className="text-sm hover:underline mb-8 inline-block">← Back to Recipes</Link>
        <h1 className="text-4xl font-bold mb-4">Recipe Not Found</h1>
        <p>The recipe you're looking for doesn't exist.</p>
      </div>
    );
  }

  const canonicalUrl = getCanonicalUrl(canonicalPath);
  const pairings = getRecipePairings(recipe);
  const metaDescription = buildMetaDescription(recipe.description);

  const instructionsForSchema = getAllRecipeInstructions(recipe);
  const ingredientsForSchema = getAllRecipeIngredients(recipe);

  const recipeJsonLd = buildRecipeJsonLd({
    name: recipe.title,
    description: metaDescription,
    canonicalUrl,
    image: recipe.image,
    source: recipe.source,
    author: recipe.author,
    ingredients: ingredientsForSchema,
    instructions: instructionsForSchema,
    prepTime: recipe.prepTime,
    cookTime: recipe.cookTime,
    totalTime: recipe.totalTime,
    recipeYield: recipe.servings === 'Several servings' ? undefined : recipe.servings,
    recipeCategory: recipe.category,
    keywords: recipe.tags?.join(', '),
  });

  const recipeSections = getRecipeSections(recipe);

  return (
    <div className="recipe-page min-h-screen bg-background px-4 py-8 sm:py-12">
      <Seo
        title={recipe.seoTitle ?? recipe.title}
        description={metaDescription}
        canonicalPath={canonicalPath}
        canonicalUrl={canonicalUrl}
        jsonLd={recipeJsonLd}
      />

      <div className="max-w-5xl mx-auto space-y-6">
      <PageBreadcrumbs items={[{ name: "Recipes", path: "/recipes" }, { name: recipe.title, path: canonicalPath }]} />


        <PageTopUtilityRow className="print:hidden">
          <PageShareButton />
        </PageTopUtilityRow>

        <div className={recipe.image ? 'grid lg:grid-cols-[1.1fr_1fr] gap-8 items-start' : 'max-w-3xl'}>
          <div className="space-y-5">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-teal font-semibold">Recipe</p>
              <h1 className="text-4xl font-bold leading-tight mt-2">{recipe.title}</h1>
              <p className="text-muted-foreground text-lg mt-4">{recipe.description}</p>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                <span>{/^\d+(-\d+)?\+?$/.test(recipe.servings) ? 'Serves ' : ''}{recipe.servings}</span>
              </div>
              {recipe.prepTime && (
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  <span>Prep: {recipe.prepTime}</span>
                </div>
              )}
              {recipe.totalTime && (
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  <span>Total: {recipe.totalTime}</span>
                </div>
              )}
              {recipe.freezeTime && (
                <div className="flex items-center gap-2">
                  <Snowflake className="h-4 w-4" />
                  <span>Freeze: {recipe.freezeTime}</span>
                </div>
              )}
              {recipe.difficulty && (
                <div className="flex items-center gap-2">
                  <ChefHat className="h-4 w-4" />
                  <span>{recipe.difficulty}</span>
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-3 print:hidden">
              <Button asChild><a href="#recipe-instructions">Jump to recipe</a></Button>
              <RecipePrintButton />
            </div>
            <div className="flex flex-wrap gap-2 print:hidden">
              {recipe.tags.map((tag) => (
                <Badge key={tag} variant="secondary">
                  {tag}
                </Badge>
              ))}
            </div>

            <div className="space-y-2 text-sm text-muted-foreground">
              <p>Category: <span className="capitalize">{recipe.category}</span></p>
              {recipe.author && <p>By {recipe.author}</p>}
              {recipe.source && recipe.source !== recipe.author && <p>Source: {recipe.source}</p>}
              {recipe.storageInstructions && <p>Storage: {recipe.storageInstructions}</p>}
            </div>

            {(recipe.notes || recipe.suzNotes) && (
              <div className="bg-coral/10 border border-coral/20 rounded-2xl p-4 text-sm">
                {recipe.notes && <p className="mb-2">{recipe.notes}</p>}
                {recipe.suzNotes && <p>{recipe.suzNotes}</p>}
              </div>
            )}
          </div>
          {recipe.image && <img src={recipe.image} alt={recipe.imageAlt ?? recipe.title} className="w-full rounded-2xl object-cover print:hidden" loading="eager" />}
        </div>

        <div id="recipe-instructions" className="space-y-6">
          <h2 className="text-2xl font-bold">Let&apos;s cook</h2>

          <div className="space-y-8">
            {recipeSections.map((section) => {
              const hasIngredients = section.ingredients.length > 0;
              const hasInstructions = section.instructions.length > 0;
              const gridClassName = hasIngredients && hasInstructions ? 'grid lg:grid-cols-2 gap-6' : 'grid gap-6';

              return (
                <div key={section.key} className="space-y-4">
                  {recipeSections.length > 1 && (
                    <h3 className="text-lg font-semibold">{section.title}</h3>
                  )}

                  <div className={gridClassName}>
                    {hasIngredients && (
                      <Card>
                        <CardHeader>
                          <CardTitle>Ingredients</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <IngredientChecklist ingredients={section.ingredients} />
                        </CardContent>
                      </Card>
                    )}

                    {hasInstructions && (
                      <Card>
                        <CardHeader>
                          <CardTitle>Instructions</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <ol className="space-y-5 text-base sm:text-lg">
                            {section.instructions.map((step, index) => (
                              <li key={index} className="flex gap-3">
                                <span className="flex-shrink-0 w-7 h-7 bg-teal text-white print:bg-transparent print:text-black print:border print:border-black rounded-full flex items-center justify-center text-xs font-medium">
                                  {index + 1}
                                </span>
                                <span className="leading-relaxed">
                                  {recipe.id === 12 && step.includes('3-2-1 dressing') ? (
                                    <Link href="/recipes/3-2-1-salad-dressing" className="text-teal underline">{step}</Link>
                                  ) : step}
                                </span>
                              </li>
                            ))}
                          </ol>
                        </CardContent>
                      </Card>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {pairings.length > 0 && (
          <aside className="space-y-3 print:hidden">
            <h2 className="text-xl font-semibold">More from the recipe box</h2>
            <ul className="space-y-2">
              {pairings.map(other => (
                <li key={other.id}>
                  <Link className="text-teal underline underline-offset-4" href={`/recipes/${slugifyRecipeTitle(other.title)}`}>
                    {other.seoTitle ?? other.title}
                  </Link>
                </li>
              ))}
            </ul>
            {(recipe.id === 5 || recipe.id === 12) && (
              <Link className="inline-block text-teal underline" href="/guides/esselstyn-plant-based-jumpstart">
                Open the free Esselstyn Jumpstart booklet
              </Link>
            )}
          </aside>
        )}

        <div className="flex flex-wrap gap-3 print:hidden">
            <Button asChild variant="outline" className="border-teal text-teal hover:bg-teal hover:text-white">
            <Link href="/recipes">Explore more recipes</Link>
          </Button>
          <Button asChild>
            <Link href="/nutrition">Back to Nutrition</Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetail;
