export default async function Home() {
  const API = process.env.BACKEND_URL;
  const response = await fetch(`${API}/products`);
  const products = await response.json();
  console.log(products);
  return (
        <div>
            <h1>Products</h1>
            <div className="grid grid-cols-3 gap-4 p-20 container mx-auto">
              {products.map((product: any) => (
                  <div className="border p-4" key={product.id}>
                      <h2>{product.name}</h2>
                      <p>{product.price}</p>
                      <p>{product.description}</p>
                      <img src={product.imageURL} alt={product.name} />
                  </div>
              ))}
            </div>
        </div>
    );
}
