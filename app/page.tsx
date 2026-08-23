'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Banknote,
  Download,
  HomeIcon,
  MapPin,
  PlaneTakeoff,
  RotateCcw,
  Share2,
  ShieldCheck,
  Trophy,
  UsersRound,
} from 'lucide-react';

type Team = {
  id: string;
  name: string;
  shortName: string;
  city: string;
  stadium: string;
  marketValue: number;
  squadSize: number;
  color: string;
  accent: string;
};

type Fixture = {
  week: number;
  home: string;
  away: string;
};

type Choice = 'win' | 'draw' | 'loss';
type Phase = 'select' | 'fixtures' | 'simulating' | 'table';

type Row = {
  team: Team;
  played: number;
  wins: number;
  draws: number;
  losses: number;
  goalsFor: number;
  goalsAgainst: number;
  points: number;
  power: number;
};

const teams: Team[] = [
  { id: 'galatasaray', name: 'Galatasaray SK', shortName: 'GS', city: 'İstanbul', stadium: 'RAMS Park', marketValue: 299.5, squadSize: 33, color: '#f97316', accent: '#991b1b' },
  { id: 'fenerbahce', name: 'Fenerbahçe SK', shortName: 'FB', city: 'İstanbul', stadium: 'Chobani Stadyumu Fenerbahçe Şükrü Saracoğlu Spor Kompleksi', marketValue: 278.45, squadSize: 44, color: '#facc15', accent: '#1d4ed8' },
  { id: 'besiktas', name: 'Beşiktaş JK', shortName: 'BJK', city: 'İstanbul', stadium: 'Tüpraş Stadyumu', marketValue: 182.85, squadSize: 35, color: '#111827', accent: '#e5e7eb' },
  { id: 'trabzonspor', name: 'Trabzonspor', shortName: 'TS', city: 'Trabzon', stadium: 'Papara Park', marketValue: 153, squadSize: 39, color: '#7f1d1d', accent: '#38bdf8' },
  { id: 'basaksehir', name: 'İstanbul Başakşehir FK', shortName: 'IBFK', city: 'İstanbul', stadium: 'Başakşehir Fatih Terim Stadyumu', marketValue: 71.48, squadSize: 45, color: '#f97316', accent: '#1e40af' },
  { id: 'goztepe', name: 'Göztepe', shortName: 'GÖZ', city: 'İzmir', stadium: 'Gürsel Aksel Stadyumu', marketValue: 66.1, squadSize: 28, color: '#ef4444', accent: '#facc15' },
  { id: 'samsunspor', name: 'Samsunspor', shortName: 'SAM', city: 'Samsun', stadium: 'Samsun Yeni 19 Mayıs Stadyumu', marketValue: 56.75, squadSize: 38, color: '#dc2626', accent: '#ffffff' },
  { id: 'rizespor', name: 'Çaykur Rizespor', shortName: 'RİZ', city: 'Rize', stadium: 'Çaykur Didi Stadyumu', marketValue: 42.25, squadSize: 30, color: '#16a34a', accent: '#1d4ed8' },
  { id: 'alanyaspor', name: 'Corendon Alanyaspor', shortName: 'ALA', city: 'Antalya', stadium: 'GAIN Park Stadyumu', marketValue: 33.28, squadSize: 29, color: '#f97316', accent: '#16a34a' },
  { id: 'konyaspor', name: 'Konyaspor', shortName: 'KON', city: 'Konya', stadium: 'MEDAŞ Konya Büyükşehir Stadyumu', marketValue: 28.6, squadSize: 25, color: '#15803d', accent: '#ffffff' },
  { id: 'kasimpasa', name: 'Kasımpaşa', shortName: 'KAS', city: 'İstanbul', stadium: 'Recep Tayyip Erdoğan Stadyumu', marketValue: 23.3, squadSize: 36, color: '#2563eb', accent: '#ffffff' },
  { id: 'kocaelispor', name: 'Kocaelispor', shortName: 'KOC', city: 'Kocaeli', stadium: 'Kocaeli Stadyumu', marketValue: 19.83, squadSize: 28, color: '#16a34a', accent: '#111827' },
  { id: 'gaziantep', name: 'Gaziantep FK', shortName: 'GFK', city: 'Gaziantep', stadium: 'Gaziantep Stadyumu', marketValue: 17.98, squadSize: 23, color: '#dc2626', accent: '#111827' },
  { id: 'corum', name: 'Çorum FK', shortName: 'ÇOR', city: 'Çorum', stadium: 'Çorum Şehir Stadyumu', marketValue: 16.53, squadSize: 33, color: '#dc2626', accent: '#111827' },
  { id: 'genclerbirligi', name: 'Gençlerbirliği SK', shortName: 'GEN', city: 'Ankara', stadium: 'Eryaman Stadyumu', marketValue: 14, squadSize: 23, color: '#ef4444', accent: '#111827' },
  { id: 'amed', name: 'Amed SK', shortName: 'AMED', city: 'Diyarbakır', stadium: 'Diyarbakır Stadyumu', marketValue: 10.7, squadSize: 25, color: '#16a34a', accent: '#dc2626' },
  { id: 'erzurumspor', name: 'Erzurumspor FK', shortName: 'ERZ', city: 'Erzurum', stadium: 'Erzurum Kazım Karabekir Stadyumu', marketValue: 10.25, squadSize: 24, color: '#2563eb', accent: '#ffffff' },
  { id: 'eyupspor', name: 'Eyüpspor', shortName: 'EYÜ', city: 'İstanbul', stadium: 'Recep Tayyip Erdoğan Stadyumu', marketValue: 9.58, squadSize: 23, color: '#7c3aed', accent: '#facc15' },
];

