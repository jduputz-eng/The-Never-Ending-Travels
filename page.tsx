
"use client";
import React, { useMemo, useRef, useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Upload, MapPin, Calendar, Users, Image as ImageIcon, Award, Globe2, Plus, Minus } from "lucide-react";
import { motion } from "framer-motion";
import { ComposableMap, Geographies, Geography } from "react-simple-maps";

// --------- THEME ---------
const mustard = "#c49f00"; // primary accent
const softGray = "#f7f7f8"; // section background
const WORLD_ATLAS_URL = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

// --------- LANGUAGE COPY ---------
const copy = {
  en: {
    title: "The never ending travels celebrates a decade of adventure",
    datePlace: "Date & Place",
    dates: "Oct 10 (from 5pm) to Oct 12 (until 2pm)",
    placeTitle: "Camping Can Bora Catalunya",
    placeDesc: "A tranquil Catalan countryside campsite nestled between pines and rolling hills, a short drive from the Costa Brava.",
    program: "Program",
    day1: "Oct 10: Arrival & check-in from 5pm, then casual gathering (drinks & dinner)",
    day2: "Oct 11: Brunch 10am–12pm, then your choice: yoga, mountain walk or visit Girona. 5pm party starts",
    day3: "Oct 12: Brunch 10am–12pm, departure by 2pm, optional meet-up in Barcelona for those staying longer",
    themeParty: "Travel theme party: 3 best outfits will win prize!",
    visitedMap: "Our travel footprint",
    legend: "Visited countries by continent",
    uploadLogo: "Upload logo",
    uploadBanner: "Upload banner image",
    uploadGallery: "Update image",
    carpoolTitle: "Carpool & Seats",
    carpoolLead: "Share your spare seats or book a ride.",
    from: "Leaving from",
    departure: "Departure",
    seats: "Seats",
    contact: "Contact",
    addRide: "Add ride",
    yourName: "Your name",
    msgDriver: "Message to driver (optional)",
    book: "Book seat",
    available: "available",
    booked: "Booked!",
    languages: "Languages",
  },
  fr: {
    title: "Never Ending Travels fête une décennie d’aventure",
    datePlace: "Date & Lieu",
    dates: "10 oct. (dès 17h) au 12 oct. (jusqu’à 14h)",
    placeTitle: "Camping Can Bora Catalunya",
    placeDesc: "Un camping paisible entouré de pins et de collines, à quelques minutes de la Costa Brava.",
    program: "Programme",
    day1: "10 oct. : Arrivée & check-in dès 17h, puis moment convivial (boissons & dîner)",
    day2: "11 oct. : Brunch 10h–12h, puis au choix : yoga, randonnée en montagne ou visite de Gérone. 17h début de la fête",
    day3: "12 oct. : Brunch 10h–12h, départ à 14h, rencontre optionnelle à Barcelone pour les personnes restant plus longtemps",
    themeParty: "Soirée thème voyage : les 3 meilleurs costumes gagnent un prix !",
    visitedMap: "Notre empreinte de voyage",
    legend: "Pays visités par continent",
    uploadLogo: "Téléverser le logo",
    uploadBanner: "Téléverser la bannière",
    uploadGallery: "Mettre à jour",
    carpoolTitle: "Covoiturage & Places",
    carpoolLead: "Partagez vos places libres ou réservez un trajet.",
    from: "Départ de",
    departure: "Départ",
    seats: "Places",
    contact: "Contact",
    addRide: "Ajouter un trajet",
    yourName: "Votre nom",
    msgDriver: "Message au conducteur (optionnel)",
    book: "Réserver",
    available: "disponibles",
    booked: "Réservé !",
    languages: "Langues",
  },
  it: {
    title: "Never Ending Travels celebra un decennio di avventura",
    datePlace: "Data e Luogo",
    dates: "10 ott. (dalle 17:00) al 12 ott. (fino alle 14:00)",
    placeTitle: "Camping Can Bora Catalunya",
    placeDesc: "Un campeggio tranquillo tra pini e dolci colline, a breve distanza dalla Costa Brava.",
    program: "Programma",
    day1: "10 ott.: Arrivo e check-in dalle 17:00, poi incontro informale (drink e cena)",
    day2: "11 ott.: Brunch 10:00–12:00, poi a scelta: yoga, passeggiata in montagna o visita a Girona. Alle 17:00 inizia la festa",
    day3: "12 ott.: Brunch 10:00–12:00, partenza alle 14:00, incontro facoltativo a Barcellona per chi si ferma",
    themeParty: "Festa a tema viaggio: i 3 migliori outfit vincono un premio!",
    visitedMap: "La nostra impronta di viaggio",
    legend: "Paesi visitati per continente",
    uploadLogo: "Carica logo",
    uploadBanner: "Carica banner",
    uploadGallery: "Aggiorna",
    carpoolTitle: "Carpool & Posti",
    carpoolLead: "Condividi i posti liberi o prenota un passaggio.",
    from: "Partenza da",
    departure: "Partenza",
    seats: "Posti",
    contact: "Contatto",
    addRide: "Aggiungi corsa",
    yourName: "Il tuo nome",
    msgDriver: "Messaggio al conducente (facoltativo)",
    book: "Prenota",
    available: "disponibili",
    booked: "Prenotato!",
    languages: "Lingue",
  },
  es: {
    title: "Never Ending Travels celebra una década de aventura",
    datePlace: "Fecha y Lugar",
    dates: "10 oct. (desde 17:00) al 12 oct. (hasta 14:00)",
    placeTitle: "Camping Can Bora Catalunya",
    placeDesc: "Un camping tranquilo entre pinos y colinas, a un paso de la Costa Brava.",
    program: "Programa",
    day1: "10 oct.: Llegada y check-in desde las 17:00, luego encuentro informal (bebidas y cena)",
    day2: "11 oct.: Brunch 10:00–12:00, luego a elegir: yoga, paseo por la montaña o visita a Girona. 17:00 empieza la fiesta",
    day3: "12 oct.: Brunch 10:00–12:00, salida a las 14:00, encuentro opcional en Barcelona para quienes se queden",
    themeParty: "Fiesta temática de viaje: ¡los 3 mejores disfraces ganan premio!",
    visitedMap: "Nuestra huella de viaje",
    legend: "Países visitados por continente",
    uploadLogo: "Subir logo",
    uploadBanner: "Subir banner",
    uploadGallery: "Actualizar",
    carpoolTitle: "Carpool & Plazas",
    carpoolLead: "Comparte tus plazas libres o reserva un asiento.",
    from: "Salida desde",
    departure: "Salida",
    seats: "Plazas",
    contact: "Contacto",
    addRide: "Añadir viaje",
    yourName: "Tu nombre",
    msgDriver: "Mensaje al conductor (opcional)",
    book: "Reservar",
    available: "disponibles",
    booked: "¡Reservado!",
    languages: "Idiomas",
  },
};

