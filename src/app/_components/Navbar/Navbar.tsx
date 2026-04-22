// // "use client"
// // import { CiUser } from "react-icons/ci";

// // import { FaCartShopping } from "react-icons/fa6";

// // import { FaRegHeart } from "react-icons/fa";

// // import * as React from "react"
// // import Link from "next/link"
// // import {
// //   NavigationMenu,
// //   NavigationMenuContent,
// //   NavigationMenuItem,
// //   NavigationMenuLink,
// //   NavigationMenuList,
// //   NavigationMenuTrigger,
// //   navigationMenuTriggerStyle,
// // } from "@/components/ui/navigation-menu"
// // import {
// //   CircleAlertIcon,
// //   CircleCheckIcon,
// //   CircleDashedIcon,
// // } from "lucide-react"
// // import { Button } from "@/components/ui/button";

// // const components: { title: string; href: string; description: string }[] = [
// //   {
// //     title: "Alert Dialog",
// //     href: "/docs/primitives/alert-dialog",
// //     description:
// //       "A modal dialog that interrupts the user with important content and expects a response.",
// //   },
// //   {
// //     title: "Hover Card",
// //     href: "/docs/primitives/hover-card",
// //     description:
// //       "For sighted users to preview content available behind a link.",
// //   },
// //   {
// //     title: "Progress",
// //     href: "/docs/primitives/progress",
// //     description:
// //       "Displays an indicator showing the completion progress of a task, typically displayed as a progress bar.",
// //   },
// //   {
// //     title: "Scroll-area",
// //     href: "/docs/primitives/scroll-area",
// //     description: "Visually or semantically separates content.",
// //   },
// //   {
// //     title: "Tabs",
// //     href: "/docs/primitives/tabs",
// //     description:
// //       "A set of layered sections of content—known as tab panels—that are displayed one at a time.",
// //   },
// //   {
// //     title: "Tooltip",
// //     href: "/docs/primitives/tooltip",
// //     description:
// //       "A popup that displays information related to an element when the element receives keyboard focus or the mouse hovers over it.",
// //   },
// // ]

// // export default function Navbar() {
// //   return (
// //     <NavigationMenu className=" sticky top-0 max-w-full md:px-20 bg-white border-b-2 border-slate-100  shadow-sm  z-10 py-3">
// //       <NavigationMenuList className="flex justify-between ">

// // <Link href={`/`}><h5 className=" text-3xl font-bold ">fresh cart logo</h5>
// // </Link>
// //         {/* <NavigationMenuItem>
// //           <NavigationMenuTrigger>Getting started</NavigationMenuTrigger>
// //           <NavigationMenuContent>
// //             <ul className="w-96">
// //               <ListItem href="/docs" title="Introduction">
// //                 Re-usable components built with Tailwind CSS.
// //               </ListItem>
// //               <ListItem href="/docs/installation" title="Installation">
// //                 How to install dependencies and structure your app.
// //               </ListItem>
// //               <ListItem href="/docs/primitives/typography" title="Typography">
// //                 Styles for headings, paragraphs, lists...etc
// //               </ListItem>
// //             </ul>
// //           </NavigationMenuContent>
// //         </NavigationMenuItem> */}



// //         <NavigationMenuItem className="  flex md:hidden ">
// //           <NavigationMenuTrigger>Components</NavigationMenuTrigger>
// //           <NavigationMenuContent>
// //             <ul className="grid w-[400px] gap-2 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
// //               {components.map((component) => (
// //                 <ListItem
// //                   key={component.title}
// //                   title={component.title}
// //                   href={component.href}
// //                 >
// //                   {component.description}
// //                 </ListItem>
// //               ))}
// //             </ul>
// //           </NavigationMenuContent>
// //         </NavigationMenuItem>



// //    <div className="gap-4 hidden md:flex  ">
// // <NavigationMenuList className=" flex  max-w-fit! gap-6  ">
// //   <NavigationMenuItem>
// // <Link href="/"className=" hover:text-[#15803D]">Home</Link>
// //         </NavigationMenuItem>
// //   <NavigationMenuItem>
// // <Link href="/shop" className=" hover:text-[#15803D]" >Shop</Link>
// //         </NavigationMenuItem>
// //   <NavigationMenuItem>
// // <Link href="/categories" className=" hover:text-[#15803D]">Categories</Link>
// //         </NavigationMenuItem>
// //   <NavigationMenuItem>
// // <Link href="/brands" className=" hover:text-[#15803D]">Brands</Link>
// //         </NavigationMenuItem>
 
