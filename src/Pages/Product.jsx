import React, { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import { useParams } from "react-router-dom";

import Breadcrum from "../components/Breadcrums/Breadcrum";
import ProductDisplay from "../components/productDisplay/ProductDisplay";
import DescriptionBox from "../components/DescriptionBox/DescriptionBox";
import RelatedProducts from "../components/RelatedProducts/RelatedProducts";

const Product = () => {
  const { products, isLoadingProducts } = useContext(ShopContext);
  const { productId } = useParams();

  // Find product by MongoDB _id
  const product = products.find((p) => p._id === productId);

  // Loading state
  if (isLoadingProducts || !products.length) {
    return (
      <div className="product-loading">
        <p>Loading product...</p>
      </div>
    );
  }

  // If product not found
  if (!product) {
    return (
      <div className="product-not-found">
        <h2>Product Not Found</h2>
        <p>The product you are looking for does not exist.</p>
      </div>
    );
  }

  return (
    <div>
      <Breadcrum product={product} />
      <ProductDisplay product={product} />
      <DescriptionBox />
      <RelatedProducts category={product.category} />
    </div>
  );
};

export default Product;
