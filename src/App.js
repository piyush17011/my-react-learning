
import './App.css';
import ProductCard from './components/ProductCard';

function App() {

  const products = [
  { _id: '1', name: 'Nike Air Max', price: 8999, category: 'Running' },
  { _id: '2', name: 'Jordan 1 Retro', price: 12999, category: 'Basketball' },
  { _id: '3', name: 'Yeezy 350', price: 18999, category: 'Lifestyle' },
];

  return (
    <>
    <h1>Hi,my name is {process.env.REACT_APP_MY_NAME}</h1>
  {products.map(p=>(
    <ProductCard
      key={p._id}
      name={p.name}
      category={p.category}
      price={p.price} 
    />
  ))}
    </>
  );
}

export default App;
