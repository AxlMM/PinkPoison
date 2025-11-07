"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Página principal lista para Next.js (App Router -> app/page.jsx)
// Requiere: Tailwind CSS configurado en el proyecto

const SERVICES = [
  { id: 1, title: "Maquillaje profesional", desc: "Look editorial y de pasarela." },
  { id: 2, title: "Diseño de uñas", desc: "Uñas gel, acrílico y decoraciones." },
  { id: 3, title: "Maquillaje social", desc: "Para eventos y sesiones sociales." },
  { id: 4, title: "Maquillaje para bodas", desc: "Prueba y día de la boda, packages." },
  { id: 5, title: "Uñas con ilustraciones cartoon", desc: "Diseños personalizados y temáticos." },
];

const PRODUCTS = [
  { id: "m1", title: "Paleta de sombras PinkPoison", price: 450, category: "Maquillaje", sku: "MAQ-001" },
  { id: "p1", title: "Peluca lacia media", price: 1200, category: "Pelucas", sku: "PEL-101" },
  { id: "k1", title: "Llavero kawaii", price: 120, category: "Llaveros", sku: "LLV-001" },
  { id: "mask1", title: "Máscara facial hidratante", price: 220, category: "Máscaras", sku: "MSK-77" },
  { id: "d1", title: "Disfraz cosplay (talla única)", price: 980, category: "Disfraces", sku: "DSF-09" },
];

