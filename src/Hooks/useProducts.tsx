import { useQuery } from '@tanstack/react-query';
import api from '../api/ReqApi'; 
import type { Product } from '../types/product';


const fetchAllProducts = async (): Promise<Product[]> => {
    const response = await api.get<Product[]>('/products')
    
    return response.data
}


const useProducts = () => {
    return useQuery<Product[], Error>({
        queryKey: ['products'],
        queryFn: fetchAllProducts,
        staleTime: 1000 * 60 * 5,
    })
}

const fetchProductsById = async (productId : number): Promise<Product> => {
    
    const response = await api.get<Product>(`/products/${productId}`)
    
    return response.data
}


const useProductsDetail = (productId : number) => {
    return useQuery<Product, Error>({
        queryKey: ['products', productId],
        queryFn: () => fetchProductsById(productId),
        enabled: !!productId,
        staleTime: 1000 * 60 * 5,
    })
}




export {useProducts, useProductsDetail}