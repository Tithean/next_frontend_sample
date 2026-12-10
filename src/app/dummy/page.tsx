import Products from "@/components/dummy";
import { Suspense } from "react";

const getProducts = () =>
    fetch("https://dummyjson.com/products")
    .then((data) => data.json()) // convert from json to object
    .then((blogs) => blogs.products) // return js object from then above
    .catch((error) => console.log(error)) // catch error

    
export default function Page() {
  // Don't await the data fetching function
  const products = getProducts();

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Products products={products} />
    </Suspense>
  );
}
