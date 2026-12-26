"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from "firebase/firestore";
import { db } from "../lib/firebase";
import { useAuth, type Seller } from "../lib/auth";
import { CATEGORIES, DISTRICTS } from "../lib/constants";
import { formatINR, type Product } from "../lib/products";
import ImageUploader from "./ImageUploader";

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d9a441]";
const field =
  "w-full rounded-lg border border-[#e9e2d4]/15 bg-[#0d0e0e] px-3 py-2.5 text-sm text-[#e9e2d4] placeholder:text-[#e9e2d4]/35";
const primaryBtn = `rounded-full bg-[#d9a441] px-6 py-2.5 font-medium text-[#0d0e0e] hover:bg-[#e8b858] disabled:opacity-50 ${focus}`;

function Label({ htmlFor, children }: { htmlFor: string; children: React.ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 block text-sm text-[#e9e2d4]/75">
      {children}
    </label>
  );
}

/* ---------- 1. Dukaan kholne ka form ---------- */
function ShopForm({ uid }: { uid: string }) {
  const { refreshSeller } = useAuth();
  const [shopName, setShopName] = useState("");
  const [district, setDistrict] = useState(DISTRICTS[0]);
  const [about, setAbout] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (shopName.trim().length < 3) {
      setError("Dukaan ka naam kam se kam 3 akshar ka rakhein.");
      return;
    }
    setBusy(true);
    try {
      await setDoc(doc(db, "sellers", uid), {
        shopName: shopName.trim(),
        district,
        about: about.trim(),
        verified: false,
        photoURL: "",
        createdAt: serverTimestamp(),
      });
      await refreshSeller();
    } catch (err) {
      console.error(err);
      setError("Dukaan nahi ban payi. Firestore rules publish kiye hain? Console check karein.");
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="mx-auto max-w-lg space-y-5 rounded-2xl bg-[#141717] p-7 sm:p-9">
      <h1 className="text-3xl font-light" style={{ fontFamily: "var(--font-display), serif" }}>
        अपनी दुकान खोलें
      </h1>
      <p className="text-sm text-[#e9e2d4]/60">
        Ye jaankari buyers ko aapke products ke saath dikhegi.
      </p>

      <div>
        <Label htmlFor="shopName">Dukaan ka naam</Label>
        <input id="shopName" value={shopName} onChange={(e) => setShopName(e.target.value)} placeholder="Jaise: Mithila Makhana Farm" className={`${field} ${focus}`} />
      </div>
      <div>
        <Label htmlFor="district">Zila</Label>
        <select id="district" value={district} onChange={(e) => setDistrict(e.target.value)} className={`${field} ${focus}`}>
          {DISTRICTS.map((d) => (
            <option key={d}>{d}</option>
          ))}
        </select>
      </div>
      <div>
        <Label htmlFor="about">Apne baare mein (zaroori nahi)</Label>
        <textarea id="about" rows={3} value={about} onChange={(e) => setAbout(e.target.value)} placeholder="Aap kya banate ya ugate hain?" className={`${field} ${focus}`} />
      </div>

      {error && (
        <p role="alert" className="rounded-lg bg-[#3a1d1d] px-4 py-3 text-sm text-[#f3c9c9]">
          {error}
        </p>
      )}
      <button type="submit" disabled={busy} className={primaryBtn}>
        {busy ? "Ban rahi hai..." : "Dukaan kholein"}
      </button>
    </form>
  );
}

/* ---------- 2. Naya product ---------- */
function ProductForm({ uid, seller, onSaved }: { uid: string; seller: Seller; onSaved: () => void }) {
  const empty = {
    titleHi: "",
    title: "",
    category: CATEGORIES[0],
    district: seller.district,
    price: "",
    unit: "",
    stock: "",
  };
  const [f, setF] = useState(empty);
  const [image, setImage] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const set = (k: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setF((p) => ({ ...p, [k]: e.target.value }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setDone(false);
    const price = Number(f.price);
    const stock = Number(f.stock);
    if (!f.titleHi.trim() || !f.title.trim() || !f.unit.trim()) {
      setError("Hindi naam, English naam aur unit teeno bharein.");
      return;
    }
    if (!(price > 0)) {
      setError("Daam 0 se zyada hona chahiye.");
      return;
    }
    if (!Number.isInteger(stock) || stock < 0) {
      setError("Stock poora number (0 ya usse zyada) hona chahiye.");
      return;
    }
    setBusy(true);
    try {
      await addDoc(collection(db, "products"), {
        title: f.title.trim(),
        titleHi: f.titleHi.trim(),
        category: f.category,
        district: f.district,
        price,
        unit: f.unit.trim(),
        stock,
        image,
        seller: seller.shopName,
        sellerId: uid,
        createdAt: serverTimestamp(),
      });
      setF(empty);
      setImage("");
      setDone(true);
      onSaved();
    } catch (err) {
      console.error(err);
      setError("Product save nahi hua. Firestore rules check karein.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-4 rounded-2xl bg-[#141717] p-6" noValidate>
      <h2 className="text-xl font-light" style={{ fontFamily: "var(--font-display), serif" }}>
        नया प्रोडक्ट जोड़ें
      </h2>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="p-hi">Hindi naam</Label>
          <input id="p-hi" value={f.titleHi} onChange={set("titleHi")} placeholder="फूल मखाना" className={`${field} ${focus}`} />
        </div>
        <div>
          <Label htmlFor="p-en">English naam</Label>
          <input id="p-en" value={f.title} onChange={set("title")} placeholder="Phool Makhana" className={`${field} ${focus}`} />
        </div>
        <div>
          <Label htmlFor="p-cat">Category</Label>
          <select id="p-cat" value={f.category} onChange={set("category")} className={`${field} ${focus}`}>
            {CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
        <div>
          <Label htmlFor="p-dist">Zila</Label>
          <select id="p-dist" value={f.district} onChange={set("district")} className={`${field} ${focus}`}>
            {DISTRICTS.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
        </div>
        <div>
          <Label htmlFor="p-price">Daam (₹)</Label>
          <input id="p-price" type="number" min="1" inputMode="numeric" value={f.price} onChange={set("price")} placeholder="399" className={`${field} ${focus}`} />
        </div>
        <div>
          <Label htmlFor="p-unit">Maatra (unit)</Label>
          <input id="p-unit" value={f.unit} onChange={set("unit")} placeholder="250 g, 1 kg, 1 piece" className={`${field} ${focus}`} />
        </div>
        <div>
          <Label htmlFor="p-stock">Stock</Label>
          <input id="p-stock" type="number" min="0" inputMode="numeric" value={f.stock} onChange={set("stock")} placeholder="40" className={`${field} ${focus}`} />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <ImageUploader onUploaded={setImage} />
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={image} alt="Chuni hui photo" className="h-16 w-16 rounded-lg object-cover" />
        ) : (
          <span className="text-sm text-[#e9e2d4]/45">Photo abhi nahi chuni</span>
        )}
      </div>

      {error && (
        <p role="alert" className="rounded-lg bg-[#3a1d1d] px-4 py-3 text-sm text-[#f3c9c9]">
          {error}
        </p>
      )}
      {done && (
        <p role="status" className="rounded-lg bg-[#1d3a26] px-4 py-3 text-sm text-[#c9f3d6]">
          Product jud gaya.
        </p>
      )}
      <button type="submit" disabled={busy} className={primaryBtn}>
        {busy ? "Save ho raha hai..." : "Product save karein"}
      </button>
    </form>
  );
}

/* ---------- 3. Mere products ---------- */
function MyProducts({
  products,
  loading,
  error,
  onChanged,
}: {
  products: Product[];
  loading: boolean;
  error: string;
  onChanged: () => void;
}) {
  const [rowError, setRowError] = useState("");

  async function saveStock(id: string, value: string, current: number) {
    const stock = Number(value);
    if (!Number.isInteger(stock) || stock < 0 || stock === current) return;
    setRowError("");
    try {
      await updateDoc(doc(db, "products", id), { stock });
      onChanged();
    } catch (e) {
      console.error(e);
      setRowError("Stock update nahi hua.");
    }
  }

  async function remove(p: Product) {
    if (!window.confirm(`"${p.titleHi}" hamesha ke liye hata dein?`)) return;
    setRowError("");
    try {
      await deleteDoc(doc(db, "products", p.id));
      onChanged();
    } catch (e) {
      console.error(e);
      setRowError("Product hata nahi paya.");
    }
  }

  return (
    <section>
      <h2 className="text-xl font-light" style={{ fontFamily: "var(--font-display), serif" }}>
        मेरे प्रोडक्ट ({products.length})
      </h2>

      {error && (
        <p role="alert" className="mt-4 rounded-lg bg-[#3a1d1d] px-4 py-3 text-sm text-[#f3c9c9]">
          {error}
        </p>
      )}
      {rowError && (
        <p role="alert" className="mt-4 rounded-lg bg-[#3a1d1d] px-4 py-3 text-sm text-[#f3c9c9]">
          {rowError}
        </p>
      )}

      {loading ? (
        <p className="mt-4 text-[#e9e2d4]/50">Products khul rahe hain...</p>
      ) : products.length === 0 ? (
        <p className="mt-4 rounded-2xl bg-[#141717] p-6 text-[#e9e2d4]/65">
          Abhi koi product nahi hai. Upar wale form se pehla product jodein.
        </p>
      ) : (
        <ul className="mt-4 divide-y divide-[#e9e2d4]/10 rounded-2xl bg-[#141717]">
          {products.map((p) => (
            <li key={p.id} className="flex flex-wrap items-center gap-4 p-4">
              <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-gradient-to-br from-[#1f3336] to-[#121414]">
                {p.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.image} alt={p.title} className="h-full w-full object-cover" />
                ) : (
                  <span className="flex h-full items-center justify-center text-2xl text-[#d9a441]/70" aria-hidden="true">
                    {p.titleHi.charAt(0)}
                  </span>
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate">{p.titleHi}</p>
                <p className="truncate text-sm text-[#e9e2d4]/60">
                  {p.title} · {p.category}
                </p>
                <p className="text-sm text-[#d9a441]">
                  {formatINR(p.price)} <span className="text-[#e9e2d4]/45">/ {p.unit}</span>
                </p>
              </div>
              <div className="flex items-center gap-3">
                <label className="text-sm text-[#e9e2d4]/60">
                  Stock{" "}
                  <input
                    key={`${p.id}-${p.stock}`}
                    type="number"
                    min="0"
                    defaultValue={p.stock}
                    onBlur={(e) => saveStock(p.id, e.target.value, p.stock)}
                    className={`ml-1 w-20 rounded-lg border border-[#e9e2d4]/15 bg-[#0d0e0e] px-2 py-1.5 text-sm text-[#e9e2d4] ${focus}`}
                  />
                </label>
                <button
                  type="button"
                  onClick={() => remove(p)}
                  className={`text-sm text-[#e9e2d4]/55 underline underline-offset-4 hover:text-[#f3c9c9] ${focus}`}
                >
                  Hatayein
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-3 text-xs text-[#e9e2d4]/40">Stock badalne ke baad box se bahar click karein, apne aap save ho jayega.</p>
    </section>
  );
}

/* ---------- Dashboard ---------- */
function Dashboard({ uid, seller, onLogout }: { uid: string; seller: Seller; onLogout: () => void }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      const snap = await getDocs(query(collection(db, "products"), where("sellerId", "==", uid)));
      const list = snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Product, "id">) }));
      list.sort((a, b) => a.titleHi.localeCompare(b.titleHi, "hi"));
      setProducts(list);
      setError("");
    } catch (e) {
      console.error(e);
      setError("Products load nahi hue. Firestore rules publish kiye hain?");
    } finally {
      setLoading(false);
    }
  }, [uid]);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-light sm:text-4xl" style={{ fontFamily: "var(--font-display), serif" }}>
            {seller.shopName}
          </h1>
          <p className="mt-1 text-sm text-[#e9e2d4]/60">
            {seller.district} ·{" "}
            {seller.verified ? (
              <span className="text-[#c9f3d6]">Verified seller</span>
            ) : (
              <span className="text-[#d9a441]">Verification baaki hai</span>
            )}
          </p>
        </div>
        <div className="flex items-center gap-5 text-sm">
          <Link href="/products" className={`text-[#e9e2d4]/70 underline underline-offset-4 hover:text-white ${focus}`}>
            Site dekhein
          </Link>
          <button
            type="button"
            onClick={onLogout}
            className={`rounded-full border border-[#e9e2d4]/25 px-4 py-1.5 hover:bg-[#e9e2d4]/10 ${focus}`}
          >
            Logout
          </button>
        </div>
      </div>

      <ProductForm uid={uid} seller={seller} onSaved={load} />
      <MyProducts products={products} loading={loading} error={error} onChanged={load} />
    </div>
  );
}

/* ---------- Entry ---------- */
export default function SellerDashboard() {
  const { user, seller, loading, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) router.replace("/login?next=/dashboard");
  }, [loading, user, router]);

  if (loading || !user) {
    return <p className="text-[#e9e2d4]/50">Dashboard khul raha hai...</p>;
  }
  if (!seller) return <ShopForm uid={user.uid} />;

  return <Dashboard uid={user.uid} seller={seller} onLogout={logout} />;
}