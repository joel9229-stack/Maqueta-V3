"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";

type RouteKey = "catalog" | "product" | "cart" | "checkout";

type Product = {
  id: string;
  brand: "Nike" | "adidas" | "ASICS" | "New Balance";
  name: string;
  price: number;
  originalPrice?: number;
  category: "Running" | "Lifestyle" | "Training" | "Trail";
  gender: "Hombre" | "Mujer" | "Unisex";
  badge?: string;
  rating: number;
  colors: number;
  sizes: number[];
  description: string;
  image: string;
  sourceUrl: string;
};

type CartItem = {
  product: Product;
  size: number;
  quantity: number;
};

declare global {
  interface Window {
    __abAnalyticsQueue?: Array<Record<string, unknown>>;
    posthog?: {
      capture?: (event: string, properties?: Record<string, unknown>) => void;
    };
    clarity?: (...args: unknown[]) => void;
  }
}

const PRODUCTS: Product[] = [
  {
    id: "adidas-ultraboost-5",
    brand: "adidas",
    name: "Ultraboost 5",
    price: 699,
    category: "Running",
    gender: "Hombre",
    badge: "Top ventas",
    rating: 4.8,
    colors: 3,
    sizes: [39, 40, 41, 42, 43],
    description: "Amortiguación premium para running diario y uso urbano.",
    image: "https://image.thum.io/get/width/900/crop/700/noanimate/https://www.adidas.pe/zapatillas-ultraboost-5/ID8847.html",
    sourceUrl: "https://www.adidas.pe/zapatillas-ultraboost-5/ID8847.html"
  },
  {
    id: "adidas-supernova-rise-blue",
    brand: "adidas",
    name: "Supernova Rise",
    price: 499,
    category: "Running",
    gender: "Hombre",
    rating: 4.6,
    colors: 2,
    sizes: [39, 40, 41, 42, 43],
    description: "Comodidad y soporte para carreras diarias.",
    image: "https://image.thum.io/get/width/900/crop/700/noanimate/https://www.adidas.pe/zapatillas-de-running-supernova-rise/IF9837.html",
    sourceUrl: "https://www.adidas.pe/zapatillas-de-running-supernova-rise/IF9837.html"
  },
  {
    id: "adidas-supernova-rise-purple",
    brand: "adidas",
    name: "Supernova Rise",
    price: 499,
    category: "Running",
    gender: "Hombre",
    rating: 4.5,
    colors: 2,
    sizes: [39, 40, 41, 42, 43],
    description: "Espuma Dreamstrike+ orientada a rodajes y confort.",
    image: "https://image.thum.io/get/width/900/crop/700/noanimate/https://www.adidas.pe/zapatillas-de-running-supernova-rise/IG5839.html",
    sourceUrl: "https://www.adidas.pe/zapatillas-de-running-supernova-rise/IG5839.html"
  },
  {
    id: "adidas-boston-12-white",
    brand: "adidas",
    name: "Adizero Boston 12",
    price: 659,
    category: "Running",
    gender: "Hombre",
    badge: "Rápidas",
    rating: 4.7,
    colors: 4,
    sizes: [40, 41, 42, 43, 44],
    description: "Modelo para distancias medias y largas con sensación propulsiva.",
    image: "https://image.thum.io/get/width/900/crop/700/noanimate/https://www.adidas.pe/zapatillas-adizero-boston-12/JI4476.html",
    sourceUrl: "https://www.adidas.pe/zapatillas-adizero-boston-12/JI4476.html"
  },
  {
    id: "adidas-boston-12-grey",
    brand: "adidas",
    name: "Adizero Boston 12",
    price: 659,
    category: "Running",
    gender: "Hombre",
    rating: 4.7,
    colors: 3,
    sizes: [40, 41, 42, 43, 44],
    description: "Entrenamiento veloz con perfil liviano y reactivo.",
    image: "https://image.thum.io/get/width/900/crop/700/noanimate/https://www.adidas.pe/zapatillas-adizero-boston-12/JI4473.html",
    sourceUrl: "https://www.adidas.pe/zapatillas-adizero-boston-12/JI4473.html"
  },
  {
    id: "nike-pegasus-41",
    brand: "Nike",
    name: "Pegasus 41",
    price: 649,
    category: "Running",
    gender: "Hombre",
    badge: "Icono",
    rating: 4.8,
    colors: 6,
    sizes: [39, 40, 41, 42, 43, 44],
    description: "Running diario con ReactX y Air Zoom.",
    image: "https://image.thum.io/get/width/900/crop/700/noanimate/https://www.nike.com/t/pegasus-41-mens-road-running-shoes-extra-wide-LMhfRGdO",
    sourceUrl: "https://www.nike.com/t/pegasus-41-mens-road-running-shoes-extra-wide-LMhfRGdO"
  },
  {
    id: "nike-vomero-18",
    brand: "Nike",
    name: "Vomero 18",
    price: 699,
    category: "Running",
    gender: "Hombre",
    rating: 4.7,
    colors: 5,
    sizes: [39, 40, 41, 42, 43, 44],
    description: "Máxima amortiguación para running cómodo de todos los días.",
    image: "https://image.thum.io/get/width/900/crop/700/noanimate/https://www.nike.com/t/vomero-18-mens-road-running-shoes-extra-wide-NzWnvcC8",
    sourceUrl: "https://www.nike.com/t/vomero-18-mens-road-running-shoes-extra-wide-NzWnvcC8"
  },
  {
    id: "nike-structure-26",
    brand: "Nike",
    name: "Structure 26",
    price: 629,
    category: "Running",
    gender: "Hombre",
    rating: 4.6,
    colors: 4,
    sizes: [39, 40, 41, 42, 43, 44],
    description: "Mayor estabilidad para corredores que buscan soporte.",
    image: "https://image.thum.io/get/width/900/crop/700/noanimate/https://www.nike.com/t/structure-26-mens-road-running-shoes-extra-wide-M4sx9fru",
    sourceUrl: "https://www.nike.com/t/structure-26-mens-road-running-shoes-extra-wide-M4sx9fru"
  },
  {
    id: "nike-journey-run",
    brand: "Nike",
    name: "Journey Run",
    price: 429,
    category: "Running",
    gender: "Hombre",
    rating: 4.4,
    colors: 4,
    sizes: [39, 40, 41, 42, 43],
    description: "Espuma alta y sensación suave para uso diario.",
    image: "https://image.thum.io/get/width/900/crop/700/noanimate/https://www.nike.com/t/journey-run-mens-road-running-shoes-J7Vp29",
    sourceUrl: "https://www.nike.com/t/journey-run-mens-road-running-shoes-J7Vp29"
  },
  {
    id: "nike-revolution-8",
    brand: "Nike",
    name: "Revolution 8",
    price: 299,
    category: "Running",
    gender: "Hombre",
    badge: "Entrada",
    rating: 4.3,
    colors: 8,
    sizes: [39, 40, 41, 42, 43],
    description: "Alternativa más accesible para entrenamiento ligero.",
    image: "https://image.thum.io/get/width/900/crop/700/noanimate/https://www.nike.com/t/revolution-8-mens-road-running-shoes-U0b8oy8S",
    sourceUrl: "https://www.nike.com/t/revolution-8-mens-road-running-shoes-U0b8oy8S"
  },
  {
    id: "asics-gel-nimbus-27",
    brand: "ASICS",
    name: "GEL-NIMBUS 27",
    price: 629,
    category: "Running",
    gender: "Hombre",
    badge: "Premium",
    rating: 4.8,
    colors: 4,
    sizes: [39, 40, 41, 42, 43, 44],
    description: "Pisada suave y estable para alto kilometraje.",
    image: "https://image.thum.io/get/width/900/crop/700/noanimate/https://www.asics.com/us/en-us/product/gel-nimbus-27-wide/p/ANA_1011B956-500.html",
    sourceUrl: "https://www.asics.com/us/en-us/product/gel-nimbus-27-wide/p/ANA_1011B956-500.html"
  },
  {
    id: "asics-novablast-5-white",
    brand: "ASICS",
    name: "NOVABLAST 5",
    price: 569,
    category: "Running",
    gender: "Hombre",
    rating: 4.7,
    colors: 3,
    sizes: [39, 40, 41, 42, 43, 44],
    description: "Geometría orientada a rebote y retorno de energía.",
    image: "https://image.thum.io/get/width/900/crop/700/noanimate/https://www.asics.com/us/en-us/novablast--5/p/ANA_1011B974-100.html",
    sourceUrl: "https://www.asics.com/us/en-us/novablast--5/p/ANA_1011B974-100.html"
  },
  {
    id: "asics-novablast-5-black",
    brand: "ASICS",
    name: "NOVABLAST 5",
    price: 569,
    category: "Running",
    gender: "Hombre",
    rating: 4.7,
    colors: 3,
    sizes: [39, 40, 41, 42, 43, 44],
    description: "Versión oscura con foco en training y confort.",
    image: "https://image.thum.io/get/width/900/crop/700/noanimate/https://www.asics.com/us/en-us/novablast--5/p/ANA_1011B974-002.html",
    sourceUrl: "https://www.asics.com/us/en-us/novablast--5/p/ANA_1011B974-002.html"
  },
  {
    id: "asics-magic-speed-4",
    brand: "ASICS",
    name: "MAGIC SPEED 4",
    price: 649,
    category: "Running",
    gender: "Hombre",
    badge: "Racing",
    rating: 4.5,
    colors: 2,
    sizes: [40, 41, 42, 43, 44],
    description: "Placa esculpida para una transición más propulsiva.",
    image: "https://image.thum.io/get/width/900/crop/700/noanimate/https://www.asics.com/us/en-us/magic-speed-4/p/ANA_1011B875-750.html",
    sourceUrl: "https://www.asics.com/us/en-us/magic-speed-4/p/ANA_1011B875-750.html"
  },
  {
    id: "asics-gt-2000-13",
    brand: "ASICS",
    name: "GT-2000 13",
    price: 589,
    category: "Running",
    gender: "Hombre",
    rating: 4.5,
    colors: 3,
    sizes: [39, 40, 41, 42, 43, 44],
    description: "Soporte adaptativo y transición balanceada.",
    image: "https://image.thum.io/get/width/900/crop/700/noanimate/https://www.asics.com/us/en-us/gt-2000-13-road-tested/p/ANA_R012B666-002.html",
    sourceUrl: "https://www.asics.com/us/en-us/gt-2000-13-road-tested/p/ANA_R012B666-002.html"
  },
  {
    id: "newbalance-1080v14",
    brand: "New Balance",
    name: "Fresh Foam X 1080v14",
    price: 699,
    category: "Running",
    gender: "Hombre",
    badge: "Best seller",
    rating: 4.8,
    colors: 4,
    sizes: [39, 40, 41, 42, 43, 44],
    description: "Amortiguación Fresh Foam X para uso diario y largos.",
    image: "https://image.thum.io/get/width/900/crop/700/noanimate/https://www.newbalance.com/pd/fresh-foam-x-1080v14/M108014S-D-10.html",
    sourceUrl: "https://www.newbalance.com/pd/fresh-foam-x-1080v14/M108014S-D-10.html"
  },
  {
    id: "newbalance-880v15",
    brand: "New Balance",
    name: "Fresh Foam X 880v15",
    price: 629,
    category: "Running",
    gender: "Hombre",
    rating: 4.6,
    colors: 3,
    sizes: [39, 40, 41, 42, 43, 44],
    description: "Runner cotidiano con upper estructurado y cómodo.",
    image: "https://image.thum.io/get/width/900/crop/700/noanimate/https://www.newbalance.com/pd/fresh-foam-x-880v15/M880V15-48603.html",
    sourceUrl: "https://www.newbalance.com/pd/fresh-foam-x-880v15/M880V15-48603.html"
  },
  {
    id: "newbalance-860v14",
    brand: "New Balance",
    name: "Fresh Foam X 860v14",
    price: 649,
    category: "Running",
    gender: "Hombre",
    rating: 4.6,
    colors: 3,
    sizes: [39, 40, 41, 42, 43, 44],
    description: "Estabilidad y confort para alto kilometraje.",
    image: "https://image.thum.io/get/width/900/crop/700/noanimate/https://www.newbalance.com/pd/fresh-foam-x-860v14/M860V14-45483-PMG-NA.html",
    sourceUrl: "https://www.newbalance.com/pd/fresh-foam-x-860v14/M860V14-45483-PMG-NA.html"
  },
  {
    id: "newbalance-fuelcell-rebel-v5",
    brand: "New Balance",
    name: "FuelCell Rebel v5",
    price: 599,
    category: "Running",
    gender: "Hombre",
    badge: "Ligera",
    rating: 4.7,
    colors: 3,
    sizes: [39, 40, 41, 42, 43, 44],
    description: "Perfil ligero y sensación rápida para ritmos ágiles.",
    image: "https://image.thum.io/get/width/900/crop/700/noanimate/https://www.newbalance.com/pd/fuelcell-rebel-v5/MFCXV5-50690.html",
    sourceUrl: "https://www.newbalance.com/pd/fuelcell-rebel-v5/MFCXV5-50690.html"
  },
  {
    id: "newbalance-more-v6",
    brand: "New Balance",
    name: "Fresh Foam X More v6",
    price: 679,
    category: "Running",
    gender: "Hombre",
    rating: 4.6,
    colors: 2,
    sizes: [39, 40, 41, 42, 43, 44],
    description: "Max cushioning para comodidad y uso extendido.",
    image: "https://image.thum.io/get/width/900/crop/700/noanimate/https://www.newbalance.com/pd/more-v6/MMORV6-50399.html",
    sourceUrl: "https://www.newbalance.com/pd/more-v6/MMORV6-50399.html"
  }
];

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("es-PE", {
    style: "currency",
    currency: "PEN",
    maximumFractionDigits: 0
  }).format(value);