const weekOnePairs: Array<[string, string]> = [
  ['galatasaray', 'corum'],
  ['konyaspor', 'rizespor'],
  ['gaziantep', 'alanyaspor'],
  ['genclerbirligi', 'fenerbahce'],
  ['kasimpasa', 'trabzonspor'],
  ['besiktas', 'eyupspor'],
  ['amed', 'erzurumspor'],
  ['basaksehir', 'kocaelispor'],
  ['samsunspor', 'goztepe'],
];

const sourceNote = 'Veri tabanı: TFF 2026/27 fikstür başlangıcı ve Transfermarkt 2026/27 kadro değeri/kadro sayısı özetleri, 23.08.2026.';

function createFixtures(): Fixture[] {
  const firstWeekIds = weekOnePairs.flat();
  const list = firstWeekIds.slice();
  const weeks: Fixture[] = weekOnePairs.map(([home, away]) => ({ week: 1, home, away }));
  const fixed = list[0];
  let rotating = list.slice(1);

  for (let round = 1; round < list.length - 1; round += 1) {
    const current = [fixed, ...rotating];
    for (let i = 0; i < list.length / 2; i += 1) {
      const a = current[i];
      const b = current[current.length - 1 - i];
      const flip = round % 2 === 0;
      weeks.push({ week: round + 1, home: flip ? b : a, away: flip ? a : b });
    }
    rotating = [rotating[rotating.length - 1], ...rotating.slice(0, -1)];
  }

  const secondHalf = weeks.map((match) => ({
    week: match.week + 17,
    home: match.away,
    away: match.home,
  }));

  return [...weeks, ...secondHalf].sort((a, b) => a.week - b.week);
}

function powerFor(team: Team) {
  const maxValue = Math.max(...teams.map((item) => item.marketValue));
  const maxSquad = Math.max(...teams.map((item) => item.squadSize));
  const valueScore = team.marketValue / maxValue;
  const depthScore = team.squadSize / maxSquad;
  const balanceScore = Math.min(1, team.marketValue / Math.max(team.squadSize, 1) / 6);
  return Math.round((0.7 * valueScore + 0.2 * depthScore + 0.1 * balanceScore) * 100);
}

function random(seed: string) {
  let value = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    value ^= seed.charCodeAt(i);
    value = Math.imul(value, 16777619);
  }
  return () => {
    value += value << 13;
    value ^= value >>> 7;
    value += value << 3;
    value ^= value >>> 17;
    value += value << 5;
    return (value >>> 0) / 4294967295;
  };
}

