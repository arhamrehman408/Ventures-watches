"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, EyeOff, LogOut, Plus, Pencil, Trash2, Package, ShoppingBag, MessageCircle, BarChart3, X, ChevronDown } from "lucide-react";

type Watch = {
  id: number;
  name: string;
  brand: string;
  collection: string | null;
  slug: string;
  price: string;
  discountPrice: string | null;
  sku: string | null;
  movement: string | null;
  caseMaterial: string | null;
  dialColor: string | null;
  waterResistance: string | null;
  warranty: string | null;
  thumbnail: string | null;
  availability: string | null;
  isFeatured: boolean | null;
  isTrending: boolean | null;
  isNewArrival: boolean | null;
  isBestSeller: boolean | null;
  stockQuantity: number | null;
  category: string | null;
  description: string | null;
  gender: string | null;
  powerReserve: string | null;
  crystal: string | null;
  caseDiameter: string | null;
  caseThickness: string | null;
  bezel: string | null;
  strapMaterial: string | null;
  strapColor: string | null;
  clasp: string | null;
  weight: string | null;
  highlights: string | null;
  images: string[] | null;
  referenceNumber: string | null;
};

type Order = {
  id: number;
  customerName: string;
  customerPhone: string;
  status: string | null;
  totalAmount: string;
  createdAt: string | null;
  items: { watchId: number; name: string; price: string; quantity: number }[];
};

type Msg = {
  id: number;
  name: string;
  email: string | null;
  phone: string | null;
  message: string;
  isRead: boolean | null;
  createdAt: string | null;
};

type Stats = { watches: number; orders: number; messages: number; revenue: number };

const emptyWatch = {
  name: "", brand: "", collection: "", price: "", discountPrice: "",
  sku: "", movement: "", caseMaterial: "", dialColor: "", waterResistance: "",
  warranty: "", thumbnail: "", availability: "In Stock", isFeatured: false,
  isTrending: false, isNewArrival: false, isBestSeller: false, stockQuantity: 0,
  category: "", description: "", gender: "Men", powerReserve: "", crystal: "",
  caseDiameter: "", caseThickness: "", bezel: "", strapMaterial: "", strapColor: "",
  clasp: "", weight: "", highlights: "", images: [] as string[], referenceNumber: "",
};

