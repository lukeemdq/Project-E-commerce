import type { Product } from "../../types/product";
import { Link } from "react-router-dom";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const formatPrice = (price: number) => price.toFixed(2).replace(".", ",");

  return (
    
    <div className="bg-gray-200 p-4 flex flex-col items-center justify-between rounded-2xl shadow hover:scale-105">
      
      <img
        className="max-h-32 w-full object-contain"
        src={product.image}
        alt={product.title}
      />
      <div className="text-balance ">
        <h2 className="font-bold  text-center">{product.title}</h2>
        <div className=" text-center ">
          <p className="text-green-900 font-bold">
            R${formatPrice(product.price)}
          </p>
          <span className="block font-medium mb-2">
            {product.rating.rate} / 5 ⭐{" "}
          </span>
          <Link to={`/products/${product.id}`} className="">
          <button className="border rounded-full px-4 py-2 transition-transform hover:scale-105 hover:cursor-pointer self-end">Comprar</button>
          </Link>
        </div>
      </div>
    </div>
    
  );
};

export default ProductCard;
