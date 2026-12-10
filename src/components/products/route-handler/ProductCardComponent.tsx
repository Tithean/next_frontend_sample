'use client'

import { Price, PriceValue } from "@/components/products/price";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import Link from "next/link";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Image from "next/image";
import { use, useEffect, useState } from "react";

interface ProductPrice {
  regular: number;
  sale?: number;
  currency: string;
}

interface Product {
  id?: number;
  title: string;
  images: string[];
  description: string;
  price: ProductPrice;
}

type ProductCardProps = Product;

const ProductCardComponentRouteHandler = () => {

  const[productList, setProductList] = useState<Product[]>([])
  // fetch data from route handler
  useEffect(()=>{
    async function fetchData(){
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/products`);
  
      const data = await response.json();
      setProductList(data.products)
    }

    fetchData();
  }, [])

  return (
    <section>
      <div className="container">
        <div className="grid place-items-center gap-6 md:grid-cols-2 xl:grid-cols-3">
          {productList.map((item, index) => (
            <Link key={`product-list-card`} href={`/product/${item.id}`}>
              <ProductCard key={`product-list-1-card-${index}`} {...item} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

const ProductCard = ({
  title,
  description,
  images,
  price,
}: ProductCardProps) => {
  const { regular, sale, currency } = price;

  return (
    <div className="block h-full w-full max-w-md transition-opacity hover:opacity-80">
      <Card className="h-full overflow-hidden p-0">
        <CardHeader className="relative block p-0">
          <AspectRatio ratio={1.268115942} className="overflow-hidden">
            <Image
              width={500}
              height={500}
              src={images[0]}
              alt={title}
              className="block size-full object-cover object-center"
            />
          </AspectRatio>
        </CardHeader>
        <CardContent className="flex h-full flex-col gap-4 pb-6">
          <CardTitle className="text-xl font-semibold">{title}</CardTitle>
          <CardDescription className="font-medium text-muted-foreground">
            {description}
          </CardDescription>
          <div className="mt-auto">
            <Price onSale={sale != null} className="text-lg font-semibold">
              <PriceValue price={sale} currency={currency} variant="sale" />
              <PriceValue
                price={regular}
                currency={currency}
                variant="regular"
              />
            </Price>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export { ProductCardComponentRouteHandler };
