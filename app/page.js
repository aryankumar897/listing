import Image from "next/image";

import Home from "@/components/home/Home";
import CategoryCarousel from "@/components/categorycarousel/CategoryCarousel";

import Featured from "@/components/featured/Featured";
import Counter from "@/components/counter/Counter";
import Category from "@/components/category/Category";
import Pricing from "@/components/pricing/Pricing";

import Blog from "@/components/blog/Blog";
import Testimonials from "@/components/testimonials/Test";
import FeaturedListing from "@/components/featuredlisting/Featured";
import FeaturedListings from "@/components/featuredlistings/Featuredlistings";
import Footer from "@/components/footer/Footer";
export default function HomePage() {
  return (
    <main>
      <Home />
      <CategoryCarousel />
      <Featured />
      <Counter />
      <Category />
      <FeaturedListing />
      <Pricing />

      <FeaturedListings />

      <Testimonials />
      <Blog />
      <Footer />
    </main>
  );
}
