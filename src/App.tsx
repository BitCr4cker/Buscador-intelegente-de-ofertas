import React, { useState, useEffect } from "react";
import { 
  Search, 
  Tag, 
  Gamepad2, 
  Laptop, 
  Home as HomeIcon, 
  GraduationCap, 
  Sparkles, 
  Bell, 
  User, 
  Trash2, 
  Copy, 
  Check, 
  AlertTriangle, 
  TrendingDown, 
  Settings, 
  Award, 
  ShieldCheck, 
  Coins, 
  Coffee, 
  LogOut, 
  Percent, 
  Calendar, 
  ExternalLink,
  ChevronDown,
  Info,
  Layers,
  Sliders,
  DollarSign,
  Briefcase,
  BookOpen,
  MessageSquare,
  Send,
  Zap
} from "lucide-react";
import { ProductOffer, Coupon, PriceAlert, UserProfile, AppStatistics, StorePrice } from "./types";

export default function App() {
  // --- STATE ---
  const [activeTab, setActiveTab] = useState<"catalog" | "coupons" | "alerts" | "chat" | "admin" | "docs">("catalog");
  const [selectedSubCategory, setSelectedSubCategory] = useState<string>("");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedSort, setSelectedSort] = useState<string>("discount");

  // AI Chat and Live Scan states
  const [chatMessages, setChatMessages] = useState<{ role: "user" | "assistant"; content: string }[]>([
    { 
      role: "assistant", 
      content: "¡Hola! Soy **BargainBot**, tu asistente experto de ahorro inteligente con Inteligencia Artificial. ¿Qué artículo o servicio te gustaría comprar hoy? Te ayudaré a comparar precios, encontrar cupones activos o planificar presupuestos." 
    }
  ]);
  const [chatInput, setChatInput] = useState<string>("");
  const [sendingChat, setSendingChat] = useState<boolean>(false);
  const [liveScanning, setLiveScanning] = useState<boolean>(false);
  const [customLiveInput, setCustomLiveInput] = useState<string>("");
  
  // Products and Coupons
  const [productList, setProductList] = useState<(ProductOffer)[]>([]);
  const [couponList, setCouponList] = useState<Coupon[]>([]);
  const [alertsList, setAlertsList] = useState<PriceAlert[]>([]);
  const [appStats, setAppStats] = useState<AppStatistics | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);

  // Interaction State
  const [selectedProduct, setSelectedProduct] = useState<ProductOffer | null>(null);
  const [copiedCouponId, setCopiedCouponId] = useState<string | null>(null);
  const [alertFormPrice, setAlertFormPrice] = useState<number>(0);
  const [toastMessage, setToastMessage] = useState<{ text: string; type: "success" | "error" } | null>(null);
  const [loading, setLoading] = useState<{ [key: string]: boolean }>({});

  // Autocomplete state
  const [autocompletes, setAutocompletes] = useState<string[]>([]);
  const [showAutocompletes, setShowAutocompletes] = useState<boolean>(false);

  // AI-generated states
  const [aiRecommendations, setAiRecommendations] = useState<{ productId: string; reason: string }[]>([]);
  const [aiCouponAudits, setAiCouponAudits] = useState<{ [couponId: string]: { trustScore: number; verdict: string; analysis: string; offline?: boolean } }>({});
  const [aiInsights, setAiInsights] = useState<{ [productId: string]: { summary: string; cheaperAlternative: string; aiInsight: string; offline?: boolean } }>({});

  // GDPR Consent state
  const [gdprConsent, setGdprConsent] = useState<boolean>(() => {
    return localStorage.getItem("ofertas_gdpr_consented") === "true";
  });

  // Admin states
  const [adminProductForm, setAdminProductForm] = useState<Partial<ProductOffer>>({
    title: "",
    category: "Tecnología y electrónica",
    subCategory: "tech",
    description: "",
    imageUrl: "https://images.unsplash.com/photo-1542751571-c7188bca0639?auto=format&fit=crop&w=500&q=80",
    rating: 4.5,
    reviewCount: 15,
    originalPrice: 100,
    currentPrice: 75,
    tags: []
  });

  const [adminCouponForm, setAdminCouponForm] = useState<Partial<Coupon>>({
    code: "",
    storeName: "Amazon",
    description: "",
    discountValue: "20%",
    successRate: 90,
    expiryDate: "2026-12-31",
    category: "Tecnología y electrónica"
  });

  // Load basic data
  const fetchData = async () => {
    try {
      setLoading(prev => ({ ...prev, init: true }));
      
      const pRes = await fetch(`/api/products?subCategory=${selectedSubCategory}&q=${searchQuery}&sortBy=${selectedSort}`);
      const cRes = await fetch("/api/coupons");
      const aRes = await fetch("/api/alerts");
      const uRes = await fetch("/api/user");
      const sRes = await fetch("/api/stats");

      if (pRes.ok) setProductList(await pRes.json());
      if (cRes.ok) setCouponList(await cRes.json());
      if (aRes.ok) setAlertsList(await aRes.json());
      if (uRes.ok) setUserProfile(await uRes.json());
      if (sRes.ok) setAppStats(await sRes.json());
    } catch (error) {
      console.error("Error fetching data:", error);
      showToast("Error de conexión al cargar datos de ofertas", "error");
    } finally {
      setLoading(prev => ({ ...prev, init: false }));
    }
  };

  // Re-fetch custom queries
  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      fetchProducts();
    }, 200);
    return () => clearTimeout(delayDebounce);
  }, [selectedSubCategory, searchQuery, selectedSort]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await fetch(`/api/products?subCategory=${selectedSubCategory}&q=${searchQuery}&sortBy=${selectedSort}`);
      if (res.ok) {
        setProductList(await res.json());
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Smart Autocomplete Suggestions Generator
  useEffect(() => {
    if (!searchQuery.trim()) {
      setAutocompletes([]);
      return;
    }
    const terms = [
      "Samsung Galaxy", "PlayStation V", "Elden Ring", "Zelda", "Curso gratis", 
      "Airfryer Cosori", "Silla Ergonómica", "Vuelos París", "Zapatillas Nike",
      "Muebles nórdicos", "Software descuento", "Licencia Windows"
    ];
    const filtered = terms.filter(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    setAutocompletes(filtered);
  }, [searchQuery]);

  const handleAutocompleteClick = (term: string) => {
    setSearchQuery(term);
    setShowAutocompletes(false);
    // Log search history with server
    fetch("/api/search-log", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: term, categorySelected: selectedSubCategory })
    });
  };

  const executeSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setShowAutocompletes(false);
    fetch("/api/search-log", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: searchQuery, categorySelected: selectedSubCategory })
    });
  };

  // --- UI TOAST HELPER ---
  const showToast = (text: string, type: "success" | "error" = "success") => {
    setToastMessage({ text, type });
    setTimeout(() => setToastMessage(null), 4000);
  };

  // --- ACTIONS ---

  // Highlight/toggle product details with reset alert price
  const handleProductSelect = (p: ProductOffer) => {
    setSelectedProduct(p);
    setAlertFormPrice(Math.round(p.currentPrice * 0.9)); // suggest alert at 10% lower
  };

  // Toggle favorite status
  const handleToggleFavorite = async (productId: string) => {
    try {
      const res = await fetch("/api/user/favorites/toggle", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId })
      });
      if (res.ok) {
        const data = await res.json();
        setUserProfile(prev => prev ? {
          ...prev,
          favorites: data.favorites,
          stats: { ...prev.stats, totalFavorites: data.favorites.length }
        } : null);
        showToast("Lista de favoritos actualizada", "success");
      }
    } catch (e) {
      showToast("Error al guardar favorito", "error");
    }
  };

  // Copy code with feedback
  const handleCopyCode = async (id: string, code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCouponId(id);
      setTimeout(() => setCopiedCouponId(null), 2500);
      showToast("¡Código copiado al portapapeles!", "success");

      // Register click internally
      await fetch(`/api/coupons/${id}/claim`, { method: "POST" });
      
      // Update local clicks counter
      setCouponList(prev => prev.map(c => c.id === id ? { ...c, clicks: c.clicks + 1 } : c));
    } catch (err) {
      // fallback copy
      showToast(`Copia manual: ${code}`, "success");
    }
  };

  // Create customized price alert
  const handleCreateAlert = async () => {
    if (!selectedProduct) return;
    try {
      setLoading(prev => ({ ...prev, alert: true }));
      const res = await fetch("/api/alerts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          targetType: "product",
          targetId: selectedProduct.id,
          targetTitle: selectedProduct.title,
          targetImage: selectedProduct.imageUrl,
          thresholdPrice: alertFormPrice
        })
      });
      if (res.ok) {
        const data = await res.json();
        setAlertsList(prev => [data.alert, ...prev]);
        showToast(`¡Alerta creada con éxito! Te avisaremos si baja de ${alertFormPrice}€`, "success");
      } else {
        const errorData = await res.json();
        showToast(errorData.error || "No se pudo crear la alerta", "error");
      }
    } catch (e) {
      showToast("Error de conexión al guardar alerta", "error");
    } finally {
      setLoading(prev => ({ ...prev, alert: false }));
    }
  };

  // Delete a saved alert
  const handleDeleteAlert = async (id: string) => {
    try {
      const res = await fetch(`/api/alerts/${id}`, { method: "DELETE" });
      if (res.ok) {
        setAlertsList(prev => prev.filter(a => a.id !== id));
        showToast("Alerta eliminada", "success");
      }
    } catch (e) {
      showToast("No se pudo eliminar la alerta", "error");
    }
  };

  // AI RECOMMENDATION TRIGGER
  const triggerAiRecommendations = async () => {
    try {
      setLoading(prev => ({ ...prev, aiRecommend: true }));
      const res = await fetch("/api/ai/recommendations", {
        method: "POST",
        headers: { "Content-Type": "application/json" }
      });
      if (res.ok) {
        const data = await res.json();
        setAiRecommendations(data.recommendations || []);
        if (data.offline) {
          showToast("AI Offline Fallback activada", "success");
        } else {
          showToast("¡IA generó recomendaciones basadas en tus intereses!", "success");
        }
      }
    } catch (err) {
      showToast("No se pudieron generar recomendaciones por IA", "error");
    } finally {
      setLoading(prev => ({ ...prev, aiRecommend: false }));
    }
  };

  // AI COUPON AUDITING TRIGGER
  const triggerAiCouponAudit = async (couponId: string) => {
    try {
      setLoading(prev => ({ ...prev, [`audit_${couponId}`]: true }));
      const res = await fetch("/api/ai/verify-coupon", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ couponId })
      });
      if (res.ok) {
        const data = await res.json();
        setAiCouponAudits(prev => ({
          ...prev,
          [couponId]: {
            trustScore: data.trustScore,
            verdict: data.verdict,
            analysis: data.analysis,
            offline: data.offline
          }
        }));
      }
    } catch (err) {
      showToast("Error al verificar cupón por IA", "error");
    } finally {
      setLoading(prev => ({ ...prev, [`audit_${couponId}`]: false }));
    }
  };

  // AI DETAILED SUMMARY & ALTERNATIVES GENERATOR
  const triggerAiProductInsight = async (productId: string) => {
    try {
      setLoading(prev => ({ ...prev, [`insight_${productId}`]: true }));
      const res = await fetch("/api/ai/summarize-and-suggest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId })
      });
      if (res.ok) {
        const data = await res.json();
        setAiInsights(prev => ({
          ...prev,
          [productId]: {
            summary: data.summary,
            cheaperAlternative: data.cheaperAlternative,
            aiInsight: data.aiInsight,
            offline: data.offline
          }
        }));
      }
    } catch (err) {
      showToast("Error al invocar síntesis de IA", "error");
    } finally {
      setLoading(prev => ({ ...prev, [`insight_${productId}`]: false }));
    }
  };

  // --- SAVE GDPR ---
  const acceptGdpr = () => {
    localStorage.setItem("ofertas_gdpr_consented", "true");
    setGdprConsent(true);
    showToast("Preferencias de cumplimiento de GDPR guardadas.", "success");
  };

  // --- IA ACTIVE LIVE SCAN ---
  const triggerLiveScan = async (overrideQuery?: string) => {
    const targetQuery = overrideQuery || searchQuery;
    if (!targetQuery.trim()) {
      showToast("Por favor, introduce una palabra clave o nombre de producto.", "error");
      return;
    }
    
    setLiveScanning(true);
    showToast(`Escaneando tiendas, marketplaces y blogs de ahorro en busca de "${targetQuery}"...`, "success");
    
    try {
      const res = await fetch("/api/ai/live-scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: targetQuery })
      });
      
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.product) {
          // Put at start of list
          setProductList(prev => [data.product, ...prev]);
          // Open details immediately
          setSelectedProduct(data.product);
          // Set view to catalog
          setActiveTab("catalog");
          if (data.offline) {
            showToast(`¡Chollo simulado indexado! Añade tu clave API para activación real de Gemini.`, "success");
          } else {
            showToast(`¡Chollo localizado por IA y añadido al comparador con éxito!`, "success");
          }
        } else {
          showToast(data.error || "No se pudo indexar ninguna oferta para ese término.", "error");
        }
      } else {
        showToast("Error en la conexión del rastreo progresivo.", "error");
      }
    } catch (err) {
      console.error(err);
      showToast("No se pudo conectar con el rastreador de IA.", "error");
    } finally {
      setLiveScanning(false);
    }
  };

  // --- IA CHAT BOT COMPANION ---
  const handleSendChatMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || sendingChat) return;

    const userMsg = { role: "user" as const, content: chatInput.trim() };
    setChatMessages(prev => [...prev, userMsg]);
    setChatInput("");
    setSendingChat(true);

    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [...chatMessages, userMsg] })
      });
      if (res.ok) {
        const data = await res.json();
        setChatMessages(prev => [...prev, { role: "assistant", content: data.reply }]);
        if (data.offline) {
          showToast("Respuesta en modo local offline", "success");
        }
      } else {
        showToast("El robot no pudo procesar tu consulta de ahorro", "error");
      }
    } catch (err) {
      console.error(err);
      showToast("Error de red con el chat inteligente de IA", "error");
    } finally {
      setSendingChat(false);
    }
  };

  // --- ADMIN API ACTIONS ---
  const handleCreateProductAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(prev => ({ ...prev, adminProduct: true }));
      // Split tags comma
      const tagsArray = typeof adminProductForm.tags === "string" 
        ? (adminProductForm.tags as string).split(",").map(t => t.trim()) 
        : (adminProductForm.tags || []);

      const payload = {
        ...adminProductForm,
        tags: tagsArray
      };

      const res = await fetch("/api/admin/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        showToast("Oferta agregada/modificada con éxito como Administrador", "success");
        setAdminProductForm({
          title: "",
          category: "Tecnología y electrónica",
          subCategory: "tech",
          description: "",
          imageUrl: "https://images.unsplash.com/photo-1542751571-c7188bca0639?auto=format&fit=crop&w=500&q=80",
          rating: 4.5,
          reviewCount: 15,
          originalPrice: 100,
          currentPrice: 75,
          tags: []
        });
        fetchData();
      }
    } catch (err) {
      showToast("Error al guardar producto administrativo", "error");
    } finally {
      setLoading(prev => ({ ...prev, adminProduct: false }));
    }
  };

  const handleCreateCouponAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(prev => ({ ...prev, adminCoupon: true }));
      const res = await fetch("/api/admin/coupons", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(adminCouponForm)
      });
      if (res.ok) {
        showToast("Cupón guardado correctamente", "success");
        setAdminCouponForm({
          code: "",
          storeName: "Amazon",
          description: "",
          discountValue: "20%",
          successRate: 90,
          expiryDate: "2026-12-31",
          category: "Tecnología y electrónica"
        });
        fetchData();
      }
    } catch (err) {
      showToast("Error al registrar cupón administrativo", "error");
    } finally {
      setLoading(prev => ({ ...prev, adminCoupon: false }));
    }
  };

  const handleDeleteProductAdmin = async (id: string) => {
    if (!confirm("¿Seguro que deseas eliminar este producto?")) return;
    try {
      const res = await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
      if (res.ok) {
        showToast("Producto eliminado de la base de datos", "success");
        fetchData();
      }
    } catch (err) {
      showToast("Error al eliminar", "error");
    }
  };

  const handleDeleteCouponAdmin = async (id: string) => {
    if (!confirm("¿Seguro que deseas eliminar este cupón?")) return;
    try {
      const res = await fetch(`/api/admin/coupons/${id}`, { method: "DELETE" });
      if (res.ok) {
        showToast("Cupón eliminado correctamente", "success");
        fetchData();
      }
    } catch (err) {
      showToast("Error al eliminar", "error");
    }
  };

  // --- RENDER PRICE GRAPH (MINI SVG) ---
  const renderPriceHistorySVG = (item: ProductOffer) => {
    const history = item.priceHistory || [];
    if (history.length === 0) return null;

    const width = 360;
    const height = 90;
    const padding = 24;

    const prices = history.map(h => h.price);
    const minPrice = Math.min(...prices) * 0.95;
    const maxPrice = Math.max(...prices) * 1.05;

    const points = history.map((h, i) => {
      const x = padding + (i / (history.length - 1)) * (width - padding * 2);
      const ratio = (h.price - minPrice) / (maxPrice - minPrice);
      const y = height - padding - ratio * (height - padding * 2);
      return { x, y, price: h.price, date: h.date };
    });

    // Create polyline string
    const polylinePath = points.map(p => `${p.x},${p.y}`).join(" ");

    return (
      <div className="bg-zinc-950/80 p-3 rounded-xl border border-white/5 accent-glow mt-4">
        <div className="flex justify-between items-center mb-2">
          <p className="text-[11px] font-bold text-indigo-400 uppercase tracking-wider flex items-center gap-1.5">
            <TrendingDown size={12} /> HISTORAL DE EVOLUCIÓN DE COSTO
          </p>
          <span className="text-[9px] text-zinc-400">Últimos 6 meses (€)</span>
        </div>
        <div className="relative">
          <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-24 overflow-visible">
            {/* Background grids */}
            <line x1={padding} y1={height/2} x2={width-padding} y2={height/2} stroke="rgba(255,255,255,0.05)" strokeDasharray="3 3"/>
            <line x1={padding} y1={height-padding} x2={width-padding} y2={height-padding} stroke="rgba(255,255,255,0.08)" />

            {/* Gradient below trend line */}
            <path
              d={`M ${points[0]?.x} ${height - padding} L ${polylinePath} L ${points[points.length - 1]?.x} ${height - padding} Z`}
              fill="url(#indigo-grad)"
              opacity="0.15"
            />

            {/* Price Trend Line */}
            <path
              d={`M ${polylinePath}`}
              fill="none"
              stroke="url(#trend-gradient)"
              strokeWidth="2.5"
            />

            {/* Dot markers */}
            {points.map((p, idx) => (
              <g key={idx} className="group/dot cursor-pointer">
                <circle 
                  cx={p.x} 
                  cy={p.y} 
                  r="4.5" 
                  className="fill-indigo-400 stroke-[#09090b] stroke-2 hover:fill-purple-300 transition-all duration-150"
                />
                <circle cx={p.x} cy={p.y} r="10" fill="transparent" />
                <title>{`${p.date}: ${p.price}€`}</title>
              </g>
            ))}

            {/* SVG Defs for gradients */}
            <defs>
              <linearGradient id="trend-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#6366f1" />
                <stop offset="100%" stopColor="#a855f7" />
              </linearGradient>
              <linearGradient id="indigo-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#6366f1" />
                <stop offset="100%" stopColor="transparent" />
              </linearGradient>
            </defs>
          </svg>
          <div className="flex justify-between px-2 text-[10px] text-zinc-500 mt-1 font-mono">
            <span>{history[0]?.date} ({history[0]?.price}€)</span>
            <span>{history[history.length - 1]?.date} ({history[history.length - 1]?.price}€)</span>
          </div>
        </div>
      </div>
    );
  };

  // Check if API key is warning placeholder
  const isKeyMissing = !process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === "MY_GEMINI_API_KEY";

  return (
    <div className="w-full min-h-screen bg-[#09090b] text-slate-200 flex flex-col font-sans transition-all duration-300 selection:bg-indigo-500 selection:text-white">
      
      {/* Toast Alert Banner */}
      {toastMessage && (
        <div id="toast-banner" className={`fixed top-4 right-4 z-50 flex items-center gap-2 px-4 py-3 rounded-xl shadow-lg border transition-all duration-300 ${
          toastMessage.type === "error" 
            ? "bg-red-950/90 border-red-800 text-red-200" 
            : "bg-indigo-950/90 border-indigo-500/30 text-indigo-100"
        }`}>
          {toastMessage.type === "error" ? <AlertTriangle size={16} /> : <Check size={16} />}
          <span className="text-sm font-medium">{toastMessage.text}</span>
        </div>
      )}

      {/* API Key Missing Subtle Floating Alert */}
      {isKeyMissing && (
        <div className="bg-amber-500/10 border-b border-amber-500/20 text-xs text-amber-200 px-6 py-2 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
            <span><strong>Aviso de Configuración:</strong> Servidor funcionando en modo local offline. Agrega tu clave <code>GEMINI_API_KEY</code> en la pestaña lateral derecha del editor de AI Studio (panel Secrets) para activar los motores de IA en tiempo real.</span>
          </div>
          <button onClick={() => showToast("Habilita tu clave de API arriba a la derecha en Secrets", "success")} className="underline font-mono ml-4 hover:text-white">Saber más</button>
        </div>
      )}

      {/* HEADER BAR */}
      <header className="h-18 border-b border-white/5 flex items-center justify-between px-6 bg-[#0c0c0e] sticky top-0 z-40 backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-tr from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center font-black text-white text-lg shadow-lg shadow-indigo-500/10">B</div>
          <div>
            <h1 className="text-md font-bold tracking-tight text-white flex items-center gap-2">
              Buscador <span className="text-indigo-400 font-normal">Inteligente de Ofertas</span>
              <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-[9px] text-white px-2 py-0.5 rounded-full font-bold uppercase tracking-wider animate-pulse">IA Engine v3.5</span>
            </h1>
            <p className="text-[10px] text-zinc-400">Scanners de precios y cupones unificados</p>
          </div>
        </div>

        {/* Global Autocomplete Search Input */}
        <form onSubmit={executeSearch} className="flex-1 max-w-xl mx-8 relative">
          <div className="relative flex items-center">
            <Search className="absolute left-4 text-zinc-500 w-4 h-4 pointer-events-none" />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowAutocompletes(true);
              }}
              onFocus={() => setShowAutocompletes(true)}
              placeholder="Busca por texto libre (Ej. 'Elden ring', 'galaxy s24 ultra', 'silla', 'gratis')..." 
              className="w-full bg-zinc-950/90 border border-white/10 rounded-full py-2.5 pl-11 pr-24 focus:outline-none focus:border-indigo-500/60 focus:ring-1 focus:ring-indigo-500/30 text-xs text-white transition-all shadow-inner"
            />
            {searchQuery && (
              <button 
                type="button"
                onClick={() => { setSearchQuery(""); setAutocompletes([]); }}
                className="absolute right-20 text-zinc-500 hover:text-white text-xs px-1"
              >
                Limpiar
              </button>
            )}
            <button 
              type="submit"
              className="absolute right-2 top-1.5 px-4 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-[10px] font-bold rounded-full transition-all"
            >
              Buscar
            </button>
          </div>

          {/* Autocomplete dropdown list */}
          {showAutocompletes && autocompletes.length > 0 && (
            <div className="absolute top-12 left-0 right-0 bg-zinc-950/95 border border-white/10 rounded-2xl shadow-2xl p-1 z-50 backdrop-blur-md">
              <p className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider p-2">Coincidencias Sugeridas</p>
              {autocompletes.map((term, index) => (
                <button 
                  key={index}
                  type="button"
                  onClick={() => handleAutocompleteClick(term)}
                  className="w-full px-4 py-2 text-left text-xs text-zinc-300 hover:bg-indigo-600 hover:text-white rounded-xl flex items-center gap-2 transition"
                >
                  <Search size={12} className="text-zinc-500 group-hover:text-white" />
                  {term}
                </button>
              ))}
            </div>
          )}
        </form>

        {/* User profile with level */}
        {userProfile ? (
          <div className="flex items-center gap-3 bg-zinc-900/60 border border-white/5 py-1 px-3 rounded-full">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 border border-white/20 flex items-center justify-center text-xs font-bold text-white shadow-md">
              GK
            </div>
            <div className="text-left hidden md:block">
              <p className="text-xs font-bold text-white leading-normal flex items-center gap-1">
                {userProfile.name}
                <span className="bg-indigo-500/20 text-indigo-400 text-[8px] px-1.5 py-0.2 rounded font-mono uppercase">Admin</span>
              </p>
              <p className="text-[9px] text-zinc-400 font-medium tracking-tight">👑 {userProfile.stats.level}</p>
            </div>
          </div>
        ) : (
          <div className="w-8 h-8 rounded-full bg-zinc-800 animate-pulse"></div>
        )}
      </header>

      {/* CORE WORKSPACE */}
      <main className="flex-1 flex flex-col md:flex-row overflow-hidden">
        
        {/* SIDEBAR ON LEFT */}
        <aside className="w-full md:w-68 border-b md:border-b-0 md:border-r border-white/5 p-5 flex flex-col gap-6 bg-[#0c0c0e] shrink-0">
          
          {/* User Score Widget / Info */}
          {userProfile && (
            <div className="p-3 rounded-2xl glass-card bg-zinc-900/40 relative overflow-hidden">
              <div className="absolute right-[-10px] bottom-[-10px] opacity-10 text-indigo-500">
                <Award size={72} />
              </div>
              <h3 className="text-[10px] text-indigo-400 font-bold uppercase tracking-widest mb-2 flex items-center gap-1">
                <Award size={12} /> ESTADÍSTICAS PERSONALES
              </h3>
              <div className="space-y-1.5 text-xs text-zinc-300">
                <div className="flex justify-between">
                  <span>Favoritos:</span>
                  <span className="font-bold text-white">{userProfile.stats.totalFavorites} chollos</span>
                </div>
                <div className="flex justify-between">
                  <span>Alertas fijas:</span>
                  <span className="font-bold text-indigo-300">{alertsList.length} activas</span>
                </div>
                <div className="flex justify-between">
                  <span>Ahorro estimado:</span>
                  <span className="font-bold text-green-400 font-mono">+{userProfile.stats.savedMoneyEuro}€</span>
                </div>
              </div>
            </div>
          )}

          {/* Subcategory selectors */}
          <section className="flex-1">
            <h3 className="text-[10px] uppercase tracking-widest text-[#6c6c74] font-bold mb-3 flex items-center gap-1.5">
              <Sliders size={11} /> SECCIONES DE PRODUCTO
            </h3>
            <div className="space-y-1">
              <button 
                onClick={() => setSelectedSubCategory("")}
                className={`w-full flex items-center justify-between text-left px-3 py-2 rounded-xl text-xs font-semibold transition ${
                  selectedSubCategory === "" 
                    ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20" 
                    : "text-zinc-400 hover:text-white hover:bg-zinc-900/50 border border-transparent"
                }`}
              >
                <span className="flex items-center gap-2"><Tag size={12} /> Todos los rubros</span>
                <span className="text-[9px] bg-zinc-800 text-zinc-300 px-1.5 py-0.5 rounded font-bold">{productList.length}</span>
              </button>

              <button 
                onClick={() => setSelectedSubCategory("games")}
                className={`w-full flex items-center justify-between text-left px-3 py-2 rounded-xl text-xs font-semibold transition ${
                  selectedSubCategory === "games" 
                    ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20" 
                    : "text-zinc-400 hover:text-white hover:bg-zinc-900/50 border border-transparent"
                }`}
              >
                <span className="flex items-center gap-2"><Gamepad2 size={12} /> Videojuegos</span>
                <span className="text-[9px] bg-zinc-800 text-zinc-300 px-1.5 py-0.5 rounded font-bold">2</span>
              </button>

              <button 
                onClick={() => setSelectedSubCategory("tech")}
                className={`w-full flex items-center justify-between text-left px-3 py-2 rounded-xl text-xs font-semibold transition ${
                  selectedSubCategory === "tech" 
                    ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20" 
                    : "text-zinc-400 hover:text-white hover:bg-zinc-900/50 border border-transparent"
                }`}
              >
                <span className="flex items-center gap-2"><Laptop size={12} /> Electrónica y Computación</span>
                <span className="text-[9px] bg-zinc-800 text-zinc-300 px-1.5 py-0.5 rounded font-bold">2</span>
              </button>

              <button 
                onClick={() => setSelectedSubCategory("courses")}
                className={`w-full flex items-center justify-between text-left px-3 py-2 rounded-xl text-xs font-semibold transition ${
                  selectedSubCategory === "courses" 
                    ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20" 
                    : "text-zinc-400 hover:text-white hover:bg-zinc-900/50 border border-transparent"
                }`}
              >
                <span className="flex items-center gap-2"><GraduationCap size={12} /> Cursos Online</span>
                <span className="text-[9px] bg-zinc-800 text-zinc-300 px-1.5 py-0.5 rounded font-bold">2</span>
              </button>

              <button 
                onClick={() => setSelectedSubCategory("furniture")}
                className={`w-full flex items-center justify-between text-left px-3 py-2 rounded-xl text-xs font-semibold transition ${
                  selectedSubCategory === "furniture" 
                    ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20" 
                    : "text-zinc-400 hover:text-white hover:bg-zinc-900/50 border border-transparent"
                }`}
              >
                <span className="flex items-center gap-2"><HomeIcon size={12} /> Muebles e Interiorismo</span>
                <span className="text-[9px] bg-zinc-800 text-zinc-300 px-1.5 py-0.5 rounded font-bold">2</span>
              </button>

              <button 
                onClick={() => setSelectedSubCategory("appliances")}
                className={`w-full flex items-center justify-between text-left px-3 py-2 rounded-xl text-xs font-semibold transition ${
                  selectedSubCategory === "appliances" 
                    ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20" 
                    : "text-zinc-400 hover:text-white hover:bg-zinc-900/50 border border-transparent"
                }`}
              >
                <span className="flex items-center gap-2"><Percent size={12} /> Electrodomésticos</span>
              </button>

              <button 
                onClick={() => setSelectedSubCategory("fashion")}
                className={`w-full flex items-center justify-between text-left px-3 py-2 rounded-xl text-xs font-semibold transition ${
                  selectedSubCategory === "fashion" 
                    ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20" 
                    : "text-zinc-400 hover:text-white hover:bg-zinc-900/50 border border-transparent"
                }`}
              >
                <span className="flex items-center gap-2"><Sliders size={12} /> Ropa y Moda</span>
              </button>

              <button 
                onClick={() => setSelectedSubCategory("travel")}
                className={`w-full flex items-center justify-between text-left px-3 py-2 rounded-xl text-xs font-semibold transition ${
                  selectedSubCategory === "travel" 
                    ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20" 
                    : "text-zinc-400 hover:text-white hover:bg-zinc-900/50 border border-transparent"
                }`}
              >
                <span className="flex items-center gap-2"><ExternalLink size={12} /> Hoteles y Viajes</span>
              </button>
            </div>
          </section>

          {/* AI RECOMENDATOR TRIGGER IN SIDEBAR */}
          <div className="mt-auto pt-4 border-t border-white/5 space-y-3">
            <div className="p-3.5 rounded-2xl glass-card bg-indigo-500/5 border border-indigo-500/20 shadow-lg text-left">
              <h4 className="text-xs font-bold text-indigo-200 flex items-center gap-1.5 mb-1">
                <Sparkles size={13} className="text-indigo-400 animate-spin" /> Recomendador IA
              </h4>
              <p className="text-[10px] text-zinc-400 leading-relaxed mb-3">
                Analizaré tus favoritos y aficiones para redactarte ofertas de oro a medida empleando Gemini.
              </p>
              <button 
                onClick={triggerAiRecommendations}
                disabled={loading.aiRecommend}
                className="w-full py-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 active:translate-y-0.5 text-white text-[10px] font-black tracking-wider uppercase rounded-xl transition-all shadow-md disabled:opacity-50"
              >
                {loading.aiRecommend ? "Calculando..." : "Sugerir con IA"}
              </button>
            </div>

            {/* Simulated Live status bar */}
            <div className="bg-zinc-950/60 p-2.5 rounded-xl border border-white/5 text-[9px] text-zinc-500 text-left">
              <div className="flex items-center justify-between">
                <span>Rastreo global:</span>
                <span className="text-green-400 font-mono">14,290 tiendas</span>
              </div>
              <div className="flex items-center justify-between mt-1">
                <span>Status de sistema:</span>
                <span className="text-green-500 font-bold">● EXPRESS LIVE</span>
              </div>
            </div>
          </div>
        </aside>

        {/* WORKSPACE PANES */}
        <div className="flex-1 p-6 overflow-y-auto bg-gradient-to-b from-[#09090b] to-[#0c0c0e] flex flex-col gap-6">
          
          {/* TOP TAB CONTROLLERS */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/5 pb-2">
            <div className="flex flex-wrap gap-1.5">
              <button 
                onClick={() => setActiveTab("catalog")}
                className={`px-4 py-2 text-xs font-bold tracking-tight rounded-xl transition ${
                  activeTab === "catalog" 
                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/15" 
                    : "bg-zinc-90 w/20 hover:bg-zinc-800/80 text-zinc-400 hover:text-white border border-white/5"
                }`}
              >
                🔍 Ofertas y Comparador
              </button>

              <button 
                onClick={() => setActiveTab("chat")}
                className={`px-4 py-2 text-xs font-bold tracking-tight rounded-xl transition ${
                  activeTab === "chat" 
                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/15" 
                    : "bg-zinc-90 w/20 hover:bg-zinc-800/80 text-zinc-400 hover:text-white border border-white/5"
                }`}
              >
                💬 Chatbot Ahorro IA
              </button>
              
              <button 
                onClick={() => setActiveTab("coupons")}
                className={`px-4 py-2 text-xs font-bold tracking-tight rounded-xl transition ${
                  activeTab === "coupons" 
                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/15" 
                    : "bg-zinc-90 w/20 hover:bg-zinc-800/80 text-zinc-400 hover:text-white border border-white/5"
                }`}
              >
                🎫 Cupones Descuento
              </button>

              <button 
                onClick={() => setActiveTab("alerts")}
                className={`px-4 py-2 text-xs font-bold tracking-tight rounded-xl transition ${
                  activeTab === "alerts" 
                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/15" 
                    : "bg-zinc-90 w/20 hover:bg-zinc-800/80 text-zinc-400 hover:text-white border border-white/5"
                }`}
              >
                🔔 Alertas de Precio ({alertsList.length})
              </button>

              <button 
                onClick={() => setActiveTab("admin")}
                className={`px-4 py-2 text-xs font-bold tracking-tight rounded-xl transition ${
                  activeTab === "admin" 
                    ? "bg-[#6366f1]/20 text-[#818cf8] border border-[#6366f1]/40 shadow-md animate-pulse" 
                    : "bg-zinc-90 w/20 hover:bg-zinc-800/80 text-zinc-400 hover:text-white border border-white/5"
                }`}
              >
                🛠️ Panel de Gestión Admin
              </button>

              <button 
                onClick={() => setActiveTab("docs")}
                className={`px-4 py-2 text-xs font-bold tracking-tight rounded-xl transition ${
                  activeTab === "docs" 
                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/15" 
                    : "bg-zinc-90 w/20 hover:bg-zinc-800/80 text-zinc-400 hover:text-white border border-white/5"
                }`}
              >
                💡 Arquitectura & GDPR
              </button>
            </div>

            {/* Quick Stats Summary */}
            {appStats && (
              <div className="hidden lg:flex items-center gap-6 text-[10px] bg-zinc-950/40 py-1.5 px-4 rounded-xl border border-white/5">
                <div>
                  <span className="text-zinc-500">Búsquedas globales:</span>
                  <span className="text-white font-mono font-bold ml-1">{appStats.totalSearchCalls}</span>
                </div>
                <div>
                  <span className="text-zinc-500">Ofertas canjeadas:</span>
                  <span className="text-white font-mono font-bold ml-1">{appStats.totalCouponsClaimed}</span>
                </div>
                <div>
                  <span className="text-zinc-500">Ventas generadas:</span>
                  <span className="text-green-400 font-mono font-bold ml-1">{appStats.salesGeneratedEuro}€</span>
                </div>
              </div>
            )}
          </div>

          {/* PAGE PANE: MAIN CATALOG */}
          {activeTab === "catalog" && (
            <div className="space-y-6">
              
              {/* BRAND SEARCH TITLE AND RECENT ALERTS BAR */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-3 bg-[#0c0c0e]/80 p-5 rounded-2xl border border-white/5">
                <div>
                  <h2 className="text-2xl font-light text-white">Chollos <span className="font-bold text-indigo-400">Destacados</span></h2>
                  <p className="text-xs text-zinc-400 mt-1">
                    Buscador Inteligente escanea miles de precios y portales oficiales en tiempo real.
                  </p>
                </div>
                
                {/* Sort controller */}
                <div className="flex items-center gap-2 self-stretch md:self-auto justify-between border-t md:border-t-0 pt-2.5 md:pt-0">
                  <span className="text-[10px] uppercase font-bold text-zinc-500 tracking-wider">Ordenar:</span>
                  <select 
                    value={selectedSort}
                    onChange={(e) => setSelectedSort(e.target.value)}
                    className="bg-zinc-950 border border-white/10 rounded-lg text-xs py-1.5 px-3 text-zinc-300 focus:outline-none focus:border-indigo-500"
                  >
                    <option value="discount">Descuento (%)</option>
                    <option value="price_asc">Margen más económico</option>
                    <option value="price_desc">Precio más caro</option>
                    <option value="rating">Opiniones estrellas</option>
                    <option value="shipping">Rápido en ruta</option>
                  </select>
                </div>
              </div>

              {/* LIVE IA RADAR SCANNING COMPONENT */}
              <div className="bg-gradient-to-r from-indigo-950/40 via-purple-950/20 to-zinc-900/40 border border-indigo-500/10 p-5 rounded-2xl shadow-xl flex flex-col md:flex-row gap-4 justify-between items-center relative overflow-hidden">
                <div className="absolute top-[-20%] right-[-20%] w-60 h-60 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none"></div>
                <div className="flex items-start gap-3.5 flex-1 w-full">
                  <div className="w-10 h-10 bg-indigo-500/10 rounded-xl flex items-center justify-center text-indigo-400 shrink-0 shadow-lg border border-indigo-500/20">
                    <Zap size={20} className={liveScanning ? "animate-bounce text-yellow-400" : "animate-pulse"} />
                  </div>
                  <div className="text-left">
                    <h3 className="text-sm font-bold text-white flex items-center gap-2">
                       ¿No ves lo que buscas? Rastreo en Vivo con IA ⚡
                      <span className="bg-indigo-500/20 border border-indigo-500/30 text-[9px] text-indigo-400 px-1.5 py-0.2 rounded font-mono">ACTIVO</span>
                    </h3>
                    <p className="text-xs text-zinc-400 leading-relaxed max-w-xl">
                      Escribe un término o producto (ej: 'PlayStation 5 Pro', 'Escritorio de madera', 'Vuelo a París') y nuestro bot Gemini buscará y comparará precios al instante para indexar el mejor chollo de inmediato.
                    </p>
                  </div>
                </div>
                
                <div className="flex gap-2 w-full md:w-auto shrink-0">
                  <input 
                    type="text" 
                    value={customLiveInput}
                    onChange={(e) => setCustomLiveInput(e.target.value)}
                    placeholder="Ej: Silla gaming ergonómica..."
                    className="bg-zinc-950/90 border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-indigo-500 w-full md:w-56 font-mono"
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        triggerLiveScan(customLiveInput);
                        setCustomLiveInput("");
                      }
                    }}
                  />
                  <button
                    onClick={() => {
                      triggerLiveScan(customLiveInput);
                      setCustomLiveInput("");
                    }}
                    disabled={liveScanning}
                    className="bg-indigo-600 hover:bg-indigo-500 active:translate-y-0.5 text-white font-bold text-xs py-2 px-5 rounded-xl transition-all shadow-lg flex items-center gap-1.5 shrink-0 disabled:opacity-50 font-mono"
                  >
                    {liveScanning ? "Buscando..." : "Rastrear"}
                  </button>
                </div>
              </div>

              {/* AI PERSISTENT RECOMMENDATIONS ROW */}
              {aiRecommendations.length > 0 && (
                <div className="bg-indigo-950/20 border border-indigo-500/30 p-5 rounded-2xl">
                  <div className="flex items-center justify-between mb-3 border-b border-indigo-500/15 pb-2">
                    <h3 className="text-xs font-bold text-indigo-300 uppercase tracking-widest flex items-center gap-1.5">
                      <Sparkles size={14} className="text-indigo-400 animate-bounce" /> RECOMENDACIONES IA PERSONALIZADAS
                    </h3>
                    <button 
                      onClick={() => setAiRecommendations([])} 
                      className="text-[9px] text-indigo-400 hover:text-white"
                    >
                      Ocultar
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {aiRecommendations.map((rec, index) => {
                      const matchedProd = productList.find(p => p.id === rec.productId);
                      if (!matchedProd) return null;
                      return (
                        <div key={index} className="flex gap-4 p-3 rounded-xl bg-zinc-950/80 border border-indigo-500/10 hover:border-indigo-500/20">
                          <img src={matchedProd.imageUrl} alt={matchedProd.title} className="w-16 h-16 rounded-lg object-cover bg-zinc-900 border border-white/5" />
                          <div>
                            <p className="text-xs font-bold text-white leading-snug">{matchedProd.title}</p>
                            <p className="text-[11px] text-indigo-300 mt-1 italic">"{rec.reason}"</p>
                            <button 
                              onClick={() => handleProductSelect(matchedProd)}
                              className="text-[10px] text-indigo-400 underline font-semibold mt-1"
                            >
                              Ver precios comparados ({matchedProd.currentPrice}€)
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* PRODUCTS LISTING GRID */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {productList.map((product) => {
                  const isFavorited = userProfile?.favorites.includes(product.id);
                  return (
                    <div 
                      key={product.id} 
                      className={`glass-card rounded-2xl overflow-hidden flex flex-col transition duration-300 group hover:border-indigo-500/30 ${
                        selectedProduct?.id === product.id ? "ring-2 ring-indigo-500 border-transparent" : ""
                      }`}
                    >
                      {/* Product Visual Container */}
                      <div className="h-44 bg-zinc-900 relative overflow-hidden">
                        <img 
                          src={product.imageUrl} 
                          alt={product.title} 
                          className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
                        />
                        <div className="absolute top-3 left-3 flex flex-wrap gap-1">
                          <span className="bg-zinc-950/95 text-zinc-300 text-[8px] font-black tracking-widest px-2 py-0.5 rounded-full uppercase">
                            {product.category}
                          </span>
                        </div>
                        <div className="absolute top-3 right-3 bg-red-600 text-white text-[10px] font-black px-2.5 py-1 rounded-lg shadow-md animate-pulse">
                          -{product.discountPercentage}%
                        </div>

                        {/* Extra platform stamps for games */}
                        {"platforms" in product && (
                          <div className="absolute bottom-3 left-3 flex flex-wrap gap-1">
                            {(product as any).platforms.map((platform: string) => (
                              <span key={platform} className="bg-indigo-600/90 text-white text-[7px] font-black px-1.5 py-0.5 rounded">
                                {platform}
                              </span>
                            ))}
                          </div>
                        )}

                        {/* Store Stamp for Course Platform */}
                        {"platform" in product && (
                          <div className="absolute bottom-3 left-3">
                            <span className="bg-teal-500/80 text-white text-[8px] font-black px-2 py-0.5 rounded-full uppercase">
                              {(product as any).platform}
                            </span>
                          </div>
                        )}
                        
                        <div className="w-full h-full absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent pointer-events-none"></div>
                      </div>

                      {/* Product text content */}
                      <div className="p-4 flex-1 flex flex-col justify-between">
                        <div>
                          <h4 className="text-sm font-bold text-white group-hover:text-indigo-300 transition line-clamp-2">
                            {product.title}
                          </h4>
                          <p className="text-[11px] text-zinc-400 mt-1 line-clamp-2 leading-relaxed">
                            {product.description}
                          </p>
                          <div className="flex items-center gap-1.5 mt-2">
                            <span className="text-amber-400 font-bold text-xs">{product.rating} ★</span>
                            <span className="text-[9px] text-[#86868d]">({product.reviewCount} opiniones)</span>
                          </div>
                        </div>

                        {/* Prices row */}
                        <div className="mt-4 pt-3 border-t border-white/5 flex items-end justify-between">
                          <div>
                            <span className="text-xs line-through text-zinc-500 font-mono">{product.originalPrice}€</span>
                            <div className="text-xl font-black text-white tracking-tight leading-none mt-1">
                              {product.currentPrice}€
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <button 
                              onClick={() => handleToggleFavorite(product.id)}
                              className={`w-8 h-8 rounded-xl border flex items-center justify-center transition active:translate-y-0.5 ${
                                isFavorited 
                                  ? "bg-red-500/10 border-red-500/30 text-red-400" 
                                  : "border-white/10 hover:bg-white/5 text-zinc-400 hover:text-white"
                              }`}
                              title="Añadir a favoritos"
                            >
                              ★
                            </button>
                            <button 
                              onClick={() => handleProductSelect(product)}
                              className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-500 active:translate-y-0.5 text-[10px] font-extrabold tracking-tight text-white rounded-xl transition"
                            >
                              COMPARTIVA
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* DETAILED COMPARISON SHEETS */}
              {selectedProduct ? (
                <div id="comparador-seccion" className="bg-zinc-950/80 p-6 rounded-2xl border border-white/10 accent-glow text-left space-y-6">
                  <div className="flex justify-between items-start gap-4 flex-wrap pb-4 border-b border-white/5">
                    <div className="flex gap-4">
                      <img src={selectedProduct.imageUrl} alt={selectedProduct.title} className="w-16 h-16 rounded-xl object-cover bg-zinc-900 border border-white/5" />
                      <div>
                        <span className="text-[9px] font-bold text-indigo-400 tracking-widest uppercase">{selectedProduct.category}</span>
                        <h3 className="text-base font-bold text-white">{selectedProduct.title}</h3>
                        <p className="text-xs text-zinc-400 mt-0.5">En oferta por un {selectedProduct.discountPercentage}% de descuento</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => setSelectedProduct(null)}
                      className="px-3 py-1.5 bg-zinc-90 w hover:bg-zinc-800 text-[10px] font-bold text-zinc-300 rounded-lg"
                    >
                      Cerrar comparador
                    </button>
                  </div>

                  {/* COMPARISON RETAILER TABLE */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-black text-zinc-300 uppercase tracking-widest">TIENDAS QUE OFRECEN ESTE PRODUCTO</h4>
                    <div className="overflow-x-auto rounded-xl border border-white/5 bg-[#0c0c0e]/90">
                      <table className="w-full text-left text-xs border-collapse">
                        <thead>
                          <tr className="bg-zinc-900/60 border-b border-white/5 text-[10px] uppercase font-bold text-zinc-500">
                            <th className="p-3">Establecimiento</th>
                            <th className="p-3">Precio Neto</th>
                            <th className="p-3">Coste Envío</th>
                            <th className="p-3">Impuestos / Total</th>
                            <th className="p-3">Entrega Estimada</th>
                            <th className="p-3">Stock / Estado</th>
                            <th className="p-3 text-right">Acción</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5 font-medium text-zinc-300">
                          {selectedProduct.stores.map((st, i) => (
                            <tr key={i} className="hover:bg-zinc-900/40">
                              <td className="p-3 flex items-center gap-2">
                                <span className="font-extrabold text-white">{st.storeName}</span>
                                <span className="text-[9px] text-amber-400">({st.rating} ★)</span>
                              </td>
                              <td className="p-3 font-bold text-white font-mono">{st.price}€</td>
                              <td className="p-3 font-mono">{st.shippingCost === 0 ? "Gratis" : `${st.shippingCost}€`}</td>
                              <td className="p-3 font-bold font-mono text-indigo-300">{(st.price + st.shippingCost).toFixed(2)}€</td>
                              <td className="p-3">{st.shippingTimeDays} {st.shippingTimeDays === 0 ? "Inmediato (Digital)" : st.shippingTimeDays === 1 ? "día (Urgente)" : "días"}</td>
                              <td className="p-3">
                                {st.stock ? (
                                  <span className="bg-emerald-500/10 text-emerald-400 text-[9px] font-extrabold px-1.5 py-0.5 rounded-full">Disponible</span>
                                ) : (
                                  <span className="bg-red-500/10 text-red-400 text-[9px] font-extrabold px-1.5 py-0.5 rounded-full">Sin Stock</span>
                                )}
                              </td>
                              <td className="p-3 text-right">
                                <a 
                                  href={st.url} 
                                  target="_blank" 
                                  rel="noopener noreferrer" 
                                  className="inline-flex items-center gap-1 px-3 py-1 bg-zinc-800 hover:bg-zinc-700 hover:text-white rounded text-[10px] font-bold"
                                >
                                  Ir a la tienda <ExternalLink size={10} />
                                </a>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* SVG price trend timeline */}
                  {renderPriceHistorySVG(selectedProduct)}

                  {/* AI INSIGHTS TRIGGER ZONE */}
                  <div className="p-4 bg-indigo-950/20 border border-indigo-500/20 rounded-2xl">
                    <div className="flex items-center justify-between mb-2">
                      <h5 className="text-xs font-bold text-indigo-300 flex items-center gap-1.5 uppercase">
                        <Sparkles size={13} className="text-indigo-400 animate-spin" /> Análisis Predictivo Automático por IA (Gemini)
                      </h5>
                      <button 
                        onClick={() => triggerAiProductInsight(selectedProduct.id)}
                        disabled={loading[`insight_${selectedProduct.id}`]}
                        className="px-3 py-1 bg-indigo-600 hover:bg-indigo-500 text-[10px] font-bold text-white rounded-lg transition disabled:opacity-50"
                      >
                        {loading[`insight_${selectedProduct.id}`] ? "Rastreando con Gemini..." : "Generar Auditoría IA"}
                      </button>
                    </div>

                    {aiInsights[selectedProduct.id] ? (
                      <div className="space-y-3 mt-3 pt-3 border-t border-indigo-500/10 text-xs leading-relaxed text-zinc-300">
                        {aiInsights[selectedProduct.id].offline && (
                          <p className="text-[10px] text-amber-300 italic mb-1">
                            Modo local activado: Se muestra una simulación realista. Define GEMINI_API_KEY para conectarte con la nube.
                          </p>
                        )}
                        <div>
                          <strong className="text-white block mb-0.5">🔍 Resumen de la Oferta:</strong>
                          <p>{aiInsights[selectedProduct.id].summary}</p>
                        </div>
                        <div>
                          <strong className="text-[#a855f7] block mb-0.5">💰 Alternativas más baratas:</strong>
                          <p>{aiInsights[selectedProduct.id].cheaperAlternative}</p>
                        </div>
                        <div className="p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20">
                          <strong className="text-indigo-300 block mb-0.5">★ ¿Vale la pena comprar ahora?:</strong>
                          <p className="text-[11px] text-indigo-200">{aiInsights[selectedProduct.id].aiInsight}</p>
                        </div>
                      </div>
                    ) : (
                      <p className="text-[11px] text-zinc-400">
                        ¿Quieres saber si el precio seguirá bajando o los trucos para conseguirlo más barato en base a cupones ocultos? Haz clic en generar para pedirle un análisis a Gemini.
                      </p>
                    )}
                  </div>

                  {/* PRICE ALERT SCHEDULER */}
                  <div className="p-4 bg-zinc-900/60 rounded-2xl border border-white/5 space-y-3">
                    <h5 className="text-xs font-bold text-zinc-300 uppercase tracking-wider flex items-center gap-1.5">
                      <Bell size={12} className="text-indigo-400" /> PROGRAMAR COSECHA DE ALERTA DE PRECIO
                    </h5>
                    <p className="text-[11px] text-zinc-400">
                      Te enviaremos un aviso luminoso y un registro al instante cuando el valor de este artículo baje de tu precio objetivo.
                    </p>
                    <div className="flex gap-4 items-center">
                      <div className="flex-1">
                        <label className="text-[10px] text-zinc-500 block mb-1">Precio Objetivo (€)</label>
                        <input 
                          type="number" 
                          value={alertFormPrice}
                          onChange={(e) => setAlertFormPrice(Number(e.target.value))}
                          className="w-full bg-zinc-950 border border-white/10 rounded-lg p-2 text-xs font-mono text-white"
                        />
                      </div>
                      <button 
                        onClick={handleCreateAlert}
                        disabled={loading.alert}
                        className="py-2.5 px-4 bg-indigo-600 hover:bg-indigo-500 text-xs font-bold text-white rounded-xl transition mt-5 self-stretch whitespace-nowrap"
                      >
                        {loading.alert ? "Guardando..." : "Crear Alerta de Precio"}
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-8 text-center bg-zinc-950/20 rounded-2xl border border-white/5 border-dashed">
                  <Info size={24} className="mx-auto text-zinc-600 mb-2" />
                  <p className="text-xs text-zinc-400">
                    Selecciona el botón <strong className="text-indigo-400">Comparativa</strong> en cualquier ficha para ver tiendas, historiales de precios y sugerencias de la IA.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* PAGE PANE: AI CHAT COMPANION SECTION */}
          {activeTab === "chat" && (
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 text-left flex-1 h-[650px]">
              {/* Info & Prompt Suggestion Panel on Left */}
              <div className="lg:col-span-1 flex flex-col gap-4">
                <div className="glass-card bg-[#0c0c0e]/80 border border-white/5 rounded-2xl p-5 space-y-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 bg-indigo-600/10 text-indigo-400 rounded-xl flex items-center justify-center border border-indigo-500/20 shadow-lg">
                      <MessageSquare size={16} />
                    </div>
                    <div>
                      <h3 className="text-xs font-black text-white uppercase tracking-wider">Expertise Chatbot</h3>
                      <p className="text-[10px] text-zinc-500 font-mono">BargainBot v3.5 • Activo</p>
                    </div>
                  </div>
                  
                  <p className="text-xs text-zinc-400 leading-normal leading-relaxed">
                    Nuestra inteligencia artificial conoce a la perfección el catálogo entero de ofertas, tiendas comparadas y todos los códigos de cupón verificados de la plataforma.
                  </p>
                  
                  <div className="border-t border-white/5 pt-3 space-y-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500 block">Sugerencias:</span>
                    <button 
                      onClick={() => {
                        setChatInput("¿Me puedes sugerir los mejores cupones descuento activos de hoy?");
                      }}
                      className="w-full text-left p-2.5 bg-zinc-950/90 border border-white/5 rounded-xl text-xs text-zinc-300 hover:text-white hover:border-indigo-500/30 transition text-ellipsis overflow-hidden whitespace-nowrap block font-semibold cursor-pointer"
                    >
                      🎫 Cupones activos de hoy
                    </button>
                    <button 
                      onClick={() => {
                        setChatInput("¿Cuáles son los chollos más calientes en videojuegos y tecnología?");
                      }}
                      className="w-full text-left p-2.5 bg-zinc-950/90 border border-white/5 rounded-xl text-xs text-zinc-300 hover:text-white hover:border-indigo-500/30 transition text-ellipse overflow-hidden whitespace-nowrap block font-semibold cursor-pointer"
                    >
                      🎮 Chollos en consolas/juegos
                    </button>
                    <button 
                      onClick={() => {
                        setChatInput("¿Cómo se crea una alerta de bajada de precio?");
                      }}
                      className="w-full text-left p-2.5 bg-zinc-950/90 border border-white/5 rounded-xl text-xs text-zinc-300 hover:text-white hover:border-indigo-500/30 transition text-ellipse overflow-hidden whitespace-nowrap block font-semibold cursor-pointer"
                    >
                      🔔 Cómo crear Alerta de precio
                    </button>
                    <button 
                      onClick={() => {
                        setChatInput("Hazme un resumen de chollos genéricos para ahorrar en compras online.");
                      }}
                      className="w-full text-left p-2.5 bg-zinc-950/90 border border-white/5 rounded-xl text-xs text-zinc-300 hover:text-white hover:border-indigo-500/30 transition text-ellipse overflow-hidden whitespace-nowrap block font-semibold cursor-pointer"
                    >
                      💡 Ideas para planificar presupuesto
                    </button>
                  </div>
                </div>

                <div className="bg-zinc-900/10 border border-white/5 p-4 rounded-2xl text-[10px] text-zinc-500 space-y-1">
                  <div className="flex items-center justify-between">
                    <span>Motor IA:</span>
                    <strong className="text-zinc-300">Gemini 3.5 Flash</strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Grado de acierto:</span>
                    <strong className="text-emerald-400">98.4%</strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Modo de conexión:</span>
                    <strong className="text-zinc-300 font-mono">{isKeyMissing ? "Local (Offline)" : "Servidor Directo"}</strong>
                  </div>
                </div>
              </div>

              {/* Central Chat Stream */}
              <div className="lg:col-span-3 flex flex-col justify-between bg-[#0c0c0e]/80 border border-white/5 rounded-3xl overflow-hidden shadow-2xl h-full">
                {/* Header of Chat */}
                <div className="bg-zinc-950/90 border-b border-white/5 p-4 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></span>
                    <div className="text-left">
                      <h4 className="text-xs font-bold text-white uppercase tracking-wider">Conversación con BargainBot</h4>
                      <p className="text-[10px] text-zinc-400">Especialista en Compras, Descuentos e Indexación</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => {
                      setChatMessages([
                        { role: "assistant", content: "¡Conversación reiniciada! ¿En qué puedo asistirte ahora con tus chollos, cupones o alertas?" }
                      ]);
                    }}
                    className="text-[10px] uppercase font-bold text-zinc-500 hover:text-zinc-300 cursor-pointer"
                  >
                    Borrar Historial
                  </button>
                </div>

                {/* Messages Stream container */}
                <div className="flex-1 p-5 overflow-y-auto space-y-4 max-h-[460px] scrollbar-thin">
                  {chatMessages.map((msg, index) => {
                    const isUser = msg.role === "user";
                    return (
                      <div 
                        key={index} 
                        className={`flex ${isUser ? "justify-end" : "justify-start"} items-start gap-2.5`}
                      >
                        {!isUser && (
                          <div className="w-8 h-8 rounded-full bg-indigo-600/20 text-indigo-400 border border-indigo-500/10 flex items-center justify-center text-[10px] font-bold shrink-0">
                            🤖
                          </div>
                        )}
                        <div className={`max-w-[85%] rounded-2xl p-4 text-xs leading-relaxed ${
                          isUser 
                            ? "bg-indigo-600 text-white rounded-tr-none px-4 py-3" 
                            : "bg-zinc-900/90 border border-white/5 text-zinc-200 rounded-tl-none px-4 py-3 text-left"
                        }`}>
                          <div className="whitespace-pre-wrap font-sans text-left">
                            {msg.content}
                          </div>
                        </div>
                        {isUser && (
                          <div className="w-8 h-8 rounded-full bg-zinc-800 border border-white/10 flex items-center justify-center text-[10px] font-bold text-zinc-300 shrink-0 uppercase">
                            Tú
                          </div>
                        )}
                      </div>
                    );
                  })}

                  {sendingChat && (
                    <div className="flex justify-start items-center gap-2.5 self-start">
                      <div className="w-8 h-8 rounded-full bg-indigo-600/20 text-indigo-400 border border-indigo-500/10 flex items-center justify-center text-[10px] font-bold shrink-0">
                        🤖
                      </div>
                      <div className="bg-zinc-900/90 border border-white/5 rounded-2xl p-4 text-xs text-zinc-400 flex items-center gap-2 text-left">
                        <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce delay-75"></span>
                        <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce delay-150"></span>
                        <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce delay-300"></span>
                        <span>BargainBot está pensando un buen plan de ahorro...</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Input form */}
                <form onSubmit={handleSendChatMessage} className="bg-zinc-950/95 border-t border-white/5 p-3.5 flex gap-2">
                  <input 
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Haz tu de pregunta (Ej: ¿Cuáles son las ofertas más calientes? o ¿Hay cupones de Amazon?)..."
                    className="flex-1 bg-zinc-90 w/20 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-indigo-500 font-mono"
                    disabled={sendingChat}
                  />
                  <button 
                    type="submit"
                    disabled={sendingChat || !chatInput.trim()}
                    className="p-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl transition disabled:opacity-50 flex items-center justify-center shrink-0 cursor-pointer text-xs"
                  >
                    <Send size={15} />
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* PAGE PANE: COUPONS SECTION */}
          {activeTab === "coupons" && (
            <div className="space-y-6 text-left">
              <div className="bg-[#0c0c0e]/80 p-5 rounded-2xl border border-white/5">
                <h2 className="text-2xl font-light text-white">Cupones y <span className="font-bold text-indigo-400">Códigos de Descuento</span></h2>
                <p className="text-xs text-zinc-400 mt-1">
                  Copia códigos promocionales y audítalos con el módulo de inteligencia artificial antifraude.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {couponList.map((cp) => {
                  const audit = aiCouponAudits[cp.id];
                  return (
                    <div 
                      key={cp.id} 
                      className="glass-card rounded-2xl p-5 border border-white/10 relative flex flex-col justify-between hover:border-indigo-500/20"
                    >
                      <div>
                        <div className="flex justify-between items-start mb-3">
                          <div className="flex gap-2 items-center">
                            <span className="text-xl font-bold text-white bg-indigo-600/10 text-indigo-400 px-3 py-1 rounded-xl border border-indigo-500/20 font-mono">
                              {cp.storeName}
                            </span>
                          </div>
                          <span className="text-[10px] text-zinc-500">{cp.expiryDate}</span>
                        </div>

                        <p className="text-sm font-bold text-white mb-1">
                          Consigue un <span className="text-green-400">{cp.discountValue}</span> de rebaja
                        </p>
                        <p className="text-xs text-zinc-400 leading-normal leading-relaxed mb-3">
                          {cp.description}
                        </p>

                        <div className="flex justify-between items-center text-[10px] text-zinc-500 mb-4 border-b border-white/5 pb-2">
                          <span>Éxito reportado: <strong className="text-emerald-400 font-bold">{cp.successRate}%</strong></span>
                          <span>Clics hoy: <strong className="text-indigo-300 font-bold">{cp.clicks}</strong></span>
                        </div>
                      </div>

                      <div className="space-y-4">
                        {/* Interactive Coupon Action Block */}
                        <div className="flex gap-2 items-center">
                          <button 
                            onClick={() => handleCopyCode(cp.id, cp.code)}
                            className="flex-1 py-2 px-3 bg-zinc-950 hover:bg-zinc-900 border border-dashed border-zinc-600 text-zinc-300 text-xs font-mono font-bold rounded-xl flex items-center justify-between transition-all"
                          >
                            <span>{cp.code}</span>
                            {copiedCouponId === cp.id ? (
                              <span className="text-emerald-400 text-[10px] flex items-center gap-1">✓ Copiado</span>
                            ) : (
                              <Copy size={12} className="text-zinc-500" />
                            )}
                          </button>

                          <button 
                            onClick={() => triggerAiCouponAudit(cp.id)}
                            disabled={loading[`audit_${cp.id}`]}
                            className="py-2 px-3.5 bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-400 text-[10px] font-black tracking-tight rounded-xl border border-indigo-500/30 transition shadow-inner disabled:opacity-50"
                            title="Auditar fraude con Inteligencia Artificial"
                          >
                            {loading[`audit_${cp.id}`] ? "Auditando..." : "🎯 Auditoría IA"}
                          </button>
                        </div>

                        {/* AI Auditing Output report */}
                        {audit && (
                          <div className={`p-4 rounded-xl border text-xs leading-relaxed ${
                            audit.verdict === "SEGURO" 
                              ? "bg-emerald-950/20 border-emerald-500/20 text-emerald-300"
                              : audit.verdict === "CADUCADO"
                              ? "bg-amber-950/20 border-amber-500/20 text-amber-300"
                              : "bg-red-950/20 border-red-500/20 text-red-300"
                          }`}>
                            <div className="flex justify-between items-center mb-1 pb-1 border-b border-white/5 font-extrabold">
                              <span>VEREDICTO: {audit.verdict}</span>
                              <span className="font-mono">Puntuación de confianza: {audit.trustScore}%</span>
                            </div>
                            <p className="text-[11px] leading-relaxed mt-1">
                              {audit.offline && <strong className="text-amber-400 block">[Simulación Offline]</strong>}
                              {audit.analysis}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* PAGE PANE: USER ACTIVE PRICE ALERTS */}
          {activeTab === "alerts" && (
            <div className="space-y-6 text-left">
              <div className="bg-[#0c0c0e]/80 p-5 rounded-2xl border border-white/5 flex justify-between items-center flex-wrap gap-4">
                <div>
                  <h2 className="text-2xl font-light text-white">Tus <span className="font-bold text-indigo-400">Alertas de Precios Guardadas</span></h2>
                  <p className="text-xs text-zinc-400 mt-1">
                    Controlador automático nocturno. Te alertamos si el precio baja del umbral asignado.
                  </p>
                </div>
                <span className="bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs px-3 py-1.5 rounded-full font-bold">
                  {alertsList.length} Alertas Activas
                </span>
              </div>

              {alertsList.length === 0 ? (
                <div className="p-12 text-center bg-zinc-950/20 rounded-2xl border border-dashed border-white/5">
                  <p className="text-xs text-zinc-400 mb-2">Aún no has fijado ninguna alerta.</p>
                  <button 
                    onClick={() => setActiveTab("catalog")}
                    className="text-xs text-indigo-400 underline font-semibold hover:text-indigo-300"
                  >
                    Examinar ofertas del catálogo para fijar alertas
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {alertsList.map((alert) => {
                    const matchedProd = productList.find(p => p.id === alert.targetId);
                    const isTriggered = matchedProd && matchedProd.currentPrice <= alert.thresholdPrice;

                    return (
                      <div 
                        key={alert.id} 
                        className={`p-4 rounded-xl border flex flex-col md:flex-row justify-between items-start md:items-center gap-4 transition duration-200 ${
                          isTriggered 
                            ? "bg-emerald-950/20 border-emerald-500/30 text-emerald-300 shadow-lg shadow-emerald-500/5 animate-pulse" 
                            : "bg-zinc-950/80 border-white/5 text-zinc-300"
                        }`}
                      >
                        <div className="flex gap-4 items-center">
                          {alert.targetImage && (
                            <img src={alert.targetImage} alt={alert.targetTitle} className="w-12 h-12 rounded-lg object-cover bg-zinc-900 border border-white/5" />
                          )}
                          <div>
                            <span className="text-[9px] uppercase tracking-wider font-mono text-zinc-500 font-black">ALERT_ID: {alert.id}</span>
                            <h4 className="text-sm font-bold text-white">{alert.targetTitle}</h4>
                            <p className="text-xs text-zinc-400 mt-0.5">
                              Umbral de aviso: <span className="font-bold text-indigo-300 font-mono">{alert.thresholdPrice}€</span>
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-4 w-full md:w-auto justify-between border-t md:border-t-0 pt-2.5 md:pt-0">
                          <div>
                            <span className="text-[10px] text-zinc-500 block">Precio Actual</span>
                            <span className="text-base font-black text-white font-mono">{matchedProd ? `${matchedProd.currentPrice}€` : "N/A"}</span>
                          </div>

                          <div className="flex items-center gap-3">
                            {isTriggered ? (
                              <span className="bg-emerald-500 text-[#09090b] text-[9.5px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider shadow-md">
                                ¡CONSEGUIDO!
                              </span>
                            ) : (
                              <span className="bg-zinc-800 text-zinc-400 text-[9.5px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                                Esperando Rebaja
                              </span>
                            )}

                            <button 
                              onClick={() => handleDeleteAlert(alert.id)}
                              className="p-2 bg-red-950/20 hover:bg-red-950/50 hover:text-red-400 rounded-lg transition"
                              title="Borrar alerta"
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* PAGE PANE: ADMIN CONTROL PANEL PANEL */}
          {activeTab === "admin" && (
            <div className="space-y-6 text-left">
              <div className="bg-zinc-950/80 p-5 rounded-2xl border border-white/10 flex justify-between items-center flex-wrap gap-4">
                <div>
                  <h2 className="text-2xl font-black text-white uppercase tracking-tight">Consola de Control del Administrador</h2>
                  <p className="text-xs text-zinc-400 mt-1">
                    Crea, modifica o elimina cupones y ofertas del catálogo unificado en tiempo real para simular operaciones de producción masivas.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-emerald-400 rounded-full animate-ping"></span>
                  <span className="text-xs text-zinc-300 font-mono font-bold">ROL: SÚPER_ADMIN</span>
                </div>
              </div>

              {/* TWO COLUMN FORM CONSOLE */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* Product Add modification Form */}
                <form onSubmit={handleCreateProductAdmin} className="bg-zinc-950/60 p-5 rounded-2xl border border-white/5 space-y-4">
                  <h3 className="text-sm font-bold text-indigo-400 uppercase tracking-widest border-b border-white/5 pb-2 flex items-center gap-2">
                    <Laptop size={14} /> Crear o Modificar Oferta
                  </h3>

                  <div>
                    <label className="text-[10px] text-zinc-400 block mb-1">Título del Artículo</label>
                    <input 
                      type="text"
                      required
                      value={adminProductForm.title}
                      onChange={(e) => setAdminProductForm({ ...adminProductForm, title: e.target.value })}
                      placeholder="Ej: Teclado Mecánico Corsair K70 PRO"
                      className="w-full bg-zinc-900 border border-white/10 rounded-lg p-2 text-xs text-white"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[10px] text-zinc-400 block mb-1">Categoría</label>
                      <select 
                        value={adminProductForm.category}
                        onChange={(e) => setAdminProductForm({ ...adminProductForm, category: e.target.value, subCategory: e.target.value === "Juegos de PC, PlayStation, Xbox, Nintendo y móviles al mejor precio" ? "games" : "tech" })}
                        className="w-full bg-zinc-900 border border-white/10 rounded-lg p-2 text-xs text-white"
                      >
                        <option value="Tecnología y electrónica">Tecnología y electrónica</option>
                        <option value="Juegos de PC, PlayStation, Xbox, Nintendo y móviles al mejor precio">Juegos de PC y Consolas</option>
                        <option value="Cursos online gratuitos y de pago">Cursos online</option>
                        <option value="Muebles decoración para el hogar">Muebles y decoración</option>
                        <option value="Electrodomésticos">Electrodomésticos</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-[10px] text-zinc-400 block mb-1">Subcategoría Id</label>
                      <input 
                        type="text"
                        required
                        value={adminProductForm.subCategory}
                        onChange={(e) => setAdminProductForm({ ...adminProductForm, subCategory: e.target.value })}
                        placeholder="games, tech, courses, furniture"
                        className="w-full bg-zinc-900 border border-white/10 rounded-lg p-2 text-xs text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] text-zinc-400 block mb-1">Descripción corta</label>
                    <textarea 
                      required
                      value={adminProductForm.description}
                      onChange={(e) => setAdminProductForm({ ...adminProductForm, description: e.target.value })}
                      placeholder="Especificaciones, ofertas, etc..."
                      rows={2}
                      className="w-full bg-zinc-900 border border-white/10 rounded-lg p-2 text-xs text-white"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="text-[10px] text-zinc-400 block mb-1">Precio Original (€)</label>
                      <input 
                        type="number" 
                        required
                        value={adminProductForm.originalPrice}
                        onChange={(e) => setAdminProductForm({ ...adminProductForm, originalPrice: Number(e.target.value) })}
                        className="w-full bg-zinc-900 border border-white/10 rounded-lg p-2 text-xs text-white font-mono"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-zinc-400 block mb-1">Precio Oferta (€)</label>
                      <input 
                        type="number" 
                        required
                        value={adminProductForm.currentPrice}
                        onChange={(e) => setAdminProductForm({ ...adminProductForm, currentPrice: Number(e.target.value) })}
                        className="w-full bg-zinc-900 border border-white/10 rounded-lg p-2 text-xs text-white font-mono"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-zinc-400 block mb-1">Estrellas (1-5)</label>
                      <input 
                        type="number" 
                        step="0.1" 
                        max="5"
                        value={adminProductForm.rating}
                        onChange={(e) => setAdminProductForm({ ...adminProductForm, rating: Number(e.target.value) })}
                        className="w-full bg-zinc-900 border border-white/10 rounded-lg p-2 text-xs text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] text-zinc-400 block mb-1">URL de Imagen</label>
                    <input 
                      type="text"
                      value={adminProductForm.imageUrl}
                      onChange={(e) => setAdminProductForm({ ...adminProductForm, imageUrl: e.target.value })}
                      className="w-full bg-zinc-900 border border-white/10 rounded-lg p-2 text-xs text-white"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] text-zinc-400 block mb-1">Tags Claves (separados por coma)</label>
                    <input 
                      type="text"
                      placeholder="corsair, gamer, teclado, mecanico"
                      value={adminProductForm.tags}
                      onChange={(e) => setAdminProductForm({ ...adminProductForm, tags: e.target.value as any })}
                      className="w-full bg-zinc-900 border border-white/10 rounded-lg p-2 text-xs text-white"
                    />
                  </div>

                  <button 
                    type="submit"
                    disabled={loading.adminProduct}
                    className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-xs font-bold text-white rounded-xl transition disabled:opacity-50"
                  >
                    {loading.adminProduct ? "Registrando artículo..." : "✅ Registrar Producto en Catálogo"}
                  </button>
                </form>

                {/* Coupon Add modification Form */}
                <div className="space-y-6">
                  <form onSubmit={handleCreateCouponAdmin} className="bg-zinc-950/60 p-5 rounded-2xl border border-white/5 space-y-4">
                    <h3 className="text-sm font-bold text-indigo-400 uppercase tracking-widest border-b border-white/5 pb-2 flex items-center gap-2">
                      <Tag size={14} /> Registrar Cupón Promocional
                    </h3>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-[10px] text-zinc-400 block mb-1">Código de Cupón</label>
                        <input 
                          type="text"
                          required
                          value={adminCouponForm.code}
                          onChange={(e) => setAdminCouponForm({ ...adminCouponForm, code: e.target.toUpperCase() })}
                          placeholder="NIKEOFF30"
                          className="w-full bg-zinc-900 border border-white/10 rounded-lg p-2 text-xs text-white font-mono"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] text-zinc-400 block mb-1">Tienda emisora</label>
                        <input 
                          type="text"
                          required
                          value={adminCouponForm.storeName}
                          onChange={(e) => setAdminCouponForm({ ...adminCouponForm, storeName: e.target.value })}
                          placeholder="Amazon, IKEA, etc..."
                          className="w-full bg-zinc-900 border border-white/10 rounded-lg p-2 text-xs text-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] text-zinc-400 block mb-1">Equivalente de descuento</label>
                      <input 
                        type="text"
                        required
                        value={adminCouponForm.discountValue}
                        onChange={(e) => setAdminCouponForm({ ...adminCouponForm, discountValue: e.target.value })}
                        placeholder="Ej. '30%' o '50€'"
                        className="w-full bg-zinc-900 border border-white/10 rounded-lg p-2 text-xs text-white"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] text-zinc-400 block mb-1">Descripción del Cupón</label>
                      <input 
                        type="text"
                        required
                        value={adminCouponForm.description}
                        onChange={(e) => setAdminCouponForm({ ...adminCouponForm, description: e.target.value })}
                        placeholder="Ej. Válido en calzado de running Nike Store"
                        className="w-full bg-zinc-900 border border-white/10 rounded-lg p-2 text-xs text-white"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-[10px] text-zinc-400 block mb-1">Expiración (AAAA-MM-DD)</label>
                        <input 
                          type="text"
                          required
                          value={adminCouponForm.expiryDate}
                          onChange={(e) => setAdminCouponForm({ ...adminCouponForm, expiryDate: e.target.value })}
                          className="w-full bg-zinc-900 border border-white/10 rounded-lg p-2 text-xs text-white"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] text-zinc-400 block mb-1">Categoría</label>
                        <select 
                          value={adminCouponForm.category}
                          onChange={(e) => setAdminCouponForm({ ...adminCouponForm, category: e.target.value })}
                          className="w-full bg-zinc-900 border border-white/10 rounded-lg p-2 text-xs text-white"
                        >
                          <option value="Tecnología y electrónica">Tecnología y electrónica</option>
                          <option value="Juegos de PC, PlayStation, Xbox, Nintendo y móviles al mejor precio">Juegos de PC y Consolas</option>
                          <option value="Cursos online gratuitos y de pago">Cursos online</option>
                          <option value="Muebles decoración para el hogar">Muebles y decoración</option>
                        </select>
                      </div>
                    </div>

                    <button 
                      type="submit"
                      disabled={loading.adminCoupon}
                      className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-xs font-bold text-white rounded-xl transition disabled:opacity-50"
                    >
                      {loading.adminCoupon ? "Registrando cupón..." : "🎫 Registrar Cupón"}
                    </button>
                  </form>
                </div>
              </div>

              {/* LIVE DATABASE MODERATION LISTS */}
              <div className="bg-zinc-950/60 p-5 rounded-2xl border border-white/5 space-y-4">
                <h3 className="text-sm font-bold text-white uppercase tracking-widest border-b border-white/5 pb-2">
                  Moderación e Inventario en Tiempo Real
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
                  {/* Products table */}
                  <div className="space-y-3">
                    <h4 className="font-extrabold text-[#818cf8] uppercase">Productos en Sistema</h4>
                    <div className="max-h-64 overflow-y-auto border border-white/5 bg-zinc-950 rounded-xl divide-y divide-white/5">
                      {productList.map(p => (
                        <div key={p.id} className="p-3 flex justify-between items-center hover:bg-zinc-900/40">
                          <div>
                            <p className="font-bold text-white line-clamp-1">{p.title}</p>
                            <span className="text-[9px] text-[#86868d] font-mono">{p.id} • {p.currentPrice}€</span>
                          </div>
                          <button 
                            onClick={() => handleDeleteProductAdmin(p.id)}
                            className="p-1 px-2.5 bg-red-950/40 hover:bg-red-500/20 text-red-400 rounded transition font-bold"
                          >
                            Eliminar
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Coupons table */}
                  <div className="space-y-3">
                    <h4 className="font-extrabold text-[#818cf8] uppercase">Cupones Registrados</h4>
                    <div className="max-h-64 overflow-y-auto border border-white/5 bg-zinc-950 rounded-xl divide-y divide-white/5">
                      {couponList.map(c => (
                        <div key={c.id} className="p-3 flex justify-between items-center hover:bg-zinc-900/40">
                          <div>
                            <p className="font-bold text-white font-mono">{c.code} ({c.storeName})</p>
                            <span className="text-[9px] text-[#86868d]">{c.description}</span>
                          </div>
                          <button 
                            onClick={() => handleDeleteCouponAdmin(c.id)}
                            className="p-1 px-2.5 bg-red-950/40 hover:bg-red-500/20 text-red-400 rounded transition font-bold"
                          >
                            Eliminar
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* PAGE PANE: DETAILED DOCUMENTATION OF SYSTEM AND ROADMAP */}
          {activeTab === "docs" && (
            <div className="space-y-6 text-left leading-relaxed">
              <div className="bg-zinc-950/80 p-5 rounded-2xl border border-white/10">
                <h2 className="text-2xl font-black text-white uppercase tracking-tight flex items-center gap-2">
                  <Layers size={20} className="text-indigo-400" strokeWidth={3} /> DOCUMENTACIÓN CORPORATIVA Y ARQUITECTURA
                </h2>
                <p className="text-xs text-zinc-400 mt-1">
                  Enfoques estratégicos de arquitectura de software, planes de monetización, cumplimiento estricto de la ley europea GDPR y planeamiento técnico.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* 1. Technical blueprint schema */}
                <div className="bg-zinc-950/60 p-5 rounded-2xl border border-white/5 space-y-3 text-xs">
                  <h3 className="text-sm font-bold text-indigo-300 flex items-center gap-1.5 uppercase">
                    <Info size={14} /> Plan de Desarrollo por Fases
                  </h3>
                  <ul className="space-y-2.5 text-zinc-300">
                    <li>
                      <strong className="text-white block font-semibold mb-0.5">Fase 1: MVP Comercial (Fase Actual)</strong>
                      Frontend React interactivo, comparador unificado, histórico de variación de precios, simulador local y backend Node.js enrutando con el SDK Gemini API 3.5.
                    </li>
                    <li>
                      <strong className="text-white block font-semibold mb-0.5">Fase 2: Conexión Automatizada</strong>
                      Integración de web scrapers nocturnos (Puppeteer/Cheerio) para indexación de APIs de afiliados (Amazon Associates, Tradetracker, etc.).
                    </li>
                    <li>
                      <strong className="text-white block font-semibold mb-0.5">Fase 3: Expansión de Canales y Aplicaciones</strong>
                      Generación de la Extensión de Navegador Chrome con autocomparación cuando el usuario visita tiendas directamente, y construcción de apps nativas mediante React Native.
                    </li>
                  </ul>
                </div>

                {/* 2. Strategy and Affiliate plans */}
                <div className="bg-zinc-950/60 p-5 rounded-2xl border border-white/5 space-y-3 text-xs">
                  <h3 className="text-sm font-bold text-indigo-300 flex items-center gap-1.5 uppercase">
                    <Coins size={14} /> Estrategia de Monetización Sostenible
                  </h3>
                  <div className="space-y-2.5 text-zinc-300">
                    <div>
                      <strong className="text-white block">1. Enlaces de Afiliación (Comisiones directas):</strong>
                      Por cada clic saliente a portales (Amazon, PcComponentes) que derive en una compra, capturamos entre un 3% y un 8% del coste total del artículo. No cuesta nada extra para el comprador.
                    </div>
                    <div>
                      <strong className="text-white block">2. Licitaciones Premium del Comerciante:</strong>
                      Las tiendas de retail locales pagan una suscripción de publicidad mensual para destacar sus listados de precios o cupones en el carrusel de inicio.
                    </div>
                    <div>
                      <strong className="text-white block">3. Alertas Prioritarias SMS/Push (Plan Suscriptor):</strong>
                      Suscripción recurrente de 2.99€/mes para alertas ultra instantáneas sin delay, acceso prioritario a rebajas masivas y auditorías de IA extendidas.
                    </div>
                  </div>
                </div>

                {/* 3. GDPR strict implementation */}
                <div className="bg-[#0c0c0e] p-5 rounded-2xl border border-white/10 md:col-span-2 space-y-4 text-xs">
                  <h3 className="text-sm font-bold text-indigo-300 flex items-center gap-1.5 uppercase">
                    <ShieldCheck size={16} /> Política GDPR & Cumplimiento estricto de la Normativa Europea
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <strong className="text-white block mb-1">Derecho al Olvido (Derecho de Supresión)</strong>
                      Los usuarios disponen de la capacidad de purgar su perfil, cookies, historial y alertas guardadas de forma autónoma con un clic. No conservamos metadatos residuales.
                    </div>
                    <div>
                      <strong className="text-white block mb-1">Registro Transparente de Cookies</strong>
                      No realizamos ningún rastreo, cookie de afiliación o telemetría que no haya sido consentido de antemano de forma inequívoca en nuestro banner de cookies.
                    </div>
                    <div>
                      <strong className="text-white block mb-1">Almacenamiento Segure de Historiales</strong>
                      Toda la información del usuario se mantiene cifrada en tránsito y en reposo aplicando altos estándares. No compartimos datos con terceros brokers de publicidad.
                    </div>
                  </div>
                </div>

              </div>
            </div>
          )}

        </div>
      </main>

      {/* FLOAT GDPR COOKIES CONSENT BANNER */}
      {!gdprConsent && (
        <div id="gdpr-banner" className="fixed bottom-0 left-0 right-0 z-50 bg-[#0c0c0e]/95 border-t border-indigo-500/35 p-5 md:px-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-2xl backdrop-blur-md">
          <div className="text-left text-xs max-w-4xl space-y-1">
            <p className="font-extrabold text-white flex items-center gap-1.5 uppercase tracking-wide">
              <ShieldCheck size={14} className="text-indigo-400" /> Consentimiento de Privacidad Legal (GDPR & LOPD Europea)
            </p>
            <p className="text-zinc-400 leading-relaxed leading-relaxed selection:text-[#09090b]">
              Utilizamos cookies esenciales y analíticas para enriquecer el comparador de chollos, almacenar tus alertas guardadas de precio localmente y habilitar tus consultas seguras con la Inteligencia Artificial Gemini de Google. Puedes revocar tu consentimiento o cambiar los ajustes en cualquier momento de conformidad con el RGPD.
            </p>
          </div>
          <div className="flex gap-2 w-full md:w-auto shrink-0">
            <button 
              onClick={acceptGdpr}
              className="flex-1 md:flex-none px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl transition shadow-md whitespace-nowrap"
            >
              Aceptar Todo
            </button>
            <button 
              onClick={() => { setGdprConsent(true); showToast("Has rechazado cookies de marketing no indispensables", "success"); }}
              className="flex-1 md:flex-none px-4 py-2 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs font-bold rounded-xl transition border border-white/5"
            >
              Rechazar No Esenciales
            </button>
          </div>
        </div>
      )}

      {/* FOOTER BAR */}
      <footer className="h-10 bg-[#0c0c0e] border-t border-white/5 px-6 flex items-center justify-between text-[10px] text-zinc-500 shrink-0">
        <div className="flex gap-4 items-center">
          <span>Monitorizando 14,290 establecimientos</span>
          <span>•</span>
          <span className="text-green-500 font-bold">● API Buscador Integrado</span>
          <span>•</span>
          <button 
            onClick={() => {
              localStorage.removeItem("ofertas_gdpr_consented");
              setGdprConsent(false);
              showToast("Preferencias de cookies GDPR reiniciadas", "success");
            }}
            className="hover:text-white underline"
          >
            Ajustes de Privacidad (GDPR)
          </button>
        </div>
        <div className="flex gap-4 font-semibold">
          <span>ES (Español)</span>
          <span className="hover:text-white cursor-pointer" onClick={() => setActiveTab("docs")}>Términos y Privacidad de Datos</span>
        </div>
      </footer>

    </div>
  );
}
