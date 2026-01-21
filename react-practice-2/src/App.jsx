import logo from './logo.svg';
import './App.css';
import ProductDetails from './ProductDetails';

function App() {
  return (
    <>
      <h1 className='text-5xl text-black bg-[#9F8383] py-4 text-center font-semibold'>Product Details</h1>
      {
       <ProductDetails />
      }
    </>
  );
}

export default App;


// App.jsx
// import ProductDetails from './ProductDetails';

// function App() {
//   return (
//     <>
//      <ProductDetails />
//     </>
//   );
// }

// export default App;
