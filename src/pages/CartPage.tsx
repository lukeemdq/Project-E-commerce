import React from "react";
import { useCartStore } from "../store/cart-store";
import { Link, useNavigate } from "react-router-dom";
import type { CartItem } from "../types/cart"; 

const CartPage: React.FC = () => {
  const navigate = useNavigate();

  
  const items = useCartStore((state) => state.items);
  const subTotal = useCartStore((state) => state.getSubTotal());
  const totalItems = useCartStore((state) => state.getTotalItems());
  const removeItem = useCartStore((state) => state.removeItem);
  const updateQuantity = useCartStore((state) => state.updateQuantity);

  
  const formatPrice = (price: number) => price.toFixed(2).replace(".", ",");

  
  const handleCheckout = () => {
    navigate("/checkout");
    
  };

  
  if (items.length === 0) {
    return (
      <div className="flex flex-1 items-center justify-center min-h-[70vh]">
        <div className="max-w-3xl mx-auto p-8 text-center rounded-lg ">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Seu Carrinho está Vazio
          </h2>
          <p className="text-gray-600 mb-6">
            Parece que você ainda não adicionou produtos.
          </p>
          <Link
            to="/"
            className="bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700 transition font-semibold hover:cursor-pointer"
          >
            Voltar às Compras
          </Link>
        </div>
      </div>
    );
  }

  
  const CartItemRow: React.FC<{ item: CartItem }> = ({ item }) => {
    const { product, quantity } = item;

    
    const itemTotal = product.price * quantity;

    return (
      <div className="flex items-center justify-between border-b border-gray-400 py-4">
        
        <div className="flex items-center gap-4 flex-[3] min-w-0">
          <Link to={`/products/${product.id}`} className="flex-shrink-0">
            <img
              src={product.image}
              alt={product.title}
              className="w-16 h-16 object-contain rounded bg-white "
            />
          </Link>

          <div className="min-w-0">
            <Link
              to={`/products/${product.id}`}
              className="block text-base font-semibold text-gray-800 hover:text-purple-600 transition truncate"
            >
              {product.title}
            </Link>
            <p className="text-sm text-gray-500 truncate">{product.category}</p>
          </div>
        </div>

        
        <div className="flex items-center justify-center gap-2 flex-[1]">
          <button
            onClick={() => updateQuantity(product.id, quantity - 1)}
            className="bg-gray-200 text-gray-700 w-8 h-8 rounded-full hover:bg-gray-300 transition"
            aria-label="Diminuir quantidade"
          >
            -
          </button>
          <span className="font-medium w-8 text-center">{quantity}</span>
          <button
            onClick={() => updateQuantity(product.id, quantity + 1)}
            className="bg-gray-200 text-gray-700 w-8 h-8 rounded-full hover:bg-gray-300 transition"
            aria-label="Aumentar quantidade"
          >
            +
          </button>
        </div>

        
        <div className="flex flex-col items-end text-right flex-[1]">
          <p className="text-lg font-bold text-purple-600">
            R$ {formatPrice(itemTotal)}
          </p>
          <button
            onClick={() => removeItem(product.id)}
            className="text-sm text-red-500 hover:text-red-700 mt-1 transition hover:cursor-pointer"
          >
            Remover
          </button>
        </div>
      </div>
    );
  };

  
  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8">
      <h1 className="text-4xl font-extrabold text-gray-900 mb-8 border-b pb-4">
        Seu Carrinho de Compras
      </h1>

      <div className="flex flex-col lg:flex-row gap-8 ">
        
        <div className="lg:w-3/4 bg-white p-6 shadow-lg rounded-lg">
          {items.map((item) => (
            <CartItemRow key={item.product.id} item={item} />
          ))}
        </div>

        {/* Resumo da Compra (20% da largura em telas grandes) */}
        <div className="lg:w-1/4 bg-gray-50 p-6 shadow-lg rounded-lg sticky top-4 self-start max-sm:self-center">
          <h3 className="text-xl font-bold mb-4 border-b pb-3">Resumo</h3>

          <div className="flex justify-between mb-2">
            <span className="text-gray-600">
              Subtotal ({totalItems} itens):
            </span>
            <span className="font-semibold">R$ {formatPrice(subTotal)}</span>
          </div>

          <div className="flex justify-between mb-4 border-t pt-2 mt-4">
            <span className="text-xl font-bold">Total:</span>
            <span className="text-xl font-bold text-purple-700">
              R$ {formatPrice(subTotal)}
            </span>
          </div>

          <button
            onClick={handleCheckout}
            className="w-full bg-purple-600 text-white py-3 rounded-lg text-lg font-semibold hover:bg-purple-700 transition hover:cursor-pointer"
          >
            Finalizar Compra
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
