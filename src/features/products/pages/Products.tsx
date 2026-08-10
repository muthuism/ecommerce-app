import { useEffect, useMemo, useState } from "react";
import ProductDetailsModal from "@/features/products/pages/ProductDetailsModal";
import { PRODUCTS_PER_PAGE } from "../../../constants/app.constant.ts";
import type { Product } from "@/features/products/model/product.types";

import ProductCard from "@/features/products/pages/ProductCard";
import { addToWishlist } from "@/features/wishlist/store/wishlistSlice";
import toast from "react-hot-toast";
import { useProducts } from "@features/products/hooks/useProducts";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { cartService } from "@features/cart/service/cartService";
const Products = () => {
  const dispatch = useAppDispatch();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const { data, isLoading, isError } = useProducts();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState("default");
  const [maxPrice, setMaxPrice] = useState(100000);
  const [debouncedSearch, setDebouncedSearch] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm]);
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch, selectedCategory, sortBy, maxPrice]);
  const categories = useMemo(() => {
    if (!data) {
      return [];
    }

    return [...new Set(data.map((product) => product.category))];
  }, [data]);
  const filteredProducts = useMemo(() => {
    if (!data) {
      return [];
    }

    let products = [...data];

    // Search
    products = products.filter((product) =>
      product.title.toLowerCase().includes(debouncedSearch.toLowerCase()),
    );

    // Category
    if (selectedCategory !== "all") {
      products = products.filter(
        (product) => product.category === selectedCategory,
      );
    }

    // Price
    products = products.filter((product) => product.price <= maxPrice);

    // Sort
    switch (sortBy) {
      case "priceLow":
        products.sort((a, b) => a.price - b.price);
        break;

      case "priceHigh":
        products.sort((a, b) => b.price - a.price);
        break;

      case "name":
        products.sort((a, b) => a.title.localeCompare(b.title));
        break;

      default:
        break;
    }
    return products;
  }, [data, debouncedSearch, selectedCategory, sortBy, maxPrice]);
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * PRODUCTS_PER_PAGE;

    const end = start + PRODUCTS_PER_PAGE;

    return filteredProducts.slice(start, end);
  }, [filteredProducts, currentPage]);
  const totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE);

  const wishlistItems = useAppSelector((state) => state.wishlist.items);

  const handleWishlist = (product: Product) => {
    const exists = wishlistItems.some((item) => item.id === product.id);

    if (exists) {
      toast.error("Already In Wishlist");
      return;
    }

    dispatch(addToWishlist(product));

    toast.success("Added To Wishlist");
  };
  if (isLoading) {
    return <h1>Loading...</h1>;
  }

  if (isError) {
    return <h1>Error Loading Products</h1>;
  }

  return (
    <div className="container-wrapper py-10">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="page-title">Explore Products</h1>

        <p className="text-secondary mt-2">
          Discover premium products curated for you.
        </p>
      </div>

      {/* Toolbar */}
      <div className="toolbar">
        <input
          type="text"
          placeholder="🔍 Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="input flex-1"
        />

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="select"
        >
          <option value="all">All Categories</option>

          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="select"
        >
          <option value="default">Sort By</option>

          <option value="priceLow">Price Low → High</option>

          <option value="priceHigh">Price High → Low</option>

          <option value="name">A → Z</option>
        </select>

        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => {
            setSearchTerm("");
            setDebouncedSearch("");
            setSelectedCategory("all");
            setSortBy("default");
            setMaxPrice(100000);
            setCurrentPage(1);
          }}
        >
          Reset
        </button>
      </div>

      {/* Price Filter */}
      <div className="filter-card">
        <div className="mb-4 flex items-center justify-between">
          <span className="font-medium">Max Price</span>

          <span className="price">₹{maxPrice.toLocaleString()}</span>
        </div>

        <input
          type="range"
          min="0"
          max="100000"
          step="1000"
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full"
        />

        <div className="mt-4">
          <span
            className="
          inline-flex
          rounded-full
          bg-blue-100
          px-4
          py-2
          text-sm
          font-semibold
          text-blue-700
          "
          >
            {filteredProducts.length} Products Found
          </span>
        </div>
      </div>

      {/* Products */}
      {paginatedProducts.length === 0 ? (
        <div className="card text-center">
          <h2>No Products Found</h2>

          <p className="text-secondary">Try changing your filters.</p>
        </div>
      ) : (
        <div className="product-grid">
          {paginatedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={setSelectedProduct}
              onAddToCart={(product) =>
                cartService.addProductsToCart(dispatch, product)
              }
              onAddToWishlist={handleWishlist}
            />
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-10 flex justify-center gap-3">
          {Array.from({ length: totalPages }, (_, index) => (
            <button
              key={index}
              type="button"
              className={`btn ${
                currentPage === index + 1 ? "btn-primary" : "btn-secondary"
              }`}
              onClick={() => setCurrentPage(index + 1)}
            >
              {index + 1}
            </button>
          ))}
        </div>
      )}

      {selectedProduct && (
        <ProductDetailsModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </div>
  );
};

export default Products;
