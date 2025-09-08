"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Search, Filter, Grid, List, Heart, ShoppingCart, Star, ChevronDown, X } from "lucide-react";
import { useCart } from "@/contexts/cart-context";

interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  reviews: number;
  badge?: string;
  category: string;
  brand: string;
  inStock: boolean;
}

interface FilterState {
  categories: string[];
  brands: string[];
  priceRange: [number, number];
  rating: number;
  inStock: boolean;
  sortBy: string;
}

export default function ProductsPage() {
  const { addItem } = useCart();
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(12);
  
  const [filters, setFilters] = useState<FilterState>({
    categories: [],
    brands: [],
    priceRange: [0, 10000],
    rating: 0,
    inStock: false,
    sortBy: "relevance"
  });

  // Mock data - in real app, this would come from API
  const mockProducts: Product[] = [
    {
      id: "1",
      name: "Smartphone Premium 128GB",
      price: 2999.99,
      originalPrice: 3499.99,
      image: "/api/placeholder/300/300",
      rating: 4.5,
      reviews: 128,
      badge: "Mais Vendido",
      category: "Eletrônicos",
      brand: "TechPro",
      inStock: true
    },
    {
      id: "2",
      name: "Notebook Ultra Slim 16GB",
      price: 4599.99,
      image: "/api/placeholder/300/300",
      rating: 4.8,
      reviews: 89,
      badge: "Lançamento",
      category: "Eletrônicos",
      brand: "CompMaster",
      inStock: true
    },
    {
      id: "3",
      name: "Fones de Ouvido Wireless",
      price: 399.99,
      originalPrice: 499.99,
      image: "/api/placeholder/300/300",
      rating: 4.3,
      reviews: 256,
      badge: "-20%",
      category: "Eletrônicos",
      brand: "SoundWave",
      inStock: true
    },
    {
      id: "4",
      name: "Smartwatch Fitness",
      price: 899.99,
      image: "/api/placeholder/300/300",
      rating: 4.6,
      reviews: 167,
      badge: "Novidade",
      category: "Eletrônicos",
      brand: "FitTech",
      inStock: false
    },
    {
      id: "5",
      name: "Câmera Digital 4K",
      price: 2199.99,
      originalPrice: 2899.99,
      image: "/api/placeholder/300/300",
      rating: 4.7,
      reviews: 93,
      category: "Eletrônicos",
      brand: "PhotoPro",
      inStock: true
    },
    {
      id: "6",
      name: "Tablet Pro 11\"",
      price: 3299.99,
      image: "/api/placeholder/300/300",
      rating: 4.4,
      reviews: 145,
      category: "Eletrônicos",
      brand: "TechPro",
      inStock: true
    },
    {
      id: "7",
      name: "Console Gaming Next Gen",
      price: 3499.99,
      originalPrice: 4299.99,
      image: "/api/placeholder/300/300",
      rating: 4.9,
      reviews: 234,
      badge: "-19%",
      category: "Eletrônicos",
      brand: "GameMax",
      inStock: true
    },
    {
      id: "8",
      name: "Caixa de Som Bluetooth",
      price: 299.99,
      image: "/api/placeholder/300/300",
      rating: 4.2,
      reviews: 78,
      category: "Eletrônicos",
      brand: "SoundWave",
      inStock: true
    },
    {
      id: "9",
      name: "Camiseta Premium Algodão",
      price: 89.99,
      originalPrice: 119.99,
      image: "/api/placeholder/300/300",
      rating: 4.1,
      reviews: 56,
      badge: "-25%",
      category: "Moda",
      brand: "StyleCo",
      inStock: true
    },
    {
      id: "10",
      name: "Tênis Esportivo",
      price: 399.99,
      image: "/api/placeholder/300/300",
      rating: 4.6,
      reviews: 189,
      category: "Esportes",
      brand: "SportMax",
      inStock: true
    },
    {
      id: "11",
      name: "Mochila Impermeável",
      price: 159.99,
      image: "/api/placeholder/300/300",
      rating: 4.3,
      reviews: 92,
      category: "Acessórios",
      brand: "TravelPro",
      inStock: true
    },
    {
      id: "12",
      name: "Fone de Ouvido Gamer",
      price: 599.99,
      originalPrice: 799.99,
      image: "/api/placeholder/300/300",
      rating: 4.7,
      reviews: 167,
      badge: "-25%",
      category: "Eletrônicos",
      brand: "GameMax",
      inStock: true
    },
  ];

  const categories = ["Eletrônicos", "Moda", "Esportes", "Casa & Decoração", "Beleza", "Acessórios"];
  const brands = ["TechPro", "CompMaster", "SoundWave", "FitTech", "PhotoPro", "GameMax", "StyleCo", "SportMax", "TravelPro"];
  const sortOptions = [
    { value: "relevance", label: "Relevância" },
    { value: "price-asc", label: "Menor Preço" },
    { value: "price-desc", label: "Maior Preço" },
    { value: "rating", label: "Melhor Avaliação" },
    { value: "newest", label: "Mais Novos" }
  ];

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setProducts(mockProducts);
      setFilteredProducts(mockProducts);
      setLoading(false);
    }, 1000);
  }, []);

  useEffect(() => {
    filterAndSortProducts();
  }, [products, searchQuery, filters]);

  const filterAndSortProducts = () => {
    let filtered = [...products];

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Category filter
    if (filters.categories.length > 0) {
      filtered = filtered.filter(product => filters.categories.includes(product.category));
    }

    // Brand filter
    if (filters.brands.length > 0) {
      filtered = filtered.filter(product => filters.brands.includes(product.brand));
    }

    // Price range filter
    filtered = filtered.filter(product => 
      product.price >= filters.priceRange[0] && product.price <= filters.priceRange[1]
    );

    // Rating filter
    if (filters.rating > 0) {
      filtered = filtered.filter(product => product.rating >= filters.rating);
    }

    // Stock filter
    if (filters.inStock) {
      filtered = filtered.filter(product => product.inStock);
    }

    // Sorting
    switch (filters.sortBy) {
      case "price-asc":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
        // In real app, would sort by date
        break;
      default:
        // Relevance - keep original order
        break;
    }

    setFilteredProducts(filtered);
    setCurrentPage(1);
  };

  const handleCategoryChange = (category: string, checked: boolean) => {
    setFilters(prev => ({
      ...prev,
      categories: checked
        ? [...prev.categories, category]
        : prev.categories.filter(c => c !== category)
    }));
  };

  const handleBrandChange = (brand: string, checked: boolean) => {
    setFilters(prev => ({
      ...prev,
      brands: checked
        ? [...prev.brands, brand]
        : prev.brands.filter(b => b !== brand)
    }));
  };

  const clearFilters = () => {
    setFilters({
      categories: [],
      brands: [],
      priceRange: [0, 10000],
      rating: 0,
      inStock: false,
      sortBy: "relevance"
    });
    setSearchQuery("");
  };

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentProducts = filteredProducts.slice(startIndex, startIndex + itemsPerPage);

  const ProductCard = ({ product }: { product: Product }) => (
    <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      <CardHeader className="p-4">
        <div className="relative aspect-square bg-muted rounded-lg mb-4 overflow-hidden">
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-primary/5">
            <span className="text-6xl">📦</span>
          </div>
          {product.badge && (
            <Badge className="absolute top-2 left-2">{product.badge}</Badge>
          )}
          {!product.inStock && (
            <Badge variant="destructive" className="absolute top-2 left-2">Esgotado</Badge>
          )}
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <Heart className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="p-4 pt-0">
        <div className="text-sm text-muted-foreground mb-1">{product.brand}</div>
        <h3 className="font-semibold mb-2 line-clamp-2">{product.name}</h3>
        <div className="flex items-center gap-1 mb-2">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-4 w-4 ${
                  i < Math.floor(product.rating)
                    ? "fill-yellow-400 text-yellow-400"
                    : "text-muted-foreground"
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-muted-foreground">({product.reviews})</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-2xl font-bold">
            R$ {product.price.toFixed(2)}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-muted-foreground line-through">
              R$ {product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button 
          className="w-full" 
          disabled={!product.inStock}
          onClick={() => addItem({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            brand: product.brand,
            inStock: product.inStock,
            maxQuantity: 10
          })}
        >
          <ShoppingCart className="mr-2 h-4 w-4" />
          {product.inStock ? "Adicionar ao Carrinho" : "Esgotado"}
        </Button>
      </CardFooter>
    </Card>
  );

  const ProductList = ({ product }: { product: Product }) => (
    <Card className="hover:shadow-lg transition-shadow">
      <CardContent className="p-6">
        <div className="flex gap-6">
          <div className="relative w-32 h-32 bg-muted rounded-lg overflow-hidden flex-shrink-0">
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-primary/5">
              <span className="text-4xl">📦</span>
            </div>
            {product.badge && (
              <Badge className="absolute top-2 left-2">{product.badge}</Badge>
            )}
          </div>
          <div className="flex-1">
            <div className="text-sm text-muted-foreground mb-1">{product.brand}</div>
            <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
            <div className="flex items-center gap-1 mb-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < Math.floor(product.rating)
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-muted-foreground"
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">({product.reviews})</span>
            </div>
            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold">
                  R$ {product.price.toFixed(2)}
                </span>
                {product.originalPrice && (
                  <span className="text-sm text-muted-foreground line-through">
                    R$ {product.originalPrice.toFixed(2)}
                  </span>
                )}
              </div>
              <Badge variant="outline">{product.category}</Badge>
            </div>
            <div className="flex gap-2">
              <Button 
                disabled={!product.inStock}
                onClick={() => addItem({
                  id: product.id,
                  name: product.name,
                  price: product.price,
                  image: product.image,
                  brand: product.brand,
                  inStock: product.inStock,
                  maxQuantity: 10
                })}
              >
                <ShoppingCart className="mr-2 h-4 w-4" />
                {product.inStock ? "Adicionar ao Carrinho" : "Esgotado"}
              </Button>
              <Button variant="outline" size="icon">
                <Heart className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse">
          <div className="h-8 bg-muted rounded w-64 mb-8"></div>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="space-y-4">
                <div className="aspect-square bg-muted rounded-lg"></div>
                <div className="h-4 bg-muted rounded w-3/4"></div>
                <div className="h-4 bg-muted rounded w-1/2"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <Breadcrumb className="mb-6">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Produtos</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Todos os Produtos</h1>
          <p className="text-muted-foreground">
            {filteredProducts.length} produtos encontrados
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant={viewMode === "grid" ? "default" : "outline"}
            size="icon"
            onClick={() => setViewMode("grid")}
          >
            <Grid className="h-4 w-4" />
          </Button>
          <Button
            variant={viewMode === "list" ? "default" : "outline"}
            size="icon"
            onClick={() => setViewMode("list")}
          >
            <List className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filters Sidebar */}
        <div className={`lg:w-64 ${showFilters ? 'block' : 'hidden lg:block'}`}>
          <div className="sticky top-24 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">Filtros</h3>
              <Button variant="ghost" size="sm" onClick={clearFilters}>
                Limpar
              </Button>
            </div>

            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Buscar produtos..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Categories */}
            <div>
              <h4 className="font-medium mb-3">Categorias</h4>
              <div className="space-y-2">
                {categories.map((category) => (
                  <div key={category} className="flex items-center space-x-2">
                    <Checkbox
                      id={category}
                      checked={filters.categories.includes(category)}
                      onCheckedChange={(checked) => handleCategoryChange(category, checked as boolean)}
                    />
                    <label htmlFor={category} className="text-sm">
                      {category}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            {/* Brands */}
            <div>
              <h4 className="font-medium mb-3">Marcas</h4>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {brands.map((brand) => (
                  <div key={brand} className="flex items-center space-x-2">
                    <Checkbox
                      id={brand}
                      checked={filters.brands.includes(brand)}
                      onCheckedChange={(checked) => handleBrandChange(brand, checked as boolean)}
                    />
                    <label htmlFor={brand} className="text-sm">
                      {brand}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div>
              <h4 className="font-medium mb-3">Faixa de Preço</h4>
              <div className="space-y-3">
                <Slider
                  value={filters.priceRange}
                  onValueChange={(value) => setFilters(prev => ({ ...prev, priceRange: value as [number, number] }))}
                  max={10000}
                  step={100}
                  className="w-full"
                />
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>R$ {filters.priceRange[0].toFixed(2)}</span>
                  <span>R$ {filters.priceRange[1].toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Rating */}
            <div>
              <h4 className="font-medium mb-3">Avaliação Mínima</h4>
              <div className="space-y-2">
                {[4, 3, 2, 1].map((rating) => (
                  <div key={rating} className="flex items-center space-x-2">
                    <Checkbox
                      id={`rating-${rating}`}
                      checked={filters.rating === rating}
                      onCheckedChange={(checked) => 
                        setFilters(prev => ({ 
                          ...prev, 
                          rating: checked ? rating : 0 
                        }))
                      }
                    />
                    <label htmlFor={`rating-${rating}`} className="text-sm flex items-center">
                      <div className="flex mr-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-3 w-3 ${
                              i < rating
                                ? "fill-yellow-400 text-yellow-400"
                                : "text-muted-foreground"
                            }`}
                          />
                        ))}
                      </div>
                      & acima
                    </label>
                  </div>
                ))}
              </div>
            </div>

            {/* Stock */}
            <div className="flex items-center space-x-2">
              <Checkbox
                id="in-stock"
                checked={filters.inStock}
                onCheckedChange={(checked) => 
                  setFilters(prev => ({ ...prev, inStock: checked as boolean }))
                }
              />
              <label htmlFor="in-stock" className="text-sm">
                Apenas produtos em estoque
              </label>
            </div>

            {/* Sort */}
            <div>
              <h4 className="font-medium mb-3">Ordenar por</h4>
              <Select value={filters.sortBy} onValueChange={(value) => setFilters(prev => ({ ...prev, sortBy: value }))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {sortOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Products Grid/List */}
        <div className="flex-1">
          {/* Mobile Filter Toggle */}
          <Button
            variant="outline"
            className="lg:hidden mb-4 w-full"
            onClick={() => setShowFilters(!showFilters)}
          >
            <Filter className="mr-2 h-4 w-4" />
            {showFilters ? "Esconder Filtros" : "Mostrar Filtros"}
          </Button>

          {/* Products */}
          {filteredProducts.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold mb-2">Nenhum produto encontrado</h3>
              <p className="text-muted-foreground mb-4">
                Tente ajustar seus filtros ou termos de busca
              </p>
              <Button onClick={clearFilters}>Limpar Filtros</Button>
            </div>
          ) : (
            <>
              <div className={
                viewMode === "grid" 
                  ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" 
                  : "space-y-4"
              }>
                {currentProducts.map((product) => (
                  viewMode === "grid" 
                    ? <ProductCard key={product.id} product={product} />
                    : <ProductList key={product.id} product={product} />
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="mt-8">
                  <Pagination>
                    <PaginationContent>
                      <PaginationItem>
                        <PaginationPrevious 
                          onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                          className={currentPage === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
                        />
                      </PaginationItem>
                      
                      {[...Array(totalPages)].map((_, i) => (
                        <PaginationItem key={i + 1}>
                          <PaginationLink
                            onClick={() => setCurrentPage(i + 1)}
                            isActive={currentPage === i + 1}
                            className="cursor-pointer"
                          >
                            {i + 1}
                          </PaginationLink>
                        </PaginationItem>
                      ))}
                      
                      <PaginationItem>
                        <PaginationNext 
                          onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                          className={currentPage === totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"}
                        />
                      </PaginationItem>
                    </PaginationContent>
                  </Pagination>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}