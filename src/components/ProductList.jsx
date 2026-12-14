import { useState, useEffect} from 'react';
import ProductCard from './ProductCard';
import fetchProducts from '../api/productsApi';

function ProductList({ tag, title, subtitle }) {
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    async function loadProducts() {
      try {
        setIsLoading(true);
        setIsError(false);

        const productsData = await fetchProducts();
        setItems(productsData.data);  
      } catch {
        setIsError(true);
      } finally {
        setIsLoading(false);
      }
    }
    loadProducts();
  }, []);

  if (isLoading) 
    return <p>Loading...</p>;
  if (isError) 
  return<p>Something went wrong.</p>;
  

  const visible = tag ? items.filter((p) => p.tag?.includes(tag)) : items;

  return (
    <section>
      <div className="pl-25 pr-25">
        <h2 className="text-4xl md:text-2xl font-extrabold">{title}</h2>
        <p className="text-xl md:text-2xl font-bold">{subtitle}</p>
      </div>
      <div className="grid grid-cols-5 gap-2 pb-8 pt-8 my-5 mx-25">
        {visible.map((item) => (
          <ProductCard 
          key={item.id}
          product={item}/>
        ))}
      </div>
    </section>
  );
}

export function ListNew() {
  return (
    <ProductList
      tag="new"
      title="NEW!"
      subtitle="Perfect Squishies For You"
    />
  );
}
export function ListSoda() {
  return (
    <ProductList
      tag="soda"
      title="Soda Squishies!"
      subtitle="Refreshing, Colorful and Squishy"
    />
  );
}
export function ListNeedoh() {
  return (
    <ProductList
      tag="needoh"
      title="Needoh IceCube Squishies!"
      subtitle="Cold, Colorful and Squishy"
    />
  );
}
export default ProductList;