import { useState } from 'react';
import ProductList from '../components/ProductList';

function Products() {
  const [activeTag, setActiveTag] = useState('all');

  const categories = ['all', 'new', 'soda', 'needoh'];

  return (
    <div>
      <div className="flex flex-wrap justify-center pt-8 gap-3 px-4 pb-4">
        {categories.map((category) => {
          const isActive = activeTag === category;

          return (
            <button
              key={category}
              onClick={() => setActiveTag(category)}
              className={`block rounded-lg px-4 py-2 transition-colors ${
                isActive
                  ? "bg-rose-400 font-semibold text-white"
                  : "text-teal-950 hover:bg-rose-200 hover:text-teal-950"
              }`}
            >
              {category.toUpperCase()}
            </button>
          );
        })}
      </div>

      <div className="pt-8">
        <ProductList
          title="Our Products"
          subtitle="Choose the perfect squishy"
          tag={activeTag === 'all' ? undefined : activeTag}
        />
      </div>
    </div>
  );
}

export default Products;
