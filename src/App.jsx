import { useState } from "react";

const FOOD_CATEGORIES = [
  { label: "Salad",   emoji: "🥗", color: "from-green-400 to-emerald-500",  light: "bg-emerald-100 text-emerald-700 border-emerald-300" },
  { label: "Main",    emoji: "🍖", color: "from-red-400 to-rose-500",        light: "bg-rose-100 text-rose-700 border-rose-300" },
  { label: "Side",    emoji: "🥘", color: "from-amber-400 to-orange-500",    light: "bg-amber-100 text-amber-700 border-amber-300" },
  { label: "Dessert", emoji: "🍰", color: "from-pink-400 to-fuchsia-500",    light: "bg-pink-100 text-pink-700 border-pink-300" },
  { label: "Drinks",  emoji: "🥤", color: "from-blue-400 to-cyan-500",       light: "bg-blue-100 text-blue-700 border-blue-300" },
  { label: "Bread",   emoji: "🍞", color: "from-yellow-400 to-amber-500",    light: "bg-yellow-100 text-yellow-700 border-yellow-300" },
];

const ICONS = ["🦁","🐯","🐻","🦊","🐼","🐨","🦄","🐸","🦋","🐙","🦜","🐝","🦩","🦚","🐳","🦭","🐺","🦔","🐮","🐧"];

const GRADS = [
  "from-violet-500 to-purple-700","from-pink-500 to-rose-700","from-blue-500 to-cyan-700",
  "from-emerald-500 to-teal-700","from-amber-500 to-orange-700","from-fuchsia-500 to-pink-700",
  "from-sky-500 to-blue-700","from-lime-500 to-green-700",
];

function generateCode() {
  return Array.from({ length: 5 }, () => "ABCDEFGHJKLMNPQRSTUVWXYZ"[Math.floor(Math.random() * 23)]).join("");
}

function Avatar({ icon, grad, size = "md" }) {
  const sizes = { xs: "w-8 h-8 text-base", sm: "w-9 h-9 text-lg", md: "w-14 h-14 text-2xl" };
  return (
    <div className={`${sizes[size]} rounded-xl bg-gradient-to-br ${GRADS[grad % GRADS.length]} flex items-center justify-center shadow-md flex-shrink-0`}>
      {icon}
    </div>
  );
}

