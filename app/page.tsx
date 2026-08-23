'use client';

import { useMemo, useState } from 'react';

type Team = {
  id: string;
  name: string;
  shortName: string;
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
  { id: 'galatasaray', name: 'Galatasaray SK', shortName: 'GS', marketValue: 299.5, squadSize: 33, color: '#f97316', accent: '#991b1b' },
  { id: 'fenerbahce', name: 'Fenerbahçe SK', shortName: 'FB', marketValue: 278.45, squadSize: 44, color: '#facc15', accent: '#1d4ed8' },
  { id: 'besiktas', name: 'Beşiktaş JK', shortName: 'BJK', marketValue: 182.85, squadSize: 35, color: '#111827', accent: '#e5e7eb' },
  { id: 'trabzonspor', name: 'Trabzonspor', shortName: 'TS', marketValue: 153, squadSize: 39, color: '#7f1d1d', accent: '#38bdf8' },
  { id: 'basaksehir', name: 'İstanbul Başakşehir FK', shortName: 'IBFK', marketValue: 71.48, squadSize: 45, color: '#f97316', accent: '#1e40af' },
  { id: 'goztepe', name: 'Göztepe', shortName: 'GÖZ', marketValue: 66.1, squadSize: 28, color: '#ef4444', accent: '#facc15' },
  { id: 'samsunspor', name: 'Samsunspor', shortName: 'SAM', marketValue: 56.75, squadSize: 38, color: '#dc2626', accent: '#ffffff' },
  { id: 'rizespor', name: 'Çaykur Rizespor', shortName: 'RİZ', marketValue: 42.25, squadSize: 30, color: '#16a34a', accent: '#1d4ed8' },
  { id: 'alanyaspor', name: 'Corendon Alanyaspor', shortName: 'ALA', marketValue: 33.28, squadSize: 29, color: '#f97316', accent: '#16a34a' },
  { id: 'konyaspor', name: 'Konyaspor', shortName: 'KON', marketValue: 28.6, squadSize: 25, color: '#15803d', accent: '#ffffff' },
  { id: 'kasimpasa', name: 'Kasımpaşa', shortName: 'KAS', marketValue: 23.3, squadSize: 36, color: '#2563eb', accent: '#ffffff' },
  { id: 'kocaelispor', name: 'Kocaelispor', shortName: 'KOC', marketValue: 19.83, squadSize: 28, color: '#16a34a', accent: '#111827' },
  { id: 'gaziantep', name: 'Gaziantep FK', shortName: 'GFK', marketValue: 17.98, squadSize: 23, color: '#dc2626', accent: '#111827' },
  { id: 'corum', name: 'Çorum FK', shortName: 'ÇOR', marketValue: 16.53, squadSize: 33, color: '#dc2626', accent: '#111827' },
  { id: 'genclerbirligi', name: 'Gençlerbirliği SK', shortName: 'GEN', marketValue: 14, squadSize: 23, color: '#ef4444', accent: '#111827' },
  { id: 'amed', name: 'Amed SK', shortName: 'AMED', marketValue: 10.7, squadSize: 25, color: '#16a34a', accent: '#dc2626' },
  { id: 'erzurumspor', name: 'Erzurumspor FK', shortName: 'ERZ', marketValue: 10.25, squadSize: 24, color: '#2563eb', accent: '#ffffff' },
  { id: 'eyupspor', name: 'Eyüpspor', shortName: 'EYÜ', marketValue: 9.58, squadSize: 23, color: '#7c3aed', accent: '#facc15' },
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
    const key = `${match.week}-${match.home}-${match.away}`;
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
  const [selectedId, setSelectedId] = useState(teams[0].id);
  const [choices, setChoices] = useState<Record<string, Choice>>({});
  const fixtures = useMemo(createFixtures, []);
  const selectedTeam = teams.find((team) => team.id === selectedId)!;
  const selectedFixtures = fixtures.filter((match) => match.home === selectedId || match.away === selectedId);
  const table = useMemo(() => simulate(selectedId, choices), [selectedId, choices]);
  const selectedRow = table.find((row) => row.team.id === selectedId)!;
  const choiceCount = selectedFixtures.filter((match) => choices[fixtureKey(match)]).length;

  function setChoice(match: Fixture, choice: Choice) {
    setChoices((current) => ({ ...current, [fixtureKey(match)]: choice }));
  }

  function resetChoices() {
    setChoices({});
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
        // Fall through to WhatsApp URL when native sharing is cancelled or unavailable.
      }
    }
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  }

  return (
    <main className="min-h-screen bg-[#f5f7fb] text-slate-950">
      <section className="relative overflow-hidden bg-[#0f172a] text-white">
        <div className="absolute inset-0 opacity-25" style={{ background: `linear-gradient(135deg, ${selectedTeam.color}, ${selectedTeam.accent})` }} />
        <div className="relative mx-auto grid min-h-[430px] max-w-7xl gap-8 px-5 py-8 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:py-10">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-sm text-white/85">
              <span className="h-2 w-2 rounded-full bg-emerald-300" />
              2026/27 sezon modu
            </div>
            <div>
              <h1 className="max-w-2xl text-4xl font-black leading-[1.02] sm:text-6xl">
                Süper Lig Simülasyon Oyunu
              </h1>
              <p className="mt-4 max-w-xl text-base leading-7 text-slate-200 sm:text-lg">
                Takımını seç, fikstürde maç maç tahmin gir, kalan ligi güç eğrisiyle oynat ve arkadaşlarına paylaşılabilir bir tablo çıkar.
              </p>
            </div>
            <div className="grid max-w-xl grid-cols-3 gap-3">
              <Metric label="Güç" value={`${powerFor(selectedTeam)}`} />
              <Metric label="Değer" value={`€${selectedTeam.marketValue}M`} />
              <Metric label="Kadro" value={`${selectedTeam.squadSize}`} />
            </div>
          </div>
          <div className="rounded-lg border border-white/15 bg-white/10 p-4 shadow-2xl backdrop-blur">
            <div className="mb-3 flex items-center justify-between gap-3">
              <div>
                <p className="text-sm text-slate-300">Seçili takım</p>
                <h2 className="text-2xl font-bold">{selectedTeam.name}</h2>
              </div>
              <div className="grid h-16 w-16 place-items-center rounded-lg text-xl font-black" style={{ background: selectedTeam.color, color: selectedTeam.accent }}>
                {selectedTeam.shortName}
              </div>
            </div>
            <div className="grid max-h-[260px] grid-cols-2 gap-2 overflow-auto pr-1 sm:grid-cols-3">
              {teams.map((team) => (
                <button
                  key={team.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(team.id);
                    setChoices({});
                  }}
                  className={`team-button ${team.id === selectedId ? 'is-active' : ''}`}
                  aria-pressed={team.id === selectedId}
                >
                  <span className="team-dot" style={{ background: team.color, borderColor: team.accent }} />
                  <span>{team.shortName}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-5 py-6 sm:px-8 lg:grid-cols-[1fr_440px]">
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl font-black">Fikstür Tahmini</h2>
              <p className="mt-1 text-sm text-slate-600">
                Galibiyet 3, beraberlik 1, yenilgi 0 puan. Boş kalan maçları simülasyon tamamlar.
              </p>
            </div>
            <button type="button" className="secondary-button" onClick={resetChoices}>
              Sıfırla
            </button>
          </div>

          <div className="fixture-list">
            {selectedFixtures.map((match) => {
              const isHome = match.home === selectedId;
              const opponent = teams.find((team) => team.id === (isHome ? match.away : match.home))!;
              const chosen = choices[fixtureKey(match)];
              return (
                <article className="fixture-row" key={fixtureKey(match)}>
                  <div className="fixture-meta">
                    <span>{match.week}. Hafta</span>
                    <strong>{isHome ? 'İç saha' : 'Deplasman'} · {opponent.name}</strong>
                  </div>
                  <div className="result-switch" role="group" aria-label={`${opponent.name} sonucu`}>
                    <button type="button" className={chosen === 'win' ? 'picked' : ''} onClick={() => setChoice(match, 'win')}>G</button>
                    <button type="button" className={chosen === 'draw' ? 'picked' : ''} onClick={() => setChoice(match, 'draw')}>B</button>
                    <button type="button" className={chosen === 'loss' ? 'picked' : ''} onClick={() => setChoice(match, 'loss')}>Y</button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <aside className="space-y-5">
          <div className="panel">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-slate-500">Simülasyon sonucu</p>
                <h2 className="mt-1 text-3xl font-black">{selectedRow.rank}. sıra</h2>
              </div>
              <div className="text-right">
                <p className="text-sm text-slate-500">Tahmin girilen</p>
                <p className="text-2xl font-black">{choiceCount}/34</p>
              </div>
            </div>
            <div className="mt-5 grid grid-cols-3 gap-3">
              <Metric label="Puan" value={`${selectedRow.points}`} quiet />
              <Metric label="Averaj" value={`${selectedRow.goalsFor - selectedRow.goalsAgainst}`} quiet />
              <Metric label="Seri" value={`${selectedRow.wins}-${selectedRow.draws}-${selectedRow.losses}`} quiet />
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <button type="button" className="primary-button" onClick={downloadImage}>PNG indir</button>
              <button type="button" className="primary-button alt" onClick={shareWhatsApp}>WhatsApp</button>
            </div>
          </div>

          <div className="panel table-panel" id="league-table">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-xl font-black">Lig Tablosu</h2>
              <span className="text-xs font-semibold text-slate-500">O-G-B-M-P</span>
            </div>
            <div className="table-list">
              {table.map((row) => (
                <div className={`table-row ${row.team.id === selectedId ? 'selected' : ''}`} key={row.team.id}>
                  <span className="rank">{row.rank}</span>
                  <span className="club-mark" style={{ background: row.team.color, borderColor: row.team.accent }} />
                  <span className="club-name">{row.team.name}</span>
                  <span className="record">{row.played}-{row.wins}-{row.draws}-{row.losses}</span>
                  <strong>{row.points}</strong>
                </div>
              ))}
            </div>
          </div>

          <p className="source-note">{sourceNote}</p>
        </aside>
      </section>
    </main>
  );
}

function Metric({ label, value, quiet = false }: { label: string; value: string; quiet?: boolean }) {
  return (
    <div className={quiet ? 'metric quiet' : 'metric'}>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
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
