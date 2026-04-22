// import { getSingleProduct } from '@/api/services/product.service';
// import AddBtn from '@/app/_components/addbtn/AddBtn';
// import ProductImages from '@/app/_components/ProductImages/ProductImages';
// import React from 'react'
// import { FaRegStar, FaStar } from 'react-icons/fa6';

// export default async function ProductDetails(props: { params: Promise<{ id: string }> }) {

//   const params = await props.params
//   const id = params.id
//   const myProduct = await getSingleProduct(id)

//   return (
//     // <>
//     //   <div className='w-[80%] mx-auto my-4 py-5 flex'>

//     //     {/* Left: صور المنتج */}
//     //     <div className='w-1/4 p-4'>
//     //       <ProductImages
//     //         imageCover={myProduct?.imageCover ?? ""}
//     //         images={myProduct?.images ?? []}
//     //       />
//     //     </div>

//     //     {/* Right: Product Info */}
//     //     <div className="w-1/4 p-4">
//     //       <h2 className='text-4xl font-bold'>{myProduct?.title}</h2>
//     //       <h3 className='my-5 font-bold'>{myProduct?.description}</h3>

//     //       <div className="price flex justify-between mx-3">
//     //         price {myProduct?.priceAfterDiscount ? (
//     //           <div>
//     //             <h3 className='text-green-700 text-lg font-bold'>{myProduct?.priceAfterDiscount} EGP</h3>
//     //             <span className='text-sm text-slate-500 line-through'>{myProduct?.price} EGP</span>
//     //           </div>
//     //         ) : (
//     //           <div className='ml-2 text-slate-900 text-lg font-bold'>{myProduct?.price} EGP</div>
//     //         )}
//     //       </div>

//     //       <div className="rate flex items-center gap-2 ml-2">
//     //         <FaStar className='text-yellow-500' />
//     //         <FaStar className='text-yellow-500' />
//     //         <FaStar className='text-yellow-500' />
//     //         <FaStar className='text-yellow-500' />
//     //         {myProduct?.ratingsAverage}
//     //         {`(${myProduct?.ratingsQuantity})`}
//     //       </div>

//     //       <AddBtn />
//     //     </div>

//     //   </div>
//     // </>






//     <>
//       <div className='w-[90%] mx-auto my-8 py-5 flex gap-10'>

//         {/* Left: صور المنتج */}
//         <div className='w-1/3'>
//           <ProductImages
//             imageCover={myProduct?.imageCover ?? ""}
//             images={myProduct?.images ?? []}
//           />
//         </div>

//         {/* Right: Product Info */}
//         <div className="flex-1 flex flex-col gap-5">

//           {/* Breadcrumb */}
//           <div className='flex gap-2 text-sm text-gray-500'>
//             <span className='text-green-600 cursor-pointer hover:underline'>{myProduct?.category?.name}</span>
//             <span>/</span>
//             <span className='text-green-600 cursor-pointer hover:underline'>{myProduct?.brand?.name}</span>
//           </div>

//           {/* Title */}
//           <h2 className='text-3xl font-bold text-gray-900'>{myProduct?.title}</h2>

//           {/* Rating */}
//           <div className="flex items-center gap-2">
//             <div className='flex items-center gap-1'>
//               <FaStar className='text-yellow-400' />
//               <FaStar className='text-yellow-400' />
//               <FaStar className='text-yellow-400' />
//               <FaStar className='text-yellow-400' />
//               <FaRegStar className='text-yellow-400' />
//             </div>
//             <span className='text-gray-700 text-sm font-medium'>{myProduct?.ratingsAverage}</span>
//             <span className='text-gray-400 text-sm'>({myProduct?.ratingsQuantity} reviews)</span>
//           </div>

//           {/* Price */}
//           <div>
//             {myProduct?.priceAfterDiscount ? (
//               <div className='flex items-center gap-3'>
//                 <h3 className='text-3xl font-bold text-gray-900'>{myProduct?.priceAfterDiscount} EGP</h3>
//                 <span className='text-lg text-slate-400 line-through'>{myProduct?.price} EGP</span>
//               </div>
//             ) : (
//               <h3 className='text-3xl font-bold text-gray-900'>{myProduct?.price} EGP</h3>
//             )}
//           </div>

