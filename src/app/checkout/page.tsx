"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { 
  ArrowLeft, 
  CreditCard, 
  Truck, 
  MapPin, 
  Shield, 
  Smartphone, 
  Building2,
  Home,
  CheckCircle2,
  Clock,
  AlertCircle
} from "lucide-react";
import Link from "next/link";
import { useCart } from "@/contexts/cart-context";

interface Address {
  id: string;
  label: string;
  recipientName: string;
  phoneNumber: string;
  streetAddress: string;
  streetNumber: string;
  complement?: string;
  neighborhood: string;
  city: string;
  state: string;
  postalCode: string;
  isDefault: boolean;
}

interface PaymentMethod {
  id: string;
  type: 'credit_card' | 'debit_card' | 'pix' | 'boleto' | 'paypal';
  name: string;
  description: string;
  icon: React.ReactNode;
  discount?: number;
}

export default function CheckoutPage() {
  const { state: cartState, clearCart } = useCart();
  const [step, setStep] = useState(1);
  const [selectedAddress, setSelectedAddress] = useState<string>("");
  const [selectedPayment, setSelectedPayment] = useState<string>("");
  const [saveAddress, setSaveAddress] = useState(false);
  const [differentBillingAddress, setDifferentBillingAddress] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  // Mock addresses
  const addresses: Address[] = [
    {
      id: "1",
      label: "Casa",
      recipientName: "João Silva",
      phoneNumber: "(11) 99999-9999",
      streetAddress: "Rua das Flores",
      streetNumber: "123",
      complement: "Apto 45",
      neighborhood: "Jardins",
      city: "São Paulo",
      state: "SP",
      postalCode: "01434-001",
      isDefault: true
    },
    {
      id: "2",
      label: "Trabalho",
      recipientName: "João Silva",
      phoneNumber: "(11) 99999-9999",
      streetAddress: "Av. Paulista",
      streetNumber: "1000",
      complement: "Sala 1501",
      neighborhood: "Bela Vista",
      city: "São Paulo",
      state: "SP",
      postalCode: "01310-100",
      isDefault: false
    }
  ];

  const paymentMethods: PaymentMethod[] = [
    {
      id: "credit_card",
      type: "credit_card",
      name: "Cartão de Crédito",
      description: "Pague em até 12x sem juros",
      icon: <CreditCard className="h-5 w-5" />
    },
    {
      id: "pix",
      type: "pix",
      name: "PIX",
      description: "Pagamento instantâneo com 5% de desconto",
      icon: <Smartphone className="h-5 w-5" />,
      discount: 5
    },
    {
      id: "boleto",
      type: "boleto",
      name: "Boleto Bancário",
      description: "Pague até 3 dias após o envio",
      icon: <Building2 className="h-5 w-5" />
    },
    {
      id: "paypal",
      type: "paypal",
      name: "PayPal",
      description: "Seguro e internacional",
      icon: <Shield className="h-5 w-5" />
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
    }
  ];

  const [selectedShipping, setSelectedShipping] = useState("standard");

  // Calculate totals
  const subtotal = cartState.subtotal;
  const selectedShippingOption = shippingOptions.find(opt => opt.id === selectedShipping);
  const shippingCost = selectedShippingOption?.price || 0;
  
  let discount = 0;
  const selectedPaymentMethod = paymentMethods.find(method => method.id === selectedPayment);
  if (selectedPaymentMethod?.discount) {
    discount = subtotal * (selectedPaymentMethod.discount / 100);
  }

  const total = Math.max(0, subtotal + shippingCost - discount);

  const handlePlaceOrder = async () => {
    if (!acceptTerms) {
      alert("Você precisa aceitar os termos e condições");
      return;
    }

    setIsProcessing(true);
    
    // Simulate order processing
    setTimeout(() => {
      setIsProcessing(false);
      clearCart();
      // Redirect to order confirmation page
      alert("Pedido realizado com sucesso!");
    }, 3000);
  };

  if (cartState.items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto text-center">
          <div className="text-6xl mb-4">🛒</div>
          <h1 className="text-3xl font-bold mb-4">Seu carrinho está vazio</h1>
          <p className="text-muted-foreground mb-8">
            Adicione produtos ao carrinho para finalizar sua compra.
          </p>
          <Button asChild>
            <Link href="/products">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Continuar Comprando
            </Link>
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
            <BreadcrumbLink href="/cart">Carrinho</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Checkout</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Progress Steps */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                step >= 1 ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
              }`}>
                {step >= 1 ? <CheckCircle2 className="h-4 w-4" /> : '1'}
              </div>
              <span className={`ml-2 text-sm font-medium ${
                step >= 1 ? 'text-primary' : 'text-muted-foreground'
              }`}>Entrega</span>
            </div>
            <div className="flex-1 h-0.5 bg-border mx-4"></div>
            <div className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                step >= 2 ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
              }`}>
                {step >= 2 ? <CheckCircle2 className="h-4 w-4" /> : '2'}
              </div>
              <span className={`ml-2 text-sm font-medium ${
                step >= 2 ? 'text-primary' : 'text-muted-foreground'
              }`}>Pagamento</span>
            </div>
            <div className="flex-1 h-0.5 bg-border mx-4"></div>
            <div className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                step >= 3 ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
              }`}>
                {step >= 3 ? <CheckCircle2 className="h-4 w-4" /> : '3'}
              </div>
              <span className={`ml-2 text-sm font-medium ${
                step >= 3 ? 'text-primary' : 'text-muted-foreground'
              }`}>Confirmação</span>
            </div>
          </div>

          {/* Step 1: Delivery Address */}
          {step === 1 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  Endereço de Entrega
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Saved Addresses */}
                <div className="space-y-3">
                  <Label className="text-base font-medium">Endereços Salvos</Label>
                  {addresses.map((address) => (
                    <div
                      key={address.id}
                      className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                        selectedAddress === address.id
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50"
                      }`}
                      onClick={() => setSelectedAddress(address.id)}
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="font-medium">{address.label}</span>
                            {address.isDefault && (
                              <Badge variant="secondary" className="text-xs">Padrão</Badge>
                            )}
                          </div>
                          <div className="text-sm text-muted-foreground space-y-1">
                            <div>{address.recipientName} • {address.phoneNumber}</div>
                            <div>{address.streetAddress}, {address.streetNumber}</div>
                            {address.complement && <div>{address.complement}</div>}
                            <div>{address.neighborhood}, {address.city} - {address.state}</div>
                            <div>CEP: {address.postalCode}</div>
                          </div>
                        </div>
                        <RadioGroupItem value={address.id} checked={selectedAddress === address.id} />
                      </div>
                    </div>
                  ))}
                </div>

                {/* New Address Form */}
                <div className="space-y-4">
                  <Label className="text-base font-medium">Novo Endereço</Label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="recipient">Nome do Destinatário</Label>
                      <Input id="recipient" placeholder="Nome completo" />
                    </div>
                    <div>
                      <Label htmlFor="phone">Telefone</Label>
                      <Input id="phone" placeholder="(11) 99999-9999" />
                    </div>
                    <div>
                      <Label htmlFor="postal-code">CEP</Label>
                      <Input id="postal-code" placeholder="00000-000" />
                    </div>
                    <div>
                      <Label htmlFor="address">Endereço</Label>
                      <Input id="address" placeholder="Rua, Avenida, etc" />
                    </div>
                    <div>
                      <Label htmlFor="number">Número</Label>
                      <Input id="number" placeholder="123" />
                    </div>
                    <div>
                      <Label htmlFor="complement">Complemento</Label>
                      <Input id="complement" placeholder="Apto, casa, etc (opcional)" />
                    </div>
                    <div>
                      <Label htmlFor="neighborhood">Bairro</Label>
                      <Input id="neighborhood" placeholder="Bairro" />
                    </div>
                    <div>
                      <Label htmlFor="city">Cidade</Label>
                      <Input id="city" placeholder="Cidade" />
                    </div>
                    <div>
                      <Label htmlFor="state">Estado</Label>
                      <Input id="state" placeholder="SP" />
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="save-address"
                      checked={saveAddress}
                      onCheckedChange={(checked) => setSaveAddress(checked as boolean)}
                    />
                    <Label htmlFor="save-address">Salvar este endereço para futuras compras</Label>
                  </div>
                </div>

                {/* Shipping Options */}
                <div className="space-y-3">
                  <Label className="text-base font-medium">Opções de Entrega</Label>
                  {shippingOptions.map((option) => (
                    <div
                      key={option.id}
                      className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                        selectedShipping === option.id
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50"
                      }`}
                      onClick={() => setSelectedShipping(option.id)}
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
                          <RadioGroupItem value={option.id} checked={selectedShipping === option.id} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex justify-end">
                  <Button onClick={() => setStep(2)}>
                    Continuar para Pagamento
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 2: Payment */}
          {step === 2 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5" />
                  Forma de Pagamento
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Payment Methods */}
                <RadioGroup value={selectedPayment} onValueChange={setSelectedPayment}>
                  <div className="space-y-3">
                    {paymentMethods.map((method) => (
                      <div key={method.id}>
                        <div
                          className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                            selectedPayment === method.id
                              ? "border-primary bg-primary/5"
                              : "border-border hover:border-primary/50"
                          }`}
                          onClick={() => setSelectedPayment(method.id)}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="text-primary">{method.icon}</div>
                              <div>
                                <div className="font-medium flex items-center gap-2">
                                  {method.name}
                                  {method.discount && (
                                    <Badge variant="secondary" className="text-xs">
                                      {method.discount}% de desconto
                                    </Badge>
                                  )}
                                </div>
                                <div className="text-sm text-muted-foreground">
                                  {method.description}
                                </div>
                              </div>
                            </div>
                            <RadioGroupItem value={method.id} />
                          </div>
                        </div>

                        {/* Credit Card Form */}
                        {selectedPayment === method.id && method.type === 'credit_card' && (
                          <div className="mt-4 p-4 bg-muted rounded-lg space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="md:col-span-2">
                                <Label htmlFor="card-number">Número do Cartão</Label>
                                <Input id="card-number" placeholder="0000 0000 0000 0000" />
                              </div>
                              <div>
                                <Label htmlFor="card-name">Nome no Cartão</Label>
                                <Input id="card-name" placeholder="Nome como está no cartão" />
                              </div>
                              <div>
                                <Label htmlFor="card-expiry">Validade</Label>
                                <Input id="card-expiry" placeholder="MM/AA" />
                              </div>
                              <div>
                                <Label htmlFor="card-cvv">CVV</Label>
                                <Input id="card-cvv" placeholder="000" />
                              </div>
                              <div className="md:col-span-2">
                                <Label htmlFor="installments">Parcelas</Label>
                                <select id="installments" className="w-full p-2 border rounded-md">
                                  <option value="1">1x de R$ {total.toFixed(2)} sem juros</option>
                                  <option value="2">2x de R$ {(total / 2).toFixed(2)} sem juros</option>
                                  <option value="3">3x de R$ {(total / 3).toFixed(2)} sem juros</option>
                                  <option value="6">6x de R$ {(total / 6).toFixed(2)} sem juros</option>
                                  <option value="12">12x de R$ {(total / 12).toFixed(2)} sem juros</option>
                                </select>
                              </div>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Checkbox id="save-card" />
                              <Label htmlFor="save-card">Salvar cartão para futuras compras</Label>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </RadioGroup>

                {/* Billing Address */}
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="different-billing"
                      checked={differentBillingAddress}
                      onCheckedChange={(checked) => setDifferentBillingAddress(checked as boolean)}
                    />
                    <Label htmlFor="different-billing">Usar endereço de cobrança diferente</Label>
                  </div>
                  
                  {differentBillingAddress && (
                    <Alert>
                      <AlertCircle className="h-4 w-4" />
                      <AlertDescription>
                        Você precisará informar um endereço de cobrança diferente para esta compra.
                      </AlertDescription>
                    </Alert>
                  )}
                </div>

                <div className="flex justify-between">
                  <Button variant="outline" onClick={() => setStep(1)}>
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Voltar
                  </Button>
                  <Button onClick={() => setStep(3)}>
                    Revisar Pedido
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 3: Confirmation */}
          {step === 3 && (
            <Card>
              <CardHeader>
                <CardTitle>Revisão do Pedido</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Order Items */}
                <div className="space-y-3">
                  <Label className="text-base font-medium">Itens do Pedido</Label>
                  {cartState.items.map((item) => (
                    <div key={item.id} className="flex items-center gap-4 p-3 bg-muted rounded-lg">
                      <div className="w-16 h-16 bg-muted-foreground/10 rounded flex items-center justify-center text-2xl">
                        📦
                      </div>
                      <div className="flex-1">
                        <div className="font-medium">{item.name}</div>
                        <div className="text-sm text-muted-foreground">{item.brand}</div>
                        <div className="text-sm">
                          {item.quantity}x R$ {item.price.toFixed(2)} = R$ {(item.price * item.quantity).toFixed(2)}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Terms and Conditions */}
                <div className="space-y-3">
                  <div className="flex items-start space-x-2">
                    <Checkbox
                      id="accept-terms"
                      checked={acceptTerms}
                      onCheckedChange={(checked) => setAcceptTerms(checked as boolean)}
                    />
                    <Label htmlFor="accept-terms" className="text-sm leading-relaxed">
                      Eu li e concordo com os{" "}
                      <a href="#" className="text-primary hover:underline">termos e condições</a>
                      {" "}e a{" "}
                      <a href="#" className="text-primary hover:underline">política de privacidade</a>.
                      Estou ciente de que esta compra está sujeita às políticas de troca e devolução.
                    </Label>
                  </div>
                </div>

                <div className="flex justify-between">
                  <Button variant="outline" onClick={() => setStep(2)}>
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Voltar
                  </Button>
                  <Button 
                    onClick={handlePlaceOrder} 
                    disabled={!acceptTerms || isProcessing}
                    size="lg"
                  >
                    {isProcessing ? (
                      <>
                        <Clock className="mr-2 h-4 w-4 animate-spin" />
                        Processando...
                      </>
                    ) : (
                      <>
                        <CreditCard className="mr-2 h-4 w-4" />
                        Finalizar Compra
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Order Summary Sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-24">
            <Card>
              <CardHeader>
                <CardTitle>Resumo do Pedido</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Items Summary */}
                <div className="space-y-2">
                  {cartState.items.slice(0, 3).map((item) => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span className="truncate">{item.name} x{item.quantity}</span>
                      <span>R$ {(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                  {cartState.items.length > 3 && (
                    <div className="text-sm text-muted-foreground">
                      +{cartState.items.length - 3} itens
                    </div>
                  )}
                </div>

                <Separator />

                {/* Price Breakdown */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Subtotal</span>
                    <span>R$ {subtotal.toFixed(2)}</span>
                  </div>
                  
                  {discount > 0 && (
                    <div className="flex justify-between text-sm text-green-600">
                      <span>Desconto ({selectedPaymentMethod?.name})</span>
                      <span>-R$ {discount.toFixed(2)}</span>
                    </div>
                  )}
                  
                  <div className="flex justify-between text-sm">
                    <span>Frete ({selectedShippingOption?.name})</span>
                    <span>{shippingCost === 0 ? "Grátis" : `R$ ${shippingCost.toFixed(2)}`}</span>
                  </div>
                  
                  <Separator />
                  
                  <div className="flex justify-between font-semibold text-lg">
                    <span>Total</span>
                    <span className="text-primary">R$ {total.toFixed(2)}</span>
                  </div>
                </div>

                {/* Security Info */}
                <div className="pt-4 border-t">
                  <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground mb-3">
                    <Shield className="h-4 w-4" />
                    <span>Compra 100% segura</span>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {["🔒", "💳", "🛡️", "✅"].map((icon, i) => (
                      <div key={i} className="bg-muted rounded p-2 text-center text-lg">
                        {icon}
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Support */}
            <Card className="mt-4">
              <CardContent className="p-4">
                <div className="text-center">
                  <div className="text-sm font-medium mb-1">Precisa de ajuda?</div>
                  <div className="text-xs text-muted-foreground mb-2">
                    Estamos disponíveis 24/7 para ajudar você
                  </div>
                  <Button variant="outline" size="sm" className="w-full">
                    Falar com Suporte
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}