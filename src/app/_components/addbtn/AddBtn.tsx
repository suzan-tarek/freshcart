// "use client"
// import { addToCard } from '@/actions/cart.actions';
// import { Button } from '@/components/ui/button'
// import { Toast } from '@base-ui/react';
// import React, { useContext } from 'react'
// import { string } from 'zod'
// import { toast } from 'sonner';
// import { CartContext } from '@/context/CartContext';



// export default function AddBtn({  classes,
//   word,
//   id,
//   type,
// }: {
//   classes: string
//   word: string
//   id: string
//   type: "cart" | "wishlist"
// }) {



//   const { numberOfCartItems, setnumberOfCartItems } = useContext(CartContext)
//   async function AddProduct() {
//     try {
//       const res = await addToCard(id);
//       console.log(res);
//       if (res.status === "success") {
//         toast.success(res.message, { position: "top-center", duration: 2000 })

//         setnumberOfCartItems(numberOfCartItems + 1)
//       } else { toast.error(res.message, { position: "top-center", duration: 2000 }) }
//     }
//     catch (err) {
//       console.log(err);
//     }
//   }

// async function AddProductW() {
//   try {
//     let res;

//     if (type === "cart") {
//       res = await addToCard(id);
//     }

//     if (type === "wishlist") {
//       res = await fetch("https://ecommerce.routemisr.com/api/v1/wishlist", {
//         method: "POST",
//         body: JSON.stringify({ productId: id }),
//       }).then(r => r.json());
//     }

//     console.log(res);

//     if (res.status === "success") {
//       toast.success(res.message, {
//         position: "top-center",
//         duration: 2000,
//       });

//       if (type === "cart") {
//         setnumberOfCartItems(numberOfCartItems + 1);
//       }
//     } else {
//       toast.error(res.message, {
//         position: "top-center",
//         duration: 2000,
//       });
//     }
//   } catch (err) {
//   }
// }

//   return (
//     <>

//       <Button onClick={(e) => {
//         e.preventDefault(),
//         AddProduct()
//       }} className={classes}>{word}</Button>

//     </>)
// }


"use client"
import { addToCard } from '@/actions/cart.actions';
import { addToWishlist } from '@/actions/wishlist.actions';
import { Button } from '@/components/ui/button'
import React, { useContext } from 'react'
import { toast } from 'sonner';
import { CartContext } from '@/context/CartContext';
import { WishlistContext } from '@/context/WishlistContext';

export default function AddBtn({
  classes,
  word,
  id,
  type = "cart",
}: {
  classes: string
  word: string
  id: string
  type?: "cart" | "wishlist"
}) {
  const { numberOfCartItems, setnumberOfCartItems } = useContext(CartContext)
  const { wishlistIds, setWishlistIds } = useContext(WishlistContext)

  async function handleClick() {
    try {
      if (type === "cart") {
        const res = await addToCard(id)
        if (res.status === "success") {
          toast.success(res.message, { position: "top-center", duration: 2000 })
          setnumberOfCartItems(numberOfCartItems + 1)
        } else {
          toast.error(res.message, { position: "top-center", duration: 2000 })
        }

      } else if (type === "wishlist") {
        const res = await addToWishlist(id) // ✅ بيبعت الـ token صح
        if (res.status === "success") {
          toast.success(res.message, { position: "top-center", duration: 2000 })
          setWishlistIds([...wishlistIds, id]) // ✅ بيحدث الـ context
        } else {
          toast.error(res.message, { position: "top-center", duration: 2000 })
        }
      }
    } catch (err) {
    }
  }

  return (
    <Button
      onClick={(e) => {
        e.preventDefault()
        handleClick()
      }}
      className={classes}
    >
      {word}
    </Button>
  )
}