const visited = {
  EUROPE: [
    "France","Italy","Ireland","Germany","Greece","Switzerland","Portugal","Croatia","Serbia","Montenegro","Estonia","Sweden","Iceland","Malta","Scotland"
  ],
  AFRICA: ["Senegal","Madagascar","Rwanda","Uganda","Kenya"],
  "MIDDLE EAST": ["Oman"],
  ASIA: ["India","China","Vietnam","Laos","Cambodia","Malaysia","Indonesia"],
  OCEANIA: ["New Zealand","Fiji"],
  "NORTH AMERICA": ["United States of America","Canada"],
  "CENTRAL AMERICA": ["Mexico"],
};

const alias: Record<string,string[]> = {
  "United States of America": ["United States of America","United States","USA"],
  "Scotland": ["United Kingdom"],
  "Fiji": ["Fiji"],
};

function nameMatches(target: string, name: string) {
  if (target === name) return true;
  const keys = Object.keys(alias);
  for (const k of keys) {
    if (k === target) {
      if (alias[k].includes(name)) return true;
    }
  }
  return false;
}

function useImageUpload(initialUrl = "") {
  const [src, setSrc] = useState(initialUrl);
  const ref = useRef<HTMLInputElement | null>(null);
  const onFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setSrc(String(ev.target?.result));
    reader.readAsDataURL(file);
  };
  const open = () => ref.current?.click();
  const input = (
    <input ref={ref} type="file" accept="image/*" className="hidden" onChange={onFile} />
  );
  return { src, setSrc, input, open };
}