// ─── LOBBY ────────────────────────────────────────────────────────────────────
function LobbyPage({ onEnterParty }) {
  const [tab, setTab]             = useState("create");
  const [partyName, setPartyName] = useState("");
  const [hostName, setHostName]   = useState("");
  const [hostIcon, setHostIcon]   = useState(ICONS[0]);
  const [joinCode, setJoinCode]   = useState("");
  const [joinName, setJoinName]   = useState("");
  const [joinIcon, setJoinIcon]   = useState(ICONS[1]);
  const [joinError, setJoinError] = useState("");
  const [createdCode, setCreatedCode] = useState(null);
  const DEMO = { "FEAST": "Taco Tuesday 🌮", "PIZZA": "Pizza Night 🍕" };

  function handleCreate() {
    if (!partyName.trim() || !hostName.trim()) return;
    const code = generateCode();
    setCreatedCode(code);
    setTimeout(() => onEnterParty({ code, partyName: partyName.trim(), hostName: hostName.trim(), hostIcon, isHost: true }), 2000);
  }

  function handleJoin() {
    const code = joinCode.trim().toUpperCase();
    if (code.length !== 5) { setJoinError("Code must be 5 letters"); return; }
    if (!joinName.trim())  { setJoinError("Enter your name"); return; }
    setJoinError("");
    onEnterParty({ code, partyName: DEMO[code] || `Party ${code}`, isHost: false, guestName: joinName.trim(), guestIcon: joinIcon });
  }

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center p-5">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="text-6xl mb-3">🍽️</div>
          <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-pink-400 to-orange-400">POTLUCK HQ</h1>
          <p className="text-gray-500 text-sm mt-1">Coordinate your feast</p>
        </div>

        <div className="bg-gray-800 rounded-2xl p-1 flex mb-5">
          {["create","join"].map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`flex-1 py-3 rounded-xl text-sm font-black transition-all ${tab === t ? "bg-gradient-to-r from-violet-600 to-pink-600 text-white shadow" : "text-gray-400"}`}>
              {t === "create" ? "🎉 Create" : "🔑 Join"}
            </button>
          ))}
        </div>

        {tab === "create" && (
          <div className="bg-gray-800 rounded-3xl p-5 border border-gray-700 space-y-4">
            {createdCode ? (
              <div className="text-center py-6">
                <div className="text-5xl mb-4">🎊</div>
                <p className="text-gray-400 text-sm mb-4 font-medium">Share this code with your guests</p>
                <div className="flex justify-center gap-2 mb-4">
                  {createdCode.split("").map((ch, i) => (
                    <div key={i} className="w-12 h-14 bg-gradient-to-b from-violet-600 to-purple-800 rounded-xl flex items-center justify-center text-2xl font-black text-white shadow-lg">{ch}</div>
                  ))}
                </div>
                <p className="text-gray-600 text-xs animate-pulse">Taking you in…</p>
              </div>
            ) : (
              <>
                <div>
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 block">Party Name</label>
                  <input className="w-full bg-gray-700 border border-gray-600 rounded-xl px-4 py-3 text-base text-white focus:outline-none focus:border-violet-400 placeholder-gray-500"
                    placeholder="Friday Night Feast 🎉" value={partyName} onChange={e => setPartyName(e.target.value)} />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 block">Your Name & Icon</label>
                  <div className="flex gap-2 mb-2">
                    <input className="flex-1 bg-gray-700 border border-gray-600 rounded-xl px-4 py-3 text-base text-white focus:outline-none focus:border-violet-400 placeholder-gray-500"
                      placeholder="Your name" value={hostName} onChange={e => setHostName(e.target.value)} />
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center text-2xl flex-shrink-0">{hostIcon}</div>
                  </div>
                  <div className="grid grid-cols-10 gap-1">
                    {ICONS.map(ic => (
                      <button key={ic} onClick={() => setHostIcon(ic)}
                        className={`text-xl p-1.5 rounded-xl transition-all ${hostIcon === ic ? "bg-violet-700 ring-2 ring-violet-400" : "hover:bg-gray-700"}`}>{ic}</button>
                    ))}
                  </div>
                </div>
                <button onClick={handleCreate} disabled={!partyName.trim() || !hostName.trim()}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-violet-500 to-pink-500 text-white font-black text-base shadow-lg active:scale-95 transition-all disabled:opacity-40">
                  Create Party & Get Code 🎲
                </button>
              </>
            )}
          </div>
        )}

        {tab === "join" && (
          <div className="bg-gray-800 rounded-3xl p-5 border border-gray-700 space-y-4">
            <div>
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3 block">Party Code</label>
              <div className="flex gap-2 justify-center mb-3">
                {[0,1,2,3,4].map(i => (
                  <div key={i} className={`w-12 h-14 rounded-xl border-2 flex items-center justify-center text-xl font-black transition-all
                    ${joinCode[i] ? "border-violet-400 bg-gray-700 text-white" : "border-gray-600 text-gray-600"}`}>
                    {joinCode[i] || "·"}
                  </div>
                ))}
              </div>
              <input className="w-full bg-gray-700 border border-gray-600 rounded-xl px-4 py-3 text-base font-black text-white focus:outline-none focus:border-violet-400 placeholder-gray-500 text-center tracking-widest uppercase"
                placeholder="TYPE CODE HERE" maxLength={5} value={joinCode}
                onChange={e => { setJoinCode(e.target.value.toUpperCase().replace(/[^A-Z]/g,"")); setJoinError(""); }} />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 block">Your Name & Icon</label>
              <div className="flex gap-2 mb-2">
                <input className="flex-1 bg-gray-700 border border-gray-600 rounded-xl px-4 py-3 text-base text-white focus:outline-none focus:border-violet-400 placeholder-gray-500"
                  placeholder="Your name" value={joinName} onChange={e => { setJoinName(e.target.value); setJoinError(""); }} />
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-500 to-rose-700 flex items-center justify-center text-2xl flex-shrink-0">{joinIcon}</div>
              </div>
              <div className="grid grid-cols-10 gap-1">
                {ICONS.map(ic => (
                  <button key={ic} onClick={() => setJoinIcon(ic)}
                    className={`text-xl p-1.5 rounded-xl transition-all ${joinIcon === ic ? "bg-violet-700 ring-2 ring-violet-400" : "hover:bg-gray-700"}`}>{ic}</button>
                ))}
              </div>
            </div>
            {joinError && <p className="text-red-400 text-sm font-semibold text-center">{joinError}</p>}
            <button onClick={handleJoin}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-violet-500 to-pink-500 text-white font-black text-base shadow-lg active:scale-95 transition-all">
              Join Party 🚀
            </button>
            <p className="text-center text-xs text-gray-600">Demo: <span className="text-gray-400 font-bold">FEAST</span> · <span className="text-gray-400 font-bold">PIZZA</span></p>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function PotluckApp() {
  const [page, setPage]               = useState("lobby");
  const [partyCode, setPartyCode]     = useState("");
  const [participants, setParticipants] = useState([]);
  const [nextId, setNextId]           = useState(1);
  const [settings, setSettings]       = useState({
    partyName: "Potluck 🎉", date: "", time: "", location: "", address: "",
    hostName: "", hostPhone: "", hostEmail: "", theme: "🍕 Casual",
    bringYourOwn: false, dietaryNote: "", notes: "",
    quotas: { Salad: 2, Main: 3, Side: 2, Dessert: 2, Drinks: 2, Bread: 1 },
  });
  const [showModal, setShowModal]     = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [editSettings, setEditSettings] = useState(null);
  const [form, setForm]               = useState({ name: "" });
  const [iconChoice, setIconChoice]   = useState(ICONS[0]);
  const [hoveredId, setHoveredId]     = useState(null);
  const [selectedId, setSelectedId]   = useState(null);
  const [editingDish, setEditingDish] = useState(null);
  const [draggingId, setDraggingId]   = useState(null);
  const [dragOverZone, setDragOverZone] = useState(null);
  // mobile: which panel is expanded
  const [mobilePanel, setMobilePanel] = useState("board"); // "guests" | "board"

  const spectators = participants.filter(p => !p.joined);
  const joined     = participants.filter(p => p.joined);
  const unassigned = joined.filter(p => !p.category);
  const catData    = FOOD_CATEGORIES.map(cat => ({ ...cat, items: joined.filter(p => p.category === cat.label) }));

  function handleEnterParty({ code, partyName, hostName, hostIcon, isHost, guestName, guestIcon }) {
    const name = isHost ? hostName : guestName;
    const icon = isHost ? hostIcon : guestIcon;
    setPartyCode(code);
    setParticipants([{ id: 1, name, icon, grad: 0, dish: "", category: "", joined: isHost }]);
    setNextId(2);
    setSettings(s => ({ ...s, partyName, hostName: isHost ? hostName : "" }));
    setPage("party");
  }

  if (page === "lobby") return <LobbyPage onEnterParty={handleEnterParty} />;

  function addParticipant() {
    if (!form.name.trim()) return;
    setParticipants(ps => [...ps, { id: nextId, name: form.name.trim(), icon: iconChoice, grad: nextId % GRADS.length, dish: "", category: "", joined: false }]);
    setNextId(n => n + 1);
    setForm({ name: "" }); setIconChoice(ICONS[0]); setShowModal(false);
  }

  function toggleJoin(id) {
    setParticipants(ps => ps.map(p => p.id === id ? { ...p, joined: !p.joined, category: "", dish: "" } : p));
  }

  function remove(id) {
    setParticipants(ps => ps.filter(p => p.id !== id));
    if (selectedId === id) setSelectedId(null);
  }

  function assignCategory(id, category) {
    setParticipants(ps => ps.map(p => p.id === id ? { ...p, category } : p));
  }

  function unassign(id) {
    setParticipants(ps => ps.map(p => p.id === id ? { ...p, category: "", dish: "" } : p));
    setEditingDish(null); setSelectedId(null);
  }

  function saveDish(id, dish) {
    setParticipants(ps => ps.map(p => p.id === id ? { ...p, dish } : p));
    setEditingDish(null);
  }

  function onDragStart(e, id) { setDraggingId(id); e.dataTransfer.effectAllowed = "move"; }
  function onDragEnd() { setDraggingId(null); setDragOverZone(null); }
  function onDragOver(e, zone) { e.preventDefault(); setDragOverZone(zone); }

  function onDropCategory(e, label) {
    e.preventDefault();
    if (!draggingId) return;
    const quota = settings.quotas[label] ?? 2;
    const current = joined.filter(p => p.category === label).length;
    const p = participants.find(p => p.id === draggingId);
    if (p?.category !== label && current >= quota) return;
    assignCategory(draggingId, label);
    setEditingDish(draggingId);
    setDraggingId(null); setDragOverZone(null);
  }

  function onDropUnassigned(e) {
    e.preventDefault();
    if (draggingId) { unassign(draggingId); setDraggingId(null); setDragOverZone(null); }
  }

  function handleCatClick(label) {
    if (!selectedId) return;
    const quota = settings.quotas[label] ?? 2;
    const current = joined.filter(p => p.category === label).length;
    const p = participants.find(p => p.id === selectedId);
    if (p?.category !== label && current >= quota) return;
    assignCategory(selectedId, label);
    setEditingDish(selectedId);
    setSelectedId(null);
  }

  function DishEditor({ p }) {
    const [val, setVal] = useState(p.dish || "");
    return (
      <div className="flex gap-1 mt-1" onClick={e => e.stopPropagation()}>
        <input autoFocus
          className="flex-1 bg-gray-600 border border-violet-400 rounded-lg px-2 py-1 text-xs text-white focus:outline-none"
          placeholder="Dish name…" value={val} onChange={e => setVal(e.target.value)}
          onKeyDown={e => { if (e.key === "Enter") saveDish(p.id, val); if (e.key === "Escape") setEditingDish(null); }}
        />
        <button onClick={() => saveDish(p.id, val)} className="bg-violet-600 text-white rounded-lg px-2 text-xs font-bold">✓</button>
      </div>
    );
  }

  // ── GUEST CHIP (used in both columns) ────────────────────────────────────
  function PersonChip({ p, showUnassignBtn = false }) {
    const cat = FOOD_CATEGORIES.find(c => c.label === p.category);
    const isSel = selectedId === p.id;
    return (
      <div
        draggable
        onDragStart={e => { onDragStart(e, p.id); setSelectedId(null); }}
        onDragEnd={onDragEnd}
        onClick={() => setSelectedId(isSel ? null : p.id)}
        className={`flex items-center gap-2 rounded-xl px-2 py-1.5 cursor-pointer select-none transition-all active:scale-95
          ${isSel ? "bg-violet-700 ring-2 ring-violet-400 shadow-lg" : "bg-gray-700 hover:bg-gray-600"}
          ${draggingId === p.id ? "opacity-40 scale-95" : ""}`}
      >
        <Avatar icon={p.icon} grad={p.grad} size="sm" />
        <div className="flex-1 min-w-0">
          <div className="text-xs font-bold text-white truncate">{p.name}</div>
          {editingDish === p.id
            ? <DishEditor p={p} />
            : p.category
              ? <div className="text-xs text-gray-400">{cat?.emoji} {p.category}</div>
              : <div className={`text-xs italic ${isSel ? "text-violet-300" : "text-gray-600"}`}>
                  {isSel ? "tap a category →" : "tap or drag to assign"}
                </div>
          }
        </div>
        {showUnassignBtn && (
          <button onClick={e => { e.stopPropagation(); unassign(p.id); }}
            className="text-gray-500 hover:text-red-400 active:text-red-400 text-xs font-bold px-1">✕</button>
        )}
      </div>
    );
  }

  // ─────────────────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-gray-950 text-white font-sans">
      <div className="max-w-6xl mx-auto px-3 pt-3 pb-6 md:px-4 md:pt-4">

        {/* ── NAV ── */}
        <div className="flex items-center justify-between mb-4 gap-2">
          <div className="bg-gray-800 rounded-2xl px-3 py-2 flex items-center gap-2 text-sm font-bold min-w-0 flex-1">
            <span>🍽️</span>
            <span className="text-gray-300 truncate">{settings.partyName.toUpperCase()}</span>
            <span className="bg-violet-600 text-white text-xs rounded-full px-2 py-0.5 flex-shrink-0">{participants.length}</span>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            {/* Code pill */}
            <button
              onClick={() => navigator.clipboard.writeText(partyCode)}
              className="bg-gray-800 border border-gray-700 rounded-xl px-3 py-2 flex items-center gap-1.5"
              title="Tap to copy code"
            >
              <span className="text-xs text-gray-500 font-semibold hidden sm:block">CODE</span>
              <span className="font-black text-violet-300 tracking-widest text-sm">{partyCode}</span>
              <span className="text-gray-600 text-xs">⎘</span>
            </button>
            <button
              onClick={() => { setEditSettings({...settings, quotas: {...settings.quotas}}); setShowSettings(true); }}
              className="bg-gray-800 hover:bg-gray-700 rounded-xl px-3 py-2 text-sm font-semibold text-gray-300 transition-colors"
            >🎈 <span className="hidden sm:inline">Party </span>Settings</button>
            <button onClick={() => setPage("lobby")}
              className="bg-gray-800 hover:bg-gray-700 rounded-xl px-3 py-2 text-gray-500 hover:text-red-400 transition-colors font-bold">✕</button>
          </div>
        </div>

        {/* ── PARTY INFO STRIP ── */}
        {(settings.date || settings.location || settings.theme || settings.bringYourOwn) && (
          <div className="flex flex-wrap gap-2 mb-4">
            {settings.theme    && <span className="bg-gray-800 text-gray-300 text-xs font-semibold rounded-xl px-3 py-1.5 border border-gray-700">{settings.theme}</span>}
            {settings.date     && <span className="bg-gray-800 text-gray-300 text-xs font-semibold rounded-xl px-3 py-1.5 border border-gray-700">📅 {new Date(settings.date+"T00:00:00").toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"})}</span>}
            {settings.time     && <span className="bg-gray-800 text-gray-300 text-xs font-semibold rounded-xl px-3 py-1.5 border border-gray-700">🕐 {settings.time}</span>}
            {settings.location && <span className="bg-gray-800 text-gray-300 text-xs font-semibold rounded-xl px-3 py-1.5 border border-gray-700">📍 {settings.location}</span>}
            {settings.bringYourOwn && <span className="bg-gray-800 text-gray-300 text-xs font-semibold rounded-xl px-3 py-1.5 border border-gray-700">🍺 BYOB</span>}
          </div>
        )}

        {/* ── SPECTATORS ROW ── */}
        <div className="mb-4 text-center">
          <p className="text-gray-500 text-xs font-bold tracking-widest uppercase mb-3">👁 Spectators</p>
          <div className="flex flex-wrap justify-center gap-4">
            {spectators.length === 0 && <p className="text-gray-700 text-sm italic">Everyone's in!</p>}
            {spectators.map(p => (
              <div key={p.id} className="flex flex-col items-center gap-1"
                onMouseEnter={() => setHoveredId(p.id)} onMouseLeave={() => setHoveredId(null)}>
                <Avatar icon={p.icon} grad={p.grad} size="md" />
                <span className="text-xs text-gray-400 font-semibold">{p.name}</span>
                <div className="flex gap-1">
                  <button onClick={() => toggleJoin(p.id)}
                    className="text-xs bg-green-600 active:bg-green-500 rounded-lg px-2 py-1 font-bold transition-colors">Join ↓</button>
                  <button onClick={() => remove(p.id)}
                    className="text-xs bg-red-800 active:bg-red-700 rounded-lg px-2 py-1 font-bold transition-colors">✕</button>
                </div>
              </div>
            ))}
            <button onClick={() => setShowModal(true)}
              className="flex flex-col items-center gap-1 opacity-50 hover:opacity-100 active:opacity-100 transition-opacity">
              <div className="w-14 h-14 rounded-2xl border-2 border-dashed border-gray-600 flex items-center justify-center text-2xl text-gray-500 hover:border-violet-400 hover:text-violet-400 transition-colors">+</div>
              <span className="text-xs text-gray-500">Invite</span>
            </button>
          </div>
        </div>

        {/* ── MOBILE: toggle buttons for panels ── */}
        <div className="flex md:hidden gap-2 mb-3">
          <button onClick={() => setMobilePanel("guests")}
            className={`flex-1 py-2.5 rounded-xl text-sm font-black transition-all ${mobilePanel === "guests" ? "bg-gradient-to-r from-violet-600 to-purple-700 text-white" : "bg-gray-800 text-gray-400"}`}>
            👥 Guests {unassigned.length > 0 && <span className="ml-1 bg-amber-500 text-white text-xs rounded-full px-1.5">{unassigned.length}</span>}
          </button>
          <button onClick={() => setMobilePanel("board")}
            className={`flex-1 py-2.5 rounded-xl text-sm font-black transition-all ${mobilePanel === "board" ? "bg-gradient-to-r from-violet-600 to-pink-600 text-white" : "bg-gray-800 text-gray-400"}`}>
            🍽️ Board
          </button>
        </div>

        {/* ── SELECTED GUEST BANNER (mobile) ── */}
        {selectedId && mobilePanel === "board" && (
          <div className="md:hidden bg-violet-900 border border-violet-500 rounded-2xl px-4 py-3 mb-3 flex items-center gap-3">
            <Avatar icon={participants.find(p=>p.id===selectedId)?.icon||"?"} grad={participants.find(p=>p.id===selectedId)?.grad||0} size="sm" />
            <div className="flex-1">
              <p className="text-sm font-black text-white">{participants.find(p=>p.id===selectedId)?.name}</p>
              <p className="text-xs text-violet-300">Tap a category to assign</p>
            </div>
            <button onClick={() => setSelectedId(null)} className="text-violet-400 text-xl px-1">✕</button>
          </div>
        )}

        {/* ── MAIN 3-COLUMN LAYOUT ── */}
        <div className="flex flex-col md:grid md:grid-cols-12 gap-4">

          {/* LEFT — Guests panel */}
          <div className={`md:col-span-3 ${mobilePanel === "guests" ? "block" : "hidden md:block"}`}>
            <div
              className={`bg-gray-800 rounded-2xl overflow-hidden transition-all ${dragOverZone === "unassigned" ? "ring-2 ring-violet-400" : ""}`}
              onDragOver={e => onDragOver(e, "unassigned")}
              onDragLeave={() => setDragOverZone(null)}
              onDrop={onDropUnassigned}
            >
              <div className="bg-gradient-to-r from-violet-600 to-purple-700 px-4 py-3 text-center">
                <h2 className="font-black text-sm tracking-widest uppercase">🎉 Guests</h2>
                <p className="text-violet-200 text-xs mt-0.5">{joined.length} joined · {unassigned.length} unassigned</p>
              </div>

              {dragOverZone === "unassigned" && (
                <div className="mx-3 mt-3 rounded-xl border-2 border-dashed border-violet-400 bg-violet-950 py-2 text-center text-xs text-violet-400 font-bold">
                  Drop to unassign
                </div>
              )}

              {selectedId && (
                <div className="mx-3 mt-3 bg-violet-950 border border-violet-600 rounded-xl px-3 py-2 text-xs text-violet-300 font-semibold hidden md:block">
                  → tap a category on the board
                </div>
              )}

              <div className="p-3 space-y-1.5">
                {joined.length === 0 && <p className="text-gray-600 text-xs text-center py-6 italic">No one joined yet</p>}
                {joined.map(p => <PersonChip key={p.id} p={p} />)}
              </div>
            </div>
          </div>

          {/* CENTER — Board */}
          <div className={`md:col-span-9 ${mobilePanel === "board" ? "block" : "hidden md:block"}`}>
            <div className="bg-gray-800 rounded-2xl overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-700 text-center">
                <h2 className="font-black text-base tracking-widest uppercase text-gray-200">🍽️ What We've Got</h2>
                <p className="text-xs text-gray-600 mt-1">
                  {selectedId ? "Tap a category to assign" : "Select a guest then tap a category · or drag"}
                </p>
              </div>

              <div className="p-4 space-y-2">
                {catData.map(cat => {
                  const quota    = settings.quotas[cat.label] ?? 2;
                  const count    = cat.items.length;
                  const isFull   = count >= quota;
                  const isOver   = count > quota;
                  const isHover  = dragOverZone === cat.label;
                  const canDrop  = !isFull || (draggingId && participants.find(p=>p.id===draggingId)?.category === cat.label);
                  const canClick = selectedId && (!isFull || participants.find(p=>p.id===selectedId)?.category === cat.label);

                  return (
                    <div
                      key={cat.label}
                      onClick={() => canClick && handleCatClick(cat.label)}
                      onDragOver={e => onDragOver(e, cat.label)}
                      onDragLeave={() => setDragOverZone(null)}
                      onDrop={e => onDropCategory(e, cat.label)}
                      className={`rounded-xl border-2 overflow-hidden transition-all duration-150
                        ${isOver                         ? "border-red-500 bg-red-950" : ""}
                        ${isFull && !isOver              ? "border-emerald-600 bg-gray-900" : ""}
                        ${!isFull && !isOver && !canClick ? "border-gray-700 bg-gray-900" : ""}
                        ${canClick                       ? "border-violet-400 bg-violet-950 cursor-pointer shadow-lg shadow-violet-900 active:scale-99" : ""}
                        ${isHover && canDrop             ? "border-violet-400 bg-violet-950 scale-100 shadow-lg" : ""}
                        ${isHover && !canDrop            ? "border-red-500 opacity-60" : ""}
                      `}
                    >
                      <div className="flex items-center gap-3 px-4 py-3">
                        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center text-xl flex-shrink-0 shadow`}>
                          {cat.emoji}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1.5">
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-sm text-gray-200">{cat.label}</span>
                              {isFull && !isOver && <span className="text-xs bg-emerald-600 text-white font-bold px-1.5 py-0.5 rounded-md">✓ Full</span>}
                              {isOver            && <span className="text-xs bg-red-600    text-white font-bold px-1.5 py-0.5 rounded-md">Over!</span>}
                            </div>
                            <div className="flex items-center gap-2">
                              {canClick && <span className="text-violet-400 text-sm font-bold">Tap to assign ＋</span>}
                              <span className={`text-sm font-black ${isOver ? "text-red-400" : isFull ? "text-emerald-400" : "text-gray-500"}`}>{count}/{quota}</span>
                            </div>
                          </div>
                          <div className="flex gap-1">
                            {Array.from({ length: quota }).map((_, i) => (
                              <div key={i} className={`h-1.5 flex-1 rounded-full transition-colors ${
                                i < count ? (isOver ? "bg-red-500" : "bg-emerald-500") : (canClick || isHover ? "bg-violet-700" : "bg-gray-700")
                              }`} />
                            ))}
                          </div>
                        </div>
                      </div>

                      {(cat.items.length > 0 || (isHover && canDrop)) && (
                        <div className="px-3 pb-3 flex flex-wrap gap-2">
                          {cat.items.map(p => (
                            <div key={p.id} draggable onDragStart={e => { onDragStart(e, p.id); setSelectedId(null); }} onDragEnd={onDragEnd}
                              className={`flex items-center gap-1.5 bg-gray-800 rounded-lg px-2 py-1.5 border border-gray-700 cursor-grab active:cursor-grabbing ${draggingId===p.id?"opacity-40":""}`}>
                              <Avatar icon={p.icon} grad={p.grad} size="xs" />
                              <div>
                                <div className="text-xs font-bold text-gray-200">{p.name}</div>
                                {editingDish === p.id
                                  ? <DishEditor p={p} />
                                  : p.dish
                                    ? <button onClick={e=>{e.stopPropagation();setEditingDish(p.id)}} className="text-xs text-gray-400 hover:text-violet-300">{p.dish} ✏️</button>
                                    : <button onClick={e=>{e.stopPropagation();setEditingDish(p.id)}} className="text-xs text-gray-600 italic hover:text-violet-300">+ dish</button>
                                }
                              </div>
                              <button onClick={e=>{e.stopPropagation();unassign(p.id)}} className="text-gray-600 hover:text-red-400 active:text-red-400 text-xs ml-1">✕</button>
                            </div>
                          ))}
                          {isHover && canDrop && (
                            <div className="flex items-center justify-center border-2 border-dashed border-violet-500 rounded-xl px-3 py-1 text-xs text-violet-400 font-bold">+ Drop</div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Stats */}
              <div className="px-4 pb-4 grid grid-cols-3 gap-2">
                {[
                  { val: participants.length, label: "Invited",    color: "text-violet-400" },
                  { val: joined.length,       label: "Joined",     color: "text-green-400"  },
                  { val: FOOD_CATEGORIES.filter(c => joined.some(p=>p.category===c.label)).length, label: "Categories", color: "text-pink-400" },
                ].map(s => (
                  <div key={s.label} className="bg-gray-900 rounded-xl p-3 text-center border border-gray-700">
                    <div className={`text-2xl font-black ${s.color}`}>{s.val}</div>
                    <div className="text-xs text-gray-500 uppercase tracking-wide font-semibold mt-0.5">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── PARTY SETTINGS MODAL ── */}
      {showSettings && editSettings && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-end md:items-center justify-center z-50 backdrop-blur-sm">
          <div className="bg-gray-800 rounded-t-3xl md:rounded-3xl border border-gray-700 p-5 w-full max-w-md max-h-screen overflow-y-auto md:my-4">
            <div className="w-10 h-1 bg-gray-600 rounded-full mx-auto mb-4 md:hidden" />
            <h3 className="text-xl font-black text-white mb-1">🎈 Party Settings</h3>
            <p className="text-gray-500 text-xs mb-5">Customize your potluck</p>
            <div className="space-y-4">

              <div>
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1 block">Party Name</label>
                <input className="w-full bg-gray-700 border border-gray-600 rounded-xl px-4 py-3 text-base text-white focus:outline-none focus:border-violet-400"
                  value={editSettings.partyName} onChange={e => setEditSettings({...editSettings, partyName: e.target.value})} />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1 block">📅 Date</label>
                  <input type="date" className="w-full bg-gray-700 border border-gray-600 rounded-xl px-3 py-3 text-sm text-white focus:outline-none focus:border-violet-400"
                    value={editSettings.date} onChange={e => setEditSettings({...editSettings, date: e.target.value})} />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1 block">🕐 Time</label>
                  <input type="time" className="w-full bg-gray-700 border border-gray-600 rounded-xl px-3 py-3 text-sm text-white focus:outline-none focus:border-violet-400"
                    value={editSettings.time} onChange={e => setEditSettings({...editSettings, time: e.target.value})} />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1 block">📍 Venue & Address</label>
                <input className="w-full bg-gray-700 border border-gray-600 rounded-xl px-4 py-3 text-base text-white focus:outline-none focus:border-violet-400 placeholder-gray-500 mb-2"
                  placeholder="Venue name" value={editSettings.location} onChange={e => setEditSettings({...editSettings, location: e.target.value})} />
                <input className="w-full bg-gray-700 border border-gray-600 rounded-xl px-4 py-3 text-base text-white focus:outline-none focus:border-violet-400 placeholder-gray-500"
                  placeholder="Full address" value={editSettings.address} onChange={e => setEditSettings({...editSettings, address: e.target.value})} />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 block">🎨 Theme</label>
                <div className="grid grid-cols-2 gap-2">
                  {["🍕 Casual","🌮 Taco Night","🌍 International","🥗 Healthy","🎃 Themed","✨ Fancy"].map(t => (
                    <button key={t} onClick={() => setEditSettings({...editSettings, theme: t})}
                      className={`py-3 rounded-xl text-sm font-bold border transition-all ${editSettings.theme === t ? "bg-gradient-to-r from-violet-500 to-pink-500 border-transparent text-white" : "bg-gray-700 border-gray-600 text-gray-400"}`}>{t}</button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1 block">👑 Host Info</label>
                <div className="space-y-2">
                  {[{ph:"Host name",k:"hostName"},{ph:"Phone",k:"hostPhone"},{ph:"Email",k:"hostEmail"}].map(f => (
                    <input key={f.k} className="w-full bg-gray-700 border border-gray-600 rounded-xl px-4 py-3 text-base text-white focus:outline-none focus:border-violet-400 placeholder-gray-500"
                      placeholder={f.ph} value={editSettings[f.k]} onChange={e => setEditSettings({...editSettings, [f.k]: e.target.value})} />
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1 block">🥜 Dietary Notes</label>
                <input className="w-full bg-gray-700 border border-gray-600 rounded-xl px-4 py-3 text-base text-white focus:outline-none focus:border-violet-400 placeholder-gray-500"
                  placeholder="e.g. nut-free, vegan options welcome"
                  value={editSettings.dietaryNote} onChange={e => setEditSettings({...editSettings, dietaryNote: e.target.value})} />
              </div>

              <div className="flex items-center justify-between bg-gray-700 rounded-xl px-4 py-3">
                <div>
                  <div className="font-bold text-white">🍺 BYOB</div>
                  <div className="text-xs text-gray-400">Guests bring their own drinks</div>
                </div>
                <button onClick={() => setEditSettings({...editSettings, bringYourOwn: !editSettings.bringYourOwn})}
                  className={`w-14 h-7 rounded-full relative transition-all ${editSettings.bringYourOwn ? "bg-violet-500" : "bg-gray-600"}`}>
                  <div className={`absolute top-1 w-5 h-5 bg-white rounded-full shadow transition-all ${editSettings.bringYourOwn ? "left-8" : "left-1"}`} />
                </button>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3 block">🍽️ Category Quotas</label>
                <div className="space-y-2">
                  {FOOD_CATEGORIES.map(cat => {
                    const quota = editSettings.quotas?.[cat.label] ?? 2;
                    return (
                      <div key={cat.label} className="flex items-center gap-3 bg-gray-700 rounded-xl px-3 py-2">
                        <span className="text-xl w-7 text-center">{cat.emoji}</span>
                        <span className="font-bold text-gray-200 flex-1 text-sm">{cat.label}</span>
                        <button onClick={() => setEditSettings({...editSettings, quotas: {...editSettings.quotas, [cat.label]: Math.max(0, quota-1)}})}
                          className="w-10 h-10 rounded-xl bg-gray-600 active:bg-gray-500 text-white font-black text-lg flex items-center justify-center">−</button>
                        <span className="w-8 text-center font-black text-white">{quota}</span>
                        <button onClick={() => setEditSettings({...editSettings, quotas: {...editSettings.quotas, [cat.label]: quota+1}})}
                          className="w-10 h-10 rounded-xl bg-gray-600 active:bg-gray-500 text-white font-black text-lg flex items-center justify-center">+</button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="flex gap-2 mt-6">
              <button onClick={() => setShowSettings(false)}
                className="flex-1 py-3 rounded-xl border border-gray-600 text-gray-400 font-bold text-sm">Cancel</button>
              <button onClick={() => { setSettings({...editSettings}); setShowSettings(false); }}
                className="flex-1 py-3 rounded-xl bg-gradient-to-r from-violet-500 to-pink-500 text-white font-black text-sm shadow active:scale-95">Save 🎉</button>
            </div>
          </div>
        </div>
      )}

      {/* ── INVITE MODAL ── */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-end md:items-center justify-center z-50 backdrop-blur-sm">
          <div className="bg-gray-800 rounded-t-3xl md:rounded-3xl border border-gray-700 p-5 w-full max-w-sm pb-8 md:pb-5">
            <div className="w-10 h-1 bg-gray-600 rounded-full mx-auto mb-4 md:hidden" />
            <h3 className="text-xl font-black text-white mb-1">🎉 Invite a Guest</h3>
            <p className="text-gray-500 text-xs mb-4">They'll appear as a spectator first</p>

            <div className="mb-4">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 block">Pick an Icon</label>
              <div className="grid grid-cols-10 gap-1">
                {ICONS.map(ic => (
                  <button key={ic} onClick={() => setIconChoice(ic)}
                    className={`text-xl p-2 rounded-xl transition-all ${iconChoice === ic ? "bg-violet-700 ring-2 ring-violet-400" : "hover:bg-gray-700"}`}>{ic}</button>
                ))}
              </div>
            </div>

            <div className="mb-5">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 block">Name</label>
              <input
                className="w-full bg-gray-700 border border-gray-600 rounded-xl px-4 py-3 text-base text-white focus:outline-none focus:border-violet-400 placeholder-gray-500"
                placeholder="Guest name…" value={form.name}
                onChange={e => setForm({...form, name: e.target.value})}
                onKeyDown={e => e.key === "Enter" && addParticipant()}
              />
            </div>

            <div className="flex gap-3">
              <button onClick={() => setShowModal(false)}
                className="flex-1 py-3 rounded-xl border border-gray-600 text-gray-400 font-bold">Cancel</button>
              <button onClick={addParticipant}
                className="flex-1 py-3 rounded-xl bg-gradient-to-r from-violet-500 to-pink-500 text-white font-black shadow active:scale-95">Add!</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}