import { useAuthStore } from '../store/useAuthStore';
import { useCartStore } from '../store/cart-store';
import { useNavigate } from 'react-router-dom';

const CheckoutPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { items, getSubTotal, clearCart } = useCartStore();
  
  const subTotal = getSubTotal();

  const handlePlaceOrder = async () => {
    if (items.length === 0) {
      alert('Seu carrinho está vazio!');
      navigate('/carrinho');
      return;
    }

    // SIMULAÇÃO: Aqui você faria o POST para a API com os dados do pedido.
    console.log(`Pedido finalizado para o usuário: ${user?.username}`);
    console.log('Itens do Pedido:', items);
    
    // Limpa o carrinho e redireciona para uma página de sucesso
    clearCart();
    alert('Pedido realizado com sucesso! (Simulação)');
    navigate('/'); // Redireciona para a home
  };

  return (
    <div className="max-w-4xl mx-auto p-8 bg-white shadow-xl rounded-lg">
      <h2 className="text-3xl font-bold mb-6 border-b pb-4">Finalizar Compra</h2>
      
      <p className="mb-4 text-lg">
        Bem-vindo(a) ao Checkout, <span className="font-semibold text-purple-600">{user?.username}</span>!
      </p>

      {/* Resumo do Carrinho (Simplificado) */}
      {items.length > 0 ? (
        <>
          <h3 className="text-xl font-semibold mb-3">Resumo do Pedido ({items.length} itens)</h3>
          {/* Implementação do Card de Resumo aqui... */}
          
          <div className="mt-6 pt-4 border-t border-gray-300 flex justify-between items-center">
            <span className="text-2xl font-bold">Total:</span>
            <span className="text-2xl font-bold text-green-600">
              R$ {subTotal.toFixed(2).replace('.', ',')}
            </span>
          </div>

          <button 
            onClick={handlePlaceOrder}
            className="mt-8 w-full bg-green-600 text-white py-3 rounded-lg text-xl font-semibold hover:bg-green-700 transition"
          >
            Confirmar e Pagar
          </button>
        </>
      ) : (
        <div className="text-center p-10 bg-gray-50 rounded-lg">
          Seu carrinho está vazio. Adicione produtos para continuar!
        </div>
      )}
    </div>
  );
};

export default CheckoutPage;