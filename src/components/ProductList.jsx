function ProductList(){
    const products = [
        {
            id: 1,
            name: "Headphones",
            price: 4500,
            img: "/images/headphones.jpg"
        },
        {
            id: 2,
            name: "Smart Watch",
            price: 8500,
            img: "/images/watch.jpg"
        },
        {
            id: 3,
            name: "Backpack",
            price: 3500,
            img: "/images/backpack.jpg"
        }
    ];

    return(
        <diV id = "products" className = "container my-4">
            <h2 className="text-center">Our Produts</h2>

            <div className="row"> 
                {products.map(product =>(
                    <div className="col-md-4 mb-3" key={product.id}>

                        <div className="card h-100">
                            <img src={product.img} 
                            className="card-img-top"
                            alt={product.name}
                            style={{
                                height : "200px",
                                objectFit : "contain"
                            }}/>

                            <div className="card-body">
                                <h4>{product.name}</h4>
                                <p>Rs.{product.price}</p>
                                <button className="btn btn-primary">
                                    Buy Now
                                </button>
                            </div>

                        </div>
                    </div>
                ))}
                
            </div>

        </diV>
    )
}

export default ProductList;

