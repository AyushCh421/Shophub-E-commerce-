// frontend/src/pages/Home.jsx
import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import Pagination from '../components/Pagination';
import { Filter, X } from 'lucide-react';
import api, { getRecommendations } from '../services/api';
import Loader from "../components/Loader";
import toast from "react-hot-toast";


const Home = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [recommendedProducts, setRecommendedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [productLoadFailed, setProductLoadFailed] = useState(false);
  const [loadingRecommendations, setLoadingRecommendations] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    total: 0
  });

  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    category: searchParams.get('category') || '',
    sort: searchParams.get('sort') || '',
    page: searchParams.get('page') || '1',
    minPrice: '',
    maxPrice: ''
  });

  useEffect(() => {
    fetchProducts();
  }, [searchParams]);

  useEffect(() => {
    fetchRecommendations();
  }, []);

  // =========================
  // Fetch Products
  // =========================
  const fetchProducts = async () => {
    try {
      setLoading(true);
      setProductLoadFailed(false);
      const params = new URLSearchParams();

      if (filters.search) params.append('search', filters.search);
      if (filters.category) params.append('category', filters.category);
      if (filters.sort) params.append('sort', filters.sort);

      params.append('page', filters.page);
      params.append('limit', '12');

      const { data } = await api.get(`/products?${params.toString()}`);
      let filteredProducts = data.products;

      // Client-side price filter
      if (filters.minPrice) {
        filteredProducts = filteredProducts.filter(
          p => p.price >= parseFloat(filters.minPrice)
        );
      }

      if (filters.maxPrice) {
        filteredProducts = filteredProducts.filter(
          p => p.price <= parseFloat(filters.maxPrice)
        );
      }

      setProducts(filteredProducts);
      setPagination({
        currentPage: Number(data.currentPage) || 1,
        totalPages: data.totalPages || 1,
        total: data.total || 0
      });
    } catch (error) {
      setProductLoadFailed(true);
      console.error('Failed to fetch products:', error);
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // Fetch Recommendations
  // =========================
  const fetchRecommendations = async () => {
    try {
      setLoadingRecommendations(true);
      const data = await getRecommendations();
      setRecommendedProducts(data.recommendations || []);
    } catch (error) {
      console.error('Failed to fetch recommendations:', error);
    } finally {
      setLoadingRecommendations(false);
    }
  };

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value, page: '1' };
    setFilters(newFilters);

    const params = new URLSearchParams();
    Object.keys(newFilters).forEach(k => {
      if (newFilters[k] && k !== 'minPrice' && k !== 'maxPrice') {
        params.set(k, newFilters[k]);
      }
    });

    setSearchParams(params);
  };

  const handlePageChange = (page) => {
    const newFilters = { ...filters, page: page.toString() };
    setFilters(newFilters);

    const params = new URLSearchParams();
    Object.keys(newFilters).forEach(k => {
      if (newFilters[k] && k !== 'minPrice' && k !== 'maxPrice') {
        params.set(k, newFilters[k]);
      }
    });

    setSearchParams(params);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      category: '',
      sort: '',
      page: '1',
      minPrice: '',
      maxPrice: ''
    });
    setSearchParams({});
  };

  const categories = [
    'Electronics',
    'Accessories',
    'Clothing',
    'Books',
    'Home & Garden',
    'Sports'
  ];

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen transition-colors">
      {/* Hero Section */}
<div className="relative overflow-hidden bg-gradient-to-r from-primary-600 via-indigo-600 to-secondary-500 text-white py-16">
  
  {/* Animated gradient overlay */}
  <div className="absolute inset-0 bg-[length:400%_400%] animate-gradient opacity-30"></div>

  <div className="relative max-w-7xl mx-auto px-4 flex items-center gap-6 animate-fade-in">
    
    {/* Logo */}
    <img
      src="/images/logo.png"
      alt="ShopHub"
      className="h-16 w-16 rounded-full animate-float shadow-lg"
    />

    {/* Text */}
    <div>
      <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight drop-shadow-lg">
        Welcome to <span className="text-yellow-300">ShopHub</span>
      </h1>

      <p className="mt-2 text-lg md:text-xl text-white/90 font-medium">
        Discover amazing products at great prices
      </p>
    </div>
  </div>
</div>


      <div className="max-w-7xl mx-auto px-4 py-8 flex gap-6">
        {/* Filters */}
        <aside className={`${showFilters ? 'block' : 'hidden'} lg:block w-64`}>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
            <h2 className="text-xl font-bold mb-4">Filters</h2>

            {/* Category */}
            <div className="mb-6">
              <h3 className="font-semibold mb-2">Category</h3>
              {categories.map(cat => (
                <label key={cat} className="flex items-center gap-2 mb-1">
                  <input
                    type="radio"
                    checked={filters.category === cat}
                    onChange={() => handleFilterChange('category', cat)}
                  />
                  {cat}
                </label>
              ))}
            </div>

            {/* Price */}
            <div className="mb-4">
              <input
                type="number"
                placeholder="Min Price"
                value={filters.minPrice}
                onChange={e => setFilters({ ...filters, minPrice: e.target.value })}
                className="w-full mb-2 p-2 border rounded"
              />
              <input
                type="number"
                placeholder="Max Price"
                value={filters.maxPrice}
                onChange={e => setFilters({ ...filters, maxPrice: e.target.value })}
                className="w-full p-2 border rounded"
              />
              <button
                onClick={fetchProducts}
                className="w-full mt-2 bg-primary-600 text-white py-2 rounded"
              >
                Apply
              </button>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1">
          {loading ? (
             <Loader />
          ) : productLoadFailed ? (
            <div>
              <p role="alert">Products are temporarily unavailable.</p>
              <button
                type="button"
                onClick={fetchProducts}
                className="mt-2 px-4 py-2 rounded bg-primary-600 text-white"
              >
                Try again
              </button>
            </div>
          ) : products.length === 0 ? (
            <p>No products found</p>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {products.map(product => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>

              <Pagination
                currentPage={pagination.currentPage}
                totalPages={pagination.totalPages}
                onPageChange={handlePageChange}
              />
            </>
          )}

          {/* ===============================
              Recommended for You
          =============================== */}
          {recommendedProducts.length > 0 && (
            <div className="mt-16">
              <h2 className="text-2xl font-bold mb-6">
                Recommended for You
              </h2>

              {loadingRecommendations ? (
                <p>Loading recommendations...</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {recommendedProducts.map(product => (
                    <ProductCard key={product._id} product={product} />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