// // </NavigationMenuList>
        





// // <NavigationMenuList className="hidden md:flex   max-w-fit! gap-6  ">
// //   <NavigationMenuItem>
// // <Link href="/wishlist" className=" hover:text-[#15803D]"><FaRegHeart />
// // </Link>
// //         </NavigationMenuItem>



// //  <NavigationMenuItem>
// // <Link href="/cart" className=" hover:text-[#15803D]"><FaCartShopping />

// // </Link>
// //         </NavigationMenuItem>




// // <Button className="rounded-full bg-[#15803D] px-[20px] py-[10px] text-white "> <CiUser />
// //  Sign in</Button>
// // </NavigationMenuList>
// //         </div>



// //       </NavigationMenuList>


      
// //     </NavigationMenu>
// //   )
// // }

// // function ListItem({
// //   title,
// //   children,
// //   href,
// //   ...props
// // }: React.ComponentPropsWithoutRef<"li"> & { href: string }) {
// //   return (
// //     <li {...props}>
// //       <NavigationMenuLink render={<Link href={href}><div className="flex flex-col gap-1 text-sm">
// //           <div className="leading-none font-medium">{title}</div>
// //           <div className="line-clamp-2 text-muted-foreground">{children}</div>
// //         </div></Link>} />
// //     </li>
// //   )
// // }








// "use client"
// import { CiUser } from "react-icons/ci";
// import { FaCartShopping } from "react-icons/fa6";
// import { FaRegHeart } from "react-icons/fa";
// import  React,{useContext} from "react"
// import Link from "next/link"
// import {
//   NavigationMenu,
//   NavigationMenuContent,
//   NavigationMenuItem,
//   NavigationMenuLink,
//   NavigationMenuList,
//   NavigationMenuTrigger,
//   navigationMenuTriggerStyle,
// } from "@/components/ui/navigation-menu"
// import {
//   CircleAlertIcon,
//   CircleCheckIcon,
//   CircleDashedIcon,
// } from "lucide-react"
// import { Button } from "@/components/ui/button";
// import { signOut, useSession } from "next-auth/react";
// import { redirect } from "next/dist/server/api-utils";
// import { CartContext } from "@/context/CartContext";
// import { BsList } from "react-icons/bs";
// const navLinks = [
//   { name: "Home", href: "/" },
//   { name: "Shop", href: "/shop" },
//   { name: "Categories", href: "/categories" },
//   { name: "Brands", href: "/brands" },
//   { name: "Wishlist", href: "/wishlist" },
//   { name: "Cart", href: "/cart" },
// ];

// export default function Navbar() {





// function CategoriesDropdown() {
//   const [categories, setCategories] = React.useState([]);

//   React.useEffect(() => {
//     fetch("https://ecommerce.routemisr.com/api/v1/categories")
//       .then((res) => res.json())
//       .then((data) => setCategories(data.data));
//   }, []);

//   return (
//     <ul className="grid w-[300px] gap-1 p-3 md:w-[400px] md:grid-cols-2">
//       {categories.map((cat: any) => (
//         <li key={cat._id}>
//           <NavigationMenuLink
//             render={
//               <Link href={`/categories/${cat._id}`}>
//                 <div className="flex items-center gap-2 p-2 rounded-md hover:bg-green-50 hover:text-green-700 text-sm transition-colors">
//                   <div className="w-2 h-2 rounded-full bg-green-500" />
//                   {cat.name}
//                 </div>
//               </Link>
//             }
//           />
//         </li>
//       ))}
//     </ul>
//   );
// }











// const {data :mySessionData, status} = useSession();
// const {numberOfCartItems,setnumberOfCartItems} =useContext(CartContext);

// function mySignOut(){
//   signOut({redirect: true,callbackUrl:"/login"})
// }
//   return (
//     <NavigationMenu className="sticky top-0 w-full max-w-full px-6 md:px-10 bg-white border-b border-slate-100 shadow-sm z-10 py-3">
//       <NavigationMenuList className="flex justify-between items-center w-full">

