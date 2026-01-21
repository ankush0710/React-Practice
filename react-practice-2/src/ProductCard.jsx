import React from "react";
const ProductCard = ({ product }) => {
  console.log(product);
  return (
    <div className="w-80 bg-gray-200 rounded-xl flex flex-col shadow-lg px-4 py-3">
      <div className="w-full h-64 bg-gray-200 rounded-lg overflow-hidden flex items-center justify-center">
        <img
          className="w-full h-full object-cover"
          src={product.imgLink}
          alt={product.model}
        />
      </div>
      <div className="pt-8">
        <h1 className="text-2xl text-black font-semibold text-center">
          Product Details
        </h1>
        <ul className="text-xl pt-2">
          <li>Brand:{product.brand}</li>
          <li>Model: {product.model}</li>
          <li>Storage: {product.storage}</li>
          <li>RAM: {product.ram}</li>
          <li>Color: {product.color}</li>
          <li>Price: {product.price}</li>
        </ul>
      </div>
    </div>
  );
};

export default ProductCard;

// ProductCards.jsx
// //Create a product card in UI by using clas bases component
// const ProductCard = ({product}) => {
//     return(
//         <div className='w-100 h-130 bg-gray-300 rounded-xl size-40 d-flex flex-col shadow-lg px-2 py-2'>
//                 <div className='w-full h-50'><img src={product.imgLink} alt="product-1" /></div>
//                 <div className='pt-18'><h1 className='text-2xl text-black font-semibold text-center'>Product Details</h1>
//                     <ul className='text-xl pt-2'>
//                         <li>Brand:{product.brand}</li>
//                         <li>Model: {product.brand}</li>
//                         <li>Storage: {product.storage}</li>
//                         <li>RAM: {product.ram}</li>
//                         <li>Color: {product.color}</li>
//                         <li>Price: {product.price}</li>
//                     </ul>
//                 </div>
//             </div>
//     )
// }

// export default ProductCard;
