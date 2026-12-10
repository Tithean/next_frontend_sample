import { ProductDetailComponent } from "@/components/products/ProductDetailComponent";

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const getSingleProduct = (slug: string) =>
    fetch(`https://dummyjson.com/products/${slug}`)
      .then((data) => data.json()) // convert from json to object
      .then((blogs) => blogs) // return js object from then above
      .catch((error) => console.log(error)); // catch error
    const singleProduct = getSingleProduct(slug);

  return (
    <div>
      <ProductDetailComponent posts={singleProduct} />
    </div>
  );
}
