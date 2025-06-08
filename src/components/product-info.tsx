import React from "react";
import { Button, Chip, Tooltip } from "@heroui/react";
import { Icon } from "@iconify/react";

interface ProductInfoProps {
  name: string;
  price: number;
  description: string;
  rating: number;
  colors: string[];
  sizes: string[];
}

export function ProductInfo({ name, price, description, rating, colors, sizes }: ProductInfoProps) {
  const [selectedColor, setSelectedColor] = React.useState(colors[0]);
  const [selectedSize, setSelectedSize] = React.useState(sizes[0]);
  const [quantity, setQuantity] = React.useState(1);

  return (
    <div className="flex flex-col gap-8 backdrop-blur-sm bg-black/20 p-6 rounded-xl border border-white/10">
      <div>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-blue-300 bg-clip-text text-transparent">{name}</h1>
        <div className="flex items-center gap-2 mt-3">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Icon
                key={i}
                icon="lucide:star"
                className={`w-5 h-5 ${i < rating ? "text-yellow-400" : "text-gray-600"}`}
              />
            ))}
          </div>
          <span className="text-gray-400">({rating} / 5)</span>
        </div>
        <div className="mt-3 text-3xl font-semibold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">${price.toFixed(2)}</div>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-2 text-gray-200">Description</h3>
        <p className="text-gray-400 leading-relaxed">{description}</p>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-3 text-gray-200">Color</h3>
        <div className="flex gap-3">
          {colors.map((color) => (
            <Tooltip key={color} content={color} placement="top">
              <button
                onClick={() => setSelectedColor(color)}
                className={`w-10 h-10 rounded-full transition-transform duration-300 ${
                  selectedColor === color 
                    ? "border-2 border-primary scale-110 shadow-lg shadow-primary/30" 
                    : "border border-white/20 hover:scale-105"
                }`}
                style={{ backgroundColor: color }}
              />
            </Tooltip>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-3 text-gray-200">Size</h3>
        <div className="flex flex-wrap gap-3">
          {sizes.map((size) => (
            <Chip
              key={size}
              variant={selectedSize === size ? "solid" : "bordered"}
              color={selectedSize === size ? "primary" : "default"}
              onClick={() => setSelectedSize(size)}
              className={`transition-all duration-300 ${
                selectedSize === size ? "shadow-md shadow-primary/30" : ""
              }`}
            >
              {size}
            </Chip>
          ))}
        </div>
      </div>
      
      <div>
        <h3 className="text-lg font-semibold mb-3 text-gray-200">Quantity</h3>
        <div className="flex items-center gap-3">
          <Button 
            isIconOnly 
            variant="bordered" 
            size="sm"
            onPress={() => setQuantity(Math.max(1, quantity - 1))}
          >
            <Icon icon="lucide:minus" />
          </Button>
          <span className="w-10 text-center text-lg">{quantity}</span>
          <Button 
            isIconOnly 
            variant="bordered" 
            size="sm"
            onPress={() => setQuantity(quantity + 1)}
          >
            <Icon icon="lucide:plus" />
          </Button>
        </div>
      </div>

      <Button
        size="lg"
        color="primary"
        className="mt-2 font-semibold shadow-lg shadow-primary/20 transition-transform duration-300 hover:scale-105"
        startContent={<Icon icon="lucide:shopping-cart" className="w-5 h-5" />}
      >
        Add to Cart
      </Button>
    </div>
  );
}