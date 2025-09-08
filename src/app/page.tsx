"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, ShoppingCart, Heart, User, Star, Truck, Shield, RotateCcw, ChevronRight, Gift } from "lucide-react";
import { useCart } from "@/contexts/cart-context";

export default function Home() {
  const { state: cartState, addItem } = useCart();
  
  // Mock data for featured products
  const featuredProducts = [
    {
      id: 1,
      name: "Smartphone Premium",
      price: 2999.99,
      originalPrice: 3499.99,
      image: "/api/placeholder/300/300",
      rating: 4.5,
      reviews: 128,
      badge: "Mais Vendido",
    },
    {
      id: 2,
      name: "Notebook Ultra Slim",
      price: 4599.99,
      originalPrice: null,
      image: "/api/placeholder/300/300",
      rating: 4.8,
      reviews: 89,
      badge: "Lançamento",
    },
    {
      id: 3,
      name: "Fones de Ouvido Wireless",
      price: 399.99,
      originalPrice: 499.99,
      image: "/api/placeholder/300/300",
      rating: 4.3,
      reviews: 256,
      badge: "-20%",
    },
    {
      id: 4,
      name: "Smartwatch Fitness",
      price: 899.99,
      originalPrice: null,
      image: "/api/placeholder/300/300",
      rating: 4.6,
      reviews: 167,
      badge: "Novidade",
    },
  ];

  // Mock data for categories
  const categories = [
    { id: 1, name: "Eletrônicos", icon: "📱", productCount: 1234 },
    { id: 2, name: "Moda", icon: "👕", productCount: 3456 },
    { id: 3, name: "Casa & Decoração", icon: "🏠", productCount: 789 },
    { id: 4, name: "Esportes", icon: "⚽", productCount: 567 },
    { id: 5, name: "Beleza", icon: "💄", productCount: 890 },
    { id: 6, name: "Livros", icon: "📚", productCount: 1234 },
  ];

  // Mock data for deals
  const deals = [
    {
      id: 1,
      name: "Kit Gamer Pro",
      price: 1299.99,
      originalPrice: 1899.99,
      discount: 32,
      image: "/api/placeholder/200/200",
      timeLeft: "02:34:56",
    },
    {
      id: 2,
      name: "Câmera Digital 4K",
      price: 2199.99,
      originalPrice: 2899.99,
      discount: 24,
      image: "/api/placeholder/200/200",
      timeLeft: "05:12:34",
    },
    {
      id: 3,
      name: "Console Next Gen",
      price: 3499.99,
      originalPrice: 4299.99,
      discount: 19,
      image: "/api/placeholder/200/200",
      timeLeft: "01:45:23",
    },
  ];

  const benefits = [
    { icon: Truck, title: "Frete Grátis", description: "Para compras acima de R$ 199" },
    { icon: Shield, title: "Compra Segura", description: "100% protegido" },
    { icon: RotateCcw, title: "Devolução Fácil", description: "30 dias para devolver" },
    { icon: Gift, title: "Cashback", description: "Ganhe pontos em cada compra" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold text-primary">ShopPro</h1>
            </div>

            {/* Search Bar */}
            <div className="hidden md:flex flex-1 max-w-md mx-8">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Buscar produtos..."
                  className="pl-10 pr-4"
                />
              </div>
            </div>

            {/* Navigation */}
            <nav className="flex items-center space-x-4">
              <Button variant="ghost" asChild>
                <a href="/products">Produtos</a>
              </Button>
              <Button variant="ghost" size="icon">
                <User className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon">
                <Heart className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="relative">
                <Link href="/cart">
                  <ShoppingCart className="h-5 w-5" />
                  {cartState.totalItems > 0 && (
                    <Badge variant="destructive" className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs">
                      {cartState.totalItems}
                    </Badge>
                  )}
                </Link>
              </Button>
            </nav>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative bg-gradient-to-r from-primary/10 to-primary/5 py-12 md:py-24">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div className="space-y-6">
                <Badge variant="secondary" className="w-fit">
                  🎉 Ofertas Exclusivas
                </Badge>
                <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
                  A Melhor Experiência de
                  <span className="text-primary"> Compra Online</span>
                </h1>
                <p className="text-lg text-muted-foreground max-w-md">
                  Descubra produtos incríveis com os melhores preços e entrega rápida para todo o Brasil.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" className="text-lg px-8">
                    Ver Ofertas
                  </Button>
                  <Button variant="outline" size="lg" className="text-lg px-8">
                    Conhecer Mais
                  </Button>
                </div>
              </div>
              <div className="relative">
                <div className="bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl p-8">
                  <div className="aspect-square bg-muted rounded-xl flex items-center justify-center">
                    <span className="text-6xl">🛍️</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-4">Categorias Populares</h2>
              <p className="text-muted-foreground">Explore nossas categorias mais procuradas</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {categories.map((category) => (
                <Card key={category.id} className="cursor-pointer hover:shadow-lg transition-shadow">
                  <CardContent className="p-6 text-center">
                    <div className="text-4xl mb-2">{category.icon}</div>
                    <h3 className="font-semibold mb-1">{category.name}</h3>
                    <p className="text-sm text-muted-foreground">{category.productCount} produtos</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-12 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold mb-2">Produtos em Destaque</h2>
                <p className="text-muted-foreground">Selecionados especialmente para você</p>
              </div>
              <Button variant="outline" asChild>
                <a href="/products">Ver Todos <ChevronRight className="ml-2 h-4 w-4" /></a>
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <Card key={product.id} className="group hover:shadow-lg transition-shadow">
                  <CardHeader className="p-4">
                    <div className="relative aspect-square bg-muted rounded-lg mb-4 overflow-hidden">
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-primary/5">
                        <span className="text-6xl">📦</span>
                      </div>
                      {product.badge && (
                        <Badge className="absolute top-2 left-2">{product.badge}</Badge>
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
                    <Button className="w-full" onClick={() => addItem({
                      id: product.id.toString(),
                      name: product.name,
                      price: product.price,
                      image: product.image,
                      brand: "TechPro", // Mock brand
                      inStock: true,
                      maxQuantity: 10
                    })}>
                      <ShoppingCart className="mr-2 h-4 w-4" />
                      Adicionar ao Carrinho
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Flash Deals */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-2">Ofertas Relâmpago</h2>
              <p className="text-muted-foreground">Não perca estas ofertas por tempo limitado</p>
            </div>
            <Carousel className="w-full max-w-6xl mx-auto">
              <CarouselContent>
                {deals.map((deal) => (
                  <CarouselItem key={deal.id} className="md:basis-1/3">
                    <Card className="group hover:shadow-lg transition-shadow">
                      <CardHeader className="p-4">
                        <div className="relative aspect-square bg-muted rounded-lg mb-4 overflow-hidden">
                          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-red-100 to-orange-100">
                            <span className="text-6xl">⚡</span>
                          </div>
                          <Badge className="absolute top-2 left-2 bg-red-500">
                            -{deal.discount}%
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="p-4 pt-0">
                        <h3 className="font-semibold mb-2">{deal.name}</h3>
                        <div className="flex items-center gap-2 mb-3">
                          <span className="text-2xl font-bold text-red-600">
                            R$ {deal.price.toFixed(2)}
                          </span>
                          <span className="text-sm text-muted-foreground line-through">
                            R$ {deal.originalPrice.toFixed(2)}
                          </span>
                        </div>
                        <div className="bg-red-50 border border-red-200 rounded-lg p-2 text-center">
                          <p className="text-sm font-medium text-red-700">Termina em</p>
                          <p className="text-lg font-bold text-red-800">{deal.timeLeft}</p>
                        </div>
                      </CardContent>
                      <CardFooter className="p-4 pt-0">
                        <Button className="w-full bg-red-600 hover:bg-red-700" onClick={() => addItem({
                          id: deal.id.toString(),
                          name: deal.name,
                          price: deal.price,
                          image: deal.image,
                          brand: "TechPro", // Mock brand
                          inStock: true,
                          maxQuantity: 10
                        })}>
                          Comprar Agora
                        </Button>
                      </CardFooter>
                    </Card>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-12 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {benefits.map((benefit, index) => (
                <Card key={index} className="text-center">
                  <CardContent className="p-6">
                    <benefit.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                    <h3 className="font-semibold mb-2">{benefit.title}</h3>
                    <p className="text-sm text-muted-foreground">{benefit.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="py-12 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-4">Receba Nossas Ofertas</h2>
              <p className="mb-6 opacity-90">
                Cadastre-se e receba as melhores promoções diretamente no seu e-mail
              </p>
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <Input
                  placeholder="Seu melhor e-mail"
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/70"
                />
                <Button variant="secondary" className="bg-white text-primary hover:bg-white/90">
                  Inscrever-se
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-muted py-12 mt-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-semibold mb-4">ShopPro</h3>
              <p className="text-sm text-muted-foreground mb-4">
                A melhor experiência de compra online com produtos de qualidade e preços imbatíveis.
              </p>
              <div className="flex space-x-4">
                <Button variant="ghost" size="icon">
                  <span className="sr-only">Facebook</span>
                  📘
                </Button>
                <Button variant="ghost" size="icon">
                  <span className="sr-only">Instagram</span>
                  📷
                </Button>
                <Button variant="ghost" size="icon">
                  <span className="sr-only">Twitter</span>
                  🐦
                </Button>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Institucional</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">Sobre Nós</a></li>
                <li><a href="#" className="hover:text-foreground">Trabalhe Conosco</a></li>
                <li><a href="#" className="hover:text-foreground">Imprensa</a></li>
                <li><a href="#" className="hover:text-foreground">Blog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Ajuda</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">Central de Ajuda</a></li>
                <li><a href="#" className="hover:text-foreground">Como Comprar</a></li>
                <li><a href="#" className="hover:text-foreground">Frete e Entrega</a></li>
                <li><a href="#" className="hover:text-foreground">Trocas e Devoluções</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Formas de Pagamento</h4>
              <div className="grid grid-cols-3 gap-2 mb-4">
                <div className="bg-background rounded p-2 text-center text-sm">💳</div>
                <div className="bg-background rounded p-2 text-center text-sm">📱</div>
                <div className="bg-background rounded p-2 text-center text-sm">🏦</div>
                <div className="bg-background rounded p-2 text-center text-sm">⚡</div>
                <div className="bg-background rounded p-2 text-center text-sm">📄</div>
                <div className="bg-background rounded p-2 text-center text-sm">🔄</div>
              </div>
              <p className="text-sm text-muted-foreground">
                Compra 100% segura
              </p>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 ShopPro. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}