const AestheticMap = ({ highlightLists }: { highlightLists: Record<string,string[]> }) => {
  const highlightSet = useMemo(() => new Set(Object.values(highlightLists).flat()), [highlightLists]);
  return (
    <div className="overflow-hidden border-0 shadow-xl rounded-2xl bg-white">
      <div className="bg-gradient-to-br from-white to-stone-50">
        <div className="p-4 sm:p-6 flex items-center gap-3">
          <Globe2 className="w-5 h-5" />
          <h3 className="text-lg font-semibold tracking-tight">Travel Map</h3>
          <span className="ml-auto inline-flex items-center rounded-full px-2 py-0.5 text-xs text-white" style={{background: mustard}}>Visited</span>
        </div>
        <div className="px-2 pb-6 sm:px-6">
          <div className="rounded-2xl shadow-inner p-2 sm:p-4" style={{ background: softGray }}>
            <ComposableMap projectionConfig={{ scale: 145 }} style={{ width: "100%", height: "auto" }}>
              <Geographies geography={WORLD_ATLAS_URL}>
                {({ geographies }) =>
                  geographies.map((geo) => {
                    const name = (geo as any).properties.name as string;
                    const isVisited = Array.from(highlightSet).some((n) => nameMatches(n, name));
                    return (
                      <Geography
                        key={(geo as any).rsmKey}
                        geography={geo}
                        style={{
                          default: { fill: isVisited ? mustard : "#eaeaea", stroke: "#d6d6d6", strokeWidth: 0.5, outline: "none" },
                          hover: { fill: isVisited ? "#b38f00" : "#ddd", outline: "none" },
                          pressed: { fill: isVisited ? "#a68500" : "#ccc", outline: "none" },
                        }}
                      />
                    );
                  })
                }
              </Geographies>
            </ComposableMap>
          </div>
        </div>
      </div>
    </div>
  );
};

