import React, { useEffect, useRef, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
//npm run dev
const CHANNEL = "kcp-live";

const ROUNDS = [
  {
    title: "Co na to ludzie?",
    hostText: ' "Dobry wieczór Państwu! Witam w naszym specjalnym wydaniu „Kocham Cię, Polsko!". Dziś zagramy w trzy drużynowe, szybkie i bardzo głośne rundy. Będzie wiedza, skojarzenia, kalambury, litery, piosenki i finał z prezentem. Zasady są proste: odpowiadamy szybko, gramy fair i bawimy się do końca! Zaczynamy od rundy „Co na to ludzie?". Tutaj liczą się odpowiedzi najczęściej wybierane przez ankietowanych. Potem przechodzimy do kolejnych konkurencji, a na końcu czeka nas finał „Urodziny". Przed nami runda statystyczna. Usłyszycie pytanie o zachowania Polaków. Drużyna aktywna podaje procent, a drużyna przeciwna może odpowiedzieć tylko „więcej" albo „mniej". Potem ujawniam prawdziwy wynik. Za trafienie jest pięć punktów." ',
    duration: 0,
    type: "stat",
    items: [
      {
        q: "Ilu Polaków sprząta mieszkanie minimum 2 razy w tygodniu?",
        a: "67,2%",
      },
      {
        q: "Ilu Polaków oczekuje podwyżki w 2026r?",
        a: "53%",
      },
      {
        q: "Ilu Polaków nie zaszczepiło się ani razu w 2025r?",
        a: "77,7%",
      },
      {
        q: "Ile procent Polaków słucha podcastów w podróży samochodem?",
        a: "18%",
      },
      {
        q: "Czy Polak Polakowi ufa? Ile procent ankietowanych zaufałoby drugiemu Polakowi podczas wakacji w innym kraju w różnych kontekstach - od przypadkowego spotkania, poprzez pracownika, po osobę z którą by nawiązał znajomość?",
        a: "84%",
      },
    ],
  },

    {
    title: "Kto da więcej?",
    hostText: ' Teraz muzyczna licytacja. Podam tylko tytuł piosenki. Wy licytujecie, ile wersów umiecie zaśpiewać bez pomyłki. K Wygrywa drużyna, która wylicytuje większą liczbę wersów. Wygrana drużyna musi zaśpiewać zadeklarowaną liczbę wersów. Za każdy poprawny wers zdobywa 1 pkt. Maksymalnie można zdobyć 8 pkt. Jeśli drużyna pomyli tekst, punkty przechodzą do przeciwników.',
    duration: 0,
    type: "lyrics",
    items: [
      { q: "Sen o Warszawie", p: 8 },
      { q: "Kryzysowa narzyczona", p: 8 },
      { q: "Kiedy byłem małym chłopcem", p: 8 },
      { q: "Małomiasteczkowy", p: 8 },
      { q: "Przez Twe oczy zielone", p: 8 },
      { q: "Agnieszka", p: 8 }
    ],
  },

  {
    title: "Kalambury",
    hostText: 'Czas na kalambury! Zawodnik losuje hasło, podchodzi do tablicy i przez 60 sekund rysuje tak, żeby drużyna odgadła. Są dwie rundy: łatwiejsze hasła – rzeczy, przedmioty są za 2 punkty, trudniejsze, czyli powiedzenia za 3 pkt. Nie wolno pisać liter ani cyfr. Jeśli drużyna zgadnie po czasie, punkt się nie liczy.',
    duration: 60,
    type: "charades",
    items: [
      { q: "1.Majtki", p: 2 },
      { q: "2.Okno", p: 2 },
      { q: "3.Sanki", p: 2 },
      { q: "4.Fotel masujący", p: 2 },
      { q: "5.Fajerwerki", p: 2 },
      { q: "6.Zapałki", p: 2 },
      { q: "4.Deptać komuś po piętach", p: 3 },
      { q: "1.Ręka rękę myje", p: 3 },
      { q: "5.Trząść się jak galareta", p: 3 },
      { q: "2.Pilnować jak oka w głowie", p: 3 },
      { q: "6.Mam na Ciebie/Kogoś oko", p: 3 },
      { q: "3.Zejść na złą drogę", p: 3 },
    ],
  },

  {
    title: "Kto jest kim?",
    hostText: 'Teraz runda „Kto jest kim?”. Usłyszycie trzy wskazówki. Możecie zadawać pytania tak albo nie. Jeśli po wskazówkach od razu zgadniecie, macie dwa punkty. Jeśli weźmiecie dodatkową wskazówkę, zostaje jeden punkt. Na odgadnięcie macie 60 sekund, czas rozpoczyna się po przeczytaniu ostatniej wskazówki.',
    duration: 60,
    type: "who",
    items: [
      {
        answer: "1.Robert Lewandowski",
        clues: [
          "Miliony ludzi oglądają tę osobę.",
          "Był długo związany z niemieckim miastem.",
          "Często nosił opaskę.",
          "Ta osoba tańczy także na TikToku.",
        ],
      },
      {
        answer: "2.Mikołaj Kopernik",
        clues: [
          "W życiu wystarczyło tej osobie oko lub proste przyrządy, nie potrzebowała ta osoba specjalistycznych urządzeń.",
          "Ta osoba wydała książkę.",
          "Nazwisko tej osoby widnieje na jednym z Polskich uniwersytetów.",
          "Ta osoba zmieniła sposób myślenia ludzi o świecie.",
        ],
      },
      {
        answer: "3.Fryderyk Chopin",
        clues: [
          "Większość życia osoba ta spędziła poza krajem.",
          "Ta osoba upodobała sobie szczególnie jesen instrument.",
          "Osoba ta nigdy nie miała żony/męża, ani dzieci.",
          "Muzyka tej osoby puszczana jest w pendolino.",
        ],
      },
      {
        answer: "4.Lech Wałęsa",
        clues: [
          "Osoba ta pracowała tam, gdzie używa się kasków i spawarek.",
          "Jest kojarzony z tą osobą pewien gest.",
          "Ta osoba otrzymała pokojową nagrodę Nobla.",
          "W latach 80. stał się twarzą zmian politycznych.",
        ],
      },
      {
        answer: "5.Henryk Sienkiewicz",
        clues: [
          "Osoba to jako pierwsza otrzymała nagrodę Nobla.",
          "Książki tej osoby wielokrotnie ekranizowane.",
          "W wieku 13 lat osoba ta opracowała śmiały plan wyzwolenia Polski, który zakładał - wyjazd wszystkich Polaków do Ameryki, stworzenie tam potężnej armii i powrót do kraju w celu uzyskania niepodległości.",
          "Jedno z dzieł kończy się pożarem wielkiego miasta.",
        ],
      },
      {
        answer: "6.Justyna Kowalczyk",
        clues: [
          "Osoba ta wygrała złoto dla Polski ze złamaną stopą.",
          "Ma tytuł doktora.",
          "Nazwisko tej osoby kojarzone jest z zimą jak i z pocztą.",
          "Aby brać udział w zawodach, osoba ta potrzebowała specjalistyczne akcesoria.",
        ],
      },
    ],
  },
    {
    title: "Literki",
    hostText: 'Każda osoba ma dwie litery, ale do jednego hasła możecie użyć tylko jednej litery od jednego zawodnika. Musicie tak się ustawić, żeby stworzyć słowo. Za każde poprawne hasło można otrzymać 2 punkty, do odgadnięcia jest maksymalnie 10 haseł, a to wszystko w 120 sekund. To runda na spostrzegawczość, komunikację i szybkie decyzje. …. Proszę wybierz 4 osoby które będą brały udział w tej rundzie. Ty … natomiast będziesz czytał pytania',
    duration: 120,
    type: "charades",
    items: [
      { q: "Literki", p: 2 },
    ],
  },
  {
    title: "Skąd to znam",
    hostText: 'Posłuchajcie fragmentu. Najpierw cztery wersy, za dwa punkty. Jeśli nie będziecie pewni, możecie poprosić o kolejne cztery, ale wtedy gracie już tylko o jeden punkt. Szukacie tytułu i autora.',
    duration: 0,
    type: "charades",
    items: [
      { q: "1.Zemsta - Aleksander Fredro", p: 2 },
      { q: "2.Pan Tadeusz - Adam Mickiewicz", p: 2 },
      { q: "3.Mały Książę - Antoine de Saint-Exupéry", p: 2 },
      { q: "4.Dziady cz. II - Adam Mickiewicz", p: 2 },
      { q: "5.Latarnik - Henryk Sienkiewicz", p: 2 },
      { q: "6.Na straganie - Jan Brzechwa", p: 2 },
    ],
  },
  {
    title: "Urodziny",
    hostText: ' Posłuchajcie fragmentu. Najpierw cztery wersy, za dwa punkty. Jeśli nie będziecie pewni, możecie poprosić o kolejne cztery, ale wtedy gracie już tylko o jeden punkt. Szukacie tytułu i autora.',
    duration: 260,
    type: "charades",
    items: [
      { q: "Urodziny", p: 10 },
    ],
  }
];

const TRACKS = [
  { label: "Sen o Warszawie", file: "/music/sen.mp3" },
  { label: "Przez Twe oczy zielone", file: "/music/przez.mp3" },
  { label: "Małomiasteczkowy", file: "/music/malomiasteczkowy.mp3" },
  { label: "Kiedy byłem małym chłopcem", file: "/music/kiedy.mp3" },
  { label: "Agnieszka", file: "/music/agnieszka.mp3" },
  { label: "Kryzysowa narzyczona", file: "/music/kryzysowa.mp3" },
];

const SOUNDS = [
  { label: "Poprawna", file: "/sounds/correct.mp3" },
  { label: "Błąd", file: "/sounds/wrong.mp3" },
  { label: "cała", file: "/sounds/end.mp3" },
  { label: "kocham", file: "/sounds/kocham.mp3" },
  { label: "sto", file: "/sounds/sto.mp3" },
  { label: "urodziny", file: "/sounds/urodziny.mp3" },
];

const INITIAL = {
  scoreA: 0,
  scoreB: 0,
  round: 0,
  item: 0,
  timer: 60,
  running: false,
  reveal: false,
};

function formatTime(sec) {
  const m = Math.floor(sec / 60)
    .toString()
    .padStart(2, "0");

  const s = (sec % 60).toString().padStart(2, "0");

  return `${m}:${s}`;
}

function useSharedState() {
  const [state, setState] = useState(() => {
    const saved = localStorage.getItem(CHANNEL);
    return saved ? JSON.parse(saved) : INITIAL;
  });

  const channelRef = useRef(null);

  useEffect(() => {
    const channel = new BroadcastChannel(CHANNEL);

    channelRef.current = channel;

    channel.onmessage = (e) => {
      setState(e.data);
    };

    return () => channel.close();
  }, []);

  const update = (newState) => {
    setState(newState);

    localStorage.setItem(CHANNEL, JSON.stringify(newState));

    channelRef.current?.postMessage(newState);
  };

  return [state, update];
}

function HostPage() {
  const [state, setState] = useSharedState();

  const round = ROUNDS[state.round];
  const audioRef = useRef(null);

  const fxRef = useRef(null);

  const playSound = (src) => {
  if (!fxRef.current) return;

  fxRef.current.src = src;
  fxRef.current.currentTime = 0;
  fxRef.current.play();
};

  const playMusic = async (src) => {
  if (!audioRef.current) return;

  audioRef.current.src = src;
  await audioRef.current.play();
  };
  const item = round.items[state.item];

  useEffect(() => {
    if (!state.running) return;

    const interval = setInterval(() => {
      setState({
        ...state,
        timer: state.timer > 0 ? state.timer - 1 : 0,
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [state.running, state.timer]);

  const nextQuestion = () => {
    const next = state.item + 1;

    if (next < round.items.length) {
      setState({
        ...state,
        item: next,
        reveal: false,
        timer: round.duration,
        running: false,
      });
    }
  };
  const prevQuestion = () => {
  const prev = state.item - 1;

  if (prev >= 0) {
    setState({
      ...state,
      item: prev,
      reveal: false,
      timer: round.duration,
      running: false,
    });
  }
};

  const nextRound = () => {
    const next = (state.round + 1) % ROUNDS.length;

    setState({
      ...state,
      round: next,
      item: 0,
      reveal: false,
      timer: ROUNDS[next].duration,
      running: false,
    });
  };
  const prevRound = () => {
  const prev =
    state.round - 1 < 0
      ? ROUNDS.length - 1
      : state.round - 1;

  setState({
    ...state,
    round: prev,
    item: 0,
    reveal: false,
    timer: ROUNDS[prev].duration,
    running: false,
  });
};

  const changeRound = (index) => {
    setState({
      ...state,
      round: index,
      item: 0,
      reveal: false,
      timer: ROUNDS[index].duration,
      running: false,
    });
  };

  return (
    <>
  <audio ref={audioRef} />
  <audio ref={fxRef} />
    <div style={hostBackground}>
      <div style={grid}>
        {/* PANEL 1 */}

        <div style={card}>
          <h1 style={title}>Kocham Cię, Polsko!</h1>

          <button
            style={button}
            onClick={() => window.open("/screen", "_blank")}
          >
            Otwórz telebim
          </button>

          <div style={{ marginTop: 30 }}>
            <h2 style={sectionTitle}>Punkty</h2>

            <div style={scoreBox}>
              <div>
                <h3>Drużyna Mai</h3>

                <div style={score}>{state.scoreA}</div>

                <button
                  style={button}
                  onClick={() =>
                    setState({
                      ...state,
                      scoreA: state.scoreA + 1,
                    })
                  }
                >
                  +1
                </button>
                <button
                 style={minusButton}
                 onClick={() =>
                  setState({
                ...state,
                scoreA: Math.max(0, state.scoreA - 1),
              })
            }
>
  -1
</button>
              </div>

              <div>
                <h3>Drużyna Michała</h3>

                <div style={score}>{state.scoreB}</div>

                <button
                  style={button}
                  onClick={() =>
                    setState({
                      ...state,
                      scoreB: state.scoreB + 1,
                    })
                  }
                >
                  +1
                </button>
                <button
  style={minusButton}
  onClick={() =>
    setState({
      ...state,
      scoreB: Math.max(0, state.scoreB - 1),
    })
  }
>
  -1
</button>
              </div>
            </div>
          </div>
        </div>

        {/* PANEL 2 */}

        <div style={card}>
          <select
            value={state.round}
            onChange={(e) =>
              changeRound(Number(e.target.value))
            }
            style={select}
          >
            {ROUNDS.map((r, i) => (
              <option key={r.title} value={i}>
                {r.title}
              </option>
            ))}
          </select>

          <h2 style={roundTitle}>{round.title}</h2>
          <select
  value={state.item}
  onChange={(e) =>
    setState({
      ...state,
      item: Number(e.target.value),
      reveal: false,
    })
  }
  style={select}
>
  {round.items.map((it, i) => (
    <option key={i} value={i}>
      Pytanie {i + 1}
    </option>
  ))}
</select>

          <div style={timer}>
            {formatTime(state.timer)}
          </div>

          <div style={smallButtonsWrap}>
            {[30, 45, 60, 90, 120, 180].map((t) => (
              <button
                key={t}
                style={smallButton}
                onClick={() =>
                  setState({
                    ...state,
                    timer: t,
                    running: false,
                  })
                }
              >
                {t}s
              </button>
            ))}
          </div>

          <div style={buttonsRow}>
            <button
              style={button}
              onClick={() =>
                setState({
                  ...state,
                  running: !state.running,
                })
              }
            >
              {state.running ? "Pauza" : "Start"}
            </button>

            <button
              style={button}
              onClick={() =>
                setState({
                  ...state,
                  timer: round.duration,
                  running: false,
                })
              }
            >
              Reset
            </button>
          </div>

          <button
            style={{ ...button, marginTop: 5 }}
            onClick={() =>
              setState({
                ...state,
                reveal: !state.reveal,
              })
            }
          >
            {state.reveal
              ? "Ukryj odpowiedź"
              : "Pokaż odpowiedź"}
          </button>
          <button
  style={{ ...button, marginTop: 5 }}
  onClick={prevQuestion}
>
  Poprzednie pytanie
</button>
<button
  style={{ ...button, marginTop: 5 }}
  onClick={nextQuestion}
>
  Następne pytanie
</button>
<button
  style={{ ...button, marginTop: 5 }}
  onClick={prevRound}
>
  Poprzednia runda
</button>
<button
  style={{ ...button, marginTop: 5 }}
  onClick={nextRound}
>
  Następna runda
</button>

<div style={{ marginTop: 5 }}>
  <h3>Efekty dźwiękowe</h3>

  <div style={smallButtonsWrap}>
    {SOUNDS.map((s) => (
      <button
        key={s.label}
        style={smallButton}
        onClick={() => playSound(s.file)}
      >
        {s.label}
      </button>
    ))}

    <button
  style={minusButton}
  onClick={() => {
    if (fxRef.current) {
      fxRef.current.pause();
      fxRef.current.currentTime = 0;
    }
  }}
>
  STOP FX
</button>
  </div>
</div>

<div style={{ marginTop: 10 }}>
  <h3>Piosenki</h3>

  <div style={smallButtonsWrap}>
    {TRACKS.map((m) => (
      <button
        key={m.label}
        style={smallButton}
        onClick={() => playMusic(m.file)}
      >
        {m.label}
      </button>
    ))}

    <button
      style={minusButton}
      onClick={() => {
        if (audioRef.current) {
          audioRef.current.pause();
          audioRef.current.currentTime = 0;
        }
      }}
    >
      STOP MUSIC
    </button>
  </div>
</div>
</div>

  {/* PANEL 3 */}

<div
  style={{
    ...card,
    overflowY: "auto",
  }}
>
  <div
    style={{
      background: "rgba(0,0,0,.25)",
      padding: 12,
      borderRadius: 15,
      marginBottom: 20,
      whiteSpace: "pre-wrap",
      fontSize: 14,
      lineHeight: 1.4,
    }}
  >
    {round.hostText}
  </div>

  <h2 style={sectionTitle}>
    Aktualne hasło
  </h2>

          {round.type === "stat" && (
            <>
              <div style={question}>
                {item.q}
              </div>

              <div style={answer}>
  {item.a}
</div>
            </>
          )}

          {round.type === "charades" && (
            <>
              <div style={question}>
                {item.q}
              </div>

              <div style={answer}>
                {item.p} pkt
              </div>
            </>
          )}

          {round.type === "lyrics" &&
  (state.reveal
    ? item.q
    : "KTO DA WIĘCEJ?")}

          {round.type === "who" && (
            <>
              {item.clues.map((c) => (
                <div key={c} style={clue}>
                  {c}
                </div>
              ))}

              {state.reveal && (
                <div style={answer}>
                  {item.answer}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
 
 </> );
}

function ScreenPage() {
  const [state] = useSharedState();

  const round = ROUNDS[state.round];
  const item = round.items[state.item];

  return (
    <div style={screenBackground}>
      {/* GÓRA */}

      <div style={topBar}>
        <div>
          <div style={screenTitle}>
            KOCHAM CIĘ, POLSKO!
          </div>

          <div style={screenCategory}>
            {round.title.toUpperCase()}
          </div>
        </div>

        <div style={screenTimer}>
          {formatTime(state.timer)}
        </div>
      </div>

      {/* ŚRODEK */}

      <div style={screenQuestionWrap}>
        <div style={screenQuestion}>
          {round.type === "stat" &&
            (state.reveal
              ? item.a
              : item.q)}

          {round.type === "charades" &&
  (state.reveal ? item.q : "KALAMBURY")}

          {round.type === "who" &&
            (state.reveal
              ? item.answer
              : "KTO JEST KIM?")}
        </div>
      </div>

      {/* DÓŁ */}

      <div style={teleWrap}>
        <div style={teleScore("#2563eb")}>
          <div>Drużyna Mai </div>
              <div>  </div>
          <div style={telePoints}>
            {state.scoreA}
          </div>
        </div>

        <div style={teleScore("#dc2626")}>
          <div>Drużyna Michała</div>
              <div>  </div>
          <div style={telePoints}>
            {state.scoreB}
          </div>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/screen"
          element={<ScreenPage />}
        />

        <Route
          path="*"
          element={<HostPage />}
        />
      </Routes>
    </BrowserRouter>
  );
}

/* ========================= */
/* STYLE */
/* ========================= */

const hostBackground = {
  minHeight: "100vh",
  padding: 25,
  background:
    "linear-gradient(135deg,#7f1d1d,#b91c1c,#166534)",
  color: "white",
  fontFamily: "Arial",
};

const grid = {
  display: "grid",
  gridTemplateColumns: "260px 320px 1fr",
  gap: 14,
  height: "calc(100vh - 50px)",
};

const card = {
  background: "rgba(255,255,255,.14)",
  backdropFilter: "blur(16px)",
  borderRadius: 30,
  padding: 30,
  border: "1px solid rgba(255,255,255,.18)",
  boxShadow: "0 20px 60px rgba(0,0,0,.25)",
};

const title = {
  fontSize: 32,
  fontWeight: 900,
  lineHeight: 0.9,
};

const sectionTitle = {
  fontSize: 28,
  fontWeight: 900,
};

const roundTitle = {
  fontSize: 42,
  fontWeight: 900,
  marginBottom: 10,
};

const button = {
  border: "none",
  borderRadius: 18,
  padding: "5px 14px",
  background: "white",
  color: "#111827",
  fontWeight: 900,
  fontSize: 15,
  cursor: "pointer",
};

const minusButton = {
  border: "none",
  borderRadius: 18,
  padding: "16px 22px",
  background: "#111827",
  color: "white",
  fontWeight: 900,
  fontSize: 20,
  cursor: "pointer",
};

const smallButton = {
  border: "none",
  borderRadius: 12,
  padding: "7px 8px",
  background: "#fde047",
  color: "#111827",
  fontWeight: 500,
  cursor: "pointer",
};

const buttonsRow = {
  display: "flex",
  gap: 5,
};

const smallButtonsWrap = {
  display: "flex",
  gap: 5,
  flexWrap: "wrap",
  marginBottom: 5,
};

const select = {
  width: "100%",
  padding: 8,
  borderRadius: 18,
  border: "none",
  marginBottom: 20,
  fontSize: 16,
  fontWeight: 900,
};

const scoreBox = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: 20,
};

const score = {
  fontSize: 60,
  fontWeight: 900,
};

const timer = {
  fontSize: 60,
  fontWeight: 900,
  marginBottom: 20,
};

const question = {
  fontSize: 28,
  fontWeight: 900,
  lineHeight: 1.15,
};

const answer = {
  marginTop: 25,
  fontSize: 40,
  fontWeight: 900,
  color: "#fde047",
};

const clue = {
  background: "rgba(255,255,255,.12)",
  padding: 14,
  borderRadius: 14,
  marginBottom: 12,
  fontSize: 20,
};

/* ========================= */
/* TELEBIM */
/* ========================= */

const screenBackground = {
  minHeight: "100vh",
  background:
    "radial-gradient(circle at top,#991b1b,transparent 35%), linear-gradient(180deg,#111827,#000000)",
  color: "white",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-evenly",
  padding: 40,
  fontFamily: "Arial",
};

const topBar = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-start",
};

const screenTitle = {
  fontSize: 46,
  fontWeight: 900,
  lineHeight: 0.95,
};

const screenCategory = {
  marginTop: 10,
  fontSize: 30,
  fontWeight: 900,
  color: "#fde047",
  letterSpacing: 2,
};

const screenTimer = {
  fontSize: 66,
  fontWeight: 900,
};

const screenQuestionWrap = {
  flex: 1,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "20px 80px",
};

const screenQuestion = {
  textAlign: "center",
  fontSize: 54,
  fontWeight: 900,
  lineHeight: 1.08,
  textShadow:
    "0 10px 40px rgba(0,0,0,.45)",
};

const teleWrap = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: 20,
  marginBottom: 160,
};

function teleScore(color) {
  return {
    background: color,
    borderRadius: 30,
    padding: 20,

    height: 100,

    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    alignItems: "center",

    textAlign: "center",

    fontSize: 28,
    fontWeight: 900,

    boxShadow:
      "0 20px 50px rgba(0,0,0,.25)",
  };
}

const telePoints = {
  fontSize: 72,
  fontWeight: 900,
  lineHeight: 1,
};

export default App;