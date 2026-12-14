import ProductList, { ListNeedoh } from '../components/ProductList';
import { ListNew } from '../components/ProductList';
import { ListSoda } from '../components/ProductList';
function Products() {
  return (
    <div>
      <div className="pt-8">
        <ProductList
        title="Our Products" 
        subtitle="Choose the perfect squishy" />
      </div>
      <ListNew/>
      <ListSoda/>
      <ListNeedoh/>
    </div>
  );
}

export default Products;