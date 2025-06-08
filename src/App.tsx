import React from "react";
import { Tabs, Tab } from "@heroui/react";
import { ImageGallery } from "./components/image-gallery";
import { ProductInfo } from "./components/product-info";
import { ProductSpecs } from "./components/product-specs";
import { ProductReviews } from "./components/product-reviews";
import { RelatedProducts } from "./components/related-products";
import { SpotlightBackground } from "./components/spotlight-background";

// Sample data
const product = {
  id: "1",
  name: "Premium Comfort Sneakers",
  price: 129.99,
  description: "Experience ultimate comfort with our premium sneakers. Featuring advanced cushioning technology and breathable materials, these sneakers are perfect for both athletic activities and casual wear.",
  images: [
    "https://picsum.photos/800/800?random=1",
    "https://picsum.photos/800/800?random=2",
    "https://picsum.photos/800/800?random=3",
    "https://picsum.photos/800/800?random=4"
  ],
  colors: ["#000000", "#FFFFFF", "#FF0000", "#0000FF"],
  sizes: ["US 7", "US 8", "US 9", "US 10", "US 11"],
  specifications: {
    "Material": "Premium Mesh and Synthetic",
    "Sole": "Rubber",
    "Closure": "Lace-up",
    "Weight": "280g (Size US 9)",
    "Origin": "Made in Vietnam"
  },
  rating: 4.5,
  reviews: [
    {
      id: "r1",
      author: "John Doe",
      rating: 5,
      comment: "Best sneakers I've ever owned! Super comfortable and stylish.",
      date: "2024-03-15"
    },
    {
      id: "r2",
      author: "Jane Smith",
      rating: 4,
      comment: "Great shoes, but took a few days to break in.",
      date: "2024-03-10"
    }
  ]
};

const relatedProducts = Array(4).fill(null).map((_, i) => ({
  id: `related-${i}`,
  name: `Related Product ${i + 1}`,
  price: 99.99 + i * 10,
  images: [`https://picsum.photos/800/800?random=${i + 5}`],
  description: "",
  colors: [],
  sizes: [],
  specifications: {},
  rating: 4,
  reviews: []
}));

export default function App() {
  return (
    <div className="relative min-h-screen bg-black text-white overflow-hidden">
      <SpotlightBackground />
      <div className="container mx-auto px-4 py-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
          <ImageGallery images={product.images} />
          <ProductInfo
            name={product.name}
            price={product.price}
            description={product.description}
            rating={product.rating}
            colors={product.colors}
            sizes={product.sizes}
          />
        </div>

        <Tabs 
          aria-label="Product details" 
          className="mb-12"
          color="primary"
          variant="underlined"
        >
          <Tab key="specs" title="Specifications">
            <div className="py-6">
              <ProductSpecs specifications={product.specifications} />
            </div>
          </Tab>
          <Tab key="reviews" title="Reviews">
            <div className="py-6">
              <ProductReviews reviews={product.reviews} />
            </div>
          </Tab>
        </Tabs>

        <RelatedProducts products={relatedProducts} />
      </div>
    </div>
  );
}