export default function AdminPage() {
  const [token, setToken] = useState<string | null>(null);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [activeTab, setActiveTab] = useState("dashboard");
  const [stats, setStats] = useState<Stats>({ watches: 0, orders: 0, messages: 0, revenue: 0 });
  const [allWatches, setAllWatches] = useState<Watch[]>([]);
  const [allOrders, setAllOrders] = useState<Order[]>([]);
  const [allMessages, setAllMessages] = useState<Msg[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState(emptyWatch);

  const loadData = useCallback(async () => {
    const [s, w, o, m] = await Promise.all([
      fetch("/api/admin/stats").then((r) => r.json()),
      fetch("/api/watches").then((r) => r.json()),
      fetch("/api/orders").then((r) => r.json()),
      fetch("/api/messages").then((r) => r.json()),
    ]);
    setStats(s);
    setAllWatches(Array.isArray(w) ? w : []);
    setAllOrders(Array.isArray(o) ? o : []);
    setAllMessages(Array.isArray(m) ? m : []);
  }, []);

  useEffect(() => {
    const t = typeof window !== "undefined" ? localStorage.getItem("vw_admin_token") : null;
    if (t) setToken(t);
  }, []);

  useEffect(() => {
    if (token) loadData();
  }, [token, loadData]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (res.ok) {
        setToken(data.token);
        localStorage.setItem("vw_admin_token", data.token);
      } else {
        setLoginError(data.error || "Invalid credentials");
      }
    } catch {
      setLoginError("Login failed");
    }
  };

  const handleLogout = () => {
    setToken(null);
    localStorage.removeItem("vw_admin_token");
  };

  const handleSaveWatch = async (e: React.FormEvent) => {
    e.preventDefault();
    const method = editingId ? "PUT" : "POST";
    const url = editingId ? `/api/watches/${editingId}` : "/api/watches";
    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        discountPrice: form.discountPrice || null,
        stockQuantity: Number(form.stockQuantity),
        images: form.images,
      }),
    });
    setShowForm(false);
    setEditingId(null);
    setForm(emptyWatch);
    loadData();
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this watch?")) return;
    await fetch(`/api/watches/${id}`, { method: "DELETE" });
    loadData();
  };

  const handleEdit = (w: Watch) => {
    setEditingId(w.id);
    setForm({
      name: w.name || "",
      brand: w.brand || "",
      collection: w.collection || "",
      price: w.price || "",
      discountPrice: w.discountPrice || "",
      sku: w.sku || "",
      movement: w.movement || "",
      caseMaterial: w.caseMaterial || "",
      dialColor: w.dialColor || "",
      waterResistance: w.waterResistance || "",
      warranty: w.warranty || "",
      thumbnail: w.thumbnail || "",
      availability: w.availability || "In Stock",
      isFeatured: w.isFeatured || false,
      isTrending: w.isTrending || false,
      isNewArrival: w.isNewArrival || false,
      isBestSeller: w.isBestSeller || false,
      stockQuantity: w.stockQuantity || 0,
      category: w.category || "",
      description: w.description || "",
      gender: w.gender || "Men",
      powerReserve: w.powerReserve || "",
      crystal: w.crystal || "",
      caseDiameter: w.caseDiameter || "",
      caseThickness: w.caseThickness || "",
      bezel: w.bezel || "",
      strapMaterial: w.strapMaterial || "",
      strapColor: w.strapColor || "",
      clasp: w.clasp || "",
      weight: w.weight || "",
      highlights: w.highlights || "",
      images: w.images || [],
      referenceNumber: w.referenceNumber || "",
    });
    setShowForm(true);
  };

  const handleOrderStatus = async (id: number, status: string) => {
    await fetch(`/api/orders/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    loadData();
  };

  // ─── LOGIN SCREEN ──────────────────────────────────────
  if (!token) {
    return (
      <div className="min-h-screen bg-[#1A1A1A] flex items-center justify-center px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
          <div className="text-center mb-10">
            <div className="w-16 h-16 mx-auto border-2 border-[#DAA520]/40 rounded-full flex items-center justify-center mb-4">
              <span className="text-xl font-bold text-white tracking-widest" style={{ fontFamily: "'Playfair Display', serif" }}>VW</span>
            </div>
            <h1 className="text-2xl font-light text-white tracking-wide mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>Admin Dashboard</h1>
            <p className="text-white/40 text-xs tracking-wider">Ventures Watches Management</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-5 p-8 border border-white/5 bg-white/[0.02] backdrop-blur-sm">
            {loginError && <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-xs text-center">{loginError}</div>}
            <div>
              <label className="text-[10px] tracking-[0.2em] uppercase text-[#DAA520] mb-2 block">Username</label>
              <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} required className="w-full px-4 py-3 bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-[#DAA520]/40 transition-colors" placeholder="admin" />
            </div>
            <div>
              <label className="text-[10px] tracking-[0.2em] uppercase text-[#DAA520] mb-2 block">Password</label>
              <div className="relative">
                <input type={showPw ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} required className="w-full px-4 py-3 bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-[#DAA520]/40 transition-colors pr-12" placeholder="••••••••" />
                <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60">
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <button type="submit" className="w-full py-3 bg-[#DAA520] text-white text-xs tracking-[0.2em] uppercase font-medium hover:bg-[#B8860B] transition-all">
              Sign In
            </button>
            <p className="text-white/20 text-[10px] text-center tracking-wider">Default: admin / VWAdmin2024!</p>
          </form>
        </motion.div>
      </div>
    );
  }

  // ─── ADMIN DASHBOARD ──────────────────────────────────
  const navItems = [
    { key: "dashboard", label: "Dashboard", icon: BarChart3 },
    { key: "watches", label: "Watches", icon: Package },
    { key: "orders", label: "Orders", icon: ShoppingBag },
    { key: "messages", label: "Messages", icon: MessageCircle },
  ];

  return (
    <div className="min-h-screen bg-[#0f0f0f]">
      {/* Top Bar */}
      <div className="bg-[#1A1A1A] border-b border-white/5 px-6 py-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 rounded-full border border-[#DAA520]/30 flex items-center justify-center">
            <span className="text-xs font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>VW</span>
          </div>
          <span className="text-white/60 text-sm font-light">Admin Panel</span>
        </div>
        <button onClick={handleLogout} className="flex items-center gap-2 text-white/40 hover:text-white/70 text-xs transition-colors">
          <LogOut className="w-4 h-4" /> Sign Out
        </button>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <div className="w-60 min-h-[calc(100vh-60px)] bg-[#1A1A1A]/50 border-r border-white/5 p-4 hidden md:block">
          <nav className="space-y-1">
            {navItems.map((item) => (
              <button
                key={item.key}
                onClick={() => setActiveTab(item.key)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded text-left text-sm transition-all ${
                  activeTab === item.key ? "bg-[#DAA520]/10 text-[#DAA520]" : "text-white/40 hover:text-white/70 hover:bg-white/[0.02]"
                }`}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Mobile Nav */}
        <div className="md:hidden fixed bottom-0 left-0 right-0 bg-[#1A1A1A] border-t border-white/5 z-50 flex">
          {navItems.map((item) => (
            <button
              key={item.key}
              onClick={() => setActiveTab(item.key)}
              className={`flex-1 flex flex-col items-center gap-1 py-3 text-[10px] ${activeTab === item.key ? "text-[#DAA520]" : "text-white/40"}`}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 p-6 md:p-8 pb-24 md:pb-8">
          {/* DASHBOARD */}
          {activeTab === "dashboard" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h2 className="text-2xl font-light text-white mb-8 tracking-wide" style={{ fontFamily: "'Playfair Display', serif" }}>Dashboard</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {[
                  { label: "Total Watches", value: stats.watches, color: "#DAA520" },
                  { label: "Total Orders", value: stats.orders, color: "#25D366" },
                  { label: "Messages", value: stats.messages, color: "#B76E79" },
                  { label: "Revenue", value: `Rs ${stats.revenue.toLocaleString()}`, color: "#CD7F32" },
                ].map((s) => (
                  <div key={s.label} className="p-6 border border-white/5 bg-white/[0.02] rounded">
                    <p className="text-[10px] tracking-[0.2em] uppercase mb-2" style={{ color: s.color }}>{s.label}</p>
                    <p className="text-3xl font-light text-white" style={{ fontFamily: "'Playfair Display', serif" }}>{s.value}</p>
                  </div>
                ))}
              </div>
              <div className="p-6 border border-white/5 bg-white/[0.02] rounded">
                <p className="text-white/40 text-sm mb-4">Recent Watches</p>
                {allWatches.slice(0, 5).map((w) => (
                  <div key={w.id} className="flex items-center justify-between py-3 border-b border-white/5 last:border-0">
                    <div>
                      <p className="text-white text-sm">{w.name}</p>
                      <p className="text-white/30 text-xs">{w.brand}</p>
                    </div>
                    <p className="text-[#DAA520] text-sm">Rs {Number(w.price).toLocaleString()}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* WATCHES */}
          {activeTab === "watches" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-light text-white tracking-wide" style={{ fontFamily: "'Playfair Display', serif" }}>Watch Management</h2>
                <button
                  onClick={() => { setShowForm(true); setEditingId(null); setForm(emptyWatch); }}
                  className="flex items-center gap-2 px-5 py-2.5 bg-[#DAA520] text-white text-xs tracking-wider hover:bg-[#B8860B] transition-colors"
                >
                  <Plus className="w-4 h-4" /> Add Watch
                </button>
              </div>

              {/* Watch List */}
              <div className="space-y-3">
                {allWatches.map((w) => (
                  <div key={w.id} className="flex items-center justify-between p-4 border border-white/5 bg-white/[0.02] rounded">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded bg-white/5 flex items-center justify-center overflow-hidden">
                        {w.thumbnail ? (
                          <img src={w.thumbnail} alt="" className="w-full h-full object-cover" />
                        ) : (
                          <Package className="w-5 h-5 text-white/20" />
                        )}
                      </div>
                      <div>
                        <p className="text-white text-sm">{w.name}</p>
                        <p className="text-white/30 text-xs">{w.brand} • {w.availability}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <p className="text-[#DAA520] text-sm hidden sm:block">Rs {Number(w.price).toLocaleString()}</p>
                      <div className="flex gap-2">
                        <button onClick={() => handleEdit(w)} className="p-2 text-white/30 hover:text-[#DAA520] transition-colors">
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button onClick={() => handleDelete(w.id)} className="p-2 text-white/30 hover:text-red-400 transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
                {allWatches.length === 0 && (
                  <div className="text-center py-12 text-white/30 text-sm">No watches yet. Add your first watch!</div>
                )}
              </div>

              {/* Watch Form Modal */}
              <AnimatePresence>
                {showForm && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] bg-black/80 flex items-start justify-center pt-10 px-4 overflow-y-auto pb-10">
                    <motion.div initial={{ y: 30 }} animate={{ y: 0 }} exit={{ y: 30 }} className="w-full max-w-3xl bg-[#1A1A1A] border border-white/10 rounded p-6">
                      <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg text-white font-light" style={{ fontFamily: "'Playfair Display', serif" }}>
                          {editingId ? "Edit Watch" : "Add New Watch"}
                        </h3>
                        <button onClick={() => setShowForm(false)} className="text-white/30 hover:text-white"><X className="w-5 h-5" /></button>
                      </div>
                      <form onSubmit={handleSaveWatch} className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {[
                            { key: "name", label: "Watch Name", required: true },
                            { key: "brand", label: "Brand", required: true },
                            { key: "collection", label: "Collection" },
                            { key: "price", label: "Price (Rs)", required: true },
                            { key: "discountPrice", label: "Discount Price" },
                            { key: "sku", label: "SKU" },
                            { key: "referenceNumber", label: "Reference Number" },
                            { key: "movement", label: "Movement" },
                            { key: "powerReserve", label: "Power Reserve" },
                            { key: "crystal", label: "Crystal" },
                            { key: "caseMaterial", label: "Case Material" },
                            { key: "caseDiameter", label: "Case Diameter" },
                            { key: "caseThickness", label: "Case Thickness" },
                            { key: "dialColor", label: "Dial Color" },
                            { key: "bezel", label: "Bezel" },
                            { key: "strapMaterial", label: "Strap Material" },
                            { key: "strapColor", label: "Strap Color" },
                            { key: "clasp", label: "Clasp" },
                            { key: "waterResistance", label: "Water Resistance" },
                            { key: "weight", label: "Weight" },
                            { key: "warranty", label: "Warranty" },
                            { key: "category", label: "Category" },
                            { key: "thumbnail", label: "Thumbnail URL" },
                          ].map(({ key, label, required }) => (
                            <div key={key}>
                              <label className="text-[10px] tracking-[0.15em] uppercase text-[#DAA520]/70 mb-1 block">{label}</label>
                              <input
                                type="text"
                                value={(form as Record<string, unknown>)[key] as string}
                                onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                                required={required}
                                className="w-full px-3 py-2 bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-[#DAA520]/30 transition-colors"
                                placeholder={label}
                              />
                            </div>
                          ))}

                          <div>
                            <label className="text-[10px] tracking-[0.15em] uppercase text-[#DAA520]/70 mb-1 block">Gender</label>
                            <div className="relative">
                              <select value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })} className="w-full px-3 py-2 bg-white/5 border border-white/10 text-white text-sm focus:outline-none appearance-none">
                                <option value="Men">Men</option>
                                <option value="Women">Women</option>
                                <option value="Unisex">Unisex</option>
                              </select>
                              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 pointer-events-none" />
                            </div>
                          </div>
                          <div>
                            <label className="text-[10px] tracking-[0.15em] uppercase text-[#DAA520]/70 mb-1 block">Stock Quantity</label>
                            <input type="number" value={form.stockQuantity} onChange={(e) => setForm({ ...form, stockQuantity: parseInt(e.target.value) || 0 })} className="w-full px-3 py-2 bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-[#DAA520]/30" />
                          </div>
                        </div>

                        <div>
                          <label className="text-[10px] tracking-[0.15em] uppercase text-[#DAA520]/70 mb-1 block">Description</label>
                          <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} className="w-full px-3 py-2 bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-[#DAA520]/30 resize-none" />
                        </div>
                        <div>
                          <label className="text-[10px] tracking-[0.15em] uppercase text-[#DAA520]/70 mb-1 block">Highlights</label>
                          <input type="text" value={form.highlights} onChange={(e) => setForm({ ...form, highlights: e.target.value })} className="w-full px-3 py-2 bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-[#DAA520]/30" placeholder="Comma separated" />
                        </div>

                        <div className="flex flex-wrap gap-4">
                          {(["isFeatured", "isTrending", "isNewArrival", "isBestSeller"] as const).map((key) => (
                            <label key={key} className="flex items-center gap-2 text-white/60 text-xs cursor-pointer">
                              <input
                                type="checkbox"
                                checked={form[key] as boolean}
                                onChange={(e) => setForm({ ...form, [key]: e.target.checked })}
                                className="accent-[#DAA520]"
                              />
                              {key.replace("is", "").replace(/([A-Z])/g, " $1").trim()}
                            </label>
                          ))}
                        </div>

                        <div className="flex gap-3 pt-4">
                          <button type="submit" className="flex-1 py-3 bg-[#DAA520] text-white text-xs tracking-[0.2em] uppercase font-medium hover:bg-[#B8860B] transition-all">
                            {editingId ? "Update Watch" : "Add Watch"}
                          </button>
                          <button type="button" onClick={() => setShowForm(false)} className="px-6 py-3 border border-white/10 text-white/50 text-xs tracking-wider hover:border-white/30 transition-colors">
                            Cancel
                          </button>
                        </div>
                      </form>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {/* ORDERS */}
          {activeTab === "orders" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h2 className="text-2xl font-light text-white mb-8 tracking-wide" style={{ fontFamily: "'Playfair Display', serif" }}>Orders</h2>
              <div className="space-y-3">
                {allOrders.map((o) => (
                  <div key={o.id} className="p-5 border border-white/5 bg-white/[0.02] rounded">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <p className="text-white text-sm font-medium">{o.customerName}</p>
                        <p className="text-white/30 text-xs">{o.customerPhone}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-[#DAA520] text-sm">Rs {Number(o.totalAmount).toLocaleString()}</span>
                        <div className="relative">
                          <select
                            value={o.status || "Pending"}
                            onChange={(e) => handleOrderStatus(o.id, e.target.value)}
                            className="px-3 py-1 bg-white/5 border border-white/10 text-white text-xs appearance-none pr-8 focus:outline-none"
                          >
                            {["Pending", "Confirmed", "Processing", "Completed", "Delivered", "Cancelled"].map((s) => (
                              <option key={s} value={s}>{s}</option>
                            ))}
                          </select>
                          <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-white/30 pointer-events-none" />
                        </div>
                      </div>
                    </div>
                    <div className="text-white/20 text-xs">
                      {o.items?.map((item, i) => (
                        <span key={i}>{item.name} (x{item.quantity}){i < o.items.length - 1 ? ", " : ""}</span>
                      ))}
                    </div>
                  </div>
                ))}
                {allOrders.length === 0 && <div className="text-center py-12 text-white/30 text-sm">No orders yet.</div>}
              </div>
            </motion.div>
          )}

          {/* MESSAGES */}
          {activeTab === "messages" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h2 className="text-2xl font-light text-white mb-8 tracking-wide" style={{ fontFamily: "'Playfair Display', serif" }}>Messages</h2>
              <div className="space-y-3">
                {allMessages.map((m) => (
                  <div key={m.id} className="p-5 border border-white/5 bg-white/[0.02] rounded">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="text-white text-sm font-medium">{m.name}</p>
                        <p className="text-white/30 text-xs">{m.email} {m.phone && `• ${m.phone}`}</p>
                      </div>
                      <p className="text-white/20 text-xs">{m.createdAt ? new Date(m.createdAt).toLocaleDateString() : ""}</p>
                    </div>
                    <p className="text-white/50 text-sm">{m.message}</p>
                  </div>
                ))}
                {allMessages.length === 0 && <div className="text-center py-12 text-white/30 text-sm">No messages yet.</div>}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
