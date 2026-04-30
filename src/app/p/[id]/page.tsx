export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">Product ID: {id}</h1>
      <p className="mt-4 text-text-secondary">Product detail page coming soon...</p>
    </div>
  );
}