//           {/* In Stock */}
//           <div className='flex items-center gap-2'>
//             <span className='w-2 h-2 rounded-full bg-green-500 inline-block'></span>
//             <span className='text-green-600 text-sm font-medium'>In Stock</span>
//           </div>

//           {/* Description */}
//           <p className='text-gray-500 text-sm leading-relaxed'>{myProduct?.description}</p>

//           {/* Divider */}
//           <hr className='border-gray-200' />

//           <AddBtn id={id} classes='  w-full   cursor-pointer rounded-[10px] bg-green-500 items-center font-bold text-lg
// ' word="Add to Card" />
// <AddBtn id={id} type="wishlist" classes='w-full cursor-pointer rounded-[10px] bg-red-500 items-center font-bold text-lg' word="Add to WishList" />

//         </div>
//       </div>
//     </>


//   )
// }



// import { getSingleProduct } from '@/api/services/product.service';
// import AddBtn from '@/app/_components/addbtn/AddBtn';
// import ProductImages from '@/app/_components/ProductImages/ProductImages';
// import React from 'react'
// import { FaRegStar, FaStar } from 'react-icons/fa6';
// import { ShoppingCart, Zap, Heart, Share2 } from 'lucide-react';
// import QuantitySelector from '@/app/_components/QuantitySelector/QuantitySelector';

// export default async function ProductDetails(props: { params: Promise<{ id: string }> }) {

//   const params = await props.params
//   const id = params.id
//   const myProduct = await getSingleProduct(id)

//   const discountPercentage = myProduct?.priceAfterDiscount
//     ? Math.round(((myProduct.price - myProduct.priceAfterDiscount) / myProduct.price) * 100)
//     : 0

//   return (
//     <div className='w-[90%] mx-auto my-8 py-5 flex gap-10'>

//       <div className='w-1/3'>
//         <ProductImages
//           imageCover={myProduct?.imageCover ?? ""}
//           images={myProduct?.images ?? []}
//         />
//       </div>

//       <div className="flex-1 flex flex-col gap-4">

//         <div className='flex gap-2 text-sm text-gray-500'>
//           <span className='text-green-600 cursor-pointer hover:underline'>{myProduct?.category?.name}</span>
//           <span>/</span>
//           <span className='text-green-600 cursor-pointer hover:underline'>{myProduct?.brand?.name}</span>
//         </div>

//         <h2 className='text-2xl font-bold text-gray-900 leading-snug'>{myProduct?.title}</h2>

//         <div className="flex items-center gap-2">
//           <div className='flex items-center gap-0.5'>
//             {[1,2,3,4,5].map((star) => (
//               star <= Math.round(myProduct?.ratingsAverage ?? 0)
//                 ? <FaStar key={star} className='text-yellow-400 text-sm' />
//                 : <FaRegStar key={star} className='text-yellow-400 text-sm' />
//             ))}
//           </div>
//           <span className='text-gray-700 text-sm font-medium'>{myProduct?.ratingsAverage}</span>
//           <span className='text-gray-400 text-sm'>({myProduct?.ratingsQuantity} reviews)</span>
//         </div>

//         <div className='flex items-center gap-3'>
//           {myProduct?.priceAfterDiscount ? (
//             <>
//               <h3 className='text-3xl font-bold text-gray-900'>{myProduct.priceAfterDiscount} EGP</h3>
//               <span className='text-lg text-slate-400 line-through'>{myProduct.price} EGP</span>
//               <span className='bg-red-100 text-red-600 text-xs font-bold px-2 py-1 rounded'>-{discountPercentage}%</span>
//             </>
//           ) : (
//             <h3 className='text-3xl font-bold text-gray-900'>{myProduct?.price} EGP</h3>
//           )}
//         </div>

//         <div className='flex items-center gap-2'>
//           <span className='w-2 h-2 rounded-full bg-green-500 inline-block'></span>
//           <span className='text-green-600 text-sm font-medium'>In Stock</span>
//         </div>

//         <p className='text-gray-500 text-sm leading-relaxed'>{myProduct?.description}</p>

//         <hr className='border-gray-200' />

