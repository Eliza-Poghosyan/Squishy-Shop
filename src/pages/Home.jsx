import Hero from '../components/Hero'
import ProductList from '../components/ProductList'
import { ListNew } from '../components/ProductList'

function Home({ addToCart }) {
  return (
    <>
      <Hero />
      <ListNew />
    </>
  );
}
export default Home;