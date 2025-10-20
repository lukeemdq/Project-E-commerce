import logoMarca from "../../assets/images/logo/logo.svg";
import carrinho from "../../assets/images/icons/bag.svg";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useCartStore } from "../../store/cart-store";
import CheckoutPage from "../../pages/CheckoutPage";

const Header = () => {
  const totalItems = useCartStore((state) => state.getTotalItems());
  const navigate = useNavigate()

  return (
    <>
      <header className="max-sm:flex-col flex items-center justify-between px-4 lg:px-8 py-3 shadow-sm">
        {/* Logo */}
        <div className="flex items-center">
          <Link to='/'><img
            src={logoMarca}
            alt="Logo da marca de roupa"
            className="h-10 md:h-10 w-auto"
          /></Link>
          
        </div>

        {/* Navegação */}
        <nav className="max-sm:flex-col flex items-center gap-6 ">
          {/* Menu principal */}
          <ul className=" max-sm:flex-col flex gap-4 lg:gap-8 text-sm text-gray-700 font-medium text-center">
            <li className="hover:text-purple-600 cursor-pointer">Geral</li>
            <li className="hover:text-purple-600 cursor-pointer"><Link to='/login'>Login</Link></li>
            <li className="hover:text-purple-600 cursor-pointer"><Link to='/sobre'>Sobre</Link></li>
          </ul>

          {/* Ícones / carrinho */}
          <ul className="flex items-center gap-4">
            <li>
              <button className="relative hover:cursor-pointer transition-transform hover:scale-105 " 
              onClick={() => navigate('/carrinho')}>
                <img
                  src={carrinho}
                  alt="Carrinho de compras"
                  className="h-5 w-auto"
                />
                
                 <span className="absolute -top-2 -right-3 bg-purple-600 hover:bg-purple-700 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">{totalItems}</span> 
              </button>
            </li>
          </ul>
        </nav>
      </header>
    </>
  );
};

export { Header };