function expectedResult(homePower: number, awayPower: number, homeAdvantage = 5) {
  const diff = homePower + homeAdvantage - awayPower;
  const homeWin = 1 / (1 + Math.exp(-diff / 17));
  const awayWin = 1 / (1 + Math.exp(diff / 17));
  const draw = Math.max(0.16, 0.3 - Math.abs(diff) / 260);
  const total = homeWin + awayWin + draw;
  return { homeWin: homeWin / total, draw: draw / total, awayWin: awayWin / total };
}

function scoreFromOutcome(homePower: number, awayPower: number, outcome: 'home' | 'draw' | 'away', roll: number) {
  const quality = Math.max(0, Math.round((homePower + awayPower) / 50));
  if (outcome === 'draw') {
    const goals = roll > 0.82 ? 2 : roll > 0.44 ? 1 : 0;
    return [goals, goals] as const;
  }
  const winnerGoals = 1 + Math.floor(roll * 2.8) + (quality > 2 && roll > 0.72 ? 1 : 0);
  const loserGoals = roll > 0.66 ? 1 : 0;
  return outcome === 'home' ? [winnerGoals, loserGoals] as const : [loserGoals, winnerGoals] as const;
}

function simulate(selectedId: string, choices: Record<string, Choice>) {
  const fixtures = createFixtures();
  const rows = new Map<string, Row>();

  teams.forEach((team) => {
    rows.set(team.id, {
      team,
      played: 0,
      wins: 0,
      draws: 0,
      losses: 0,
      goalsFor: 0,
      goalsAgainst: 0,
      points: 0,
      power: powerFor(team),
    });
  });

  fixtures.forEach((match) => {
    const home = rows.get(match.home)!;
    const away = rows.get(match.away)!;
    const key = fixtureKey(match);
    const seeded = random(`${selectedId}-${key}-${choices[key] ?? 'auto'}`);
    let result: 'home' | 'draw' | 'away';

    if ((match.home === selectedId || match.away === selectedId) && choices[key]) {
      const choice = choices[key];
      if (choice === 'draw') result = 'draw';
      else if ((choice === 'win' && match.home === selectedId) || (choice === 'loss' && match.away === selectedId)) result = 'home';
      else result = 'away';
    } else {
      const odds = expectedResult(home.power, away.power);
      const roll = seeded();
      result = roll < odds.homeWin ? 'home' : roll < odds.homeWin + odds.draw ? 'draw' : 'away';
    }

    const [homeGoals, awayGoals] = scoreFromOutcome(home.power, away.power, result, seeded());
    applyMatch(home, away, homeGoals, awayGoals);
  });

  return [...rows.values()].sort((a, b) => {
    const pointDiff = b.points - a.points;
    if (pointDiff) return pointDiff;
    const gdDiff = b.goalsFor - b.goalsAgainst - (a.goalsFor - a.goalsAgainst);
    if (gdDiff) return gdDiff;
    return b.goalsFor - a.goalsFor;
  }).map((row, index) => ({ ...row, rank: index + 1 }));

  function applyMatch(home: Row, away: Row, homeGoals: number, awayGoals: number) {
    home.played += 1;
    away.played += 1;
    home.goalsFor += homeGoals;
    home.goalsAgainst += awayGoals;
    away.goalsFor += awayGoals;
    away.goalsAgainst += homeGoals;

    if (homeGoals === awayGoals) {
      home.draws += 1;
      away.draws += 1;
      home.points += 1;
      away.points += 1;
      return;
    }

    const winner = homeGoals > awayGoals ? home : away;
    const loser = homeGoals > awayGoals ? away : home;
    winner.wins += 1;
    winner.points += 3;
    loser.losses += 1;
  }
}