export default function Page() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setCartOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    // cargar carrito desde localStorage
    try {
      const raw = localStorage.getItem("pp_cart_v1");
      if (raw) setCart(JSON.parse(raw));
    } catch (e) {
      console.warn("No se pudo cargar el carrito:", e);
    }
  }, []);

  useEffect(() => {
    // guardar cambios
    try {
      localStorage.setItem("pp_cart_v1", JSON.stringify(cart));
    } catch (e) {
      console.warn("No se pudo guardar el carrito:", e);
    }
  }, [cart]);

  function addToCart(product) {
    setCart((prev) => {
      const found = prev.find((p) => p.id === product.id);
      if (found) return prev.map((p) => (p.id === product.id ? { ...p, qty: p.qty + 1 } : p));
      return [...prev, { ...product, qty: 1 }];
    });
    setCartOpen(true);
  }

  function changeQty(id, delta) {
    setCart((prev) =>
      prev
        .map((p) => (p.id === id ? { ...p, qty: Math.max(0, p.qty + delta) } : p))
        .filter((p) => p.qty > 0)
    );
  }

  function removeItem(id) {
    setCart((prev) => prev.filter((p) => p.id !== id));
  }

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const taxes = +(subtotal * 0.16).toFixed(2);
  const total = +(subtotal + taxes).toFixed(2);

  const filteredProducts = PRODUCTS.filter((p) =>
    (p.title + p.category).toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-pink-50 to-white text-gray-800">
      <header className="max-w-6xl mx-auto py-6 px-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-pink-200 flex items-center justify-center text-pink-700 font-bold text-lg">PP</div>
          <div>
            <h1 className="text-2xl font-extrabold">PinkPoison</h1>
            <p className="text-sm text-pink-500">Accesorios y belleza con estilo pastel</p>
          </div>
        </div>

        <nav className="flex items-center gap-4">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar productos o servicios..."
            className="px-3 py-2 rounded-lg border border-pink-100 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-200"
          />
          <button
            onClick={() => setCartOpen(true)}
            className="px-4 py-2 rounded-lg bg-pink-500 text-white font-semibold shadow hover:bg-pink-600"
          >
            Carrito ({cart.reduce((s, i) => s + i.qty, 0)})
          </button>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto px-6 pb-20 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Hero + Servicios */}
        <section className="lg:col-span-2">
          <div className="rounded-2xl bg-white p-6 shadow-md">
            <div className="flex flex-col lg:flex-row items-center gap-6">
              <div className="flex-1">
                <h2 className="text-3xl font-extrabold text-pink-600">Belleza que cuenta historias</h2>
                <p className="mt-2 text-gray-600">Servicios profesionales de maquillaje, uñas con ilustraciones, y una cuidada selección de productos.</p>

                <div className="mt-4 flex gap-3 flex-wrap">
                  <a href="#servicios" className="px-4 py-2 rounded-full border border-pink-100 text-pink-600 font-medium">Ver servicios</a>
                  <a href="#productos" className="px-4 py-2 rounded-full bg-pink-500 text-white font-medium">Ir a productos</a>
                </div>
              </div>

              <div className="w-64 h-44 rounded-xl bg-pink-50 flex items-center justify-center shadow-inner">
                <div className="text-center">
                  <div className="text-4xl font-bold text-pink-400">✨</div>
                  <div className="text-sm text-gray-500">Estética pastel</div>
                </div>
              </div>
            </div>
          </div>

          <div id="servicios" className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            {SERVICES.map((s) => (
              <article key={s.id} className="rounded-xl bg-white p-4 shadow hover:scale-[1.01] transition-transform">
                <h3 className="font-semibold text-lg text-pink-600">{s.title}</h3>
                <p className="mt-2 text-sm text-gray-600">{s.desc}</p>
                <div className="mt-3 flex gap-2">
                  <button className="px-3 py-2 rounded-md border border-pink-100 text-pink-600">Reservar cita</button>
                  <button className="px-3 py-2 rounded-md bg-pink-50 text-pink-700">Ver más</button>
                </div>
              </article>
            ))}
          </div>

          <div id="productos" className="mt-8">
            <h3 className="text-2xl font-bold text-pink-600">Productos destacados</h3>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {filteredProducts.map((p) => (
                <div key={p.id} className="rounded-xl bg-white p-4 shadow flex flex-col">
                  <div className="w-full h-36 rounded-md bg-pink-50 flex items-center justify-center mb-3">
                    <div className="text-pink-300 text-sm">Imagen</div>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold">{p.title}</h4>
                    <p className="text-xs text-gray-500 mt-1">{p.category} • SKU: {p.sku}</p>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <div>
                      <div className="text-lg font-bold">${p.price}</div>
                      <div className="text-xs text-gray-400">En stock</div>
                    </div>
                    <button onClick={() => addToCart(p)} className="px-4 py-2 rounded-lg bg-pink-500 text-white font-medium">Agregar</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Sidebar: promociones + info */}
        <aside>
          <div className="rounded-2xl bg-white p-4 shadow mb-4">
            <h4 className="font-bold text-pink-600">Promoción</h4>
            <p className="mt-2 text-sm text-gray-600">20% en tu primera sesión de maquillaje. Código: BIENVENIDA</p>
            <button className="mt-3 w-full px-3 py-2 rounded-lg bg-pink-100 text-pink-700 font-semibold">Reservar ahora</button>
          </div>

          <div className="rounded-2xl bg-white p-4 shadow">
            <h4 className="font-bold text-pink-600">Horario</h4>
            <p className="text-sm text-gray-600 mt-2">Lun - Vie: 10:00 - 19:00<br/>Sáb: 10:00 - 16:00</p>
            <p className="mt-3 text-xs text-gray-400">Dirección: Calle Ejemplo 123</p>
          </div>
        </aside>

        {/* Cart drawer via AnimatePresence */}
        <AnimatePresence>
          {isCartOpen && (
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed right-0 top-0 bottom-0 w-full md:w-96 bg-white shadow-2xl z-50 p-6 overflow-auto"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold">Tu carrito</h3>
                <div className="flex items-center gap-2">
                  <button onClick={() => { setCart([]); }} className="text-sm text-red-500">Vaciar</button>
                  <button onClick={() => setCartOpen(false)} className="px-3 py-1 rounded bg-pink-100">Cerrar</button>
                </div>
              </div>

              <div className="mt-4">
                {cart.length === 0 ? (
                  <div className="text-center text-gray-500 py-12">Tu carrito está vacío</div>
                ) : (
                  <div className="space-y-4">
                    {cart.map((item) => (
                      <div key={item.id} className="flex items-center gap-3 bg-pink-50 rounded-lg p-3">
                        <div className="w-14 h-14 rounded-md bg-white flex items-center justify-center">Img</div>
                        <div className="flex-1">
                          <div className="font-medium">{item.title}</div>
                          <div className="text-sm text-gray-500">${item.price} • {item.sku}</div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button onClick={() => changeQty(item.id, -1)} className="px-2 py-1 rounded bg-white border">-</button>
                          <div className="w-6 text-center">{item.qty}</div>
                          <button onClick={() => changeQty(item.id, +1)} className="px-2 py-1 rounded bg-white border">+</button>
                        </div>
                        <button onClick={() => removeItem(item.id)} className="ml-2 text-xs text-red-500">Quitar</button>
                      </div>
                    ))}

                    <div className="rounded-lg p-3 bg-white border">
                      <div className="flex justify-between text-sm text-gray-500"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
                      <div className="flex justify-between text-sm text-gray-500 mt-1"><span>IVA (16%)</span><span>${taxes.toFixed(2)}</span></div>
                      <div className="flex justify-between font-bold text-lg mt-2"><span>Total</span><span>${total.toFixed(2)}</span></div>
                      <div className="mt-3 grid grid-cols-2 gap-2">
                        <button onClick={() => { alert('Simulación de checkout — integrar pasarela real.'); setCart([]); setCartOpen(false); }} className="px-3 py-2 rounded-lg bg-pink-500 text-white">Pagar</button>
                        <button onClick={() => { navigator.clipboard?.writeText(JSON.stringify(cart)); alert('Carrito copiado al portapapeles (JSON).'); }} className="px-3 py-2 rounded-lg border">Copiar carrito</button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* floating cart button small screens */}
        <div className="fixed bottom-6 right-6 md:hidden">
          <button onClick={() => setCartOpen(true)} className="px-4 py-3 rounded-full bg-pink-500 text-white shadow-lg">Carrito ({cart.reduce((s, i) => s + i.qty, 0)})</button>
        </div>
      </main>

      <footer className="mt-8 py-8 bg-white">
        <div className="max-w-6xl mx-auto px-6 text-center text-sm text-gray-500">© {new Date().getFullYear()} PinkPoison • Beauty & fun</div>
      </footer>
    </div>
  );
}
