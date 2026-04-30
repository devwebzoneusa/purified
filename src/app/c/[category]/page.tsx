import FilterSidebar from "@/components/FilterSidebar";
import PLPToolbar from "@/components/PLPToolbar";
import ProductCard from "@/components/ProductCard";

const categoryProducts = [
  { id: "c1", name: "Now Foods, Vitamin C-1000, 250 Tablets", price: 850, originalPrice: 1200, rating: 4.8, reviews: 15400, discount: "30% OFF" },
  { id: "c2", name: "California Gold Nutrition, Gold C, Vitamin C, 1,000 mg, 60 Veggie Capsules", price: 350, originalPrice: 500, rating: 4.9, reviews: 45000, discount: "25% OFF" },
  { id: "c3", name: "Solgar, Vitamin D3 (Cholecalciferol), 125 mcg (5,000 IU), 120 Softgels", price: 750, originalPrice: 950, rating: 4.7, reviews: 8200 },
  { id: "c4", name: "Doctor's Best, Fully Active B12, 1,500 mcg, 60 Veggie Caps", price: 650, originalPrice: 800, rating: 4.8, reviews: 2100, discount: "15% OFF" },
  { id: "c5", name: "Nature's Way, Alive! Once Daily Women's Ultra Potency Multi-Vitamin, 60 Tablets", price: 1550, originalPrice: 1900, rating: 4.6, reviews: 5600 },
  { id: "c6", name: "Source Naturals, Wellness Formula, 180 Tablets", price: 2150, originalPrice: 2600, rating: 4.7, reviews: 3400 },
  { id: "c7", name: "Thorne, Vitamin D/K2 Liquid, 1 fl oz (30 ml)", price: 2850, originalPrice: 3200, rating: 4.9, reviews: 1200 },
  { id: "c8", name: "Garden of Life, Vitamin Code, RAW B-Complex, 120 Vegan Capsules", price: 2450, originalPrice: 2900, rating: 4.8, reviews: 4100 },
];

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;

  if (!category) return <div className="p-20 text-center font-bold">Loading demo data...</div>;

  return (
    <div className="container mx-auto px-4 max-w-[1440px] py-8">
      <div className="flex gap-8">
        {/* Sidebar */}
        <FilterSidebar />

        {/* Main Content */}
        <div className="flex-grow">
          <PLPToolbar category={category} />
          
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
            {categoryProducts.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
            {/* Repeat items for better visual grid */}
            {categoryProducts.map((product) => (
              <ProductCard key={`${product.id}-alt`} {...product} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
