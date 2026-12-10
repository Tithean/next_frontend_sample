"use client";

import { use } from "react";
import Image from "next/image";

export default function Products({
  products,
}: {
  products: Promise<
    {
      id: string;
      title: string;
      description: string;
      category: string;
      price: number;
      images: string[];
      thumbnail: string;
    }[]
  >;
}) {
  const allPosts = use(products);

  return (
    <div>
      <ul className="grid grid-cols-4 gap-4 mx-4">
        {allPosts.map((products) => (
          <div
            key={products.id}
            className="border border-gray-500 flex flex-col items-center justify-center"
          >
            <Image
              src={products.images[0]}
              alt="images"
              width={200}
              height={200}
            />
            <li key={products.id}>{products.title}</li>
            <li key={products.id}>{products.category}</li>
            <li className="">{products.description}</li>
            <li>${products.price}</li>
          </div>
        ))}
      </ul>
    </div>
  );
}