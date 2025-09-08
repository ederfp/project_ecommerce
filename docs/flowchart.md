flowchart TD
    Start([Usuário Acessa Plataforma]) --> DeviceCheck{Dispositivo?}
    
    DeviceCheck -->|Mobile| MobileApp[App Nativo iOS/Android]
    DeviceCheck -->|Desktop| WebApp[Web Responsiva]
    
    MobileApp --> Auth{Usuário Autenticado?}
    WebApp --> Auth
    
    %% Fluxo de Autenticação
    Auth -->|Não| Landing[Landing Page Personalizada]
    Auth -->|Sim| Dashboard[Dashboard Personalizado]
    
    Landing --> Actions1{Ação do Usuário}
    Actions1 -->|Criar Conta| Register[Registro com MFA]
    Actions1 -->|Login| Login[Login Social/Email]
    Actions1 -->|Explorar| Browse1[Navegar como Visitante]
    
    Register --> Onboarding[Onboarding Guiado]
    Login --> Dashboard
    Onboarding --> Dashboard
    
    %% Fluxo Principal de Navegação
    Dashboard --> MainNav{Navegação Principal}
    Browse1 --> MainNav
    
    MainNav -->|Buscar| Search[Busca Inteligente com IA]
    MainNav -->|Categorias| Categories[Navegação por Categorias]
    MainNav -->|Ofertas| Deals[Promoções Personalizadas]
    MainNav -->|Recomendações| AIRec[Recomendações IA/ML]
    
    Search --> SearchFeatures{Features de Busca}
    SearchFeatures -->|Texto| TextSearch[Busca Elástica + NLP]
    SearchFeatures -->|Imagem| ImageSearch[Busca Visual/Câmera]
    SearchFeatures -->|Voz| VoiceSearch[Voice Commerce]
    
    TextSearch --> Results[Resultados com Filtros Dinâmicos]
    ImageSearch --> Results
    VoiceSearch --> Results
    Categories --> Results
    Deals --> Results
    AIRec --> Results
    
    %% Fluxo de Produto
    Results --> ProductList[Lista de Produtos]
    ProductList --> ProductAction{Ação no Produto}
    
    ProductAction -->|Ver Detalhes| PDP[Página do Produto]
    ProductAction -->|Quick View| QuickView[Visualização Rápida]
    ProductAction -->|Comparar| Compare[Comparação de Produtos]
    
    PDP --> ProductFeatures{Features do Produto}
    ProductFeatures -->|360° View| View360[Visualização 360°]
    ProductFeatures -->|AR| ARView[Realidade Aumentada]
    ProductFeatures -->|Reviews| Reviews[Avaliações e Ratings]
    ProductFeatures -->|Q&A| QandA[Perguntas e Respostas]
    
    View360 --> AddCart{Adicionar ao Carrinho?}
    ARView --> AddCart
    Reviews --> AddCart
    QandA --> AddCart
    QuickView --> AddCart
    Compare --> AddCart
    
    %% Fluxo de Carrinho e Checkout
    AddCart -->|Sim| Cart[Carrinho Persistente]
    AddCart -->|Não| ContinueShopping[Continuar Comprando]
    AddCart -->|Salvar| Wishlist[Lista de Desejos]
    
    ContinueShopping --> MainNav
    Wishlist --> Dashboard
    
    Cart --> CartFeatures{Features do Carrinho}
    CartFeatures -->|Cupom| ApplyCoupon[Aplicar Cupom/Desconto]
    CartFeatures -->|Frete| ShipCalc[Calcular Frete]
    CartFeatures -->|Recomendação| CrossSell[Produtos Complementares]
    
    ApplyCoupon --> CartReview[Revisar Carrinho]
    ShipCalc --> CartReview
    CrossSell --> CartReview
    
    CartReview --> Checkout{Tipo de Checkout}
    Checkout -->|Express| ExpressCheckout[Checkout 1-Click]
    Checkout -->|Normal| StandardCheckout[Checkout Padrão]
    Checkout -->|Recorrente| Subscription[Assinatura/Recorrência]
    
    ExpressCheckout --> Payment
    StandardCheckout --> CheckoutSteps[Etapas do Checkout]
    Subscription --> SubConfig[Configurar Frequência]
    
    CheckoutSteps --> Address[Endereço de Entrega]
    Address --> Shipping[Opções de Envio]
    Shipping --> Payment{Método de Pagamento}
    SubConfig --> Payment
    
    Payment -->|Cartão| CreditCard[Cartão Tokenizado]
    Payment -->|Digital| DigitalWallet[PayPal/Apple Pay/Google Pay]
    Payment -->|PIX| PIX[PIX Instantâneo]
    Payment -->|Boleto| Boleto[Boleto Registrado]
    Payment -->|BNPL| BuyNowPayLater[Parcelamento/BNPL]
    
    CreditCard --> ProcessPayment[Processar Pagamento]
    DigitalWallet --> ProcessPayment
    PIX --> ProcessPayment
    Boleto --> ProcessPayment
    BuyNowPayLater --> ProcessPayment
    
    ProcessPayment --> FraudCheck{Análise de Fraude ML}
    FraudCheck -->|Aprovado| OrderConfirm[Confirmação do Pedido]
    FraudCheck -->|Recusado| PaymentFailed[Falha no Pagamento]
    FraudCheck -->|Revisão| ManualReview[Revisão Manual]
    
    PaymentFailed --> Payment
    ManualReview --> OrderConfirm
    
    %% Fluxo Pós-Compra
    OrderConfirm --> PostPurchase{Pós-Compra}
    PostPurchase -->|Email| EmailConfirm[Email Transacional]
    PostPurchase -->|Tracking| OrderTracking[Rastreamento Real-time]
    PostPurchase -->|Invoice| Invoice[Nota Fiscal]
    
    OrderTracking --> DeliveryStatus{Status da Entrega}
    DeliveryStatus -->|Em Preparação| Preparing[Preparando Pedido]
    DeliveryStatus -->|Enviado| Shipped[Em Transporte]
    DeliveryStatus -->|Entregue| Delivered[Pedido Entregue]
    
    Delivered --> PostDelivery{Ações Pós-Entrega}
    PostDelivery -->|Avaliar| RateProduct[Avaliar Produto]
    PostDelivery -->|Devolver| Return[Solicitar Devolução]
    PostDelivery -->|Suporte| Support[Atendimento ao Cliente]
    
    RateProduct --> LoyaltyPoints[Pontos de Fidelidade]
    Return --> ReturnProcess[Processo de Devolução]
    Support --> SupportChannels{Canais de Suporte}
    
    SupportChannels -->|Chat| LiveChat[Chat em Tempo Real]
    SupportChannels -->|Bot| Chatbot[Chatbot com IA]
    SupportChannels -->|Ticket| Ticket[Sistema de Tickets]
    
    %% Fluxo de Vendedor
    Dashboard --> SellerCheck{É Vendedor?}
    SellerCheck -->|Sim| SellerDash[Dashboard do Vendedor]
    
    SellerDash --> SellerFeatures{Features do Vendedor}
    SellerFeatures -->|Produtos| ProductMgmt[Gestão de Catálogo]
    SellerFeatures -->|Pedidos| OrderMgmt[Gestão de Pedidos]
    SellerFeatures -->|Analytics| Analytics[Analytics e Insights]
    SellerFeatures -->|Marketing| MarketingTools[Ferramentas de Marketing]
    
    ProductMgmt --> ProdActions{Ações de Produto}
    ProdActions -->|Upload| BulkUpload[Upload em Massa CSV]
    ProdActions -->|Editar| EditProduct[Editar Produto]
    ProdActions -->|Inventário| Inventory[Gestão de Estoque]
    ProdActions -->|Pricing| DynamicPricing[Precificação Dinâmica]
    
    OrderMgmt --> OrderActions{Ações de Pedido}
    OrderActions -->|Processar| ProcessOrder[Processar Pedidos]
    OrderActions -->|Fulfillment| Fulfillment[Integração Fulfillment]
    OrderActions -->|Comunicar| CustomerComm[Comunicar com Cliente]
    
    Analytics --> AnalyticsFeatures{Métricas e Insights}
    AnalyticsFeatures -->|Vendas| SalesMetrics[Métricas de Vendas]
    AnalyticsFeatures -->|Performance| PerfMetrics[Performance de Produtos]
    AnalyticsFeatures -->|Previsão| MLForecast[Previsões com ML]
    
    MarketingTools --> MarketingActions{Ações de Marketing}
    MarketingActions -->|Campanhas| Campaigns[Criar Campanhas]
    MarketingActions -->|AB Test| ABTest[Testes A/B]
    MarketingActions -->|Email| EmailMkt[Email Marketing]
    MarketingActions -->|Social| SocialCommerce[Social Commerce]
    
    %% Fluxo de Remarketing
    Cart --> AbandonedCart{Carrinho Abandonado?}
    AbandonedCart -->|Sim| RecoveryFlow[Fluxo de Recuperação]
    RecoveryFlow -->|Push| PushNotif[Notificação Push]
    RecoveryFlow -->|Email| RecoveryEmail[Email de Recuperação]
    RecoveryFlow -->|Retargeting| Retargeting[Ads de Retargeting]
    
    PushNotif --> Cart
    RecoveryEmail --> Cart
    Retargeting --> Cart
    
    %% Conexões de Retorno
    LoyaltyPoints --> Dashboard
    ReturnProcess --> Dashboard
    LiveChat --> Dashboard
    Chatbot --> Dashboard
    Ticket --> Dashboard
    
    %% Estilização
    classDef primary fill:#4F46E5,stroke:#312E81,color:#fff
    classDef secondary fill:#10B981,stroke:#047857,color:#fff
    classDef warning fill:#F59E0B,stroke:#D97706,color:#fff
    classDef danger fill:#EF4444,stroke:#B91C1C,color:#fff
    classDef info fill:#3B82F6,stroke:#1E40AF,color:#fff
    
    class Start,Dashboard,OrderConfirm primary
    class Cart,Checkout,Payment secondary
    class FraudCheck,PaymentFailed warning
    class Return,Support danger
    class Analytics,AIRec,MLForecast info