function slugify(input: string) {
  return input.toLowerCase().replace(/\s+/g, "-");
}

function track(event: string, payload: Record<string, unknown> = {}) {
  const body = {
    event,
    payload,
    path: typeof window !== "undefined" ? window.location.pathname : "/",
    ts: new Date().toISOString()
  };

  if (typeof window !== "undefined") {
    window.__abAnalyticsQueue = window.__abAnalyticsQueue || [];
    window.__abAnalyticsQueue.push(body);
    window.posthog?.capture?.(event, payload);
    window.clarity?.("event", event);
    console.log("[AB_TRACK]", body);
  }
}

export default function Page() {
  const [route, setRoute] = useState<RouteKey>("catalog");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [search, setSearch] = useState("");
  const [brandFilter, setBrandFilter] = useState<string>("Todas");
  const [sortBy, setSortBy] = useState<string>("featured");
  const [promoCode, setPromoCode] = useState("");
  const [email, setEmail] = useState("");
  const [shipping, setShipping] = useState("delivery");
  const sessionStart = useRef<number>(Date.now());
  const routeStart = useRef<number>(Date.now());
  const routeRef = useRef<RouteKey>("catalog");
  const maxScroll = useRef<number>(0);
  const scrollMilestones = useRef(new Set<number>());

  const filteredProducts = useMemo(() => {
    const normalized = search.trim().toLowerCase();
    let results = PRODUCTS.filter((p) => {
      const brandMatch = brandFilter === "Todas" || p.brand === brandFilter;
      const textMatch =
        !normalized ||
        [p.name, p.brand, p.description, p.category].join(" ").toLowerCase().includes(normalized);
      return brandMatch && textMatch;
    });

    switch (sortBy) {
      case "price-asc":
        results = [...results].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        results = [...results].sort((a, b) => b.price - a.price);
        break;
      case "rating":
        results = [...results].sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }

    return results;
  }, [search, brandFilter, sortBy]);

  const cartItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const shippingCost = shipping === "pickup" ? 0 : subtotal > 500 ? 0 : 19;
  const discount = promoCode.toUpperCase() === "TESIS10" ? Math.round(subtotal * 0.1) : 0;
  const total = Math.max(0, subtotal + shippingCost - discount);

  const goToRoute = (nextRoute: RouteKey, context: Record<string, unknown> = {}) => {
    const now = Date.now();
    track("route_exit", {
      from_route: route,
      time_on_route_seconds: Math.round((now - routeStart.current) / 1000),
      ...context
    });
    routeStart.current = now;
    setRoute(nextRoute);
    routeRef.current = nextRoute;
    track("route_enter", { to_route: nextRoute, ...context });
  };

  const openProduct = (product: Product) => {
    setSelectedProduct(product);
    setSelectedSize(product.sizes[0]);
    track("product_click", {
      from_route: route,
      product_id: product.id,
      brand: product.brand,
      price: product.price,
      source_url: product.sourceUrl
    });
    goToRoute("product", {
      conversion_step: "catalog_to_product",
      product_id: product.id
    });
  };

  const addToCart = () => {
    if (!selectedProduct || !selectedSize) return;

    setCart((prev) => {
      const existing = prev.find(
        (item) => item.product.id === selectedProduct.id && item.size === selectedSize
      );
      if (existing) {
        return prev.map((item) =>
          item.product.id === selectedProduct.id && item.size === selectedSize
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product: selectedProduct, size: selectedSize, quantity: 1 }];
    });

    track("add_to_cart", {
      product_id: selectedProduct.id,
      brand: selectedProduct.brand,
      size: selectedSize,
      cart_items_after_add: cartItems + 1,
      cart_value_after_add: subtotal + selectedProduct.price
    });
  };

  const removeFromCart = (productId: string, size: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId && item.size === size
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );

    track("remove_from_cart", { product_id: productId, size });
  };

  const beginCheckout = () => {
    track("begin_checkout", {
      items: cart.map((item) => ({
        product_id: item.product.id,
        quantity: item.quantity,
        size: item.size
      })),
      subtotal,
      shipping_method: shipping,
      conversion_step: "cart_to_checkout"
    });
    goToRoute("checkout", { conversion_step: "cart_to_checkout" });
  };

  const submitCheckout = () => {
    track("checkout_submit", {
      email,
      shipping_method: shipping,
      cart_items: cartItems,
      subtotal,
      discount,
      shipping_cost: shippingCost,
      total,
      note: "Evento listo para ser interceptado por PostHog, GTM o endpoint propio. No procesa pago real."
    });

    alert("Checkout de prueba enviado. Revisa la consola para ver el tracking.");
  };

  useEffect(() => {
    track("session_start", {
      experiment_variant: "control",
      device_type: window.innerWidth < 768 ? "mobile" : "desktop",
      viewport_w: window.innerWidth,
      viewport_h: window.innerHeight,
      referrer: document.referrer || "direct"
    });

    track("route_enter", { to_route: "catalog", landing: true });

    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      track("ui_click", {
        text: target?.textContent?.trim()?.slice(0, 80) || "",
        tag: target?.tagName || "unknown",
        id: target?.id || "",
        classes: target?.className || ""
      });
    };

    const onScroll = () => {
      const scrollTop = window.scrollY;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const depth = height > 0 ? Math.round((scrollTop / height) * 100) : 100;
      maxScroll.current = Math.max(maxScroll.current, depth);

      [25, 50, 75, 90].forEach((milestone) => {
        if (depth >= milestone && !scrollMilestones.current.has(milestone)) {
          scrollMilestones.current.add(milestone);
          track("scroll_depth", { route: routeRef.current, milestone });
        }
      });
    };

    const onBeforeUnload = () => {
      track("session_end", {
        session_seconds: Math.round((Date.now() - sessionStart.current) / 1000),
        max_scroll_depth: maxScroll.current,
        last_route: routeRef.current
      });
    };

    window.addEventListener("click", onClick, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("beforeunload", onBeforeUnload);

    return () => {
      window.removeEventListener("click", onClick);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("beforeunload", onBeforeUnload);
    };
  }, []);

  useEffect(() => {
    track("catalog_impression", {
      visible_products: filteredProducts.length,
      search,
      brand_filter: brandFilter,
      sort_by: sortBy
    });
  }, [filteredProducts.length, search, brandFilter, sortBy]);

  const brands = ["Todas", "Nike", "adidas", "ASICS", "New Balance"];

  return (
    <main style={styles.page}>
      <header style={styles.header}>
        <div>
          <p style={styles.eyebrow}>CONTROL SITE · TESIS A/B</p>
          <h1 style={styles.title}>SneakerLab</h1>
          <p style={styles.subtitle}>
            Ecommerce base de calzado sin asistente de IA. Incluye catálogo, ficha de producto,
            carrito y checkout de prueba con tracking preparado.
          </p>
        </div>

        <div style={styles.headerActions}>
          <button style={styles.secondaryButton} onClick={() => goToRoute("catalog")}>
            Catálogo
          </button>
          <button style={styles.primaryButton} onClick={() => goToRoute("cart")}>
            Carrito ({cartItems})
          </button>
        </div>
      </header>

      <section style={styles.hero} className="responsive-hero">
        <div>
          <span style={styles.heroBadge}>Variante Control</span>
          <h2 style={styles.heroTitle}>Compra zapatillas de marcas reales con una experiencia retail clásica</h2>
          <p style={styles.heroText}>
            Esta versión está pensada para que luego la compares contra la variante experimental con chat de IA.
          </p>
        </div>
        <div style={styles.metricsBox}>
          <strong style={{ fontSize: 18 }}>Tracking listo para capturar</strong>
          <ul style={styles.metricList}>
            <li>Clicks</li>
            <li>Scroll depth</li>
            <li>Tiempo por ruta</li>
            <li>Catálogo → ficha → carrito → checkout</li>
            <li>Items agregados al carrito</li>
          </ul>
        </div>
      </section>

      {route === "catalog" && (
        <>
          <section style={styles.filtersBar} className="responsive-filters">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar por marca, modelo o categoría"
              style={styles.input}
            />

            <select value={brandFilter} onChange={(e) => setBrandFilter(e.target.value)} style={styles.select}>
              {brands.map((brand) => (
                <option key={brand} value={brand}>
                  {brand}
                </option>
              ))}
            </select>

            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} style={styles.select}>
              <option value="featured">Destacados</option>
              <option value="price-asc">Precio: menor a mayor</option>
              <option value="price-desc">Precio: mayor a menor</option>
              <option value="rating">Mejor rating</option>
            </select>
          </section>

          <section style={styles.grid}>
            {filteredProducts.map((product) => (
              <article key={product.id} style={styles.card}>
                <button style={styles.imageButton} onClick={() => openProduct(product)}>
                  <img src={product.image} alt={product.name} style={styles.productImage} />
                </button>

                <div style={styles.cardBody}>
                  <div style={styles.cardTopRow}>
                    <span style={styles.brand}>{product.brand}</span>
                    {product.badge ? <span style={styles.badge}>{product.badge}</span> : null}
                  </div>

                  <button style={styles.productNameButton} onClick={() => openProduct(product)}>
                    {product.name}
                  </button>

                  <p style={styles.description}>{product.description}</p>

                  <div style={styles.metaRow}>
                    <span>⭐ {product.rating}</span>
                    <span>{product.colors} colores</span>
                    <span>{product.gender}</span>
                  </div>

                  <div style={styles.priceRow}>
                    <strong>{formatCurrency(product.price)}</strong>
                    {product.originalPrice ? (
                      <span style={styles.oldPrice}>{formatCurrency(product.originalPrice)}</span>
                    ) : null}
                  </div>

                  <div style={styles.cardFooter}>
                    <button style={styles.secondaryButton} onClick={() => openProduct(product)}>
                      Ver ficha
                    </button>
                    <a
                      href={product.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      style={styles.linkButton}
                      onClick={() =>
                        track("outbound_product_source_click", {
                          product_id: product.id,
                          source_url: product.sourceUrl
                        })
                      }
                    >
                      Fuente
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </section>
        </>
      )}

      {route === "product" && selectedProduct && (
        <section style={styles.productLayout} className="responsive-product">
          <div style={styles.productGalleryBox}>
            <img src={selectedProduct.image} alt={selectedProduct.name} style={styles.productHeroImage} />
          </div>

          <div style={styles.productInfoBox}>
            <p style={styles.brand}>{selectedProduct.brand}</p>
            <h2 style={styles.productTitle}>{selectedProduct.name}</h2>
            <p style={styles.description}>{selectedProduct.description}</p>

            <div style={styles.metaRow}>
              <span>⭐ {selectedProduct.rating}</span>
              <span>{selectedProduct.colors} colores</span>
              <span>{selectedProduct.category}</span>
            </div>

            <p style={styles.bigPrice}>{formatCurrency(selectedProduct.price)}</p>

            <div>
              <p style={styles.label}>Talla</p>
              <div style={styles.sizeGrid}>
                {selectedProduct.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => {
                      setSelectedSize(size);
                      track("size_select", {
                        product_id: selectedProduct.id,
                        size
                      });
                    }}
                    style={{
                      ...styles.sizeButton,
                      ...(selectedSize === size ? styles.sizeButtonActive : {})
                    }}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div style={styles.productActions}>
              <button style={styles.primaryButton} onClick={addToCart}>
                Agregar al carrito
              </button>
              <button
                style={styles.secondaryButton}
                onClick={() => {
                  addToCart();
                  goToRoute("cart", {
                    conversion_step: "product_to_cart",
                    product_id: selectedProduct.id
                  });
                }}
              >
                Ir al carrito
              </button>
            </div>

            <div style={styles.infoPanel}>
              <p style={styles.label}>Tracking de esta vista</p>
              <p style={styles.mutedText}>
                Cada interacción empuja eventos a <code>window.__abAnalyticsQueue</code> para que luego lo conectes
                con PostHog, GTM, Segment o un endpoint propio.
              </p>
            </div>
          </div>
        </section>
      )}

      {route === "cart" && (
        <section style={styles.cartLayout} className="responsive-cart">
          <div style={styles.cartBox}>
            <h2 style={styles.sectionTitle}>Carrito</h2>
            {cart.length === 0 ? (
              <div style={styles.emptyState}>
                <p>Aún no agregaste productos.</p>
                <button style={styles.primaryButton} onClick={() => goToRoute("catalog")}>
                  Volver al catálogo
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div key={`${item.product.id}-${item.size}`} style={styles.cartItem}>
                  <img src={item.product.image} alt={item.product.name} style={styles.cartImage} />
                  <div style={{ flex: 1 }}>
                    <strong>{item.product.name}</strong>
                    <p style={styles.mutedText}>{item.product.brand} · Talla {item.size}</p>
                    <p style={styles.mutedText}>Cantidad: {item.quantity}</p>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <strong>{formatCurrency(item.product.price * item.quantity)}</strong>
                    <div>
                      <button style={styles.smallLinkButton} onClick={() => removeFromCart(item.product.id, item.size)}>
                        Quitar
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          <aside style={styles.summaryBox}>
            <h3 style={styles.sectionTitle}>Resumen</h3>
            <div style={styles.summaryRow}>
              <span>Productos</span>
              <span>{cartItems}</span>
            </div>
            <div style={styles.summaryRow}>
              <span>Subtotal</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            <div style={styles.summaryRow}>
              <span>Descuento</span>
              <span>-{formatCurrency(discount)}</span>
            </div>
            <div style={styles.summaryRow}>
              <span>Despacho</span>
              <span>{formatCurrency(shippingCost)}</span>
            </div>
            <div style={{ ...styles.summaryRow, fontWeight: 700, fontSize: 18 }}>
              <span>Total</span>
              <span>{formatCurrency(total)}</span>
            </div>

            <input
              value={promoCode}
              onChange={(e) => {
                setPromoCode(e.target.value);
                track("promo_code_typed", { value: e.target.value });
              }}
              placeholder="Cupón (prueba TESIS10)"
              style={styles.input}
            />

            <div style={styles.radioGroup}>
              <label style={styles.radioLabel}>
                <input
                  type="radio"
                  checked={shipping === "delivery"}
                  onChange={() => {
                    setShipping("delivery");
                    track("shipping_method_select", { shipping_method: "delivery" });
                  }}
                />
                Despacho a domicilio
              </label>
              <label style={styles.radioLabel}>
                <input
                  type="radio"
                  checked={shipping === "pickup"}
                  onChange={() => {
                    setShipping("pickup");
                    track("shipping_method_select", { shipping_method: "pickup" });
                  }}
                />
                Retiro en tienda
              </label>
            </div>

            <button disabled={cart.length === 0} style={styles.primaryButton} onClick={beginCheckout}>
              Continuar al pago
            </button>
          </aside>
        </section>
      )}

      {route === "checkout" && (
        <section style={styles.checkoutLayout} className="responsive-checkout">
          <div style={styles.checkoutBox}>
            <h2 style={styles.sectionTitle}>Despacho y pago</h2>
            <div style={styles.formGrid}>
              <div>
                <label style={styles.label}>Correo</label>
                <input
                  style={styles.input}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    track("field_change", { field: "email" });
                  }}
                  placeholder="correo@ejemplo.com"
                />
              </div>
              <div>
                <label style={styles.label}>Nombre</label>
                <input style={styles.input} placeholder="Nombre completo" />
              </div>
              <div>
                <label style={styles.label}>Dirección</label>
                <input style={styles.input} placeholder="Av. Ejemplo 123" />
              </div>
              <div>
                <label style={styles.label}>Distrito</label>
                <input style={styles.input} placeholder="Miraflores" />
              </div>
              <div>
                <label style={styles.label}>Tarjeta</label>
                <input style={styles.input} placeholder="4111 1111 1111 1111" />
              </div>
              <div>
                <label style={styles.label}>Fecha / CVV</label>
                <input style={styles.input} placeholder="12/28 · 123" />
              </div>
            </div>

            <button style={styles.primaryButton} onClick={submitCheckout}>
              Finalizar compra de prueba
            </button>
          </div>

          <aside style={styles.summaryBox}>
            <h3 style={styles.sectionTitle}>Tu orden</h3>
            {cart.map((item) => (
              <div key={slugify(`${item.product.id}-${item.size}`)} style={styles.summaryRow}>
                <span>
                  {item.product.name} x{item.quantity}
                </span>
                <span>{formatCurrency(item.product.price * item.quantity)}</span>
              </div>
            ))}
            <hr style={styles.hr} />
            <div style={styles.summaryRow}>
              <span>Subtotal</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            <div style={styles.summaryRow}>
              <span>Despacho</span>
              <span>{formatCurrency(shippingCost)}</span>
            </div>
            <div style={styles.summaryRow}>
              <span>Descuento</span>
              <span>-{formatCurrency(discount)}</span>
            </div>
            <div style={{ ...styles.summaryRow, fontWeight: 700 }}>
              <span>Total</span>
              <span>{formatCurrency(total)}</span>
            </div>
          </aside>
        </section>
      )}
    </main>
  );
}

const styles: Record<string, CSSProperties> = {
  page: {
    minHeight: "100vh",
    background: "#f6f7fb",
    color: "#111827",
    fontFamily: "Inter, Arial, sans-serif",
    padding: "24px"
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    gap: "20px",
    alignItems: "flex-start",
    flexWrap: "wrap",
    marginBottom: "24px"
  },
  eyebrow: { margin: 0, color: "#4f46e5", fontWeight: 700, letterSpacing: 1 },
  title: { margin: "4px 0", fontSize: "clamp(28px, 4vw, 44px)" },
  subtitle: { maxWidth: 760, margin: 0, color: "#4b5563", lineHeight: 1.5 },
  headerActions: { display: "flex", gap: 12, flexWrap: "wrap" },
  hero: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 2fr) minmax(280px, 1fr)",
    gap: 16,
    background: "linear-gradient(135deg, #111827 0%, #1f2937 100%)",
    color: "white",
    padding: 24,
    borderRadius: 24,
    marginBottom: 24
  },
  heroBadge: {
    display: "inline-block",
    background: "rgba(255,255,255,0.14)",
    borderRadius: 999,
    padding: "6px 12px",
    fontSize: 12,
    marginBottom: 12
  },
  heroTitle: { fontSize: "clamp(24px, 3vw, 36px)", margin: "0 0 12px" },
  heroText: { margin: 0, color: "#d1d5db", lineHeight: 1.6, maxWidth: 720 },
  metricsBox: {
    background: "rgba(255,255,255,0.08)",
    border: "1px solid rgba(255,255,255,0.12)",
    borderRadius: 20,
    padding: 20,
    alignSelf: "stretch"
  },
  metricList: { margin: "12px 0 0", paddingLeft: 18, lineHeight: 1.8 },
  filtersBar: {
    display: "grid",
    gridTemplateColumns: "2fr 1fr 1fr",
    gap: 12,
    marginBottom: 20
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: 16
  },
  card: {
    background: "white",
    borderRadius: 24,
    overflow: "hidden",
    border: "1px solid #e5e7eb",
    boxShadow: "0 12px 30px rgba(17, 24, 39, 0.06)",
    display: "flex",
    flexDirection: "column"
  },
  imageButton: { border: 0, background: "#f3f4f6", padding: 0, cursor: "pointer" },
  productImage: { width: "100%", height: 240, objectFit: "cover", display: "block" },
  cardBody: { padding: 16, display: "grid", gap: 10 },
  cardTopRow: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 },
  brand: { color: "#4f46e5", fontWeight: 700, fontSize: 13, margin: 0 },
  badge: {
    background: "#eef2ff",
    color: "#3730a3",
    fontSize: 12,
    borderRadius: 999,
    padding: "4px 10px"
  },
  productNameButton: {
    background: "transparent",
    border: 0,
    padding: 0,
    textAlign: "left",
    fontWeight: 700,
    fontSize: 18,
    cursor: "pointer",
    color: "#111827"
  },
  description: { margin: 0, color: "#4b5563", lineHeight: 1.5 },
  metaRow: { display: "flex", flexWrap: "wrap", gap: 10, color: "#6b7280", fontSize: 13 },
  priceRow: { display: "flex", alignItems: "center", gap: 10, fontSize: 20 },
  oldPrice: { color: "#9ca3af", textDecoration: "line-through", fontSize: 14 },
  cardFooter: { display: "flex", justifyContent: "space-between", gap: 10, flexWrap: "wrap" },
  productLayout: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1.2fr) minmax(320px, 0.8fr)",
    gap: 20
  },
  productGalleryBox: {
    background: "white",
    borderRadius: 24,
    border: "1px solid #e5e7eb",
    padding: 20
  },
  productHeroImage: { width: "100%", height: 520, objectFit: "cover", borderRadius: 18 },
  productInfoBox: {
    background: "white",
    borderRadius: 24,
    border: "1px solid #e5e7eb",
    padding: 24,
    display: "grid",
    gap: 16,
    alignContent: "start"
  },
  productTitle: { margin: 0, fontSize: 32 },
  bigPrice: { margin: 0, fontSize: 34, fontWeight: 800 },
  label: { margin: 0, fontWeight: 700, fontSize: 14 },
  sizeGrid: { display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10 },
  sizeButton: {
    border: "1px solid #d1d5db",
    background: "white",
    borderRadius: 12,
    padding: "10px 14px",
    cursor: "pointer"
  },
  sizeButtonActive: { background: "#111827", color: "white", borderColor: "#111827" },
  productActions: { display: "flex", gap: 12, flexWrap: "wrap" },
  infoPanel: {
    background: "#f9fafb",
    border: "1px solid #e5e7eb",
    padding: 16,
    borderRadius: 18
  },
  mutedText: { color: "#6b7280", margin: 0, lineHeight: 1.5 },
  cartLayout: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 2fr) minmax(320px, 1fr)",
    gap: 20
  },
  cartBox: {
    background: "white",
    borderRadius: 24,
    border: "1px solid #e5e7eb",
    padding: 24
  },
  sectionTitle: { marginTop: 0, marginBottom: 16 },
  emptyState: {
    minHeight: 220,
    display: "grid",
    placeItems: "center",
    textAlign: "center",
    gap: 10
  },
  cartItem: {
    display: "grid",
    gridTemplateColumns: "96px 1fr auto",
    gap: 16,
    alignItems: "center",
    padding: "14px 0",
    borderBottom: "1px solid #f3f4f6"
  },
  cartImage: { width: 96, height: 96, objectFit: "cover", borderRadius: 16 },
  summaryBox: {
    background: "white",
    borderRadius: 24,
    border: "1px solid #e5e7eb",
    padding: 24,
    alignSelf: "start",
    display: "grid",
    gap: 14
  },
  summaryRow: { display: "flex", justifyContent: "space-between", gap: 14 },
  radioGroup: { display: "grid", gap: 10 },
  radioLabel: {
    display: "flex",
    gap: 10,
    alignItems: "center",
    padding: 12,
    border: "1px solid #e5e7eb",
    borderRadius: 14
  },
  checkoutLayout: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 2fr) minmax(320px, 1fr)",
    gap: 20
  },
  checkoutBox: {
    background: "white",
    borderRadius: 24,
    border: "1px solid #e5e7eb",
    padding: 24
  },
  formGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: 14,
    marginBottom: 18
  },
  input: {
    width: "100%",
    padding: "12px 14px",
    borderRadius: 14,
    border: "1px solid #d1d5db",
    fontSize: 14
  },
  select: {
    width: "100%",
    padding: "12px 14px",
    borderRadius: 14,
    border: "1px solid #d1d5db",
    fontSize: 14,
    background: "white"
  },
  primaryButton: {
    border: 0,
    background: "#111827",
    color: "white",
    borderRadius: 14,
    padding: "12px 16px",
    fontWeight: 700,
    cursor: "pointer"
  },
  secondaryButton: {
    border: "1px solid #d1d5db",
    background: "white",
    color: "#111827",
    borderRadius: 14,
    padding: "12px 16px",
    fontWeight: 700,
    cursor: "pointer"
  },
  linkButton: {
    textDecoration: "none",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    border: "1px solid #d1d5db",
    color: "#111827",
    borderRadius: 14,
    padding: "12px 16px",
    fontWeight: 700
  },
  smallLinkButton: {
    marginTop: 8,
    background: "transparent",
    border: 0,
    color: "#dc2626",
    cursor: "pointer",
    padding: 0
  },
  hr: { border: 0, borderTop: "1px solid #e5e7eb", width: "100%" }
};