export default function Home() {
  const [phase, setPhase] = useState<Phase>('select');
  const [selectedId, setSelectedId] = useState(teams[0].id);
  const [choices, setChoices] = useState<Record<string, Choice>>({});
  const [simWeek, setSimWeek] = useState(1);
  const fixtures = useMemo(createFixtures, []);
  const selectedTeam = teams.find((team) => team.id === selectedId)!;
  const selectedFixtures = fixtures.filter((match) => match.home === selectedId || match.away === selectedId);
  const firstHalf = selectedFixtures.filter((match) => match.week <= 17);
  const secondHalf = selectedFixtures.filter((match) => match.week > 17);
  const table = useMemo(() => simulate(selectedId, choices), [selectedId, choices]);
  const selectedRow = table.find((row) => row.team.id === selectedId)!;
  const choiceCount = selectedFixtures.filter((match) => choices[fixtureKey(match)]).length;
  const simHighlights = useMemo(() => createHighlights(fixtures), [fixtures]);

  useEffect(() => {
    if (phase !== 'simulating') return undefined;

    setSimWeek(1);
    const startedAt = Date.now();
    const interval = window.setInterval(() => {
      const elapsed = Date.now() - startedAt;
      setSimWeek(Math.min(34, Math.max(1, Math.ceil((elapsed / 10000) * 34))));
    }, 180);
    const timeout = window.setTimeout(() => {
      window.clearInterval(interval);
      setSimWeek(34);
      setPhase('table');
    }, 10000);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(timeout);
    };
  }, [phase]);

  function pickTeam(teamId: string) {
    setSelectedId(teamId);
    setChoices({});
    setPhase('fixtures');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function setChoice(match: Fixture, choice: Choice) {
    setChoices((current) => ({ ...current, [fixtureKey(match)]: choice }));
  }

  function resetChoices() {
    setChoices({});
  }

  function startSimulation() {
    setPhase('simulating');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function downloadImage() {
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 1500;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = selectedTeam.color;
    ctx.fillRect(0, 0, canvas.width, 210);
    ctx.fillStyle = selectedTeam.accent;
    ctx.fillRect(0, 180, canvas.width, 30);
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 54px Arial';
    ctx.fillText('Süper Lig 2026/27 Simülasyonu', 64, 86);
    ctx.font = '700 40px Arial';
    ctx.fillText(`${selectedTeam.name}: ${selectedRow.rank}. sıra, ${selectedRow.points} puan`, 64, 150);
    ctx.fillStyle = '#0f172a';
    ctx.font = '700 34px Arial';
    ctx.fillText('Tahmini Puan Tablosu', 64, 275);
    ctx.font = '600 24px Arial';

    table.slice(0, 18).forEach((row, index) => {
      const y = 340 + index * 58;
      ctx.fillStyle = row.team.id === selectedId ? '#dbeafe' : '#ffffff';
      ctx.fillRect(50, y - 35, 1100, 48);
      ctx.fillStyle = '#0f172a';
      ctx.fillText(`${row.rank.toString().padStart(2, '0')}. ${row.team.name}`, 78, y);
      ctx.fillText(`${row.points} P`, 780, y);
      ctx.fillText(`${row.wins}-${row.draws}-${row.losses}`, 900, y);
      ctx.fillText(`${row.goalsFor - row.goalsAgainst > 0 ? '+' : ''}${row.goalsFor - row.goalsAgainst}`, 1060, y);
    });

    ctx.fillStyle = '#475569';
    ctx.font = '20px Arial';
    wrapText(ctx, sourceNote, 64, 1430, 1060, 26);

    const link = document.createElement('a');
    link.download = `super-lig-${selectedTeam.shortName.toLowerCase()}-simulasyon.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  }

  async function shareWhatsApp() {
    const text = `Benim Süper Lig 2026/27 tahminim: ${selectedTeam.name} ${selectedRow.rank}. sırada, ${selectedRow.points} puan. İlk 3: ${table.slice(0, 3).map((row) => `${row.rank}. ${row.team.shortName}`).join(', ')}.`;
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Süper Lig Simülasyonu', text });
        return;
      } catch {
        // WhatsApp URL is used when native sharing is cancelled or unavailable.
      }
    }
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  }

  return (
    <main className="min-h-screen bg-[#f4f6fb] text-slate-950">
      <header className="app-header">
        <div>
          <p className="eyebrow">Süper Lig 2026/27</p>
          <h1>Simülasyon Oyunu</h1>
        </div>
        <div className="stepper" aria-label="Oyun adımları">
          <span className={phase === 'select' ? 'active' : ''}>Takım</span>
          <span className={phase === 'fixtures' ? 'active' : ''}>Fikstür</span>
          <span className={phase === 'simulating' ? 'active' : ''}>Simülasyon</span>
          <span className={phase === 'table' ? 'active' : ''}>Tablo</span>
        </div>
      </header>

      {phase === 'select' && (
        <section className="screen selection-screen">
          <div className="screen-title">
            <div>
              <p className="eyebrow">1. adım</p>
              <h2>Takımını Seç</h2>
            </div>
            <p>18 takım, 3 sütun ve 6 satır. Karttan bir takım seçince fikstür tahminine geçilir.</p>
          </div>

          <div className="team-card-grid">
            {teams.map((team) => (
              <button key={team.id} type="button" className="club-card" onClick={() => pickTeam(team.id)}>
                <div className="club-card-top">
                  <span className="color-pair" aria-hidden="true">
                    <span style={{ background: team.color }} />
                    <span style={{ background: team.accent }} />
                  </span>
                  <strong>{team.name}</strong>
                </div>
                <div className="club-place">
                  <MapPin size={16} aria-hidden="true" />
                  <span>{team.city}</span>
                </div>
                <div className="stadium-line">
                  <ShieldCheck size={16} aria-hidden="true" />
                  <span>{team.stadium}</span>
                </div>
                <div className="club-stats">
                  <span>
                    <Banknote size={17} aria-hidden="true" />
                    €{team.marketValue}M
                  </span>
                  <span>
                    <UsersRound size={17} aria-hidden="true" />
                    {team.squadSize} oyuncu
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {phase === 'fixtures' && (
        <section className="screen fixture-screen">
          <div className="screen-title">
            <div>
              <button type="button" className="text-button" onClick={() => setPhase('select')}>
                <ArrowLeft size={17} aria-hidden="true" />
                Takım seçimine dön
              </button>
              <h2>{selectedTeam.name} Fikstürü</h2>
            </div>
            <div className="selected-chip">
              <span className="color-pair small" aria-hidden="true">
                <span style={{ background: selectedTeam.color }} />
                <span style={{ background: selectedTeam.accent }} />
              </span>
              {choiceCount}/34 tahmin
            </div>
          </div>

          <div className="fixture-layout">
            <FixtureHalf title="İlk Yarı" matches={firstHalf} selectedId={selectedId} choices={choices} onPick={setChoice} />
            <FixtureHalf title="İkinci Yarı" matches={secondHalf} selectedId={selectedId} choices={choices} onPick={setChoice} />
          </div>

          <div className="fixture-actions">
            <button type="button" className="secondary-button" onClick={resetChoices}>
              <RotateCcw size={18} aria-hidden="true" />
              Tahminleri sıfırla
            </button>
            <button type="button" className="primary-button wide" onClick={startSimulation}>
              Tahminleri kaydet ve simülasyonu başlat
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
        </section>
      )}

      {phase === 'simulating' && (
        <section className="screen simulation-screen">
          <div className="simulation-card">
            <p className="eyebrow">Simülasyon çalışıyor</p>
            <h2>34 hafta oynanıyor</h2>
            <div className="week-progress">
              <div className="week-progress-bar" style={{ width: `${(simWeek / 34) * 100}%` }} />
            </div>
            <div className="week-counter">
              <span>{simWeek}. hafta</span>
              <strong>{selectedTeam.name}</strong>
            </div>
            <div className="live-feed" aria-live="polite">
              {simHighlights.slice(Math.max(0, simWeek - 5), simWeek).map((item) => (
                <div className="feed-row" key={item.week}>
                  <span>{item.week}. Hafta</span>
                  <strong>{item.text}</strong>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {phase === 'table' && (
        <section className="screen table-screen">
          <div className="screen-title">
            <div>
              <p className="eyebrow">Final tablo</p>
              <h2>{selectedTeam.name}: {selectedRow.rank}. sıra, {selectedRow.points} puan</h2>
            </div>
            <div className="table-actions">
              <button type="button" className="secondary-button" onClick={() => setPhase('fixtures')}>
                <ArrowLeft size={18} aria-hidden="true" />
                Tahminlere dön
              </button>
              <button type="button" className="primary-button" onClick={downloadImage}>
                <Download size={18} aria-hidden="true" />
                PNG indir
              </button>
              <button type="button" className="primary-button green" onClick={shareWhatsApp}>
                <Share2 size={18} aria-hidden="true" />
                WhatsApp
              </button>
            </div>
          </div>

          <div className="league-table">
            <div className="league-head">
              <span>#</span>
              <span>Takım</span>
              <span>O</span>
              <span>G</span>
              <span>B</span>
              <span>M</span>
              <span>Av</span>
              <span>P</span>
            </div>
            {table.map((row) => (
              <div className={`league-row ${row.team.id === selectedId ? 'selected' : ''}`} key={row.team.id}>
                <span className="rank">{row.rank}</span>
                <span className="league-club">
                  <span className="club-mark" style={{ background: row.team.color, borderColor: row.team.accent }} />
                  {row.team.name}
                </span>
                <span>{row.played}</span>
                <span>{row.wins}</span>
                <span>{row.draws}</span>
                <span>{row.losses}</span>
                <span>{row.goalsFor - row.goalsAgainst}</span>
                <strong>{row.points}</strong>
              </div>
            ))}
          </div>
          <p className="source-note">{sourceNote}</p>
        </section>
      )}
    </main>
  );
}

function FixtureHalf({
  title,
  matches,
  selectedId,
  choices,
  onPick,
}: {
  title: string;
  matches: Fixture[];
  selectedId: string;
  choices: Record<string, Choice>;
  onPick: (match: Fixture, choice: Choice) => void;
}) {
  return (
    <section className="fixture-half">
      <h3>{title}</h3>
      <div className="fixture-list">
        {matches.map((match) => {
          const isHome = match.home === selectedId;
          const opponent = teams.find((team) => team.id === (isHome ? match.away : match.home))!;
          const chosen = choices[fixtureKey(match)];
          const VenueIcon = isHome ? HomeIcon : PlaneTakeoff;

          return (
            <article className="fixture-row" key={fixtureKey(match)}>
              <div className="fixture-meta">
                <span>{match.week}. Hafta</span>
                <strong>
                  <VenueIcon size={18} aria-hidden="true" />
                  {opponent.name}
                </strong>
              </div>
              <div className="result-switch" role="group" aria-label={`${opponent.name} sonucu`}>
                <ResultButton active={chosen === 'win'} label="Galibiyet" points="3 Puan" onClick={() => onPick(match, 'win')} />
                <ResultButton active={chosen === 'draw'} label="Beraberlik" points="1 Puan" onClick={() => onPick(match, 'draw')} />
                <ResultButton active={chosen === 'loss'} label="Mağlubiyet" points="0 Puan" onClick={() => onPick(match, 'loss')} />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function ResultButton({ active, label, points, onClick }: { active: boolean; label: string; points: string; onClick: () => void }) {
  return (
    <button type="button" className={active ? 'picked' : ''} onClick={onClick}>
      <span>{label}</span>
      <small>{points}</small>
    </button>
  );
}

function createHighlights(fixtures: Fixture[]) {
  return Array.from({ length: 34 }, (_, index) => {
    const week = index + 1;
    const matches = fixtures.filter((match) => match.week === week);
    const match = matches[index % Math.max(matches.length, 1)];
    const home = teams.find((team) => team.id === match.home)!;
    const away = teams.find((team) => team.id === match.away)!;
    return {
      week,
      text: `${home.shortName} - ${away.shortName} maçı tamamlandı, tablo yeniden hesaplanıyor`,
    };
  });
}

function fixtureKey(match: Fixture) {
  return `${match.week}-${match.home}-${match.away}`;
}

function wrapText(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, maxWidth: number, lineHeight: number) {
  const words = text.split(' ');
  let line = '';
  words.forEach((word) => {
    const testLine = `${line}${word} `;
    if (ctx.measureText(testLine).width > maxWidth && line) {
      ctx.fillText(line, x, y);
      line = `${word} `;
      y += lineHeight;
    } else {
      line = testLine;
    }
  });
  ctx.fillText(line, x, y);
}