//         <Link href={`/`}>
//           <div className="flex items-center gap-2 font-bold text-xl text-gray-800">
//             <div className="w-8 h-8 bg-green-600 rounded flex items-center justify-center">
//               <FaCartShopping className="text-white text-sm" />
//             </div>
//             <span>FreshCart</span>
//           </div>
//         </Link>

//         <div className="hidden md:flex flex-1 max-w-sm mx-6">
//           <input
//             type="text"
//             placeholder="Search for products, brands and more..."
//             className="w-full border border-gray-200 rounded-l-full px-4 py-2 text-sm focus:outline-none focus:border-green-500"
//           />
//           <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-r-full transition-colors">
//             <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
//             </svg>
//           </button>
//         </div>

//         <NavigationMenuItem className="flex md:hidden  z-[100] ">
//           <NavigationMenuTrigger className=" bg-green-400  flex justify-center items-center size-10 rounded-full  text-9xl "><BsList />
// </NavigationMenuTrigger>
//           <NavigationMenuContent>
//             <ul className="grid w-[400px] gap-2 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
//             {navLinks.map((item) => (
//   <li key={item.name}>
//     <NavigationMenuLink
//       render={
//         <Link href={item.href}>
//           <div className="px-3 py-2 text-sm rounded-md hover:bg-green-50 hover:text-green-700 transition-colors cursor-pointer">
//             {item.name}
//           </div>
//         </Link>
//       }
//     />
//   </li>
// ))}
//             </ul>
//           </NavigationMenuContent>
//         </NavigationMenuItem>

//         <div className="gap-6 hidden md:flex items-center">

//           <NavigationMenuList className="flex max-w-fit! gap-6 items-center">
//             <NavigationMenuItem>
//               <Link href="/" className="text-sm font-medium text-gray-700 hover:text-green-600 transition-colors">Home</Link>
//             </NavigationMenuItem>
//             <NavigationMenuItem>
//               <Link href="/shop" className="text-sm font-medium text-gray-700 hover:text-green-600 transition-colors">Shop</Link>
//             </NavigationMenuItem>
//       <NavigationMenuItem>
//   <NavigationMenuTrigger className="text-sm font-medium text-gray-700 hover:text-green-600 transition-colors bg-transparent">
//     Categories
//   </NavigationMenuTrigger>
//   <NavigationMenuContent>
//     <ul className="w-[200px] p-2">
//       {[
//         { name: "All Categories", href: "/categories" },
//         { name: "Electronics", href: "/categories/6439d2d167d9aa4ca970649f" },
//         { name: "Women's Fashion", href: "/categories/6439d58a0049ad0b52b9003f" },
//         { name: "Men's Fashion", href: "/categories/6439d5b90049ad0b52b90048" },
// { name: "Beauty & Health", href: "/notFoundProducts" },
//       ].map((item) => (
//         <li key={item.name}>
//           <NavigationMenuLink
//             render={
//               <Link href={item.href}>
//                 <div className="px-3 py-2 text-sm rounded-md hover:bg-green-50 hover:text-green-700 transition-colors cursor-pointer">
//                   {item.name}
//                 </div>
//               </Link>
//             }
//           />
//         </li>
//       ))}
//     </ul>
//   </NavigationMenuContent>
// </NavigationMenuItem>
//             <NavigationMenuItem>
//               <Link href="/brands" className="text-sm font-medium text-gray-700 hover:text-green-600 transition-colors">Brands</Link>
//             </NavigationMenuItem>
//           </NavigationMenuList>

//           <div className="flex items-center gap-2">
//             <div className="w-9 h-9 rounded-full bg-green-50 border border-green-200 flex items-center justify-center">
//               <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"/>
//               </svg>
//             </div>
//             <div className="leading-tight">
//               <div className="text-xs text-gray-400">Support</div>
//               <div className="text-xs font-medium text-gray-700">24/7 Help</div>
//             </div>
//           </div>

