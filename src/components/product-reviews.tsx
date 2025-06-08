import React from "react";
import { Card, CardBody, Avatar } from "@heroui/react";
import { Icon } from "@iconify/react";
import type { Review } from "../types/product";

interface ProductReviewsProps {
  reviews: Review[];
}

export function ProductReviews({ reviews }: ProductReviewsProps) {
  return (
    <div className="flex flex-col gap-6">
      <h3 className="text-xl font-semibold text-gray-200">Customer Reviews</h3>
      {reviews.map((review) => (
        <Card key={review.id} className="border border-white/10 bg-black/40 backdrop-blur-sm">
          <CardBody>
            <div className="flex items-start gap-4">
              <Avatar
                name={review.author}
                className="flex-shrink-0 border border-white/10"
              />
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-gray-200">{review.author}</span>
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Icon
                        key={i}
                        icon="lucide:star"
                        className={`w-4 h-4 ${i < review.rating ? "text-yellow-400" : "text-gray-600"}`}
                      />
                    ))}
                  </div>
                </div>
                <p className="mt-2 text-gray-400">{review.comment}</p>
                <p className="mt-2 text-small text-gray-500">{review.date}</p>
              </div>
            </div>
          </CardBody>
        </Card>
      ))}
    </div>
  );
}