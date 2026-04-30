export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold capitalize">Category: {category}</h1>
      <p className="mt-4 text-text-secondary">Product listing page coming soon...</p>
    </div>
  );
}