//           <NavigationMenuList className="flex max-w-fit! gap-4 items-center">
//             <NavigationMenuItem>
//               <Link href="/wishlist" className="text-gray-500 hover:text-red-500 transition-colors">
//                 <FaRegHeart className="text-xl" />
//               </Link>
//             </NavigationMenuItem>
//             <NavigationMenuItem>
//               <Link href="/cart" className="text-gray-500 hover:text-green-600 transition-colors relative">
               
               
//                 <FaCartShopping className="text-xl" />
//                {numberOfCartItems !==0 && (<div className="  bg-green-500 size-5 rounded-full absolute top-[-15px]  end-[-15px] flex justify-center items-center text-white  ">
//                   {numberOfCartItems}
//                 </div>) }
//               </Link>
//             </NavigationMenuItem>
//             {status==="unauthenticated"?
//            ( <Link href="login" className="rounded-full bg-green-600 hover:bg-green-700 px-5 py-2 text-white text-sm font-medium flex items-center gap-2 transition-colors">
//               <CiUser className="text-base "  />
//               Sign In
//             </Link>):(<Link onClick={mySignOut} href="/signin" className="rounded-full bg-green-600 hover:bg-green-700 px-5 py-2 text-white text-sm font-medium flex items-center gap-2 transition-colors">
//               <CiUser className="text-base" />
// Logout            </Link>)}
            
//           </NavigationMenuList>

//         </div>

//       </NavigationMenuList>
//     </NavigationMenu>
//   )
// }

// function ListItem({
//   title,
//   children,
//   href,
//   ...props
// }: React.ComponentPropsWithoutRef<"li"> & { href: string }) {
//   return (
//     <li {...props}>
//       <NavigationMenuLink render={<Link href={href}><div className="flex flex-col gap-1 text-sm">
//           <div className="leading-none font-medium">{title}</div>
//           <div className="line-clamp-2 text-muted-foreground">{children}</div>
//         </div></Link>} />
//     </li>
//   )
// }
"use client"

import React, { useContext } from "react"
import Link from "next/link"
import { CiUser } from "react-icons/ci"
import { FaRegHeart } from "react-icons/fa"
import { FaCartShopping } from "react-icons/fa6"
import { BsList } from "react-icons/bs"
import { useSession, signOut } from "next-auth/react"
import { CartContext } from "@/context/CartContext"
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
} from "@/components/ui/navigation-menu"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

