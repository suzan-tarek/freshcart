import { getAllBrands } from '@/api/services/product.service';
import Link from 'next/link'; 
import React from 'react'

export default async function BrandsPage() {
  const brands = await getAllBrands();

  return (
    <div className="w-[98%] ms-6 my-8">

      <div className="flex gap-2 items-center mb-6">
        <div className='border-s-4 rounded border-[#009966] w-2 h-10'></div>
        <h1 className='text-4xl font-bold'>
          All <span className='text-[#009966]'>Brands</span>
        </h1>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {brands?.map((brand: any) => (
          <Link href={`/brands/${brand._id}`} key={brand._id}>
            <div className="border rounded-lg shadow hover:shadow-2xl transition-all p-4 flex flex-col items-center gap-3 cursor-pointer">
              <img
                src={brand.image}
                alt={brand.name}
                className="w-24 h-24 object-contain rounded-lg"
              />
              <h2 className="font-semibold text-sm text-center">{brand.name}</h2>
            </div>
          </Link>
        ))}
      </div>

    </div>
  )
}