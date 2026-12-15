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
      <div className="px-4 md:px-25">
        <h2 className="text-2xl font-extrabold sm:text-3xl md:text-2xl">{title}</h2>
        <p className="text-xl md:text-2xl font-bold">{subtitle}</p>
      </div>
      <div className="my-5 grid grid-cols-1 gap-4 px-4 pb-8 pt-8 sm:grid-cols-2 md:mx-25 md:grid-cols-3 md:gap-3 md:px-0 lg:grid-cols-5 lg:gap-2">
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
