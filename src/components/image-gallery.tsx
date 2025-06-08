import React from "react";
import { Image, Card } from "@heroui/react";
import { Icon } from "@iconify/react";

interface ImageGalleryProps {
  images: string[];
}

export function ImageGallery({ images }: ImageGalleryProps) {
  const [selectedImage, setSelectedImage] = React.useState(images[0]);
  const [rotation, setRotation] = React.useState({ x: 0, y: 0 });
  
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Calculate rotation based on mouse position
    const rotateY = ((x / rect.width) - 0.5) * 20; // -10 to 10 degrees
    const rotateX = ((y / rect.height) - 0.5) * -20; // 10 to -10 degrees
    
    setRotation({ x: rotateX, y: rotateY });
  };
  
  const handleMouseLeave = () => {
    // Reset rotation when mouse leaves
    setRotation({ x: 0, y: 0 });
  };

  return (
    <div className="flex flex-col gap-6">
      <Card 
        className="w-full aspect-square rounded-xl overflow-hidden shadow-2xl border border-white/10 bg-black/40 backdrop-blur-sm"
        style={{
          perspective: '1000px',
          transformStyle: 'preserve-3d',
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div 
          className="w-full h-full transition-transform duration-200 ease-out"
          style={{
            transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
            transformStyle: 'preserve-3d',
          }}
        >
          <Image
            src={selectedImage}
            alt="Product image"
            className="w-full h-full object-contain transform scale-90 transition-transform duration-500 hover:scale-100"
            style={{
              transform: `translateZ(20px)`,
            }}
          />
          
          {/* Reflection effect */}
          <div 
            className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent opacity-50"
            style={{
              transform: `translateZ(10px)`,
            }}
          />
          
          {/* Spotlight effect on the product */}
          <div 
            className="absolute inset-0 bg-radial-gradient pointer-events-none"
            style={{
              background: `radial-gradient(circle at ${50 + rotation.y * 2}% ${50 + rotation.x * 2}%, rgba(255,255,255,0.2) 0%, rgba(0,0,0,0) 60%)`,
              transform: `translateZ(30px)`,
            }}
          />
        </div>
      </Card>
      
      <div className="flex gap-3 overflow-x-auto py-2 px-1">
        {images.map((image, index) => (
          <button
            key={index}
            onClick={() => setSelectedImage(image)}
            className={`relative w-20 h-20 rounded-lg overflow-hidden transition-all duration-300 ${
              selectedImage === image 
                ? "border-2 border-primary scale-110 shadow-lg shadow-primary/30" 
                : "border border-white/10 opacity-70 hover:opacity-100"
            }`}
          >
            <Image
              src={image}
              alt={`Product thumbnail ${index + 1}`}
              className="w-full h-full object-cover"
            />
            {selectedImage === image && (
              <div className="absolute inset-0 bg-primary/10 pointer-events-none" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}