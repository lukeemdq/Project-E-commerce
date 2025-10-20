import { useState } from 'react';
import ProductCard from '../components/CardProducts/CardProducts';
import { useProducts } from '../Hooks/useProducts';

const Home = () => {  
    const { data: products, isLoading, isError, error } = useProducts();
    const PAGE_SIZE = 5; 
    const [showItem, setShowItem] = useState(PAGE_SIZE); 
    
    const totalProducts = products ? products.length : 0;
    
    const isMoreToShow = showItem < totalProducts;
    
    const isLessToShow = showItem > PAGE_SIZE; 
    
    // Funções de manipulação
    const handleShowMore = () => {
        
        setShowItem(prev => Math.min(prev + PAGE_SIZE, totalProducts));
    };

    const handleShowLess = () => {
        
        setShowItem(prev => Math.max(prev - PAGE_SIZE, PAGE_SIZE));
    };


    
    if(isLoading) {
        return <p className='text-center text-3xl p-10'>Carregando os produtos da loja...</p>
    }

    if(isError) {
        
        const errorMessage = error?.message || "Ocorreu um erro desconhecido.";
        return (
            <div className='text-center p-10'>
                <h2 className='text-xl font-bold text-red-600'>Erro ao carregar produtos.</h2>
                <p>{errorMessage}</p>
            </div>
        )
    }
    
    
    if(totalProducts === 0) {
        return <p className='text-center text-3xl p-10'>Nenhum produto encontrado.</p>
    }

    return (
        <>
        <section 
            id='produtos' 
            className='grid md:grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-4 p-8'
        >
            
            {products.slice(0, showItem).map(product => (
                <ProductCard key={product.id} product={product} />
            ))}
            
            {/* 💡 CONTROLES DE PAGINAÇÃO: Usamos um div para agrupar e controlar o layout dos botões */}
            {(isMoreToShow || isLessToShow) && (
                <div className="flex justify-center gap-4 py-4 col-span-full">
                    
                    {/* Botão MOSTRAR MENOS */}
                    {isLessToShow && (
                        <button 
                            onClick={handleShowLess}
                            className='bg-gray-200 p-4 flex h-16 w-48 items-center justify-center rounded-lg shadow text-lg font-semibold hover:cursor-pointer transition-transform hover:scale-105'
                        >
                            Mostrar Menos
                        </button>
                    )}

                    {/* Botão MOSTRAR MAIS */}
                    {isMoreToShow && (
                        <button 
                            onClick={handleShowMore}
                            className='bg-gray-200 text-black p-4 flex h-16 w-48 items-center justify-center rounded-lg shadow text-lg font-semibold hover:cursor-pointer transition-transform hover:scale-105'
                        >
                            Mostre Mais 
                        </button>
                    )}
                </div>
            )}
        </section>
        </>
    ) 
}

export {Home}