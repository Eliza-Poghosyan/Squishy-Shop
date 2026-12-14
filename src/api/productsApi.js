import { products } from "../data/products";


function fetchProducts(){
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(products)
        }, 200)
    })
}
export default fetchProducts;