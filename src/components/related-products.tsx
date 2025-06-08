import React from "react";
import { Card, CardBody, CardFooter, Image, Button } from "@heroui/react";
import { Icon } from "@iconify/react";
import type { Product } from "../types/product";

interface RelatedProductsProps {
  products: Product[];
}

export function RelatedProducts({ products }: RelatedProductsProps) {
  return (
    <div className="flex flex-col gap-6">
      <h3 className="text-2xl font-semibold text-gray-200">Related Products</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {products.map((product) => (
          <Card 
            key={product.id} 
            isPressable
            className="border border-white/10 bg-black/40 backdrop-blur-sm overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/20"
          >
            <CardBody className="p-0 overflow-hidden">
              <div className="relative group">
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full aspect-square object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <Button 
                    size="sm" 
                    color="primary" 
                    variant="flat" 
                    className="w-full"
                    startContent={<Icon icon="lucide:eye" className="w-4 h-4" />}
                  >
                    Quick View
                  </Button>
                </div>
              </div>
            </CardBody>
            <CardFooter className="flex flex-col items-start">
              <h4 className="font-semibold text-gray-200">{product.name}</h4>
              <p className="text-primary">${product.price.toFixed(2)}</p>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}