export default function Navbar() {
  const { data: session, status } = useSession()
  const { numberOfCartItems } = useContext(CartContext)

  function mySignOut() {
    signOut({ redirect: true, callbackUrl: "/login" })
  }

  return (
    <nav className="sticky top-0 z-50 bg-white border-b shadow-sm px-6 md:px-10 py-3">
      <div className="flex items-center justify-between">

        <Link href="/">
          <div className="flex items-center gap-2 font-bold text-xl text-gray-800">
            <FaCartShopping className="text-green-600" />
            <span>FreshCart</span>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-6">

          <div className="flex items-center border border-gray-200 rounded-full overflow-hidden">
            <input
              type="text"
              placeholder="Search products..."
              className="px-4 py-2 text-sm focus:outline-none w-56"
            />
            <button className="bg-green-600 hover:bg-green-700 px-4 py-4 text-white transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>

          <Link href="/" className="text-sm font-medium text-gray-700 hover:text-green-600 transition-colors">Home</Link>
          <Link href="/shop" className="text-sm font-medium text-gray-700 hover:text-green-600 transition-colors">Shop</Link>

          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger className="text-sm font-medium text-gray-700 hover:text-green-600 bg-transparent p-0">
                  Categories
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="w-[200px] p-2">
                    {[
                      { name: "All Categories", href: "/categories" },
                      { name: "Electronics", href: "/categories/6439d2d167d9aa4ca970649f" },
                      { name: "Women's Fashion", href: "/categories/6439d58a0049ad0b52b9003f" },
                      { name: "Men's Fashion", href: "/categories/6439d5b90049ad0b52b90048" },
                      { name: "Beauty & Health", href: "/categories/beauty" },
                    ].map((item) => (
                      <li key={item.name}>
                        <NavigationMenuLink
                          render={
                            <Link href={item.href}>
                              <div className="px-3 py-2 text-sm rounded-md hover:bg-green-50 hover:text-green-700 transition-colors cursor-pointer">
                                {item.name}
                              </div>
                            </Link>
                          }
                        />
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          <Link href="/brands" className="text-sm font-medium text-gray-700 hover:text-green-600 transition-colors">Brands</Link>

          <Link href="/wishlist" className="text-gray-500 hover:text-red-500 transition-colors">
            <FaRegHeart className="text-xl" />
          </Link>

          <Link href="/cart" className="relative text-gray-500 hover:text-green-600 transition-colors">
            <FaCartShopping className="text-xl" />
            {numberOfCartItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-green-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {numberOfCartItems}
              </span>
            )}
          </Link>

          {status === "unauthenticated" ? (
            <Link
              href="/login"
              className="bg-green-600 hover:bg-green-700 text-white text-sm font-medium px-5 py-2 rounded-full flex items-center gap-2 transition-colors"
            >
              <CiUser className="text-base" />
              Sign In
            </Link>
          ) : (
            <button
              onClick={mySignOut}
              className="bg-green-600 hover:bg-green-700 text-white text-sm font-medium px-5 py-2 rounded-full flex items-center gap-2 transition-colors"
            >
              <CiUser className="text-base" />
              Logout
            </button>
          )}
        </div>

        <Sheet>
          <SheetTrigger className="md:hidden bg-green-500 text-white size-10 rounded-full flex items-center justify-center">
            <BsList className="text-xl" />
          </SheetTrigger>

          <SheetContent side="right" className="w-[300px] p-0 flex flex-col">

            <div className="flex items-center px-5 py-4 border-b">
              <div className="flex items-center gap-2 font-bold text-xl text-gray-800">
                <FaCartShopping className="text-green-600" />
                <span>FreshCart</span>
              </div>
            </div>

            <div className="px-5 py-4 border-b">
              <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                <input
                  type="text"
                  placeholder="Search products..."
                  className="flex-1 px-4 py-2 text-sm focus:outline-none"
                />
                <button className="bg-green-600 px-3 py-3 text-white">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="flex flex-col px-2 py-2 border-b">
              {[
                { name: "Home", href: "/" },
                { name: "Shop", href: "/shop" },
                { name: "Categories", href: "/categories" },
                { name: "Brands", href: "/brands" },
              ].map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="px-4 py-3 text-gray-700 text-sm font-medium rounded-lg hover:bg-green-50 hover:text-green-700 transition-colors"
                >
                  {item.name}
                </Link>
              ))}
            </div>

            <div className="flex flex-col px-2 py-2 border-b">
              <Link
                href="/wishlist"
                className="flex items-center gap-3 px-4 py-3 text-gray-700 text-sm font-medium rounded-lg hover:bg-red-50 hover:text-red-500 transition-colors"
              >
                <FaRegHeart className="text-red-400 text-base" />
                Wishlist
              </Link>
              <Link
                href="/cart"
                className="flex items-center gap-3 px-4 py-3 text-gray-700 text-sm font-medium rounded-lg hover:bg-green-50 hover:text-green-700 transition-colors"
              >
                <FaCartShopping className="text-green-600 text-base" />
                Cart
                {numberOfCartItems > 0 && (
                  <span className="ml-auto bg-green-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                    {numberOfCartItems}
                  </span>
                )}
              </Link>
            </div>

            <div className="px-5 py-4 flex gap-3">
              {status === "unauthenticated" ? (
                <>
                  <Link
                    href="/login"
                    className="flex-1 bg-green-600 hover:bg-green-700 text-white text-sm font-medium py-2 rounded-full text-center transition-colors"
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/register"
                    className="flex-1 border border-green-600 text-green-600 hover:bg-green-50 text-sm font-medium py-2 rounded-full text-center transition-colors"
                  >
                    Sign Up
                  </Link>
                </>
              ) : status === "authenticated" ? (
                <div className="flex flex-col gap-3 w-full">
                  <div className="flex items-center gap-3 px-1">
                    <div className="w-9 h-9 rounded-full bg-green-100 flex items-center justify-center">
                      <CiUser className="text-green-700 text-xl" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-gray-800">
                        {session?.user?.name ?? "User"}
                      </div>
                      <div className="text-xs text-gray-400">
                        {session?.user?.email ?? ""}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={mySignOut}
                    className="w-full bg-red-500 hover:bg-red-600 text-white text-sm font-medium py-2 rounded-full transition-colors"
                  >
                    Logout
                  </button>
                </div>
              ) : null}
            </div>

            <div className="mt-auto px-5 py-4 border-t">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-green-50 border border-green-200 flex items-center justify-center">
                  <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                      d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
                <div className="leading-tight">
                  <div className="text-sm font-medium text-gray-800">Need Help?</div>
                  <Link href="/support" className="text-xs text-green-600 hover:underline">
                    Contact Support
                  </Link>
                </div>
              </div>
            </div>

          </SheetContent>
        </Sheet>

      </div>
    </nav>
  )
}