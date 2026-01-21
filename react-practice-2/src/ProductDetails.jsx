import React, {Component} from 'react';
import ProductCard from "./ProductCard";

class ProductDetails extends Component{
    state = [
    {
        id: 1,
        brand: "Apple",
        model: "iPhone 14",
        price: 69999,
        imgLink: "https://rukminim2.flixcart.com/image/480/640/xif0q/mobile/3/5/l/-original-imaghx9qmgqsk9s4.jpeg?q=90",
        storage: "128GB",
        ram: "6GB",
        color: "Blue",
        battery: "3279mAh",
        camera: "12MP",
        rating: 4.6,
        inStock: true
    },
    {
        id: 2,
        brand: "OnePlus",
        model: "OnePlus 11",
        price: 56999,
        imgLink: "https://m.media-amazon.com/images/I/61amb0CfMGL.jpg",
        storage: "256GB",
        ram: "16GB",
        color: "Titan Black",
        battery: "5000mAh",
        camera: "50MP",
        rating: 4.4,
        inStock: false
    },
    {
        id: 3,
        brand: "Xiaomi",
        model: "Redmi Note 12 Pro",
        price: 24999,
        imgLink: "https://m.media-amazon.com/images/I/51ZCk7jqdTL.jpg",
        storage: "128GB",
        ram: "8GB",
        color: "Glacier Blue",
        battery: "5000mAh",
        camera: "108MP",
        rating: 4.3,
        inStock: true
    }
  ]

  render(){
    return(
        <div className='flex flex-row flex-wrap justify-center gap-6 p-6'>
          {
            this.state.map((products) => {
              return <ProductCard key={products.id} product={products}/>
            })
          }
        </div>
    )
  }
}

export default ProductDetails