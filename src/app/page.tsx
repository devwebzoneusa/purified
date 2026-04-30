import Hero from "@/components/Hero";
import PromoBanner from "@/components/PromoBanner";
import ProductSection from "@/components/ProductSection";

const trendingProducts = [
  { id: "1", name: "California Gold Nutrition, Omega-3 Premium Fish Oil, 100 Fish Gelatin Softgels", price: 850, originalPrice: 1200, rating: 4.8, reviews: 12500, discount: "30% OFF" },
  { id: "2", name: "Now Foods, Vitamin D-3, 125 mcg (5,000 IU), 240 Softgels", price: 650, originalPrice: 800, rating: 4.9, reviews: 8400, discount: "20% OFF" },
  { id: "3", name: "Doctor's Best, High Absorption Magnesium, 100 mg, 240 Tablets", price: 1450, originalPrice: 1800, rating: 4.7, reviews: 5200 },
  { id: "4", name: "Life Extension, Two-Per-Day Multivitamin, 120 Capsules", price: 1850, originalPrice: 2200, rating: 4.8, reviews: 3100, discount: "15% OFF" },
  { id: "5", name: "Nordic Naturals, Ultimate Omega, Lemon, 1,280 mg, 180 Softgels", price: 3250, originalPrice: 3800, rating: 4.9, reviews: 1100 },
  { id: "6", name: "Garden of Life, Vitamin Code, Raw Zinc, 60 Vegan Capsules", price: 950, originalPrice: 1100, rating: 4.6, reviews: 2300 },
];

const bestSellers = [
  { id: "7", name: "Solgar, Skin, Nails & Hair, Advanced MSM Formula, 120 Tablets", price: 1250, originalPrice: 1500, rating: 4.5, reviews: 4500, discount: "15% OFF" },
  { id: "8", name: "Thorne, Basic Nutrients 2/Day, 60 Capsules", price: 2150, originalPrice: 2500, rating: 4.9, reviews: 1800 },
  { id: "9", name: "Sports Research, Collagen Peptides, Unflavored, 16 oz (454 g)", price: 2850, originalPrice: 3400, rating: 4.8, reviews: 9200, discount: "20% OFF" },
  { id: "10", name: "Natural Factors, Stress-Relax, Magnesium Citrate, 250 mg, 90 Tablets", price: 750, originalPrice: 900, rating: 4.7, reviews: 1500 },
  { id: "11", name: "Source Naturals, Wellness Formula, 240 Capsules", price: 2450, originalPrice: 3000, rating: 4.6, reviews: 3400 },
  { id: "12", name: "Jarrow Formulas, Jarro-Dophilus EPS, 5 Billion, 120 Veggie Caps", price: 1950, originalPrice: 2300, rating: 4.8, reviews: 2700 },
];

export default function Home() {
  return (
    <div className="flex flex-col gap-6">
      <Hero />
      <PromoBanner />
      
      <ProductSection 
        title="Trending Now" 
        subtitle="The most popular items on Purified Health right now." 
        products={trendingProducts} 
      />

      <div className="container mx-auto px-4 max-w-[1440px]">
        <div className="bg-brand-green/5 rounded-xl p-8 flex flex-col md:flex-row items-center justify-between border border-brand-green/10">
          <div>
            <h3 className="text-2xl font-black text-brand-green">Download the Purified Health App</h3>
            <p className="text-text-secondary">Get 20% OFF your first app order with code APP20</p>
          </div>
          <button className="bg-brand-green text-white px-8 py-3 rounded-full font-bold mt-4 md:mt-0 shadow-lg shadow-brand-green/20">
            Get the App
          </button>
        </div>
      </div>

      <ProductSection 
        title="Best Sellers" 
        subtitle="Our all-time top performing products." 
        products={bestSellers} 
      />
    </div>
  );
}
