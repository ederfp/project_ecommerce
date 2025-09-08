"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { 
  ShoppingCart, 
  Plus, 
  Minus, 
  Trash2, 
  Heart, 
  ArrowLeft, 
  Truck, 
  Shield, 
  RotateCcw,
  CreditCard,
  Gift
} from "lucide-react";

interface CartItem {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  quantity: number;
  brand: string;
  inStock: boolean;
  maxQuantity: number;
}

interface Coupon {
  code: string;
  discount: number;
  type: "percentage" | "fixed";
  description: string;
}

export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: "1",
      name: "Smartphone Premium 128GB",
      price: 2999.99,
      originalPrice: 3499.99,
      image: "/api/placeholder/80/80",
      quantity: 1,
      brand: "TechPro",
      inStock: true,
      maxQuantity: 10
    },
    {
      id: "3",
      name: "Fones de Ouvido Wireless",
      price: 399.99,
      originalPrice: 499.99,
      image: "/api/placeholder/80/80",
      quantity: 2,
      brand: "SoundWave",
      inStock: true,
      maxQuantity: 5
    },
    {
      id: "8",
      name: "Caixa de Som Bluetooth",
      price: 299.99,
      image: "/api/placeholder/80/80",
      quantity: 1,
      brand: "SoundWave",
      inStock: true,
      maxQuantity: 3
    }
  ]);

  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [shippingMethod, setShippingMethod] = useState("standard");

  const availableCoupons: Coupon[] = [
    {
      code: "BEMVINDO10",
      discount: 10,
      type: "percentage",
      description: "10% de desconto na primeira compra"
    },
    {
      code: "FRETEGRATIS",
      discount: 20,
      type: "fixed",
      description: "R$ 20 de desconto no frete"
    },
    {
      code: "PROMO50",
      discount: 50,
      type: "fixed",
      description: "R$ 50 de desconto em compras acima de R$ 500"
    }
  ];

  const shippingOptions = [
    {
      id: "standard",
      name: "Entrega Padrão",
      price: 15.99,
      days: "5-7 dias úteis",
      description: "Entrega econômica em toda a região"
    },
    {
      id: "express",
      name: "Entrega Expressa",
      price: 29.99,
      days: "2-3 dias úteis",
      description: "Entrega rápida para regiões metropolitanas"
    },
    {
      id: "same_day",
      name: "Entrega no Mesmo Dia",
      price: 49.99,
      days: "Hoje",
      description: "Disponível para capitais e regiões próximas"
    }
  ];

  const updateQuantity = (itemId: string, newQuantity: number) => {
    if (newQuantity < 1 || newQuantity > 10) return;
    
    setCartItems(prev => 
      prev.map(item => 
        item.id === itemId 
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  const removeItem = (itemId: string) => {
    setCartItems(prev => prev.filter(item => item.id !== itemId));
  };

  const applyCoupon = () => {
    const coupon = availableCoupons.find(c => c.code.toLowerCase() === couponCode.toLowerCase());
    if (coupon) {
      setAppliedCoupon(coupon);
      setCouponCode("");
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
  };

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const selectedShipping = shippingOptions.find(opt => opt.id === shippingMethod);
  const shippingCost = selectedShipping?.price || 0;
  
  let discount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.type === "percentage") {
      discount = subtotal * (appliedCoupon.discount / 100);
    } else {
      discount = Math.min(appliedCoupon.discount, subtotal);
    }
  }

  const total = Math.max(0, subtotal + shippingCost - discount);

  const CartItemCard = ({ item }: { item: CartItem }) => (
    <Card>
      <CardContent className="p-4">
        <div className="flex gap-4">
          <div className="relative w-20 h-20 bg-muted rounded-lg overflow-hidden flex-shrink-0">
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-primary/5">
              <span className="text-3xl">📦</span>
            </div>
            {item.originalPrice && (
              <Badge className="absolute top-1 left-1 text-xs">
                -{Math.round((1 - item.price / item.originalPrice) * 100)}%
              </Badge>
            )}
          </div>
          
          <div className="flex-1">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="font-semibold text-sm mb-1">{item.name}</h3>
                <p className="text-xs text-muted-foreground">{item.brand}</p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-muted-foreground hover:text-destructive"
                onClick={() => removeItem(item.id)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex items-center border rounded-md">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 rounded-none"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    disabled={item.quantity <= 1}
                  >
                    <Minus className="h-3 w-3" />
                  </Button>
                  <Input
                    type="number"
                    value={item.quantity}
                    onChange={(e) => updateQuantity(item.id, parseInt(e.target.value) || 1)}
                    className="w-12 h-8 text-center border-x-0 rounded-none"
                    min={1}
                    max={item.maxQuantity}
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 rounded-none"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    disabled={item.quantity >= item.maxQuantity}
                  >
                    <Plus className="h-3 w-3" />
                  </Button>
                </div>
                <span className="text-xs text-muted-foreground">
                  Max: {item.maxQuantity}
                </span>
              </div>
              
              <div className="text-right">
                <div className="font-semibold">
                  R$ {(item.price * item.quantity).toFixed(2)}
                </div>
                {item.originalPrice && (
                  <div className="text-xs text-muted-foreground line-through">
                    R$ {(item.originalPrice * item.quantity).toFixed(2)}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto text-center">
          <div className="text-6xl mb-4">🛒</div>
          <h1 className="text-3xl font-bold mb-4">Seu carrinho está vazio</h1>
          <p className="text-muted-foreground mb-8">
            Parece que você ainda não adicionou nenhum produto ao seu carrinho.
          </p>
          <Button asChild>
            <a href="/products">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Continuar Comprando
            </a>
          </Button>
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
            <BreadcrumbPage>Carrinho</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-bold">Meu Carrinho</h1>
            <Button variant="outline" asChild>
              <a href="/products">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Continuar Comprando
              </a>
            </Button>
          </div>

          {cartItems.map((item) => (
            <CartItemCard key={item.id} item={item} />
          ))}

          {/* Coupon Section */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Cupom de Desconto</CardTitle>
            </CardHeader>
            <CardContent>
              {appliedCoupon ? (
                <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
                  <div>
                    <p className="font-medium text-green-800">{appliedCoupon.code}</p>
                    <p className="text-sm text-green-600">{appliedCoupon.description}</p>
                  </div>
                  <Button variant="ghost" size="sm" onClick={removeCoupon}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <Input
                    placeholder="Digite o código do cupom"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                    onKeyPress={(e) => e.key === 'Enter' && applyCoupon()}
                  />
                  <Button onClick={applyCoupon}>Aplicar</Button>
                </div>
              )}
              
              <div className="mt-3 space-y-1">
                <p className="text-sm font-medium">Cupons disponíveis:</p>
                {availableCoupons.map((coupon) => (
                  <div key={coupon.code} className="text-xs text-muted-foreground">
                    <span className="font-mono bg-muted px-1 rounded">{coupon.code}</span> - {coupon.description}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Shipping Options */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Opções de Entrega</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {shippingOptions.map((option) => (
                <div
                  key={option.id}
                  className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                    shippingMethod === option.id
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/50"
                  }`}
                  onClick={() => setShippingMethod(option.id)}
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="font-medium">{option.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {option.days} • {option.description}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold">
                        {option.price === 0 ? "Grátis" : `R$ ${option.price.toFixed(2)}`}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Benefits */}
          <Card>
            <CardContent className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                <div className="flex flex-col items-center gap-2">
                  <Truck className="h-8 w-8 text-primary" />
                  <div className="font-medium">Frete Grátis</div>
                  <div className="text-xs text-muted-foreground">Acima de R$ 199</div>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <Shield className="h-8 w-8 text-primary" />
                  <div className="font-medium">Compra Segura</div>
                  <div className="text-xs text-muted-foreground">100% protegido</div>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <RotateCcw className="h-8 w-8 text-primary" />
                  <div className="font-medium">Devolução Fácil</div>
                  <div className="text-xs text-muted-foreground">30 dias</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="sticky top-24">
            <Card>
              <CardHeader>
                <CardTitle>Resumo do Pedido</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Subtotal ({cartItems.reduce((sum, item) => sum + item.quantity, 0)} itens)</span>
                    <span>R$ {subtotal.toFixed(2)}</span>
                  </div>
                  
                  {discount > 0 && (
                    <div className="flex justify-between text-sm text-green-600">
                      <span>Desconto ({appliedCoupon?.code})</span>
                      <span>-R$ {discount.toFixed(2)}</span>
                    </div>
                  )}
                  
                  <div className="flex justify-between text-sm">
                    <span>Frete ({selectedShipping?.name})</span>
                    <span>{shippingCost === 0 ? "Grátis" : `R$ ${shippingCost.toFixed(2)}`}</span>
                  </div>
                  
                  <Separator />
                  
                  <div className="flex justify-between font-semibold text-lg">
                    <span>Total</span>
                    <span className="text-primary">R$ {total.toFixed(2)}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <Button className="w-full" size="lg" asChild>
                    <a href="/checkout">
                      <CreditCard className="mr-2 h-4 w-4" />
                      Finalizar Compra
                    </a>
                  </Button>
                  
                  <Button variant="outline" className="w-full" asChild>
                    <a href="/products">
                      <ArrowLeft className="mr-2 h-4 w-4" />
                      Continuar Comprando
                    </a>
                  </Button>
                </div>

                {/* Security Badges */}
                <div className="pt-4 border-t">
                  <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
                    <Shield className="h-4 w-4" />
                    <span>Compra 100% segura</span>
                  </div>
                  <div className="grid grid-cols-4 gap-2 mt-2">
                    {["🔒", "💳", "🛡️", "✅"].map((icon, i) => (
                      <div key={i} className="bg-muted rounded p-2 text-center text-lg">
                        {icon}
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recommended Products */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="text-lg">Quem comprou também levou</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { name: "Capa de Smartphone", price: 49.99, image: "📱" },
                  { name: "Carregador Portátil", price: 89.99, image: "🔋" },
                  { name: "Película de Vidro", price: 29.99, image: "🔲" }
                ].map((product, index) => (
                  <div key={index} className="flex items-center gap-3 p-2 hover:bg-muted rounded-lg cursor-pointer">
                    <div className="w-12 h-12 bg-muted rounded flex items-center justify-center text-2xl">
                      {product.image}
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-medium line-clamp-1">{product.name}</div>
                      <div className="text-sm font-semibold text-primary">R$ {product.price.toFixed(2)}</div>
                    </div>
                    <Button variant="ghost" size="icon">
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}