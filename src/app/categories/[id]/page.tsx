import { getProductsByCategory } from '@/api/services/product.service';
import { redirect } from 'next/navigation'; 
import React from 'react'

export default async function CategoryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const products = await getProductsByCategory(id);

  if (!products || products.length === 0) redirect('/notFoundProducts'); 

  return (
    <div className="w-[98%] ms-6 my-8">
      <h1 className="text-3xl font-bold mb-6">Products</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {products?.map((product: any) => (
          <div key={product._id} className="border rounded-lg shadow hover:shadow-2xl transition-all p-4">
            <img src={product.imageCover} alt={product.title} className="w-full h-48 object-cover rounded-md" />
            <h2 className="mt-2 font-semibold text-sm">{product.title}</h2>
            <p className="text-[#009966] font-bold mt-1">{product.price} EGP</p>
          </div>
        ))}
      </div>
    </div>
  )
}