import { useParams } from "react-router-dom";
import { useProductsDetail } from "../Hooks/useProducts";
import { useCartStore } from "../store/cart-store";
import { useState } from "react";

const ProductDetails = () => {
  const { id } = useParams();
  const productId = Number(id);
  const { data: product, isLoading, isError } = useProductsDetail(productId);
  const addItem = useCartStore((state) => state.addItem);
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    if(product) {
        addItem(product,quantity)
    }
  }

  if (isLoading) {
    return (
      <div className="text-center p-8">Carregando detalhes do produto...</div>
    ); 
  }

  if (isError || !product) {
    return (
      <div className="text-center text-red-600 p-8">
        Produto não encontrado ou erro ao carregar.
      </div>
    );
  }
  return (
    <div className="p-8 rounded-lg  max-w-4xl mx-auto">
      <div className="flex flex-col md:flex-row gap-8">
        
        <div className="md:w-1/2 flex items-center justify-center p-4">
          <img
            src={product.image}
            alt={product.title}
            className="max-h-96 object-contain"
          />
        </div>

        
        <div className="md:w-1/2 space-y-6">
          <p className="text-sm text-gray-500 uppercase">{product.category}</p>
          <h1 className="text-4xl font-extrabold text-gray-900">
            {product.title}
          </h1>

          <div className="text-3xl font-bold text-purple-700">
            R$ {product.price.toFixed(2).replace(".", ",")}
          </div>
          <p className="text-2xl text-green-600">
            {product.rating.rate} / 5 ⭐
          </p>

          <p className="text-gray-700 leading-relaxed">{product.description}</p>

          <div className="flex items-center space-x-4">
              <label htmlFor="quantity" className="text-gray-700 font-semibold">Quantidade:</label>
              <input
                id="quantity"
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value, 10))}
                className="w-20 p-2 border border-gray-300 rounded text-center"
              />
          </div>
          <button
            className="w-full bg-purple-600 text-white py-3 rounded-lg text-lg font-semibold hover:bg-purple-700 transition-transform hover:scale-105 hover:cursor-pointer"
            onClick={handleAddToCart}
          >
            Adicionar ao Carrinho
          </button>
        </div>
      </div>
    </div>
  );
};

export { ProductDetails };