const Legend = ({ lists, label }: { lists: Record<string,string[]>; label: string }) => (
  <div className="border-0 shadow-lg rounded-2xl bg-white">
    <div className="px-4 py-3">
      <h3 className="text-base font-medium tracking-tight">{label}</h3>
    </div>
    <div className="px-4 pb-4">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Object.entries(lists).map(([continent, countries]) => (
          <div key={continent} className="bg-white rounded-xl border p-3">
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-block w-2 h-2 rounded-full" style={{ background: mustard }} />
              <span className="text-sm font-semibold">{continent}</span>
            </div>
            <div className="max-h-40 overflow-y-auto pr-2 custom-scroll">
              <ul className="space-y-1 text-sm leading-5">
                {countries.map((c) => (
                  <li key={c} className="border-b last:border-none pb-1 ">{c}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

function Carpool({ t }: { t: any }) {
  const [rides, setRides] = useState([
    { id: 1, from: "Barcelona", datetime: "2025-10-10T15:00", seats: 3, contact: "alex@example.com", driver: "Alex" },
  ]);
  const [needName, setNeedName] = useState("");
  const [msg, setMsg] = useState("");

  const addRide = (r: any) => setRides((prev) => [{ id: Date.now(), ...r }, ...prev]);
  const book = (id: number) => setRides((prev) => prev.map((r) => (r.id === id && r.seats > 0 ? { ...r, seats: r.seats - 1 } : r)));

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-1 border-0 shadow-lg rounded-2xl bg-white">
        <div className="px-4 py-3">
          <h3 className="text-lg font-semibold flex items-center gap-2"><Users className="w-5 h-5" /> {t.carpoolTitle}</h3>
        </div>
        <div className="px-4 pb-4 space-y-3">
          <p className="text-sm text-gray-500">{t.carpoolLead}</p>
          <div className="grid gap-3">
            <Input placeholder={t.from} id="from" />
            <Input type="datetime-local" id="dt" />
            <Input type="number" min={1} max={8} placeholder={t.seats} id="seats" />
            <Input type="text" placeholder={t.yourName} id="driver" />
            <Input type="email" placeholder={t.contact} id="contact" />
            <Button
              onClick={() => {
                const from = (document.getElementById("from") as HTMLInputElement).value;
                const datetime = (document.getElementById("dt") as HTMLInputElement).value;
                const seats = parseInt((document.getElementById("seats") as HTMLInputElement).value || "0", 10);
                const driver = (document.getElementById("driver") as HTMLInputElement).value;
                const contact = (document.getElementById("contact") as HTMLInputElement).value;
                if (!from || !datetime || !seats || !driver || !contact) return;
                addRide({ from, datetime, seats, contact, driver });
                (document.getElementById("from") as HTMLInputElement).value = "";
                (document.getElementById("dt") as HTMLInputElement).value = "";
                (document.getElementById("seats") as HTMLInputElement).value = "";
                (document.getElementById("driver") as HTMLInputElement).value = "";
                (document.getElementById("contact") as HTMLInputElement).value = "";
              }}
              style={{ background: mustard, color: "white" }}
            >
              <Plus className="w-4 h-4 mr-2" /> {t.addRide}
            </Button>
          </div>
        </div>
      </div>

      <div className="lg:col-span-2 space-y-4">
        {rides.map((r) => (
          <div key={r.id} className="border-0 shadow-md rounded-2xl bg-white">
            <div className="p-4 md:p-6">
              <div className="flex flex-col md:flex-row md:items-center gap-4">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span className="font-medium">{t.from}:</span>
                  <span>{r.from}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span className="font-medium">{t.departure}:</span>
                  <span>{new Date(r.datetime).toLocaleString()}</span>
                </div>
                <div className="flex items-center gap-2 md:ml-auto">
                  <Users className="w-4 h-4" />
                  <span className="font-medium">{t.seats}:</span>
                  <span className="inline-flex items-center rounded-full border px-2 py-0.5 text-xs">{r.seats} {t.available}</span>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
                <span className="font-medium">{t.contact}:</span>
                <a href={`mailto:${r.contact}`} className="underline">{r.driver}</a>
              </div>
              <div className="mt-4 flex items-center gap-3">
                <Input placeholder={`${t.yourName}…`} value={needName} onChange={(e) => setNeedName((e.target as HTMLInputElement).value)} />
                <Textarea placeholder={t.msgDriver} value={msg} onChange={(e) => setMsg((e.target as HTMLTextAreaElement).value)} />
                <Button
                  disabled={r.seats === 0}
                  onClick={() => {
                    if (!needName) return;
                    book(r.id);
                    alert(`${t.booked} ${needName}!`);
                    setNeedName("");
                    setMsg("");
                  }}
                  style={{ background: mustard, color: "white" }}
                >
                  <Minus className="w-4 h-4 mr-2" /> {t.book}
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Page() {
  const [lang, setLang] = useState("en");
  const t = (copy as any)[lang];

  const logo = useImageUpload("");
  const banner = useImageUpload("");
  const gallery = [useImageUpload(""), useImageUpload(""), useImageUpload("")];

  useEffect(() => {
    try {
      console.assert(nameMatches("United States of America", "United States"), "Alias: USA → United States should match");
      console.assert(nameMatches("Scotland", "United Kingdom"), "Alias: Scotland via UK should match");
      console.assert(!nameMatches("France", "Spain"), "Non-match should be false");
    } catch {}
  }, []);

  return (
    <div className="min-h-screen bg-white text-stone-900">
      <header className="sticky top-0 z-20 backdrop-blur supports-[backdrop-filter]:bg-white/70 border-b">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-3">
          <div className="flex items-center gap-3">
            <div className="w-36 h-10 bg-stone-100 border rounded-xl flex items-center justify-center overflow-hidden">
              {logo.src ? <img src={logo.src} alt="Logo" className="object-contain w-full h-full" /> : <span className="text-xs text-stone-500">Logo</span>}
            </div>
            {logo.input}
            <button className="inline-flex items-center justify-center rounded-2xl border px-3 py-2 text-xs" onClick={logo.open}>
              <Upload className="w-3.5 h-3.5 mr-2" /> Upload logo
            </button>
          </div>
          <div className="ml-auto relative">
            <Select value={lang} onValueChange={setLang}>
              <SelectTrigger className="w-[150px] h-8">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="fr">Français</SelectItem>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="it">Italiano</SelectItem>
                <SelectItem value="es">Español</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </header>

      <section className="relative">
        <div className="max-w-6xl mx-auto px-4 py-10 flex flex-col gap-6">
          <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="text-2xl md:text-4xl font-semibold tracking-tight" style={{ color: mustard }}>
            {t.title}
          </motion.h1>
          <div className="relative rounded-3xl overflow-hidden border shadow-xl">
            <div className="aspect-[16/7] w-full bg-stone-100 flex items-center justify-center">
              {banner.src ? <img src={banner.src} alt="Banner" className="w-full h-full object-cover" /> : <div className="text-stone-400 flex flex-col items-center"><svg width="24" height="24"></svg><p>Banner image</p></div>}
            </div>
            {banner.input}
            <div className="absolute bottom-3 right-3">
              <button onClick={banner.open} className="inline-flex items-center justify-center rounded-2xl px-3 py-2 text-sm shadow bg-[#c49f00] text-white">
                <Upload className="w-4 h-4 mr-2" /> Upload banner image
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 pb-12">
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="border-0 shadow-xl rounded-3xl bg-white">
            <div className="px-4 py-3"><h3 className="text-xl" style={{ color: mustard }}>Date & Place</h3></div>
            <div className="px-4 pb-4 space-y-4">
              <div className="flex items-center gap-2 text-sm"><Calendar className="w-4 h-4" /> Oct 10 (from 5pm) to Oct 12 (until 2pm)</div>
              <div className="flex items-center gap-2 text-sm"><MapPin className="w-4 h-4" /> <span className="font-medium">Camping Can Bora Catalunya</span></div>
              <p className="text-sm text-stone-600">A tranquil Catalan countryside campsite nestled between pines and rolling hills, a short drive from the Costa Brava.</p>
              <div className="grid grid-cols-3 gap-3">
                {[0,1,2].map((idx) => {
                  const g = [useImageUpload(""), useImageUpload(""), useImageUpload("")][idx];
                  return (
                    <div key={idx} className="relative">
                      <div className="aspect-[4/3] rounded-2xl overflow-hidden border bg-stone-100 flex items-center justify-center">
                        {g.src ? <img src={g.src} alt={`Gallery ${idx+1}`} className="w-full h-full object-cover" /> : <div className="w-8 h-8 bg-gray-300 rounded" />}
                      </div>
                      {g.input}
                      <button onClick={g.open} className="absolute bottom-2 right-2 h-8 text-xs bg-white/80 backdrop-blur rounded-2xl border px-2">Update image</button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="border-0 shadow-xl rounded-3xl bg-white">
            <div className="px-4 py-3"><h3 className="text-xl" style={{ color: mustard }}>Program</h3></div>
            <div className="px-4 pb-4">
              <ul className="space-y-4 text-sm">
                <li className="p-4 rounded-2xl border bg-gradient-to-br from-white to-stone-50 shadow-sm">Oct 10: Arrival & check-in from 5pm, then casual gathering (drinks & dinner)</li>
                <li className="p-4 rounded-2xl border bg-gradient-to-br from-white to-stone-50 shadow-sm">Oct 11: Brunch 10am–12pm, then your choice: yoga, mountain walk or visit Girona. 5pm party starts</li>
                <li className="p-4 rounded-2xl border bg-gradient-to-br from-white to-stone-50 shadow-sm">Oct 12: Brunch 10am–12pm, departure by 2pm, optional meet-up in Barcelona for those staying longer</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 pb-12">
        <div className="mb-6 flex items-center gap-3">
          <Award className="w-5 h-5" style={{ color: mustard }} />
          <h2 className="text-xl font-semibold" style={{ color: mustard }}>Travel theme party: 3 best outfits will win prize!</h2>
        </div>
        <div className="grid gap-8">
          <AestheticMap highlightLists={visited} />
          <Legend lists={visited} label="Visited countries by continent" />
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 pb-20">
        <Carpool t={(copy as any)["en"]} />
      </section>

      <footer className="border-t">
        <div className="max-w-6xl mx-auto px-4 py-8 text-xs text-stone-500 flex justify-between">
          <span>© 2025 Never Ending Travels</span>
          <span>Design accents in mustard • Clean & modern</span>
        </div>
      </footer>

      <style>{`
        .custom-scroll{ scrollbar-width: thin; scrollbar-color: ${mustard} transparent; }
        .custom-scroll::-webkit-scrollbar { width: 8px; }
        .custom-scroll::-webkit-scrollbar-thumb { background: ${mustard}; border-radius: 9999px; }
      `}</style>
    </div>
  );
}