//         {/* <div className='flex flex-col gap-2'>
//           <span className='text-sm font-semibold text-gray-700'>Quantity</span>
//           <div className='flex items-center gap-3'>
//             <div className='flex items-center border border-gray-300 rounded-lg overflow-hidden'>
//               <button className='px-4 py-2 text-lg text-gray-600 hover:bg-gray-100 transition-colors'>−</button>
//               <span className='px-5 py-2 text-sm font-semibold border-x border-gray-300'>1</span>
//               <button className='px-4 py-2 text-lg text-gray-600 hover:bg-gray-100 transition-colors'>+</button>
//             </div>
//             <span className='text-sm text-gray-400'>600 available</span>
//           </div>
//         </div> */}

//         {/* <div className='flex justify-between items-center bg-gray-50 rounded-lg px-4 py-3'>
//           <span className='text-sm text-gray-500 font-medium'>Total Price:</span>
//           <span className='text-xl font-bold text-green-600'>
//             {myProduct?.priceAfterDiscount ?? myProduct?.price}.00 EGP
//           </span>
//         </div> */}
// <QuantitySelector
//   id={id}
//   price={myProduct?.priceAfterDiscount ?? myProduct?.price ?? 0}
// />
//         {/* <div className='flex gap-3'>
//           <AddBtn
//             id={id}
//             type="cart"
//             classes='flex-1 cursor-pointer rounded-xl bg-[#0aad0a] hover:bg-[#089408] text-white font-semibold text-base py-3 flex items-center justify-center gap-2 transition-colors'
//             word="Add to Cart"
//           />
//           <button className='flex-1 cursor-pointer rounded-xl bg-gray-900 hover:bg-gray-700 text-white font-semibold text-base py-3 flex items-center justify-center gap-2 transition-colors'>
//             <Zap className='w-4 h-4' /> Buy Now
//           </button>
//         </div>

//         <div className='flex gap-3'>
//           <AddBtn
//             id={id}
//             type="wishlist"
//             classes='flex-1 cursor-pointer rounded-xl border border-gray-300 hover:border-gray-400 bg-white text-gray-700 font-medium text-base py-3 flex items-center justify-center gap-2 transition-colors'
//             word="Add to Wishlist"
//           />
//           <button className='px-5 py-3 rounded-xl border border-gray-300 hover:border-gray-400 bg-white text-gray-500 transition-colors'>
//             <Share2 className='w-4 h-4' />
//           </button>
//         </div> */}

//       </div>
//     </div>
//   )
// }











import { getSingleProduct, getProductsByCategory } from '@/api/services/product.service';
import ProductImages from '@/app/_components/ProductImages/ProductImages';
import QuantitySelector from '@/app/_components/QuantitySelector/QuantitySelector';
import Link from 'next/link';
import React from 'react'
import { FaRegStar, FaStar } from 'react-icons/fa6';

