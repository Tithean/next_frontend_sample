import { columns, Product } from "./columns";
import { DataTable } from "./data-table";

async function getData(): Promise<Product[]> {
  // Fetch data from your API here.
  const response = await fetch(`${process.env.DUMMY_BASE_URL}/products`);
  const productData = await response.json();

  return productData.products;
}

export default async function DemoPage() {
  const data = await getData();

  return (
    <div className="container mx-auto py-10">
      <DataTable columns={columns} data={data} />
    </div>
  );
}
