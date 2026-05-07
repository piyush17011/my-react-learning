

const ProductCard = ({name,price,category}) =>{

    return <>
        <div style={{ backgroundColor: 'red' }}>
        <h2>Name : {name}</h2>    
        <p>Price : {price.toLocaleString('en-IN')}</p>
        <p>Category : {category}</p>
        {price>10000 && <span> Premium hai ye</span>}
        </div>
    </>


}

export default ProductCard;