export default async function ProductDetails(props: { params: Promise<{ id: string }> }) {

  const params = await props.params
  const id = params.id
  const myProduct = await getSingleProduct(id)

  // ✅ جيب المنتجات المشابهة
  const relatedProducts = myProduct?.category?._id
    ? await getProductsByCategory(myProduct.category._id)
    : []

  // ✅ اشيل المنتج الحالي من القائمة
  const filteredRelated = relatedProducts?.filter((p: any) => p._id !== id).slice(0, 5) ?? []

  const discountPercentage = myProduct?.priceAfterDiscount
    ? Math.round(((myProduct.price - myProduct.priceAfterDiscount) / myProduct.price) * 100)
    : 0

  return (
    <div className='w-[90%] mx-auto'>

      {/* Product Details */}
      <div className='my-8 py-5 flex gap-10'>
        <div className='w-1/3'>
          <ProductImages
            imageCover={myProduct?.imageCover ?? ""}
            images={myProduct?.images ?? []}
          />
        </div>

        <div className="flex-1 flex flex-col gap-4">
          <div className='flex gap-2 text-sm text-gray-500'>
            <span className='text-green-600 cursor-pointer hover:underline'>{myProduct?.category?.name}</span>
            <span>/</span>
            <span className='text-green-600 cursor-pointer hover:underline'>{myProduct?.brand?.name}</span>
          </div>

          <h2 className='text-2xl font-bold text-gray-900 leading-snug'>{myProduct?.title}</h2>

          <div className="flex items-center gap-2">
            <div className='flex items-center gap-0.5'>
              {[1,2,3,4,5].map((star) => (
                star <= Math.round(myProduct?.ratingsAverage ?? 0)
                  ? <FaStar key={star} className='text-yellow-400 text-sm' />
                  : <FaRegStar key={star} className='text-yellow-400 text-sm' />
              ))}
            </div>
            <span className='text-gray-700 text-sm font-medium'>{myProduct?.ratingsAverage}</span>
            <span className='text-gray-400 text-sm'>({myProduct?.ratingsQuantity} reviews)</span>
          </div>

          <div className='flex items-center gap-3'>
            {myProduct?.priceAfterDiscount ? (
              <>
                <h3 className='text-3xl font-bold text-gray-900'>{myProduct.priceAfterDiscount} EGP</h3>
                <span className='text-lg text-slate-400 line-through'>{myProduct.price} EGP</span>
                <span className='bg-red-100 text-red-600 text-xs font-bold px-2 py-1 rounded'>-{discountPercentage}%</span>
              </>
            ) : (
              <h3 className='text-3xl font-bold text-gray-900'>{myProduct?.price} EGP</h3>
            )}
          </div>

          <div className='flex items-center gap-2'>
            <span className='w-2 h-2 rounded-full bg-green-500 inline-block'></span>
            <span className='text-green-600 text-sm font-medium'>In Stock</span>
          </div>

          <p className='text-gray-500 text-sm leading-relaxed'>{myProduct?.description}</p>

          <hr className='border-gray-200' />

          <QuantitySelector
            id={id}
            price={myProduct?.priceAfterDiscount ?? myProduct?.price ?? 0}
          />
        </div>
      </div>

      {/* ✅ You May Also Like */}
      {filteredRelated.length > 0 && (
        <div className='py-8 border-t border-gray-100'>
          <div className='flex items-center justify-between mb-6'>
            <h2 className='text-2xl font-bold text-gray-800'>
              You May Also <span className='text-green-500'>Like</span>
            </h2>
          </div>

          <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4'>
            {filteredRelated.map((product: any) => {
              const discount = product.priceAfterDiscount
                ? Math.round(((product.price - product.priceAfterDiscount) / product.price) * 100)
                : 0

              return (
                <Link
                  href={`/productdetails/${product._id}`}
                  key={product._id}
                  className='border rounded-xl p-3 hover:shadow-md transition-shadow group relative'
                >
                  {/* Discount Badge */}
                  {product.priceAfterDiscount && (
                    <span className='absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded z-10'>
                      -{discount}%
                    </span>
                  )}

                  {/* Wishlist Icon */}
                  <div className='absolute top-2 right-2 p-1.5 rounded-full bg-white border border-gray-100 opacity-0 group-hover:opacity-100 transition-opacity'>
                    <FaRegStar className='text-gray-400 text-sm' />
                  </div>

                  {/* Image */}
                  <img
                    src={product.imageCover}
                    alt={product.title}
                    className='w-full h-36 object-contain mb-3'
                  />

                  {/* Category */}
                  <p className='text-xs text-gray-400 mb-1'>{product.category?.name}</p>

                  {/* Title */}
                  <p className='text-sm font-semibold text-gray-800 line-clamp-2 mb-2'>{product.title}</p>

                  {/* Rating */}
                  <div className='flex items-center gap-1 mb-2'>
                    {[1,2,3,4,5].map((star) => (
                      star <= Math.round(product.ratingsAverage ?? 0)
                        ? <FaStar key={star} className='text-yellow-400 text-xs' />
                        : <FaRegStar key={star} className='text-yellow-400 text-xs' />
                    ))}
                    <span className='text-xs text-gray-400'>({product.ratingsQuantity})</span>
                  </div>

                  {/* Price */}
                  <div className='flex items-center justify-between'>
                    <div>
                      {product.priceAfterDiscount ? (
                        <div className='flex flex-col'>
                          <span className='text-sm font-bold text-gray-900'>{product.priceAfterDiscount} EGP</span>
                          <span className='text-xs text-gray-400 line-through'>{product.price} EGP</span>
                        </div>
                      ) : (
                        <span className='text-sm font-bold text-gray-900'>{product.price} EGP</span>
                      )}
                    </div>

                    {/* + Button */}
                    <div
                      
                      className='w-8 h-8 rounded-full bg-green-500 hover:bg-green-600 text-white flex items-center justify-center text-lg font-bold transition-colors'
                    >
                      +
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      )}

    </div>
  )
}