import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { fetchTributes, createTribute, type Tribute } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Loader2, Upload, ChevronDown, MapPin, Send } from "lucide-react";
import portraitImg from "@assets/Black_and_White_Elegant_Memorial_Service_Document_1772171822509.png";
import lutheranLogo from "@assets/Lutheran_Logo_1772187805117.png";
import photo01 from "@assets/photo_01.png";
import photo02 from "@assets/photo_02.jpg";
import photo03 from "@assets/photo_03.jpg";
import photo04 from "@assets/photo_04.jpg";
import photo05 from "@assets/photo_05.jpg";
import photo06 from "@assets/photo_06.jpg";
import photo07 from "@assets/photo_07.jpg";
import photo08 from "@assets/photo_08.jpg";
import photo09 from "@assets/photo_09.jpg";
import photo10 from "@assets/photo_10.jpg";
import photo11 from "@assets/photo_11.jpg";
import photo12 from "@assets/photo_12.jpg";
import photo13 from "@assets/photo_13.jpg";
import photo14 from "@assets/photo_14.jpg";
import photo15 from "@assets/photo_15.jpg";
import photo16 from "@assets/photo_16.jpg";
import photo17 from "@assets/photo_17.jpg";
import photo18 from "@assets/photo_18.jpg";
import photo19 from "@assets/photo_19.jpg";
import photo20 from "@assets/photo_20.jpg";
import photo21 from "@assets/photo_21.jpg";
import photo22 from "@assets/photo_22.jpg";
import photo23 from "@assets/photo_23.jpg";
import photo24 from "@assets/photo_24.jpg";
import photo25 from "@assets/photo_25.jpg";
import photo26 from "@assets/photo_26.jpg";
import photo27 from "@assets/photo_27.jpg";
import photo28 from "@assets/photo_28.jpg";
import photo29 from "@assets/photo_29.jpg";
import photo30 from "@assets/photo_30.jpg";
import photo31 from "@assets/photo_31.jpg";
import photo32 from "@assets/photo_32.jpg";
import photo33 from "@assets/new_photo_01.jpg";
import photo34 from "@assets/new_photo_02.jpg";
import photo35 from "@assets/new_photo_03.jpg";
import photo36 from "@assets/new_photo_04.jpg";

const GALLERY_PHOTOS = [
  photo01, photo02, photo03, photo04, photo05, photo06, photo07, photo08,
  photo09, photo10, photo11, photo12, photo13, photo14, photo15, photo16,
  photo17, photo18, photo19, photo20, photo21, photo22, photo23, photo24,
  photo25, photo26, photo27, photo28, photo29, photo30, photo31, photo32,
  photo33, photo34, photo35, photo36,
];

const TABS = [
  { id: "memory", label: "In Memory", color: "#c9a84c" },
  { id: "arrangements", label: "Funeral Arrangements", color: "#e07850" },
  { id: "programme", label: "Funeral Programme", color: "#50a8e0" },
  { id: "hymns", label: "Lutheran Hymns", color: "#9b6fbf" },
  { id: "obituary", label: "Obituary", color: "#5fb88f" },
  { id: "photos", label: "Photos & Video", color: "#d4708f" },
  { id: "tributes", label: "Tributes", color: "#e0b050" },
  { id: "thankyou", label: "Thank You", color: "#c9a84c" },
];

function Hero() {
  return (
    <section className="relative w-full min-h-screen flex flex-col items-center justify-center text-center overflow-hidden px-5 py-16">
      <div className="absolute inset-0 pointer-events-none" style={{
        background: "radial-gradient(ellipse 80% 60% at 50% 40%, rgba(201,168,76,0.07) 0%, transparent 70%), radial-gradient(ellipse 40% 40% at 20% 80%, rgba(201,168,76,0.04) 0%, transparent 60%)"
      }} />
      <div className="absolute top-0 left-0 right-0 h-[3px]" style={{
        background: "linear-gradient(90deg, transparent 0%, #c9a84c 30%, #e8c97a 50%, #c9a84c 70%, transparent 100%)"
      }} />

      <div className="relative mb-8 animate-fade-in-up" data-testid="hero-portrait">
        <div className="w-[220px] h-[220px] rounded-full p-[6px] relative" style={{
          border: "2px solid #8a6f32",
          background: "linear-gradient(145deg, rgba(201,168,76,0.15), transparent)",
          boxShadow: "0 0 60px rgba(201,168,76,0.12), 0 0 120px rgba(0,0,0,0.8)"
        }}>
          <div className="absolute -inset-2 rounded-full" style={{ border: "1px solid rgba(201,168,76,0.25)" }} />
          <img
            src={portraitImg}
            alt="Raato Nathaniel Mogajane"
            className="w-full h-full rounded-full object-cover"
            style={{ objectPosition: "top center", filter: "grayscale(15%) contrast(1.05)" }}
          />
        </div>
      </div>

      <p className="animate-fade-in-up" style={{
        fontFamily: "'Cormorant Garamond', serif",
        fontStyle: "italic",
        fontSize: "17px",
        letterSpacing: "4px",
        color: "#c9a84c",
        textTransform: "uppercase",
        marginBottom: "16px",
        animationDelay: "0.2s"
      }}>In Loving Memory</p>

      <h1 className="animate-fade-in-up" data-testid="hero-name" style={{
        fontFamily: "'Cinzel', serif",
        fontSize: "clamp(28px, 5vw, 52px)",
        fontWeight: 600,
        color: "#f0e8d8",
        letterSpacing: "3px",
        lineHeight: 1.2,
        marginBottom: "16px",
        animationDelay: "0.4s"
      }}>
        Raato Nathaniel<br />Mogajane
      </h1>

      <div className="flex items-center gap-4 mx-auto mb-4 w-[300px] animate-fade-in-up" style={{ animationDelay: "0.6s" }}>
        <div className="flex-1 h-px" style={{ background: "linear-gradient(90deg, transparent, #8a6f32)" }} />
        <span style={{ color: "#c9a84c", fontSize: "16px" }}>&#10022;</span>
        <div className="flex-1 h-px" style={{ background: "linear-gradient(90deg, #8a6f32, transparent)" }} />
      </div>

      <p className="animate-fade-in-up" data-testid="hero-dates" style={{
        fontFamily: "'Cormorant Garamond', serif",
        fontSize: "22px",
        fontStyle: "italic",
        color: "#e8c97a",
        letterSpacing: "2px",
        marginBottom: "24px",
        animationDelay: "0.8s"
      }}>
        4 January 1955 &nbsp;&mdash;&nbsp; 24 February 2026
      </p>

      <p className="animate-fade-in-up" style={{
        fontFamily: "'Cormorant Garamond', serif",
        fontStyle: "italic",
        fontSize: "19px",
        color: "#7a6e5e",
        maxWidth: "540px",
        lineHeight: 1.8,
        animationDelay: "1s"
      }}>
        "A great soul serves with love in every moment.<br />
        A great soul never dies; it gathers us again and again<br />
        in the light of God's grace."
      </p>
    </section>
  );
}

function SectionTitle({ children }: { children: string }) {
  return (
    <>
      <h2 style={{
        fontFamily: "'Cinzel', serif",
        fontSize: "clamp(20px, 3vw, 30px)",
        fontWeight: 400,
        color: "#f0e8d8",
        letterSpacing: "4px",
        textTransform: "uppercase",
        marginBottom: "12px"
      }}>{children}</h2>
      <div className="h-px mb-12" style={{
        background: "linear-gradient(90deg, transparent, #c9a84c, transparent)"
      }} />
    </>
  );
}

function MemorialCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative overflow-hidden mb-6 ${className}`} style={{
      background: "#161616",
      border: "1px solid rgba(201,168,76,0.15)",
      borderRadius: "4px",
      padding: "36px"
    }}>
      <div className="absolute top-0 left-0 w-[3px] h-full" style={{
        background: "linear-gradient(180deg, #c9a84c, transparent)"
      }} />
      {children}
    </div>
  );
}

function InMemoryTab() {
  return (
    <div>
      <SectionTitle>In Memory of Raato Mogajane</SectionTitle>
      <div className="text-center mb-12" style={{
        fontFamily: "'Cormorant Garamond', serif",
        fontStyle: "italic",
        fontSize: "clamp(18px, 2.5vw, 26px)",
        color: "#f0e8d8",
        lineHeight: 1.8
      }}>
        "Robala ka kagiso Mogajane, Mo seane,<br />Namane e tona ya Motshweneng,<br />Ngwana wa ga Mma."
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
        {[
          { label: "Born", value: "4 January 1955" },
          { label: "Passed", value: "24 February 2026" },
          { label: "Age", value: "71 Years" },
          { label: "Resting Place", value: "Dinokana, Pookate Section" },
        ].map((item) => (
          <div key={item.label} className="text-center py-7 px-5" style={{
            border: "1px solid rgba(201,168,76,0.12)",
            background: "#161616",
            borderRadius: "4px"
          }} data-testid={`detail-${item.label.toLowerCase()}`}>
            <div style={{
              fontFamily: "'Cinzel', serif",
              fontSize: "12px",
              letterSpacing: "3px",
              color: "#8a6f32",
              textTransform: "uppercase",
              marginBottom: "10px"
            }}>{item.label}</div>
            <div style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "24px",
              color: "#f0e8d8",
              lineHeight: 1.4
            }}>{item.value}</div>
          </div>
        ))}
      </div>

      <MemorialCard>
        <p style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "22px",
          lineHeight: 2,
          fontStyle: "italic",
          color: "#d4c9b5",
          textAlign: "center"
        }}>
          Raato Nathaniel Mogajane was a man of deep faith, devoted to his family, his church, and his community.
          A dedicated educator and proud member of the ELCSA, he touched countless lives across Dinokana and beyond.
          His legacy lives on in those he raised, the students he mentored, and the land he loved.
        </p>
      </MemorialCard>
    </div>
  );
}

function ArrangementsTab() {
  return (
    <div>
      <SectionTitle>Funeral Arrangements</SectionTitle>

      <MemorialCard>
        <div className="flex items-center gap-4 mb-5">
          <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 text-xl" style={{
            border: "1px solid #8a6f32",
            background: "rgba(201,168,76,0.05)"
          }}>&#128330;</div>
          <div>
            <div style={{ fontFamily: "'Cinzel', serif", fontSize: "16px", letterSpacing: "3px", color: "#c9a84c", textTransform: "uppercase" }}>
              Memorial Service
            </div>
            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "16px", fontStyle: "italic", color: "#7a6e5e", marginTop: "2px" }}>
              Thursday, 26 February 2026
            </div>
          </div>
        </div>
        <DetailRow icon="&#128336;" label="Time" value="10:00" />
        <DetailRow icon="&#9962;" label="Venue" value="Jerusalema Dinokana Lutheran Church" />
        <a href="https://maps.app.goo.gl/h2mGpCd5XFtH3Djj8" target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center gap-2 mt-3 transition-all" data-testid="link-church-directions"
          style={{
            padding: "10px 20px",
            border: "1px solid #8a6f32",
            color: "#c9a84c",
            textDecoration: "none",
            fontFamily: "'Cinzel', serif",
            fontSize: "12px",
            letterSpacing: "2px",
            textTransform: "uppercase",
            borderRadius: "2px",
            background: "rgba(201,168,76,0.05)"
          }}
        >
          <MapPin size={14} /> Get Directions to Church
        </a>
      </MemorialCard>

      <MemorialCard>
        <div className="flex items-center gap-4 mb-5">
          <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 text-xl" style={{
            border: "1px solid #8a6f32",
            background: "rgba(201,168,76,0.05)"
          }}>&#128367;</div>
          <div>
            <div style={{ fontFamily: "'Cinzel', serif", fontSize: "16px", letterSpacing: "3px", color: "#c9a84c", textTransform: "uppercase" }}>
              Funeral Service
            </div>
            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "16px", fontStyle: "italic", color: "#7a6e5e", marginTop: "2px" }}>
              Saturday, 28 February 2026
            </div>
          </div>
        </div>
        <DetailRow icon="&#127968;" label="Departure from Home" value="06:30 — Dinokana, Pookate Section" />
        <a href="https://maps.app.goo.gl/AiejiqgmMmLshAup9?g_st=aw" target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center gap-2 mt-3 mb-3 transition-all" data-testid="link-home-directions"
          style={{
            padding: "10px 20px",
            border: "1px solid #8a6f32",
            color: "#c9a84c",
            textDecoration: "none",
            fontFamily: "'Cinzel', serif",
            fontSize: "12px",
            letterSpacing: "2px",
            textTransform: "uppercase",
            borderRadius: "2px",
            background: "rgba(201,168,76,0.05)"
          }}
        >
          <MapPin size={14} /> Directions to the Home
        </a>
        <DetailRow icon="&#9962;" label="Church Service" value="07:00 — Jerusalema Dinokana Lutheran Church" />
        <a href="https://maps.app.goo.gl/h2mGpCd5XFtH3Djj8" target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center gap-2 mt-3 transition-all" data-testid="link-church-directions-2"
          style={{
            padding: "10px 20px",
            border: "1px solid #8a6f32",
            color: "#c9a84c",
            textDecoration: "none",
            fontFamily: "'Cinzel', serif",
            fontSize: "12px",
            letterSpacing: "2px",
            textTransform: "uppercase",
            borderRadius: "2px",
            background: "rgba(201,168,76,0.05)"
          }}
        >
          <MapPin size={14} /> Directions to Church
        </a>
      </MemorialCard>
    </div>
  );
}

function DetailRow({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <div className="flex items-start gap-4 py-3.5" style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
      <span className="text-base min-w-[24px] text-center opacity-60 mt-0.5">{icon}</span>
      <div>
        <div style={{ fontSize: "13px", letterSpacing: "2px", color: "#8a6f32", textTransform: "uppercase", marginBottom: "4px" }}>{label}</div>
        <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "22px", color: "#f0e8d8", lineHeight: 1.5 }}>{value}</div>
      </div>
    </div>
  );
}

const PROGRAMME_ITEMS = [
  { phase: "Tirelo Fa Lapeng", items: [
    { text: "Sefela 288", hymn: true },
    { text: "Thapelo" },
    { text: "Sefela 223", hymn: true },
    { text: "Pallbearers into hearse", person: "Brothers" },
    { text: "Mokoloko o leba kwa kerekeng" },
  ]},
  { phase: "Tirelo Kwa Kerekeng", items: [
    { text: "Pallbearers into Church", person: "PML" },
    { text: "Sefela 283", hymn: true },
    { text: "Thapelo", person: "Moruti GR Monametsi" },
    { text: "Ditshwaelo ka moradisi", person: "Mr KS Ralekoko" },
    { text: "Sefela 297", hymn: true },
    { text: "Puo ka Mooki", person: "Mrs H Keebine" },
    { text: "Sefela 297", hymn: true },
    { text: "Puo ka Malome", person: "Rre G Ratshikana" },
    { text: "Puo ka moemedi wa losika", person: "Rre MMR Mogodiri" },
    { text: "Puo ka moemedi wa losika", person: "Dr ME Mogajane" },
    { text: "Sefela ka PML", hymn: true },
    { text: "Puo ka tsala", person: "Dr BKM Molokoe" },
    { text: "Puo ka AFASA President", person: "Rre AJ Mthembu" },
    { text: "Puo ka DG Dept Of Agriculture", person: "Rre Ramasodi" },
    { text: "Sefela 299", hymn: true },
    { text: "Puo ka modiramogo", person: "Rre P. Mmolawa" },
    { text: "Puo ka Dept of Education", person: "Dr R Maboe" },
    { text: "Sefela 224", hymn: true },
    { text: "Puo ka moemedi wa bana", person: "OD Mogajane" },
    { text: "Puo ka PML Circuit Chairperson", person: "Mr ML Molokoane" },
    { text: "Puo ka moemedi wa Phuthego", person: "Mrs SK Mogwere" },
    { text: "Sefela ka PWL", hymn: true },
    { text: "Puo ka Moemedi wa Circuit", person: "Mr JR Mooketsi" },
    { text: "Puo ka Diocesan Chairperson", person: "Dr DK Moagi" },
    { text: "Sefela 112 Harepa", hymn: true },
    { text: "Puiso ya tsa botshelo jwa moswi", person: "Itumeleng Mogajane" },
    { text: "Sefela 192", hymn: true },
    { text: "Thero", person: "Bishop NE Mogorosi / Dean KS Kwadi" },
    { text: "Sefela 291", hymn: true },
    { text: "Pallbearers out of church", person: "Ditlogolo" },
  ]},
  { phase: "Kwa Mabitleng", items: [
    { text: "Pallbearers to the grave", person: "Educators" },
    { text: "Sefela 295", hymn: true },
    { text: "Tirelo ya Phitlho ka Moruti" },
    { text: "Sefela 296", hymn: true },
    { text: "Baopedi ka go farologana" },
    { text: "Sefela 293 — Peo ya dikgare", hymn: true },
    { text: "Tebogo ka wa losika", person: "K. Sebogodi" },
    { text: "Sefela 174", hymn: true },
    { text: "Tebogo ka Counselor" },
    { text: "Sefela 174", hymn: true },
    { text: "Tebogo ka Bogosi" },
    { text: "Sefela 175", hymn: true },
    { text: "Thapelo le Tshegofatso", person: "Bishop / Dean" },
    { text: "Sefela 365", hymn: true },
  ]},
];

function ProgrammeTab() {
  return (
    <div>
      <SectionTitle>Funeral Programme</SectionTitle>
      {PROGRAMME_ITEMS.map((phase) => (
        <div key={phase.phase} className="mb-10">
          <div className="mb-1" style={{
            fontFamily: "'Cinzel', serif",
            fontSize: "16px",
            letterSpacing: "4px",
            color: "#c9a84c",
            textTransform: "uppercase",
            padding: "10px 16px",
            background: "rgba(201,168,76,0.07)",
            borderLeft: "2px solid #c9a84c"
          }}>{phase.phase}</div>
          {phase.items.map((item, i) => (
            <div key={i} className="flex items-start gap-4 py-3.5 px-4 transition-colors"
              style={{ borderLeft: "1px solid rgba(201,168,76,0.1)" }}
              onMouseEnter={(e) => e.currentTarget.style.background = "rgba(201,168,76,0.04)"}
              onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}>
              <div className="w-2 h-2 rounded-full flex-shrink-0 mt-2" style={{
                border: "1px solid #8a6f32",
                background: item.hymn ? "rgba(201,168,76,0.3)" : "transparent"
              }} />
              <div style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "22px",
                color: item.hymn ? "#e8c97a" : "#d4c9b5",
                fontStyle: item.hymn ? "italic" : "normal",
                flex: 1,
                lineHeight: 1.5
              }}>
                {item.text}
                {item.person && (
                  <span className="block mt-0.5" style={{
                    fontSize: "16px",
                    color: "#7a6e5e",
                    fontStyle: "normal",
                    fontFamily: "'Lato', sans-serif",
                    fontWeight: 300,
                    letterSpacing: "0.5px"
                  }}>{item.person}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      ))}

    </div>
  );
}

const HYMNS_DATA = [
  { number: "288", title: "Batho botlhe ba tlaa fela", verses: [
    "Batho botlhe ba tlaa fela,\nka ba tshwana le bojang\nBa tshwanetse go nyelela,\nka ba le mo maleong.\nMmele o tlaa bola pele,\nEe, o tlaa tswa mo losong\ngo ya kwa kgalalelong.",
    "Mme bophelong jwa me jotlhe\nke bo neela mo losong.\nKa Modimo o bo tsaya,\nga ke yo 'hutsafalang;\ngonne mo dintlhong tsa 'Jesu\nke na le kgololo tota;\nloso lwa 'gwe s'fapaanong\nlo nkgomotsa mo losong",
    "Jesu Kriste, Mong o ntshwetse\nke yo o mpholositseng;\no nthusitse jalo gore\nke tsamae kagisong\nKe tlogela 'fatshe leno,\nlone le la ditlalelo,\nke ya kwa legodimong\ngo nna nae kgalalelong.",
    "Gona ke tlaa itumela\nle ba bantsi phuthegong\nya baitshepi, ke direla\nMolaodi 'godimong\nGona ke tlaa opelela\nene Rara, Morwa, Moya\ndikopelo lesomong\nla baengele phatsimong",
    "Teng re tlaa fitlhela bone\nba ba swetseng tumelong\nbo-Jesaya, Ee, le bone\nbo-Petoro mo tlotlong;\nbotlhe bamo ipelela\ne le ba ditshika tsotlhe\ngo tswa mo tshimologong\nle go fitlha bokhutlong.",
    "Ao Jerusalem o montle,\no phatsima thata jang!\nMo go wena go kopelo\nya difela masomong.\nBoitumelo bo a tsoga,\n'tsatsi le a siamologa,\n'tsatsi le le sa khutleng\nkwa go Jesu legaeng",
    "Teng re tlaa nna le Modimo,\nona o 're bopileng.\nre apere kgalalelo,\nre rwesitswe ditlhogong\n'krone dintle tsa bophelo.\nKa melomo le dipelo\nre tlaa mo tumisa teng\nyo o re pholositseng.",
    "Jaanong ke tswa mo go lona,\nKe ya kwa bosakhutleng\nBa ga etsho, salang sentle,\nKe huduga lefatsheng!\nLo tswelele go dumela;\nGonne foo lo tlaa ntatela\nSalang sentle mo bathong,\nke ya kwa go Jesu Mong.",
  ]},
  { number: "223", title: "Jesu yo montle", verses: [
    "Jesu yo montle\nMmusi mo ntlheng tsotlhe\nModimo-motho bonneteng\nke a go rata,\nke a go tlotla,\nO thabo yaa ka mo pelong",
    "Go gontle dikgwa\nnaga ea di phala,\ne e thunyang mo selemong,\nMong, oa di gaisa,\nmme o thabisa\ndipelo mo bohutsaneng.",
    "Go gontle 'tsatsi\nEe, le ona ngwedi\nle dinaledi 'godimong\nJesu o phala\nle baengele\nle tsotlhe tse di 'godimong.",
    "Ee, bontle jotlhe\njwa lefatshe lotlhe\nga se jo bo ka tshwantshiwang\nle Kgosi ya me,\nMothusi wa me,\nke raya Jesu yo nkgatlhang",
  ]},
  { number: "283", title: "Jesu, mo tseleng", verses: [
    "Jesu, mo tseleng\ne' yang bophelong\no re etelele pele,\nrona re a go latela\nJesu, legaeng.",
    "Mono lefatsheng\nfa go thata teng\no re tlhomamise gore\nre se imelwe ke merwalo;\ngonne dipogong\nre ya godimong.",
    "Mo matshwenyegong\nle mo dilelong\ntsa ba bangwe le tsa rona,\nre nonotshe go itshoka.\nRe lebise, Mong,\nteng kwa bokhutlong.",
    "Thusa tsamaong\ngo ya bokhutlong\nFa mathata a re tlela,\no nne o re babalele.\nMme mogang re swang,\nre ye phologong.",
    "Kwa legodimong\nmo kgalalelong\nre tlaa boka, re fitlhile,\nfa tshepelo e fedile,\nre le mo bontleng,\nre ikhutsa teng.",
  ]},
  { number: "297", title: "Malatsi ke a a fetang", verses: [
    "Malatsi ke a a fetang\nka pele-pele thata jang!\nTota ke mang yo 'a balang,\nmang yo o reng:\nLoso ke lo 're okameng?",
    "Bophelo ke jo bo tshwanang\nle toro, musi le bojang.\nKe jo bo khutshwafaditsweng\nke Mmopi Mong;\nmme motho a nne tebalong",
    "Ke wena fela yo o leng\nModimo o o sa khutleng.\nKe go ikanya bophelong\nle mo losong\nka ene Jesu Kriste Mong",
    "Mme ka ke sa le lefatsheng,\no nthute, ke nne-yo 'balang\nmalatsi a ke a phelang\nNtemose, Mong,\nse motho o se phelelang,",
    "Dikhumo tse o di tshotseng\nga di go thuse mo losong,\nFa o sa tsene leseding\nmo bophelong,\no ya 'fifing le sa khutleng.",
    "Tsa mono tse di mphaposang\ntse dintle tse di phatsimang\na di ye koo! Mme mo pelong\nle teng mo tlung\na go nne wena, Jesu Mong!",
    "Ee, go tlaa nna monate jang\nmo gae mogang ke go bonang!\nO nthute le mo dilelong\nle mo thabong\ngo thatafala tumelong.",
  ]},
  { number: "299", title: "Mong wa dinku yo 'disang", verses: [
    "Mong wa dinku yo 'disang\ndikwanyana ka boikanyo,\no diretse sentle jang\nngwana yo o suleng jaana!\nGa a fegelwe mo pelong,\nga go sello molomong.",
    "O mo ntshitse mogoteng,\no nageng ee talana.\nO apere bontle teng,\ndiaparo tse ditshwaana.\nO ntse nae leseding\ngo mo tlotla baitsheping",
    "Jesu Mong, re ise teng\nboagong jwa legodimo\ngore ngwana yo 'suleng\nre kopanngwe nae gape;\nmme re phele mo bontleng\nmmogo ka bosakhutleng.",
  ]},
  { number: "301", title: "Motsi wa dipoitshego", verses: [
    "Motsi wa dipoitshego,\no ka ona bofelong\nJesu o tlang ka tlotlego\ngo ntsha baswi mo losong,\nBa tlaa tsoga, ba tlaa tsoga,\nba ya botlhe kwa tshekong.",
    "Jesu le baengele botlhe\nba tlaa bonwa mo marung:\nmme baphedi mo ntlheng tsotlhe\nle batsogi diphupung\nba tlaa ema, ba tlaa ema\npele ga gwe mo marung.",
    "Matlho otlhe a tlaa bona\nMoatlhodi mo tshekong.\nyo 'tsileng go betsa bone\nba ba tswang boikepong\ngo tlhaola, go tlhaola\nbadumedi mo bathong",
    "Baikepi ba tlaa swaba\nle go tlhajwa ke ditlhong\nBa tlaa leka go mo tshaba,\nyo o tlang mo dikgabong\ngo ba betsa, go ba betsa,\ngo ba wetsa molelong.",
    "Mme ke badumedi fela,\nba ba yang legodimong\ngo nna teng le go direla\nJesu mo boitumelong;\ngo opela, go opela\nHaleluya bophelong",
  ]},
  { number: "224", title: "Ke boka thata jang lorato", verses: [
    "Ke boka thata jang lorato\nlo lo itshupileng Jesung\nLo bipa bontsi jwa melato\nya batho ba ba mo tshekong.\nLorato lo, loa nkgakgamatsa\nka lone kea ipelafatsa",
    "Ka nnete o nthatile thata\nwa ntlhologellwa mo pelong.\nLe nna jaanong ke a go rata\nmo bophelong le mo losong,\nLorato lo, loa re kopanya,\na sengwe se ka re kgaoganya?",
    "Ga ke na ao ka go tlogela,\nka o nkemetse mo tshekong\nLe gona o ne wa mpogela,\nwa ntshwela mo sefapaanong.\nMorena, ke a go leboga,\nke wa 'go, ga nke ke tlhanoga",
    "Modimo, ke go naya pelo\nle dilo tse o di mphileng.\nEe, ke go neela le bophelo\njo Mong o bo nkadimileng.\nA tsotlhe tsa me e nne tsa go\ngo galaletsa feina la 'go.",
    "A tlotlo e nne ya leina\nla Mong-motswedi o'elang\nlorato, lo go neng go ikina\ngo lone ba ba itshepileng\nBa setse ba go obamela,\nmme ba ntse ba go opelela.",
    "Ao Jesu, a ko o nkwalele\nleina la 'go mo pelong\na 'rato lwa 'go lo nkgomotse\nka gale mo maikutlong,\nke supe, ke le wa 'go, Jesu,\nka tiro, Ee, le ka mafoko.",
  ]},
  { number: "192", title: "Legodimong, kgalalelong", verses: [
    "Legodimong, kgalalelong\nJesu, o re gogele\nkwa o ileng, kwa o ntseng teng,\nMong, a re go latele,",
    "Le mo tseleng e siameng\nre etelele pele.\nMo timelong, mo phapogong\nJesu, re itshwarele",
    "Re sa le teng mo ditekong,\nJesu, se re tlogele.\nMo bofelong, ebong losong.\nre thuse go go swela.",
    "Re ise teng kwa lekgotleng\nla gago la borena\nre nne kwa teng le ba ba leng\nba gago, ao Morena.",
  ]},
  { number: "291", title: "Sebaka sa me sa bofelo", verses: [
    "Sebaka sa me sa bofelo,\ngo itse mang, se tlaa tla leng?\nLoso lo ka tla ka lobelo,\nlwa ntsenya mo pitlaganong.\nJesu, Jesu, Montshwedi s'fapaanong\na ke swe ka kagiso, Mong.",
    "Fa ke thabile motshegare\nbosigo nka nna tlalelong;\ngonne re aparela loso\nle kobo mono lefatsheng.\nJesu, Jesu, Montshwedi s'fapaanong,\na ke swe ka kagiso, Mong.",
    "Morena, nthute go gopola\nbokhutlo jwa me bophelong\nKe se diege go ikwatlhaya\nke swele boitshwarelong\nJesu, Jesu, Montshwedi s'fapaanong,\na ke swe ka kagiso, Mong",
    "A ke laele ba ntlo ya me,\nke nne yo o ipaakantseng,\nle go ineela thatong ya 'go,\ne nne e 'ntirafalelang.\nJesu, Jesu, Montshwedi s'fapaanong\na ke swe ka kagiso, Mong",
    "Rra, bipa dibe tsotlhe tsa me\nka madi a ntshololetsweng;\ngobane loso lwa ga Jesu\nke lone lo 'ntapolosang.\nJesu, Jesu, Montshwedi s'fapaanong,\na ke swe ka kagiso, Mong.",
    "Mading le mo dinthong tsa gago\nke mo ke ithobalelang.\nKe fa go leng kgomotso ya me\ne tsotlhe tse ke di batlang\nJesu, Jesu, Montshwedi s'fapaanong,\na ke swe ka kagiso, Mong.",
    "Tlalelo le fa e le loso\nga se tse di re kgaoganyang\ngobane ke kopantswe nao\nke wena yo 'ntlhomamisang\nJesu, Jesu, Montshwedi s'fapaanong.\na ke swe ka kagiso, Mong",
    "Kolobetsong ke go apere,\nke gona mo ke dirilweng\nngwanaa Modimo, mme ke filwe\ntshiamo e e ntekanyeng.\nJesu, Jesu, Montshwedi s'fapaanong\na ke swe ka kagiso, Mong.",
    "Ke jele mmele, ka nwa madi\na gago mo Selalelong\nka moo ga o ne o ntebala,\no tlaa nkgorosa legaeng.\nJesu, Jesu, Montshwedi s'fapaanong,\na ke swe ka kagiso, Mong",
    "Le fa ke ka swa gompieno\ngongwe ka moso lefatsheng,\nka madi a 'go ke kgabile\ngo ka tsholelwa godimong\nJesu, Jesu, Montshwedi s'fapaanong,\na ke swe ka kagiso, Mong,",
    "Ke phela ka boitumelo\nmme ke tlaa swela tumelong.\nO ka ntirela la bofelo\nkafa thatong ya gago, Mong.\nJesu, Jesu, ke itse mo pelong:\nKe tlaa swa ka kagiso, Mong.",
  ]},
  { number: "295", title: "Diphupu mono lefatsheng", verses: [
    "Diphupu mono lefatsheng\ndi didimetse jang!\nTlhodio yona ga e teng\nle tse di huduang.",
    "Tshwenyego e khutlile teng\ngo ba ba Modimong.\nka ba golotswe maketeng,\nba ikhutsa kagisong",
    "Ba ile kwa Paradising\nkwa boitumelong;\nmme botlhe ba 'ikepileng\nba wetse tshenyegong",
    "Ba ba swetseng mo tumelong\nke ba ba itsileng\nfa ba tsosiwa mo tsogong\nya ba ba siameng",
    "Ke sona re se ikanyang\nle rona bophelong\nKe sona se re nametsang,\nfa re tsena losong",
  ]},
  { number: "296", title: "Re fitlha mmele lebitleng", verses: [
    "Re fitlha mmele lebitleng,\nre ba ba sa belaeleng,\nfa o tlaa tsoga bofelong\ngo tshela ka go sa feleng.",
    "Ke mmele o o tswang mo mmung,\no tlaa boela leroleng;\no tlaa tsosiwa mo phupung,\nfa phala e lla mo marung.",
    "Moya o phela bosasweng\nkwa Modimong, bosakhutleng.\nka o golotswe maleong\nke Jesu mo sefapaanong.",
    "Matsapa a moswi 'fatsheng\nle 'pogo di khutlile teng\nO n'a imelwa mo dibeng,\no sule, mme o sa le teng",
    "Moya o tshela legaeng,\nmmele o bola mo phupung:\nmme la bofelo mo tsogong\no tlaa galalediwa teng",
    "O n'o le mono pogisong\no tlaa ya kwa boitumelong,\no tlaa phatsima mo bontleng\njaaka letsatsi lefatsheng",
    "Re o tlogela diphupung\nmme re boela kwa matlung\na rona go ipaakanya teng,\nka re tlaa swela lefatsheng",
    "Jesu yo o re golotseng\nka madi a 'gwe mo dibeng,\no tlaa re disa diphupung\no tlaa re tsosa teng mo mmung",
    "Ka moo re ba 'galaletsang\nleina la 'gwe thata jang!\nMme re tlaa mmaka 'godimong\nmogang re tsogang mo losong",
  ]},
  { number: "293", title: "Kriste ke 'phelo jwa me", verses: [
    "Kriste ke 'phelo jwa me,\nyo ke mo ineetseng;\nmme loso loa nkhumisa,\nke mo boitumelong",
    "Ke tloga ka lethabo\nke itse kwa ke yang,\nke ya go Jesu wa me\ngo nnela ruri teng.",
    "Ee, ke ya kwa go ene\nMontshwedi s'fapaanong;\nke tlaa nna le Morena\nka gale botshelong",
    "Jaanong ke fentse mono\nmatlhoko lefatsheng;\nka ona motsi ono\nke ntshiwa maketeng.",
    "Ke bonye boitshwarelo\nka ene yo 'ntshwetseng;\njaanong go boitumelo\npelong le mo moeng.",
    "Fa thata e ntlogela\nke tsena tlalelong,\ngo bua go mpalela,\no nkutlwe 'phegelong",
    "Fa pelo le kgopolo\ndi fela mo losong,\nMorena, o mogolo\nnkgopole mo losong.",
    "A ke huduage jalo\nkafa o laetseng;\nloso lo nne thobalo\ngo ikhutsa lebitleng.",
    "A ke go kgomarele\nle gona mo losong,\nke tle ke go phelele\nle mo kgalalelong",
    "Teng koo ke opelela\nke le legodimong\nRraarona, Morwa, Moya,\nke le mo leseding",
  ]},
  { number: "174", title: "O ntiisetse tlhe tumelo", verses: [
    "O ntiisetse tlhe tumelo\nJesu, yo o nthatileng\nGore ke busetse pelo\nKwa go wena yo ntshwetseng.\nFoko la 'go Beibeleng\nlone le le tlhomameng,",
    "Mme fa ke le tumelo\ngona ke boifelang?\nSatan, 'fatshe, dithaelo\ntsona di ka ntira eng?\nGonne wena yo 'ntshwetseng\no na le nna fa ke teng.\nJesu, ke ithanya wena,\nJesu, ke ikanya wena,\nKana keago ngaparela.",
    "Moya wa 'go a o nkgoge\nKa Lefoko la go, Mong\nMme ke se fapoge gope\nTsela e 'yang godimong.\nJesu, o yo o ntiisang\nTumelong e 'pholosang.\nGape baganetsi botlhe\nO ba fenya ruri gotlhe",
    "O abele badumedi\nboswa mo kgalalelong\nBone botlhe ba bulele\nkgoro kwa legodimong.\nFoo ke tlaa go baka jang!\nLe nna yo ke dumelang\no tlaa nnaya la bofelo\nboswa le Boitumelo",
  ]},
  { number: "175", title: "Ditiro tsa Mothatayotlhe", verses: [
    "Ditiro tsa Mothatayotlhe\nke tse dikgolo thata jang!\nFa motho a sa mo leboge,\nke ene yo 'sa siamang.\nTshwanelo ke go mo leboga\nKafa a re ratang ka teng.\nModimo ka o sa ntebale,\nLe nna nka o lebala jang!",
    "Ke mang ne yo o neng a mpopa?\nKe ona 'ke sa o thuseng.\nWa nkgoga ka bopelotelle\nKe le yo o sa o utlweng.\nKe mang o o nnayang kagiso,\nA nthatafatsang mo moeng,\nYo ntlamelang ka metlha yotlhe?\nKe ona o o sa pallweng",
    "Ao motho, leba tlhe bophelong,\nebong jo o bo bopetsweng,\njo bo tletseng ka kgalaleo,\nMorena o tlaa mmona teng.\nMasego a, a go lebanye,\nKe ona a o a ruang.\nKe ka ntlha a moo, fa a go swetse,\nO tle o tsene phologong.",
    "Morena o mogolo jalo,\ngo mmaka nka go lesa jang?\nA o ka bitsa, ke sa utlwe?\nNnyaa, thato ya 'gwe e ntshwanetse,\nKe e gakollwa Lefokong:\nModimo ke o rate gotlhe\nLe mongwe ka nna bophelong.",
    "Nna ke setshwano sa Modimo\nka go tshegetsa taolo e.\nTumelo ya me ke ya gore\nke tlaa nna nao botlalong\nKa o mphedisa ka lorato,\nO mpotsha tse di tshwanetseng\nGa ke laolwe ke boleo\nLe fa nka fosa bokoeng.",
    "Modimo, a lorato lwa go\nKe nne yo o lo lemogang\nLo tiise maikaelelo\nA go go ineela bophelong.\nMo botlhokong a lo nkgomotse,\nLo nkgoge boitumelong;\nLo tlose mo pelong poifo\nFa ke ya go swa bofelong.",
  ]},
  { number: "111", title: "Lona lotlhe badumedi", verses: [
    "Lona lotlhe badumedi\ntlaang lo lebe lebitleng:\nJesu Kriste ke Mophedi,\no tsogile, ga 'yo teng\nLo dumele, lo opele,\nJesu ke yo o fentseng",
    "Tlaang lo bone felo gona,\nfa o n'a laditswe teng!\nLoso ga lo a mo kgona\nke lo lo nyeleditsweng\nLobolela ga lo kgone\ngo re tlhaba mo losong.",
    "Jesu, Kgosi ya bophelo,\no tsogile mo phupung\nO itsise badumedi\nfa ba tlaa tswa diphupung\njaaka Jesu Krist' Morena,\nyo o tsogileng losong",
    "Lo ipele, lona lotlhe\nlo mo tlotle dipakong!\nO lo swetse le ba botlhe,\nmme o dule mo losong\ngo lo tsosa, go lo tsosa,\ngo lo isa 'godimong.",
  ]},
  { number: "112", title: "Ba lo leofileng, thabang!", verses: [
    "Ba lo leofileng, thabang!\nSe lleng jaanong, mme ipeleng,\nka Jesu yo o lo swetseng\ne le yo o lo tsogetseng",
    "Lefatshe le roromelang?\nBadisa-phupu ba tshabang?\nKe ka go dule mo phupung\nMorena yo o phedileng!",
    "Ke Kwana e e tlhabetsweng\ngo tlosa dibe lefatsheng\nMme Satan yo o re bofileng\no tlaa latlhelwa moleteng",
    "O fentse loso mo losong\nmme a re isa bophelong\nKagiso e re e batlang\ne mo go ene ya phelang",
    "Go phela Jesu! Ke boifang\nka e le ene yo nthusang\nka Jesu ke tlaa tswa phupung\nmogang a tlang a le marung.",
  ]},
];

function HymnsTab() {
  const [openHymn, setOpenHymn] = useState<string | null>(null);

  return (
    <div>
      <div className="text-center mb-10">
        <img
          src={lutheranLogo}
          alt="Evangelical Lutheran Church in Southern Africa"
          className="mx-auto mb-6"
          style={{ width: "140px", height: "auto" }}
          data-testid="img-lutheran-logo"
        />
        <h2 style={{
          fontFamily: "'Cinzel', serif",
          fontSize: "clamp(20px, 3vw, 30px)",
          fontWeight: 400,
          color: "#f0e8d8",
          letterSpacing: "4px",
          textTransform: "uppercase",
          marginBottom: "8px"
        }}>Difela</h2>
        <p style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "18px",
          fontStyle: "italic",
          color: "#8a6f32",
          letterSpacing: "2px"
        }}>Lutheran Hymns</p>
        <div className="h-px mt-6" style={{
          background: "linear-gradient(90deg, transparent, #c9a84c, transparent)"
        }} />
      </div>

      {HYMNS_DATA.map((hymn) => (
        <div key={hymn.number} className="mb-3" style={{
          border: "1px solid rgba(201,168,76,0.12)",
          background: "#161616",
          borderRadius: "4px",
          overflow: "hidden"
        }}>
          <button
            className="w-full flex items-center justify-between gap-4 text-left transition-colors"
            style={{ padding: "20px 24px", background: "none", border: "none", cursor: "pointer" }}
            onClick={() => setOpenHymn(openHymn === hymn.number ? null : hymn.number)}
            data-testid={`button-hymn-${hymn.number}`}
            onMouseEnter={(e) => e.currentTarget.style.background = "rgba(201,168,76,0.05)"}
            onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
          >
            <span style={{ fontFamily: "'Cinzel', serif", fontSize: "14px", letterSpacing: "3px", color: "#8a6f32", minWidth: "90px" }}>
              Sefela {hymn.number}
            </span>
            <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "24px", color: "#f0e8d8", flex: 1, lineHeight: 1.3 }}>
              {hymn.title}
            </span>
            <ChevronDown size={14} className="flex-shrink-0 transition-transform" style={{
              color: "#8a6f32",
              transform: openHymn === hymn.number ? "rotate(180deg)" : "rotate(0deg)"
            }} />
          </button>
          {openHymn === hymn.number && (
            <div style={{ padding: "0 24px 28px", borderTop: "1px solid rgba(201,168,76,0.08)" }}>
              {hymn.verses.map((verse, i) => (
                <div key={i} className="mt-5">
                  <div style={{
                    fontFamily: "'Cinzel', serif",
                    fontSize: "12px",
                    letterSpacing: "3px",
                    color: "#8a6f32",
                    marginBottom: "8px",
                    textTransform: "uppercase"
                  }}>Verse {i + 1}</div>
                  <div style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "21px",
                    color: "#d4c9b5",
                    lineHeight: 2,
                    whiteSpace: "pre-line"
                  }}>{verse}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function ObituaryTab() {
  return (
    <div>
      <SectionTitle>Obituary — Tsa Botshelo jwa Moswi</SectionTitle>
      <MemorialCard>
        <div style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "22px",
          lineHeight: 2,
          color: "#d4c9b5"
        }}>
          <p style={{ marginBottom: "28px" }}>
            Raato Nathaniel Mogajane o belegwe ka di 4 Ferikgong 1955, e le ngwana wa ntlha wa baswi Lefutswe Stephen le Kelebogile Idah Mogajane. O kolobeditswe a be a tlhomamiswa mo kerekeng ya Lutere ka 1971.
          </p>
          <p style={{ marginBottom: "28px" }}>
            O simolotse sekolo se se potlana kwa Matseke Primary, a tswelela kwa Mangena Mokone le Dr Nkomo.
          </p>
          <p style={{ marginBottom: "28px" }}>
            A feleletsa dithuto tsa gagwe kwa Hoffmeyer in Attredgeville. O ithutile go dira jaaka morutabana kwa Hebron. O dirile BA ED kwa Unibo (university of Bophuthatswana kwa Mahikeng).
          </p>
          <p style={{ marginBottom: "28px" }}>
            O ne a neetse botshelo jwa gagwe mo thutong. A simolola go bereka jaaka Morutabana kwa Ntlatsang Secondary School kwa Gopane, a fetela kwa Sekolong sa Phatlhoso kwa Lobatleng. A tswelela a tla go ruta kwa Ramatu mme morago a nna Mogokgo kwa Ramatu, morago a nna Mogokgo ko Ramotshere High School teng mo Dinokana. Kwa morago o ne a ya go nna Circuit Manager mo lefapheng la thuto kwa sedikeng sa Mahikeng. O ne a tlogela tiro a tla go ikhutsa ka 2016.
          </p>
          <p style={{ marginBottom: "28px" }}>
            Ntle le go nna morutabana, o dirile jaaka moemedi wa barutabana mo mokgatlhong wa NOWETU, morago ya fetolwa go nna ITUSA, mme ko bofelelong ya nna NAPTOSA. O dirile gape jaaka leloko la boto ya sekema sa thuso ya kalafi sa Commed.
          </p>
          <p style={{ marginBottom: "28px" }}>
            O neetse botshelo jwa gagwe mo go direleng Modimo le Kereke ya Lutere. E ne e le mogogi wa kgaolo, a nna leloko la Dinokana Parish Council. Kwa circuit, e ne ele leloko la FPC. O tshamekile karolo e kgolo thata mo botsalanong jwa kereke ya Dinokana Parish le Wisconsin River Valley ya kwa America. Botsalano bo tlisitse diketleetso tse di thusitseng ka ntshafatso ya kereke. A nna leloko la lekgotlha la khansele ya Western Diocese a emetse Madikwe Circuit go tloga ka 1995 go fitlha ka 2024. A nna Diocesan Council Vice Chairperson e le leloko la Synod. O ne a emetse Western Diocese kwa Church Council le kwa General Assembly. E ne ele leloko la Prayer Mens League.
          </p>
          <p style={{ marginBottom: "28px" }}>
            Mo tirelong ya gagwe ya botswapelo jaaka morutabana, o nnile le lerato la thuto le a tsentseng pelo le moya mo go lone go fitlhela a tlogela botshelo jo bo ka kwano. Ke mongwe wa bathai ba AFASA (African Farmers Association of South Africa) go tloga ka di 12 Moranang 2011 go fitlhela a tlogela botshelo jwa ka kwano.
          </p>
          <p style={{ marginBottom: "28px" }}>
            Raato o ne ele an ambassador ya education, a rotloetsa bana go ithuta kwa dikolong, kwa universities le go nna balemi rui ba ba atlegileng.
          </p>
          <p style={{ marginBottom: "28px" }}>
            O tsene mo nyalong e e boitshepo le moswi Ontiretse Patricia Mogajane ka 1981, ba tshegofadiwa ka bana ba le bararo. Moswi Ontiretse o tlogetse botshelo ka ngwaga wa 1998.
          </p>
          <p style={{ marginBottom: "28px" }}>
            Morago a tsena mo nyalong e e boitshepo le Susan Mongalo Mogajane. O tlogela lefatshe le le ka kwano ka di 24 tsa Tlhakole 2026. O tlogela mokapelo wa gagwe Susan, bana ba le bane, Kagiso, Kelebogile, Dihutsoe le Kabelo, dingwetsi Thembisile le Lerato, bana ba bana ba bale ba rataro(6) lebo monnawe ba le batlhano (5).
          </p>
        </div>
        <div className="text-center py-8" style={{
          fontFamily: "'Cinzel', serif",
          fontSize: "18px",
          letterSpacing: "3px",
          color: "#c9a84c",
          lineHeight: 2
        }}>
          ROBALA KA KAGISO<br />
          MOGAJANE, MO SEANE,<br />
          NAMANE E TONA YA MOTSHWENENG<br />
          NGWANA WA GA MMA.
        </div>
      </MemorialCard>
    </div>
  );
}

function PhotosTab() {
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);

  return (
    <div>
      <SectionTitle>Photos & Video</SectionTitle>

      <div style={{ marginBottom: "48px" }}>
        <div style={{
          fontFamily: "'Cinzel', serif",
          fontSize: "11px",
          letterSpacing: "4px",
          color: "#c9a84c",
          textTransform: "uppercase",
          marginBottom: "16px"
        }}>Tribute Video</div>
        <div className="w-full relative" style={{
          aspectRatio: "16/9",
          background: "#161616",
          border: "1px solid rgba(201,168,76,0.12)",
          borderRadius: "4px",
          overflow: "hidden"
        }}>
          <iframe
            loading="lazy"
            src="https://www.canva.com/design/DAHCQAPOUs8/aQQfVpbLCjW8ULaGh6Yv7g/watch?embed"
            allowFullScreen
            allow="fullscreen"
            style={{ position: "absolute", width: "100%", height: "100%", top: 0, left: 0, border: "none" }}
            title="Tribute Video"
          />
        </div>
      </div>

      <div style={{ marginBottom: "48px" }}>
        <div style={{
          fontFamily: "'Cinzel', serif",
          fontSize: "11px",
          letterSpacing: "4px",
          color: "#c9a84c",
          textTransform: "uppercase",
          marginBottom: "16px"
        }}>Photo Gallery</div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {GALLERY_PHOTOS.map((photo, i) => (
            <button
              key={i}
              className="relative overflow-hidden rounded transition-all"
              style={{
                aspectRatio: "1",
                border: "1px solid rgba(201,168,76,0.12)",
                background: "#161616",
                cursor: "pointer",
                padding: 0,
              }}
              onClick={() => setSelectedPhoto(i)}
              data-testid={`button-photo-${i + 1}`}
            >
              <img
                src={photo}
                alt={`Memory ${i + 1}`}
                loading="lazy"
                className="w-full h-full object-cover transition-transform hover:scale-105"
                style={{ display: "block" }}
              />
            </button>
          ))}
        </div>
      </div>

      {selectedPhoto !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center"
          style={{ background: "rgba(0,0,0,0.92)", backdropFilter: "blur(8px)" }}
          onClick={() => setSelectedPhoto(null)}
          data-testid="lightbox-overlay"
        >
          <button
            className="absolute top-6 right-6 w-10 h-10 rounded-full flex items-center justify-center"
            style={{ background: "rgba(255,255,255,0.1)", color: "#f0e8d8", border: "1px solid rgba(201,168,76,0.3)", fontSize: "20px", cursor: "pointer" }}
            onClick={() => setSelectedPhoto(null)}
            data-testid="button-close-lightbox"
          >
            &times;
          </button>
          {selectedPhoto > 0 && (
            <button
              className="absolute left-4 md:left-8 w-10 h-10 rounded-full flex items-center justify-center"
              style={{ background: "rgba(255,255,255,0.1)", color: "#f0e8d8", border: "1px solid rgba(201,168,76,0.3)", fontSize: "20px", cursor: "pointer" }}
              onClick={(e) => { e.stopPropagation(); setSelectedPhoto(selectedPhoto - 1); }}
              data-testid="button-prev-photo"
            >
              &#8249;
            </button>
          )}
          {selectedPhoto < GALLERY_PHOTOS.length - 1 && (
            <button
              className="absolute right-4 md:right-8 w-10 h-10 rounded-full flex items-center justify-center"
              style={{ background: "rgba(255,255,255,0.1)", color: "#f0e8d8", border: "1px solid rgba(201,168,76,0.3)", fontSize: "20px", cursor: "pointer" }}
              onClick={(e) => { e.stopPropagation(); setSelectedPhoto(selectedPhoto + 1); }}
              data-testid="button-next-photo"
            >
              &#8250;
            </button>
          )}
          <img
            src={GALLERY_PHOTOS[selectedPhoto]}
            alt={`Memory ${selectedPhoto + 1}`}
            className="max-w-[90vw] max-h-[85vh] object-contain rounded"
            style={{ border: "1px solid rgba(201,168,76,0.2)" }}
            onClick={(e) => e.stopPropagation()}
            data-testid="img-lightbox"
          />
          <div className="absolute bottom-6 text-center" style={{
            fontFamily: "'Cinzel', serif",
            fontSize: "10px",
            letterSpacing: "3px",
            color: "#8a6f32"
          }}>
            {selectedPhoto + 1} / {GALLERY_PHOTOS.length}
          </div>
        </div>
      )}
    </div>
  );
}

function TributesTab() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const { toast } = useToast();

  const { data: allTributes, isLoading } = useQuery<Tribute[]>({
    queryKey: ["tributes"],
    queryFn: fetchTributes,
  });

  const mutation = useMutation({
    mutationFn: async () => {
      if (name.trim().length < 2) {
        throw new Error("Please enter your full name");
      }
      if (message.trim().length < 5) {
        throw new Error("Message is too short (min 5 characters)");
      }
      if (message.trim().length > 600) {
        throw new Error("Message is too long (max 600 characters)");
      }
      return createTribute({
        name: name.trim(),
        message: message.trim(),
        imageFile,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tributes"] });
      setName("");
      setMessage("");
      setImageFile(null);
      setImagePreview(null);
      toast({ title: "Tribute submitted", description: "Thank you for sharing your tribute." });
    },
    onError: (error: Error) => {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    },
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast({ title: "File too large", description: "Maximum file size is 5MB", variant: "destructive" });
        return;
      }
      setImageFile(file);
      const reader = new FileReader();
      reader.onload = () => setImagePreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  return (
    <div>
      <SectionTitle>Tributes & Condolences</SectionTitle>

      <MemorialCard>
        <p className="mb-8" style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontStyle: "italic",
          fontSize: "18px",
          color: "#7a6e5e",
          textAlign: "center"
        }}>
          Share a photo and your message in memory of Raato Nathaniel Mogajane.
        </p>

        <form
          onSubmit={(e) => { e.preventDefault(); mutation.mutate(); }}
          className="space-y-6"
          data-testid="form-create-tribute"
        >
          <div>
            <label style={{
              fontFamily: "'Cinzel', serif",
              fontSize: "10px",
              letterSpacing: "3px",
              color: "#8a6f32",
              textTransform: "uppercase",
              display: "block",
              marginBottom: "8px"
            }}>Your Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              required
              data-testid="input-tribute-name"
              className="w-full px-4 py-3 rounded transition-colors focus:outline-none"
              style={{
                background: "#0a0a0a",
                border: "1px solid rgba(201,168,76,0.2)",
                color: "#f0e8d8",
                fontFamily: "'Lato', sans-serif",
                fontSize: "15px",
              }}
              onFocus={(e) => e.target.style.borderColor = "#c9a84c"}
              onBlur={(e) => e.target.style.borderColor = "rgba(201,168,76,0.2)"}
            />
          </div>

          <div>
            <label style={{
              fontFamily: "'Cinzel', serif",
              fontSize: "10px",
              letterSpacing: "3px",
              color: "#8a6f32",
              textTransform: "uppercase",
              display: "block",
              marginBottom: "8px"
            }}>Your Message</label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share your tribute, memories, or condolences..."
              required
              rows={5}
              maxLength={600}
              data-testid="input-tribute-message"
              className="w-full px-4 py-3 rounded transition-colors focus:outline-none resize-none"
              style={{
                background: "#0a0a0a",
                border: "1px solid rgba(201,168,76,0.2)",
                color: "#f0e8d8",
                fontFamily: "'Lato', sans-serif",
                fontSize: "15px",
                lineHeight: 1.7,
              }}
              onFocus={(e) => e.target.style.borderColor = "#c9a84c"}
              onBlur={(e) => e.target.style.borderColor = "rgba(201,168,76,0.2)"}
            />
            <div className="text-right mt-1" style={{
              fontFamily: "'Lato', sans-serif",
              fontSize: "12px",
              color: "#7a6e5e"
            }}>{message.length}/600</div>
          </div>

          <div>
            <label style={{
              fontFamily: "'Cinzel', serif",
              fontSize: "10px",
              letterSpacing: "3px",
              color: "#8a6f32",
              textTransform: "uppercase",
              display: "block",
              marginBottom: "8px"
            }}>Upload a Photo (Optional)</label>

            {imagePreview ? (
              <div className="relative mb-4">
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="w-full max-w-sm h-48 object-cover rounded"
                  style={{ border: "1px solid rgba(201,168,76,0.2)" }}
                  data-testid="img-tribute-preview"
                />
                <button
                  type="button"
                  onClick={() => { setImageFile(null); setImagePreview(null); }}
                  className="absolute top-2 right-2 w-8 h-8 rounded-full flex items-center justify-center"
                  style={{ background: "rgba(0,0,0,0.7)", color: "#f0e8d8", border: "1px solid rgba(201,168,76,0.3)" }}
                  data-testid="button-remove-image"
                >
                  &times;
                </button>
              </div>
            ) : (
              <label className="flex flex-col items-center justify-center py-10 rounded cursor-pointer transition-colors"
                style={{
                  border: "1px dashed rgba(201,168,76,0.25)",
                  background: "rgba(201,168,76,0.02)"
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = "rgba(201,168,76,0.05)"}
                onMouseLeave={(e) => e.currentTarget.style.background = "rgba(201,168,76,0.02)"}
                data-testid="label-upload-image"
              >
                <Upload size={32} className="mb-3" style={{ color: "#8a6f32", opacity: 0.5 }} />
                <span style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontStyle: "italic",
                  fontSize: "16px",
                  color: "#7a6e5e"
                }}>Click to upload a photo</span>
                <span style={{ fontSize: "12px", color: "#7a6e5e", marginTop: "4px" }}>JPG, PNG, GIF, WebP (max 5MB)</span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/gif,image/webp"
                  onChange={handleImageChange}
                  className="hidden"
                  data-testid="input-tribute-image"
                />
              </label>
            )}
          </div>

          <div className="flex justify-center pt-4">
            <button
              type="submit"
              disabled={mutation.isPending || !name.trim() || !message.trim()}
              className="flex items-center gap-3 px-8 py-3 transition-all"
              data-testid="button-submit-tribute"
              style={{
                fontFamily: "'Cinzel', serif",
                fontSize: "11px",
                letterSpacing: "3px",
                textTransform: "uppercase",
                border: "1px solid #c9a84c",
                background: "rgba(201,168,76,0.1)",
                color: "#c9a84c",
                borderRadius: "2px",
                cursor: mutation.isPending ? "not-allowed" : "pointer",
                opacity: mutation.isPending || !name.trim() || !message.trim() ? 0.5 : 1,
              }}
            >
              {mutation.isPending ? (
                <Loader2 className="animate-spin" size={16} />
              ) : (
                <Send size={14} />
              )}
              {mutation.isPending ? "Submitting..." : "Submit Tribute"}
            </button>
          </div>
        </form>
      </MemorialCard>

      <div className="mt-12">
        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="animate-spin" size={32} style={{ color: "#c9a84c" }} />
          </div>
        ) : (!allTributes || allTributes.length === 0) ? (
          <div className="text-center py-16" style={{
            border: "1px dashed rgba(201,168,76,0.2)",
            borderRadius: "4px",
            background: "rgba(201,168,76,0.02)"
          }}>
            <div className="text-5xl opacity-30 mb-5" data-testid="text-empty-tributes">&#128140;</div>
            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontStyle: "italic",
              fontSize: "20px",
              color: "#7a6e5e"
            }}>No tributes yet. Be the first to share your memories.</p>
          </div>
        ) : (
          <div className="space-y-6">
            <div style={{
              fontFamily: "'Cinzel', serif",
              fontSize: "11px",
              letterSpacing: "4px",
              color: "#c9a84c",
              textTransform: "uppercase",
              marginBottom: "16px"
            }}>Messages & Memories</div>
            {allTributes.map((tribute) => (
              <MemorialCard key={tribute.id}>
                <div className="flex flex-col md:flex-row gap-6">
                  {tribute.imageUrl && (
                    <div className="flex-shrink-0">
                      <img
                        src={tribute.imageUrl}
                        alt={`Photo shared by ${tribute.name}`}
                        className="w-full md:w-48 h-48 object-cover rounded"
                        style={{ border: "1px solid rgba(201,168,76,0.15)" }}
                        data-testid={`img-tribute-${tribute.id}`}
                      />
                    </div>
                  )}
                  <div className="flex-1">
                    <p style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: "18px",
                      lineHeight: 1.8,
                      color: "#d4c9b5",
                      fontStyle: "italic",
                      marginBottom: "16px"
                    }} data-testid={`text-tribute-message-${tribute.id}`}>
                      &ldquo;{tribute.message}&rdquo;
                    </p>
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <span style={{
                        fontFamily: "'Cinzel', serif",
                        fontSize: "12px",
                        letterSpacing: "2px",
                        color: "#c9a84c"
                      }} data-testid={`text-tribute-name-${tribute.id}`}>
                        &mdash; {tribute.name}
                      </span>
                      <span style={{
                        fontFamily: "'Lato', sans-serif",
                        fontSize: "12px",
                        color: "#7a6e5e"
                      }} data-testid={`text-tribute-date-${tribute.id}`}>
                        {new Date(tribute.createdAt).toLocaleDateString("en-ZA", {
                          day: "numeric",
                          month: "long",
                          year: "numeric"
                        })}
                      </span>
                    </div>
                  </div>
                </div>
              </MemorialCard>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function MemorialPage() {
  const [activeTab, setActiveTab] = useState("memory");

  const renderTab = () => {
    switch (activeTab) {
      case "memory": return <InMemoryTab />;
      case "arrangements": return <ArrangementsTab />;
      case "programme": return <ProgrammeTab />;
      case "hymns": return <HymnsTab />;
      case "obituary": return <ObituaryTab />;
      case "photos": return <PhotosTab />;
      case "tributes": return <TributesTab />;
      default: return <InMemoryTab />;
    }
  };

  return (
    <div className="min-h-screen" style={{ background: "#0a0a0a", color: "#d4c9b5", fontFamily: "'Lato', sans-serif", fontWeight: 300 }}>
      <nav className="fixed top-0 left-0 right-0 z-50" style={{
        background: "rgba(10,10,10,0.97)",
        backdropFilter: "blur(16px)",
        borderBottom: "1px solid rgba(201,168,76,0.25)",
        boxShadow: "0 4px 24px rgba(0,0,0,0.6)"
      }}>
        <div className="md:hidden text-center pt-1" style={{
          fontSize: "10px",
          letterSpacing: "2px",
          color: "#8a6f32",
          fontFamily: "'Cinzel', serif",
          textTransform: "uppercase"
        }}>
          &larr; swipe to see all tabs &rarr;
        </div>
        <div className="flex overflow-x-auto max-w-[1200px] mx-auto scrollbar-hide"
          style={{ scrollSnapType: "x mandatory", WebkitOverflowScrolling: "touch" }}
          data-testid="nav-tabs"
        >
          {TABS.map((tab) => (
            <button
              key={tab.id}
              className="flex-1 min-w-fit whitespace-nowrap text-center transition-all"
              data-testid={`tab-${tab.id}`}
              style={{
                padding: "20px 22px",
                fontFamily: "'Cinzel', serif",
                fontSize: "13px",
                letterSpacing: "1.5px",
                textTransform: "uppercase",
                fontWeight: activeTab === tab.id ? 700 : 400,
                color: activeTab === tab.id ? tab.color : "#9a8e7e",
                cursor: "pointer",
                border: "none",
                borderBottom: activeTab === tab.id ? `3px solid ${tab.color}` : "3px solid transparent",
                background: activeTab === tab.id ? `${tab.color}12` : "transparent",
                scrollSnapAlign: "start",
              }}
              onClick={() => {
                if (tab.id === "thankyou") {
                  window.open("/thankyou.html", "_blank");
                  return;
                }
                setActiveTab(tab.id);
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </nav>

      <div className="animate-section-fade" key={activeTab} style={{ paddingTop: "64px" }}>
        {activeTab === "memory" && <Hero />}
        <div className="max-w-[900px] mx-auto px-6 py-16 md:py-20">
          {renderTab()}
        </div>
      </div>

      <footer className="text-center py-10" style={{
        borderTop: "1px solid rgba(201,168,76,0.1)",
        fontFamily: "'Cormorant Garamond', serif",
        fontStyle: "italic",
        fontSize: "14px",
        color: "#7a6e5e",
        letterSpacing: "1px"
      }}>
        In loving memory of <span style={{ color: "#8a6f32" }}>Raato Nathaniel Mogajane</span>
        <br />4 January 1955 &mdash; 24 February 2026
      </footer>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { scrollbar-width: none; }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes sectionFade {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .animate-fade-in-up {
          animation: fadeInUp 1.2s ease both;
        }

        .animate-section-fade {
          animation: sectionFade 0.5s ease;
        }
      `}</style>
    </div>
  );
}
