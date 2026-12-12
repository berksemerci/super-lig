'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Banknote,
  CalendarDays,
  CircleHelp,
  Download,
  HomeIcon,
  MapPin,
  Medal,
  Moon,
  PlaneTakeoff,
  RotateCcw,
  Share2,
  ShieldAlert,
  Shuffle,
  Sparkles,
  Sun,
  Table2,
  Trophy,
  UsersRound,
} from 'lucide-react';

type Team = {
  id: string;
  name: string;
  shortName: string;
  city: string;
  founded: number;
  leagueSince: number;
  lastChampionship: string | null;
  championships: number;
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
type ResultView = 'table' | 'fixtures';
type Theme = 'light' | 'dark';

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

type MatchResult = Fixture & {
  homeGoals: number;
  awayGoals: number;
  upset: boolean;
};

const teams: Team[] = [
  { id: 'galatasaray', name: 'Galatasaray SK', shortName: 'GS', city: 'İstanbul', founded: 1905, leagueSince: 1959, lastChampionship: '2025/26', championships: 26, marketValue: 344.75, squadSize: 31, color: '#f97316', accent: '#991b1b' },
  { id: 'fenerbahce', name: 'Fenerbahçe SK', shortName: 'FB', city: 'İstanbul', founded: 1907, leagueSince: 1959, lastChampionship: '2013/14', championships: 19, marketValue: 306.7, squadSize: 36, color: '#facc15', accent: '#1d4ed8' },
  { id: 'besiktas', name: 'Beşiktaş JK', shortName: 'BJK', city: 'İstanbul', founded: 1903, leagueSince: 1959, lastChampionship: '2020/21', championships: 16, marketValue: 237, squadSize: 38, color: '#111827', accent: '#e5e7eb' },
  { id: 'trabzonspor', name: 'Trabzonspor', shortName: 'TS', city: 'Trabzon', founded: 1967, leagueSince: 1974, lastChampionship: '2021/22', championships: 7, marketValue: 155.9, squadSize: 31, color: '#7f1d1d', accent: '#38bdf8' },
  { id: 'basaksehir', name: 'İstanbul Başakşehir FK', shortName: 'IBFK', city: 'İstanbul', founded: 2014, leagueSince: 2014, lastChampionship: '2019/20', championships: 1, marketValue: 77.13, squadSize: 34, color: '#f97316', accent: '#1e40af' },
  { id: 'goztepe', name: 'Göztepe', shortName: 'GÖZ', city: 'İzmir', founded: 1925, leagueSince: 2024, lastChampionship: null, championships: 0, marketValue: 69.1, squadSize: 28, color: '#ef4444', accent: '#facc15' },
  { id: 'samsunspor', name: 'Samsunspor', shortName: 'SAM', city: 'Samsun', founded: 1965, leagueSince: 2023, lastChampionship: null, championships: 0, marketValue: 47.15, squadSize: 37, color: '#dc2626', accent: '#ffffff' },
  { id: 'rizespor', name: 'Çaykur Rizespor', shortName: 'RİZ', city: 'Rize', founded: 1953, leagueSince: 2023, lastChampionship: null, championships: 0, marketValue: 43.75, squadSize: 29, color: '#16a34a', accent: '#1d4ed8' },
  { id: 'alanyaspor', name: 'Corendon Alanyaspor', shortName: 'ALA', city: 'Antalya', founded: 1948, leagueSince: 2016, lastChampionship: null, championships: 0, marketValue: 36.58, squadSize: 30, color: '#f97316', accent: '#16a34a' },
  { id: 'konyaspor', name: 'Konyaspor', shortName: 'KON', city: 'Konya', founded: 1922, leagueSince: 2013, lastChampionship: null, championships: 0, marketValue: 32.98, squadSize: 34, color: '#15803d', accent: '#ffffff' },
  { id: 'kasimpasa', name: 'Kasımpaşa', shortName: 'KAS', city: 'İstanbul', founded: 1921, leagueSince: 2012, lastChampionship: null, championships: 0, marketValue: 29.35, squadSize: 33, color: '#2563eb', accent: '#ffffff' },
  { id: 'kocaelispor', name: 'Kocaelispor', shortName: 'KOC', city: 'Kocaeli', founded: 1966, leagueSince: 2025, lastChampionship: null, championships: 0, marketValue: 23.15, squadSize: 28, color: '#16a34a', accent: '#111827' },
  { id: 'gaziantep', name: 'Gaziantep FK', shortName: 'GFK', city: 'Gaziantep', founded: 1988, leagueSince: 2019, lastChampionship: null, championships: 0, marketValue: 27.5, squadSize: 31, color: '#dc2626', accent: '#111827' },
  { id: 'corum', name: 'Çorum FK', shortName: 'ÇOR', city: 'Çorum', founded: 1997, leagueSince: 2026, lastChampionship: null, championships: 0, marketValue: 46.88, squadSize: 29, color: '#dc2626', accent: '#111827' },
  { id: 'genclerbirligi', name: 'Gençlerbirliği SK', shortName: 'GEN', city: 'Ankara', founded: 1923, leagueSince: 2025, lastChampionship: null, championships: 0, marketValue: 23.55, squadSize: 31, color: '#ef4444', accent: '#111827' },
  { id: 'amed', name: 'Amed SK', shortName: 'AMED', city: 'Diyarbakır', founded: 1989, leagueSince: 2026, lastChampionship: null, championships: 0, marketValue: 27.28, squadSize: 28, color: '#16a34a', accent: '#dc2626' },
  { id: 'erzurumspor', name: 'Erzurumspor FK', shortName: 'ERZ', city: 'Erzurum', founded: 2015, leagueSince: 2026, lastChampionship: null, championships: 0, marketValue: 24.38, squadSize: 32, color: '#2563eb', accent: '#ffffff' },
  { id: 'eyupspor', name: 'Eyüpspor', shortName: 'EYÜ', city: 'İstanbul', founded: 1919, leagueSince: 2024, lastChampionship: null, championships: 0, marketValue: 13.2, squadSize: 29, color: '#7c3aed', accent: '#facc15' },
];

const firstHalfFixtures: Fixture[] = [
  { week: 1, home: 'galatasaray', away: 'corum' },
  { week: 1, home: 'gaziantep', away: 'alanyaspor' },
  { week: 1, home: 'genclerbirligi', away: 'fenerbahce' },
  { week: 1, home: 'kasimpasa', away: 'trabzonspor' },
  { week: 1, home: 'konyaspor', away: 'rizespor' },
  { week: 1, home: 'besiktas', away: 'eyupspor' },
  { week: 1, home: 'basaksehir', away: 'kocaelispor' },
  { week: 1, home: 'amed', away: 'erzurumspor' },
  { week: 1, home: 'samsunspor', away: 'goztepe' },
  { week: 2, home: 'erzurumspor', away: 'galatasaray' },
  { week: 2, home: 'corum', away: 'kasimpasa' },
  { week: 2, home: 'rizespor', away: 'samsunspor' },
  { week: 2, home: 'fenerbahce', away: 'konyaspor' },
  { week: 2, home: 'alanyaspor', away: 'besiktas' },
  { week: 2, home: 'goztepe', away: 'genclerbirligi' },
  { week: 2, home: 'trabzonspor', away: 'basaksehir' },
  { week: 2, home: 'eyupspor', away: 'gaziantep' },
  { week: 2, home: 'kocaelispor', away: 'amed' },
  { week: 3, home: 'genclerbirligi', away: 'erzurumspor' },
  { week: 3, home: 'galatasaray', away: 'goztepe' },
  { week: 3, home: 'gaziantep', away: 'rizespor' },
  { week: 3, home: 'konyaspor', away: 'kocaelispor' },
  { week: 3, home: 'basaksehir', away: 'kasimpasa' },
  { week: 3, home: 'eyupspor', away: 'alanyaspor' },
  { week: 3, home: 'samsunspor', away: 'fenerbahce' },
  { week: 3, home: 'amed', away: 'trabzonspor' },
  { week: 3, home: 'besiktas', away: 'corum' },
  { week: 4, home: 'rizespor', away: 'alanyaspor' },
  { week: 4, home: 'kocaelispor', away: 'samsunspor' },
  { week: 4, home: 'fenerbahce', away: 'besiktas' },
  { week: 4, home: 'kasimpasa', away: 'amed' },
  { week: 4, home: 'goztepe', away: 'gaziantep' },
  { week: 4, home: 'corum', away: 'eyupspor' },
  { week: 4, home: 'erzurumspor', away: 'konyaspor' },
  { week: 4, home: 'basaksehir', away: 'galatasaray' },
  { week: 4, home: 'trabzonspor', away: 'genclerbirligi' },
  { week: 5, home: 'alanyaspor', away: 'goztepe' },
  { week: 5, home: 'eyupspor', away: 'rizespor' },
  { week: 5, home: 'amed', away: 'basaksehir' },
  { week: 5, home: 'gaziantep', away: 'fenerbahce' },
  { week: 5, home: 'konyaspor', away: 'trabzonspor' },
  { week: 5, home: 'genclerbirligi', away: 'kasimpasa' },
  { week: 5, home: 'samsunspor', away: 'corum' },
  { week: 5, home: 'galatasaray', away: 'kocaelispor' },
  { week: 5, home: 'besiktas', away: 'erzurumspor' },
  { week: 6, home: 'corum', away: 'alanyaspor' },
  { week: 6, home: 'erzurumspor', away: 'samsunspor' },
  { week: 6, home: 'kasimpasa', away: 'konyaspor' },
  { week: 6, home: 'amed', away: 'besiktas' },
  { week: 6, home: 'goztepe', away: 'rizespor' },
  { week: 6, home: 'kocaelispor', away: 'gaziantep' },
  { week: 6, home: 'trabzonspor', away: 'galatasaray' },
  { week: 6, home: 'fenerbahce', away: 'eyupspor' },
  { week: 6, home: 'basaksehir', away: 'genclerbirligi' },
  { week: 7, home: 'konyaspor', away: 'basaksehir' },
  { week: 7, home: 'eyupspor', away: 'goztepe' },
  { week: 7, home: 'genclerbirligi', away: 'amed' },
  { week: 7, home: 'rizespor', away: 'fenerbahce' },
  { week: 7, home: 'samsunspor', away: 'trabzonspor' },
  { week: 7, home: 'besiktas', away: 'kocaelispor' },
  { week: 7, home: 'galatasaray', away: 'kasimpasa' },
  { week: 7, home: 'gaziantep', away: 'corum' },
  { week: 7, home: 'alanyaspor', away: 'erzurumspor' },
  { week: 8, home: 'trabzonspor', away: 'besiktas' },
  { week: 8, home: 'fenerbahce', away: 'alanyaspor' },
  { week: 8, home: 'kasimpasa', away: 'samsunspor' },
  { week: 8, home: 'kocaelispor', away: 'goztepe' },
  { week: 8, home: 'basaksehir', away: 'gaziantep' },
  { week: 8, home: 'erzurumspor', away: 'eyupspor' },
  { week: 8, home: 'corum', away: 'rizespor' },
  { week: 8, home: 'genclerbirligi', away: 'galatasaray' },
  { week: 8, home: 'amed', away: 'konyaspor' },
  { week: 9, home: 'konyaspor', away: 'genclerbirligi' },
  { week: 9, home: 'besiktas', away: 'basaksehir' },
  { week: 9, home: 'samsunspor', away: 'amed' },
  { week: 9, home: 'rizespor', away: 'trabzonspor' },
  { week: 9, home: 'galatasaray', away: 'fenerbahce' },
  { week: 9, home: 'alanyaspor', away: 'kocaelispor' },
  { week: 9, home: 'eyupspor', away: 'kasimpasa' },
  { week: 9, home: 'goztepe', away: 'corum' },
  { week: 9, home: 'gaziantep', away: 'erzurumspor' },
  { week: 10, home: 'erzurumspor', away: 'corum' },
  { week: 10, home: 'kasimpasa', away: 'besiktas' },
  { week: 10, home: 'genclerbirligi', away: 'alanyaspor' },
  { week: 10, home: 'basaksehir', away: 'samsunspor' },
  { week: 10, home: 'fenerbahce', away: 'goztepe' },
  { week: 10, home: 'trabzonspor', away: 'gaziantep' },
  { week: 10, home: 'amed', away: 'eyupspor' },
  { week: 10, home: 'kocaelispor', away: 'rizespor' },
  { week: 10, home: 'konyaspor', away: 'galatasaray' },
  { week: 11, home: 'besiktas', away: 'genclerbirligi' },
  { week: 11, home: 'goztepe', away: 'basaksehir' },
  { week: 11, home: 'galatasaray', away: 'amed' },
  { week: 11, home: 'samsunspor', away: 'konyaspor' },
  { week: 11, home: 'corum', away: 'fenerbahce' },
  { week: 11, home: 'alanyaspor', away: 'trabzonspor' },
  { week: 11, home: 'gaziantep', away: 'kasimpasa' },
  { week: 11, home: 'eyupspor', away: 'kocaelispor' },
  { week: 11, home: 'rizespor', away: 'erzurumspor' },
  { week: 12, home: 'erzurumspor', away: 'goztepe' },
  { week: 12, home: 'kasimpasa', away: 'alanyaspor' },
  { week: 12, home: 'basaksehir', away: 'corum' },
  { week: 12, home: 'kocaelispor', away: 'fenerbahce' },
  { week: 12, home: 'konyaspor', away: 'besiktas' },
  { week: 12, home: 'galatasaray', away: 'samsunspor' },
  { week: 12, home: 'amed', away: 'rizespor' },
  { week: 12, home: 'genclerbirligi', away: 'gaziantep' },
  { week: 12, home: 'trabzonspor', away: 'eyupspor' },
  { week: 13, home: 'samsunspor', away: 'genclerbirligi' },
  { week: 13, home: 'besiktas', away: 'galatasaray' },
  { week: 13, home: 'alanyaspor', away: 'konyaspor' },
  { week: 13, home: 'eyupspor', away: 'basaksehir' },
  { week: 13, home: 'gaziantep', away: 'amed' },
  { week: 13, home: 'goztepe', away: 'trabzonspor' },
  { week: 13, home: 'rizespor', away: 'kasimpasa' },
  { week: 13, home: 'corum', away: 'kocaelispor' },
  { week: 13, home: 'fenerbahce', away: 'erzurumspor' },
  { week: 14, home: 'amed', away: 'alanyaspor' },
  { week: 14, home: 'erzurumspor', away: 'kocaelispor' },
  { week: 14, home: 'trabzonspor', away: 'corum' },
  { week: 14, home: 'besiktas', away: 'samsunspor' },
  { week: 14, home: 'basaksehir', away: 'fenerbahce' },
  { week: 14, home: 'konyaspor', away: 'gaziantep' },
  { week: 14, home: 'kasimpasa', away: 'goztepe' },
  { week: 14, home: 'galatasaray', away: 'rizespor' },
  { week: 14, home: 'genclerbirligi', away: 'eyupspor' },
  { week: 15, home: 'goztepe', away: 'konyaspor' },
  { week: 15, home: 'eyupspor', away: 'galatasaray' },
  { week: 15, home: 'kocaelispor', away: 'genclerbirligi' },
  { week: 15, home: 'corum', away: 'amed' },
  { week: 15, home: 'rizespor', away: 'basaksehir' },
  { week: 15, home: 'gaziantep', away: 'besiktas' },
  { week: 15, home: 'alanyaspor', away: 'samsunspor' },
  { week: 15, home: 'fenerbahce', away: 'trabzonspor' },
  { week: 15, home: 'erzurumspor', away: 'kasimpasa' },
  { week: 16, home: 'galatasaray', away: 'alanyaspor' },
  { week: 16, home: 'trabzonspor', away: 'kocaelispor' },
  { week: 16, home: 'genclerbirligi', away: 'corum' },
  { week: 16, home: 'kasimpasa', away: 'fenerbahce' },
  { week: 16, home: 'samsunspor', away: 'gaziantep' },
  { week: 16, home: 'amed', away: 'goztepe' },
  { week: 16, home: 'konyaspor', away: 'eyupspor' },
  { week: 16, home: 'besiktas', away: 'rizespor' },
  { week: 16, home: 'basaksehir', away: 'erzurumspor' },
  { week: 17, home: 'rizespor', away: 'genclerbirligi' },
  { week: 17, home: 'gaziantep', away: 'galatasaray' },
  { week: 17, home: 'corum', away: 'konyaspor' },
  { week: 17, home: 'fenerbahce', away: 'amed' },
  { week: 17, home: 'alanyaspor', away: 'basaksehir' },
  { week: 17, home: 'goztepe', away: 'besiktas' },
  { week: 17, home: 'erzurumspor', away: 'trabzonspor' },
  { week: 17, home: 'eyupspor', away: 'samsunspor' },
  { week: 17, home: 'kocaelispor', away: 'kasimpasa' },
];

const footerNotice = 'Veriler TFF 2026/27 sezonuna ait fikstür ve kamuya açık kulüp bilgilerinden yararlanılarak hazırlanmıştır. Bu çalışma reklam veya kar amacı taşımaz; yalnızca eğlence amaçlı kişisel tahmin simülasyonu olarak tasarlanmıştır ve resmi sonuç, bahis, yatırım veya hukuki bağlayıcılık oluşturmaz.';

function createFixtures(): Fixture[] {
  const secondHalf = firstHalfFixtures.map((match) => ({
    week: match.week + 17,
    home: match.away,
    away: match.home,
  }));

  return [...firstHalfFixtures, ...secondHalf].sort((a, b) => a.week - b.week);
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

function expectedResult(homePower: number, awayPower: number, homeAdvantage = 4) {
  const diff = homePower + homeAdvantage - awayPower;
  const homeWin = 1 / (1 + Math.exp(-diff / 13));
  const awayWin = 1 / (1 + Math.exp(diff / 13));
  const draw = Math.max(0.13, 0.27 - Math.abs(diff) / 220);
  const total = homeWin + awayWin + draw;
  return { homeWin: homeWin / total, draw: draw / total, awayWin: awayWin / total };
}

function scoreFromOutcome(homePower: number, awayPower: number, outcome: 'home' | 'draw' | 'away', roll: number, extraRoll: number) {
  const quality = Math.max(0, Math.round((homePower + awayPower) / 50));
  if (outcome === 'draw') {
    const goals = roll > 0.9 ? 3 : roll > 0.67 ? 2 : roll > 0.26 ? 1 : 0;
    return [goals, goals] as const;
  }
  const loserGoals = extraRoll > 0.86 ? 2 : extraRoll > 0.48 ? 1 : 0;
  const baseWinnerGoals = 1 + Math.floor(roll * 3.6) + (quality > 2 && extraRoll > 0.72 ? 1 : 0);
  const winnerGoals = Math.max(baseWinnerGoals, loserGoals + 1);
  return outcome === 'home' ? [winnerGoals, loserGoals] as const : [loserGoals, winnerGoals] as const;
}

function simulate(selectedId: string, choices: Record<string, Choice>, seasonSeed: number) {
  const fixtures = createFixtures();
  const rows = new Map<string, Row>();
  const results: MatchResult[] = [];
  const seasonForm = new Map(
    teams.map((team) => {
      const formRoll = random(`${seasonSeed}-${selectedId}-${team.id}-season-form`)();
      return [team.id, (formRoll - 0.5) * 30];
    }),
  );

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
    const seeded = random(`${seasonSeed}-${selectedId}-${key}-${choices[key] ?? 'auto'}`);
    const homeEffective = home.power + (seasonForm.get(match.home) ?? 0) + (seeded() - 0.5) * 34;
    const awayEffective = away.power + (seasonForm.get(match.away) ?? 0) + (seeded() - 0.5) * 34;
    let result: 'home' | 'draw' | 'away';
    let upset = false;

    if ((match.home === selectedId || match.away === selectedId) && choices[key]) {
      const choice = choices[key];
      if (choice === 'draw') result = 'draw';
      else if ((choice === 'win' && match.home === selectedId) || (choice === 'loss' && match.away === selectedId)) result = 'home';
      else result = 'away';
    } else {
      const odds = expectedResult(homeEffective, awayEffective);
      const roll = seeded();
      result = roll < odds.homeWin ? 'home' : roll < odds.homeWin + odds.draw ? 'draw' : 'away';
      const powerGap = Math.abs(home.power - away.power);
      const underdogWinsHome = away.power - home.power > 14;
      const underdogWinsAway = home.power - away.power > 14;
      const upsetChance = Math.min(0.12, 0.035 + powerGap / 650);
      if (seeded() < upsetChance && powerGap > 14) {
        result = underdogWinsHome ? 'home' : underdogWinsAway ? 'away' : result;
        upset = result !== 'draw';
      }
    }

    const [homeGoals, awayGoals] = scoreFromOutcome(homeEffective, awayEffective, result, seeded(), seeded());
    const winnerId = homeGoals === awayGoals ? null : homeGoals > awayGoals ? match.home : match.away;
    const loserId = homeGoals === awayGoals ? null : homeGoals > awayGoals ? match.away : match.home;
    const winner = winnerId ? rows.get(winnerId)! : null;
    const loser = loserId ? rows.get(loserId)! : null;
    const isPowerUpset = Boolean(winner && loser && loser.power - winner.power > 14);
    results.push({ ...match, homeGoals, awayGoals, upset: upset || isPowerUpset });
    applyMatch(home, away, homeGoals, awayGoals);
  });

  const table = [...rows.values()].sort((a, b) => {
    const pointDiff = b.points - a.points;
    if (pointDiff) return pointDiff;
    const gdDiff = b.goalsFor - b.goalsAgainst - (a.goalsFor - a.goalsAgainst);
    if (gdDiff) return gdDiff;
    return b.goalsFor - a.goalsFor;
  }).map((row, index) => ({ ...row, rank: index + 1 }));

  return { table, results };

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
  const [seasonSeed, setSeasonSeed] = useState(() => Date.now());
  const [resultView, setResultView] = useState<ResultView>('table');
  const [theme, setTheme] = useState<Theme>('light');
  const [isInfoOpen, setIsInfoOpen] = useState(false);
  const fixtures = useMemo(createFixtures, []);
  const selectedTeam = teams.find((team) => team.id === selectedId)!;
  const selectedFixtures = fixtures.filter((match) => match.home === selectedId || match.away === selectedId);
  const firstHalf = selectedFixtures.filter((match) => match.week <= 17);
  const secondHalf = selectedFixtures.filter((match) => match.week > 17);
  const teamsByValue = useMemo(() => [...teams].sort((a, b) => b.marketValue - a.marketValue), []);
  const simulation = useMemo(() => simulate(selectedId, choices, seasonSeed), [selectedId, choices, seasonSeed]);
  const table = simulation.table;
  const selectedRow = table.find((row) => row.team.id === selectedId)!;
  const choiceCount = selectedFixtures.filter((match) => choices[fixtureKey(match)]).length;
  const allPredictionsReady = choiceCount === selectedFixtures.length;
  const simHighlights = useMemo(() => createHighlights(simulation.results), [simulation.results]);
  const selectedFixtureResults = useMemo(() => {
    const resultMap = new Map(simulation.results.map((match) => [fixtureKey(match), match]));
    return selectedFixtures
      .map((fixture) => resultMap.get(fixtureKey(fixture)))
      .filter((match): match is MatchResult => Boolean(match));
  }, [selectedFixtures, simulation.results]);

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

  function randomizeChoices() {
    const options: Choice[] = ['win', 'draw', 'loss'];
    setChoices((current) => {
      const next = { ...current };
      selectedFixtures.forEach((match) => {
        const seeded = random(`${selectedId}-${fixtureKey(match)}-quick-pick-${Date.now()}`);
        next[fixtureKey(match)] = options[Math.floor(seeded() * options.length)];
      });
      return next;
    });
  }

  function startSimulation() {
    if (!allPredictionsReady) return;
    setSeasonSeed(Date.now() + Math.floor(Math.random() * 1000000));
    setResultView('table');
    setPhase('simulating');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function restartGame() {
    setChoices({});
    setSimWeek(1);
    setResultView('table');
    setPhase('select');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function createShareCanvas() {
    const canvas = document.createElement('canvas');
    canvas.width = 1400;
    canvas.height = 1700;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#f4f6fb';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    roundedRect(ctx, 64, 54, 1272, 150, 16, '#ffffff', '#d7e0ec');
    ctx.fillStyle = selectedTeam.color;
    ctx.fillRect(88, 82, 46, 46);
    ctx.fillStyle = selectedTeam.accent;
    ctx.fillRect(134, 82, 46, 46);
    ctx.fillStyle = '#64748b';
    ctx.font = '700 22px Arial';
    ctx.fillText('Süper Lig 2026/27 Simülasyon Oyunu', 205, 96);
    ctx.fillStyle = '#0f172a';
    ctx.font = '900 46px Arial';
    drawFittedText(ctx, selectedTeam.name, 205, 142, 760);
    ctx.fillStyle = '#475569';
    ctx.font = '800 24px Arial';
    ctx.fillText(`${selectedRow.rank}. sıra · ${selectedRow.points} puan`, 205, 178);
    ctx.fillStyle = '#64748b';
    ctx.font = '700 20px Arial';
    drawFittedText(ctx, resultView === 'fixtures' ? 'Tahmin fikstürü · Paylaşım ekranı' : `Lider: ${table[0].team.name} · Paylaşım tablosu`, 870, 178, 430);

    const x = 64;
    const y = 250;
    const width = 1272;

    if (resultView === 'fixtures') {
      roundedRect(ctx, x, y - 64, width, 1140, 16, '#ffffff', '#d7e0ec');
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(x + 1, y - 63, width - 2, 88);
      ctx.fillStyle = '#64748b';
      ctx.font = '800 18px Arial';
      ctx.fillText('TAHMIN FIKSTURU', x + 28, y - 30);
      ctx.fillStyle = '#0f172a';
      ctx.font = '900 34px Arial';
      drawFittedText(ctx, `${selectedTeam.name} 2026/27`, x + 28, y + 7, 760);
      ctx.fillStyle = '#475569';
      ctx.font = '800 18px Arial';
      ctx.fillText(`${selectedFixtureResults.length} maç · ${selectedRow.points} puan`, x + 1040, y + 2);

      const halves = [
        { title: 'İlk Yarı', matches: selectedFixtureResults.filter((match) => match.week <= 17) },
        { title: 'İkinci Yarı', matches: selectedFixtureResults.filter((match) => match.week > 17) },
      ];
      const columnWidth = 600;
      const columnGap = 28;
      const rowHeight = 52;
      halves.forEach((half, halfIndex) => {
        const columnX = x + 28 + halfIndex * (columnWidth + columnGap);
        const columnY = y + 98;
        roundedRect(ctx, columnX, columnY - 48, columnWidth, 956, 12, '#fbfdff', '#e2e8f0');
        ctx.fillStyle = '#0f172a';
        ctx.font = '900 22px Arial';
        ctx.fillText(half.title, columnX + 16, columnY - 18);

        half.matches.forEach((match, index) => {
          const rowY = columnY + index * rowHeight;
          const home = teams.find((team) => team.id === match.home)!;
          const away = teams.find((team) => team.id === match.away)!;
          const isHome = match.home === selectedId;
          const choice = choices[fixtureKey(match)];
          const choiceColors = shareChoiceColors(choice);

          ctx.fillStyle = index % 2 === 0 ? '#ffffff' : '#f8fafc';
          ctx.fillRect(columnX + 1, rowY, columnWidth - 2, rowHeight);
          ctx.strokeStyle = '#edf2f7';
          ctx.beginPath();
          ctx.moveTo(columnX + 1, rowY + rowHeight);
          ctx.lineTo(columnX + columnWidth - 1, rowY + rowHeight);
          ctx.stroke();

          roundedRect(ctx, columnX + 14, rowY + 13, 32, 26, 7, '#f1f5f9');
          ctx.fillStyle = '#475569';
          ctx.font = '900 14px Arial';
          ctx.fillText(String(match.week), columnX + 23, rowY + 31);

          ctx.fillStyle = '#0f172a';
          ctx.font = '900 15px Arial';
          drawFittedText(ctx, home.name, columnX + 58, rowY + 23, 176);
          ctx.textAlign = 'right';
          drawFittedText(ctx, away.name, columnX + 470, rowY + 23, 176);
          ctx.textAlign = 'left';

          roundedRect(ctx, columnX + 248, rowY + 9, 64, 32, 8, '#0f172a');
          ctx.fillStyle = '#ffffff';
          ctx.font = '900 16px Arial';
          ctx.fillText(`${match.homeGoals} - ${match.awayGoals}`, columnX + 260, rowY + 30);

          ctx.fillStyle = '#64748b';
          ctx.font = '800 12px Arial';
          drawFittedText(ctx, `${isHome ? 'Ev sahibi' : 'Deplasman'} · ${choiceLabel(choice)}`, columnX + 58, rowY + 43, 280);

          roundedRect(ctx, columnX + 548, rowY + 13, 28, 26, 13, choiceColors.bg, choiceColors.border);
          ctx.fillStyle = choiceColors.text;
          ctx.font = '900 13px Arial';
          ctx.fillText(choiceShortLabel(choice), columnX + 558, rowY + 31);
        });
      });

      const legendY = 1392;
      const legendItems = [
        ['G', 'Galibiyet tahmini'],
        ['B', 'Beraberlik tahmini'],
        ['M', 'Mağlubiyet tahmini'],
      ];
      legendItems.forEach((item, index) => {
        const boxX = 64 + index * 300;
        const colors = shareChoiceColors(item[0] === 'G' ? 'win' : item[0] === 'B' ? 'draw' : 'loss');
        roundedRect(ctx, boxX, legendY, 270, 46, 10, '#ffffff', '#dbe3ef');
        roundedRect(ctx, boxX + 14, legendY + 10, 28, 26, 13, colors.bg, colors.border);
        ctx.fillStyle = colors.text;
        ctx.font = '900 13px Arial';
        ctx.fillText(item[0], boxX + 24, legendY + 28);
        ctx.fillStyle = '#475569';
        ctx.font = '800 15px Arial';
        ctx.fillText(item[1], boxX + 56, legendY + 29);
      });

      ctx.fillStyle = '#475569';
      ctx.font = '18px Arial';
      wrapText(ctx, footerNotice, 64, 1490, 1260, 24);

      return canvas;
    }

    const rowHeight = 56;
    const columns = {
      rank: x + 28,
      team: x + 92,
      played: x + 602,
      wins: x + 674,
      draws: x + 746,
      losses: x + 818,
      gf: x + 890,
      ga: x + 962,
      gd: x + 1034,
      pts: x + 1110,
      status: x + 1178,
    };

    roundedRect(ctx, x, y - 64, width, 1140, 16, '#ffffff', '#d7e0ec');
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(x + 1, y - 63, width - 2, 88);
    ctx.fillStyle = '#64748b';
    ctx.font = '800 18px Arial';
    ctx.fillText('PUAN DURUMU', x + 28, y - 30);
    ctx.fillStyle = '#0f172a';
    ctx.font = '900 34px Arial';
    ctx.fillText('Süper Lig 2026/27', x + 28, y + 7);

    ctx.fillStyle = '#eef3f8';
    ctx.fillRect(x + 1, y + 26, width - 2, 44);
    ctx.fillStyle = '#475569';
    ctx.font = '900 18px Arial';
    ['#', 'Takım', 'O', 'G', 'B', 'M', 'A', 'Y', 'Av', 'P', 'Durum'].forEach((label, index) => {
      const positions = [columns.rank, columns.team, columns.played, columns.wins, columns.draws, columns.losses, columns.gf, columns.ga, columns.gd, columns.pts, columns.status];
      ctx.fillText(label, positions[index], y + 55);
    });

    table.slice(0, 18).forEach((row, index) => {
      const rowY = y + 70 + index * rowHeight;
      const status = statusForRank(row.rank);
      ctx.fillStyle = zoneFill(row.rank, index);
      ctx.fillRect(x + 1, rowY, width - 2, rowHeight);
      ctx.strokeStyle = '#eef2f7';
      ctx.beginPath();
      ctx.moveTo(x + 1, rowY + rowHeight);
      ctx.lineTo(x + width - 1, rowY + rowHeight);
      ctx.stroke();

      if (row.team.id === selectedId) {
        ctx.fillStyle = '#60a5fa';
        ctx.fillRect(x + 1, rowY, 7, rowHeight);
      }

      roundedRect(ctx, columns.rank - 8, rowY + 15, 38, 28, 7, '#f1f5f9');
      ctx.fillStyle = '#0f172a';
      ctx.font = '900 18px Arial';
      ctx.fillText(String(row.rank), columns.rank + 4, rowY + 35);

      ctx.fillStyle = row.team.color;
      ctx.beginPath();
      ctx.arc(columns.team + 13, rowY + 29, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = row.team.accent;
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.lineWidth = 1;

      ctx.fillStyle = '#0f172a';
      ctx.font = '900 21px Arial';
      drawFittedText(ctx, row.team.name, columns.team + 34, rowY + 35, 360);
      ctx.font = '800 19px Arial';
      ctx.fillText(String(row.played), columns.played, rowY + 36);
      ctx.fillText(String(row.wins), columns.wins, rowY + 36);
      ctx.fillText(String(row.draws), columns.draws, rowY + 36);
      ctx.fillText(String(row.losses), columns.losses, rowY + 36);
      ctx.fillText(String(row.goalsFor), columns.gf, rowY + 36);
      ctx.fillText(String(row.goalsAgainst), columns.ga, rowY + 36);
      ctx.fillText(String(row.goalsFor - row.goalsAgainst), columns.gd, rowY + 36);
      ctx.font = '900 22px Arial';
      ctx.fillText(String(row.points), columns.pts, rowY + 36);

      if (status) {
        const badge = badgeColors(status.className);
        roundedRect(ctx, columns.status - 10, rowY + 13, 92, 30, 15, badge.bg, badge.border);
        ctx.fillStyle = badge.text;
        ctx.font = '900 13px Arial';
        ctx.fillText(shareStatusLabel(row.rank), columns.status, rowY + 34);
      } else {
        ctx.fillStyle = '#94a3b8';
        ctx.font = '900 18px Arial';
        ctx.fillText('-', columns.status + 28, rowY + 36);
      }
    });

    const infoY = 1392;
    const infoItems = [
      ['1.', 'Şampiyonlar Ligi'],
      ['2.', 'ŞL ön eleme'],
      ['3-4.', 'UEFA elemeleri'],
      ['5.', 'Konferans'],
      ['16-18.', 'Küme düşme'],
    ];
    infoItems.forEach((item, index) => {
      const boxWidth = 236;
      const boxX = 64 + index * 259;
      const boxY = infoY;
      roundedRect(ctx, boxX, boxY, boxWidth, 46, 10, '#ffffff', '#dbe3ef');
      ctx.fillStyle = '#0f172a';
      ctx.font = '900 17px Arial';
      ctx.fillText(item[0], boxX + 14, boxY + 29);
      ctx.fillStyle = '#475569';
      ctx.font = '800 14px Arial';
      drawFittedText(ctx, item[1], boxX + 66, boxY + 29, boxWidth - 82);
    });

    ctx.fillStyle = '#475569';
    ctx.font = '18px Arial';
    wrapText(ctx, footerNotice, 64, 1490, 1260, 24);

    return canvas;
  }

  function downloadImage() {
    const canvas = createShareCanvas();
    const link = document.createElement('a');
    link.download = `super-lig-${selectedTeam.shortName.toLowerCase()}-${resultView === 'fixtures' ? 'fikstur' : 'tablo'}-simulasyon.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  }

  async function shareWhatsApp() {
    const pageUrl = window.location.href;
    const text = `Haydi sen de tahminlerini yap, aramıza katıl.\n${pageUrl}`;
    const canvas = createShareCanvas();
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'));
    const fileName = `super-lig-${selectedTeam.shortName.toLowerCase()}-${resultView === 'fixtures' ? 'fikstur' : 'tablo'}-simulasyon.png`;
    const imageFile = blob ? new File([blob], fileName, { type: 'image/png' }) : null;

    if (imageFile && navigator.share && navigator.canShare?.({ files: [imageFile] })) {
      try {
        await navigator.share({
          title: 'Süper Lig Simülasyonu',
          text,
          url: pageUrl,
          files: [imageFile],
        });
        return;
      } catch {
        // Fall back below when native file sharing is cancelled or unavailable.
      }
    }

    if (imageFile) {
      const link = document.createElement('a');
      link.download = fileName;
      link.href = URL.createObjectURL(imageFile);
      link.click();
      URL.revokeObjectURL(link.href);
    }
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  }

  return (
    <main className={`app-shell ${theme === 'dark' ? 'theme-dark' : 'theme-light'}`}>
      <header className="app-header">
        <div className="header-left">
          <div className="header-brand">
            <p className="eyebrow">Süper Lig 2026/27</p>
            <h1>Simülasyon Oyunu</h1>
          </div>
        </div>
        <div className="header-right">
          <div className="header-tools">
            <button
              type="button"
              className="header-icon-button"
              onClick={() => setTheme((current) => (current === 'light' ? 'dark' : 'light'))}
              aria-label={theme === 'light' ? 'Karanlık temaya geç' : 'Aydınlık temaya geç'}
              title={theme === 'light' ? 'Karanlık tema' : 'Aydınlık tema'}
            >
              {theme === 'light' ? <Moon size={18} aria-hidden="true" /> : <Sun size={18} aria-hidden="true" />}
            </button>
            <button type="button" className="header-icon-button" onClick={() => setIsInfoOpen(true)} aria-label="Oyun bilgisi" title="Oyun bilgisi">
              <CircleHelp size={19} aria-hidden="true" />
            </button>
          </div>
          <div className="stepper" aria-label="Oyun adımları">
            <span className={phase === 'select' ? 'active' : ''}>Takım</span>
            <span className={phase === 'fixtures' ? 'active' : ''}>Fikstür</span>
            <span className={phase === 'simulating' ? 'active' : ''}>Simülasyon</span>
            <span className={phase === 'table' ? 'active' : ''}>Tablo</span>
          </div>
        </div>
      </header>

      {isInfoOpen && (
        <div className="modal-backdrop" role="presentation" onClick={() => setIsInfoOpen(false)}>
          <section className="info-modal" role="dialog" aria-modal="true" aria-labelledby="info-modal-title" onClick={(event) => event.stopPropagation()}>
            <div className="info-modal-head">
              <div>
                <p className="eyebrow">Nasıl oynanır?</p>
                <h2 id="info-modal-title">Kendi Süper Lig senaryonu kur</h2>
              </div>
              <button type="button" className="header-icon-button" onClick={() => setIsInfoOpen(false)} aria-label="Bilgi penceresini kapat">
                ×
              </button>
            </div>
            <div className="info-steps">
              <article>
                <Trophy size={22} aria-hidden="true" />
                <strong>Takımını seç</strong>
                <span>Değer, kadro genişliği, tarihçe ve şampiyonluk bilgileriyle bir kulüp seç.</span>
              </article>
              <article>
                <Table2 size={22} aria-hidden="true" />
                <strong>34 haftayı tahmin et</strong>
                <span>Seçtiğin takım için galibiyet, beraberlik veya mağlubiyet tercihlerini tamamla.</span>
              </article>
              <article>
                <Sparkles size={22} aria-hidden="true" />
                <strong>Simülasyonu izle</strong>
                <span>Diğer maçlar güç dengesi ve sürpriz ihtimallerle farklı sonuçlara dönüşür.</span>
              </article>
              <article>
                <Share2 size={22} aria-hidden="true" />
                <strong>Sonucu paylaş</strong>
                <span>Lig tablosunu veya tahmin fikstürünü görsel olarak arkadaşlarına gönder.</span>
              </article>
            </div>
          </section>
        </div>
      )}

      {phase === 'select' && (
        <section className="screen selection-screen">
          <div className="screen-title">
            <div>
              <h2>Takımını Seç</h2>
            </div>
          </div>

          <div className="team-card-grid">
            {teamsByValue.map((team) => (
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
                <div className="club-history">
                  <span>
                    <CalendarDays size={15} aria-hidden="true" />
                    Kuruluş: {team.founded}
                  </span>
                  <span>
                    <Trophy size={15} aria-hidden="true" />
                    Süper Lig: {team.leagueSince}'ten beri
                  </span>
                  <span>
                    <Medal size={15} aria-hidden="true" />
                    Son şampiyonluk: {team.lastChampionship ? `${team.lastChampionship} (${team.championships})` : 'Yok'}
                  </span>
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
            <div className="fixture-toolbar">
              <button type="button" className="secondary-button compact" onClick={randomizeChoices}>
                <Shuffle size={17} aria-hidden="true" />
                Rastgele Tahmin
              </button>
              <div className="selected-chip">
                <span className="color-pair small" aria-hidden="true">
                  <span style={{ background: selectedTeam.color }} />
                  <span style={{ background: selectedTeam.accent }} />
                </span>
                {choiceCount}/34 tahmin
              </div>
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
            <button type="button" className="primary-button wide" onClick={startSimulation} disabled={!allPredictionsReady}>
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
            <div className="live-week-board" aria-live="polite">
              <div className="live-week-head">
                <strong>{simWeek}. Hafta Maçları</strong>
                <span>{simHighlights[simWeek - 1]?.matches.length ?? 0} maç</span>
              </div>
              <div className="live-feed">
                {simHighlights[simWeek - 1]?.matches.map((item) => (
                  <div className={`feed-row ${item.upset ? 'is-upset' : ''}`} key={item.key}>
                    <span>{item.homeName}</span>
                    <strong>{item.homeGoals} - {item.awayGoals}</strong>
                    <span>{item.awayName}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="simulation-note">
              <span aria-hidden="true" />
              Mor skor kutusu sürpriz simülasyon sonucunu gösterir.
            </div>
          </div>
        </section>
      )}

      {phase === 'table' && (
        <section className="screen table-screen">
          <div className="screen-title">
            <div className="result-heading">
              <p className="eyebrow">Final tablo</p>
              <h2>{selectedTeam.name}</h2>
              <span>{selectedRow.rank}. sıra · {selectedRow.points} puan</span>
            </div>
            <div className="table-actions">
              <button type="button" className="secondary-button icon-button" onClick={restartGame} aria-label="Takım seçimine dön" title="Takım seçimine dön">
                <RotateCcw size={18} aria-hidden="true" />
              </button>
              <button
                type="button"
                className={`secondary-button icon-button ${resultView === 'fixtures' ? 'is-active' : ''}`}
                onClick={() => setResultView((current) => (current === 'table' ? 'fixtures' : 'table'))}
                aria-label={resultView === 'table' ? 'Tahmin fikstürünü göster' : 'Lig tablosunu göster'}
                title={resultView === 'table' ? 'Tahmin fikstürünü göster' : 'Lig tablosunu göster'}
              >
                <Table2 size={18} aria-hidden="true" />
              </button>
              <button type="button" className="primary-button" onClick={downloadImage}>
                <Download size={18} aria-hidden="true" />
                Paylaş
              </button>
              <button type="button" className="primary-button green" onClick={shareWhatsApp}>
                <Share2 size={18} aria-hidden="true" />
                WhatsApp
              </button>
            </div>
          </div>

          {resultView === 'table' ? (
            <>
              <div className="league-panel">
                <div className="league-panel-head">
                  <div>
                    <p className="eyebrow">Puan Durumu</p>
                    <h3>Süper Lig 2026/27</h3>
                  </div>
                  <div className="table-mini-summary">
                    <span><Trophy size={15} aria-hidden="true" /> Lider: {table[0].team.shortName}</span>
                    <span>Sen: {selectedRow.rank}. sıra</span>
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
                    <span>A</span>
                    <span>Y</span>
                    <span>Av</span>
                    <span>P</span>
                    <span>Durum</span>
                  </div>
                  {table.map((row) => (
                    <div className={`league-row ${row.team.id === selectedId ? 'selected' : ''} ${zoneClass(row.rank)}`} key={row.team.id}>
                      <span className="rank">{row.rank}</span>
                      <span className="league-club">
                        <span className="club-mark" style={{ background: row.team.color, borderColor: row.team.accent }} />
                        {row.team.name}
                      </span>
                      <span>{row.played}</span>
                      <span>{row.wins}</span>
                      <span>{row.draws}</span>
                      <span>{row.losses}</span>
                      <span>{row.goalsFor}</span>
                      <span>{row.goalsAgainst}</span>
                      <span>{row.goalsFor - row.goalsAgainst}</span>
                      <strong>{row.points}</strong>
                      <StatusBadge rank={row.rank} />
                    </div>
                  ))}
                </div>
              </div>
              <div className="table-info">
                <div><Trophy size={18} aria-hidden="true" /><strong>1.</strong> Şampiyonlar Ligi lig aşaması</div>
                <div><Medal size={18} aria-hidden="true" /><strong>2.</strong> Şampiyonlar Ligi ön eleme</div>
                <div><Medal size={18} aria-hidden="true" /><strong>3-4.</strong> UEFA Avrupa Ligi elemeleri</div>
                <div><Medal size={18} aria-hidden="true" /><strong>5.</strong> Konferans Ligi elemeleri</div>
                <div><ShieldAlert size={18} aria-hidden="true" /><strong>16-18.</strong> Küme düşme</div>
              </div>
            </>
          ) : (
            <div className="fixture-results-panel">
              <div className="league-panel-head">
                <div>
                  <p className="eyebrow">Tahmin Fikstürü</p>
                  <h3>{selectedTeam.name}</h3>
                </div>
                <div className="table-mini-summary">
                  <span>{selectedFixtureResults.length} maç</span>
                  <span>{selectedRow.points} puan</span>
                </div>
              </div>
              <div className="fixture-results-grid">
                <FixtureResultHalf title="İlk Yarı" matches={selectedFixtureResults.filter((match) => match.week <= 17)} selectedId={selectedId} choices={choices} />
                <FixtureResultHalf title="İkinci Yarı" matches={selectedFixtureResults.filter((match) => match.week > 17)} selectedId={selectedId} choices={choices} />
              </div>
            </div>
          )}
        </section>
      )}

      <footer className="app-footer">
        <div className="footer-flag" role="img" aria-label="Türkiye bayrağı">
          <span className="flag-crescent" aria-hidden="true" />
          <span className="flag-star" aria-hidden="true" />
        </div>
        <p>{footerNotice}</p>
      </footer>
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
            <article className="fixture-row selected-match" key={fixtureKey(match)}>
              <div className="fixture-meta">
                <span>{match.week}. Hafta</span>
                <strong>
                  <VenueIcon size={18} aria-hidden="true" />
                  {opponent.name}
                </strong>
              </div>
              <div className="result-switch" role="group" aria-label={`${opponent.name} sonucu`}>
                <ResultButton active={chosen === 'win'} tone="win" label="Galibiyet" points="3 Puan" onClick={() => onPick(match, 'win')} />
                <ResultButton active={chosen === 'draw'} tone="draw" label="Beraberlik" points="1 Puan" onClick={() => onPick(match, 'draw')} />
                <ResultButton active={chosen === 'loss'} tone="loss" label="Mağlubiyet" points="0 Puan" onClick={() => onPick(match, 'loss')} />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function ResultButton({ active, tone, label, points, onClick }: { active: boolean; tone: Choice; label: string; points: string; onClick: () => void }) {
  return (
    <button type="button" className={`${active ? 'picked' : ''} ${tone}`} onClick={onClick}>
      <span>{label}</span>
      <small>{points}</small>
    </button>
  );
}

function FixtureResultHalf({ title, matches, selectedId, choices }: { title: string; matches: MatchResult[]; selectedId: string; choices: Record<string, Choice> }) {
  return (
    <section className="fixture-result-half">
      <h4>{title}</h4>
      <div className="fixture-result-list">
        {matches.map((match) => {
          const home = teams.find((team) => team.id === match.home)!;
          const away = teams.find((team) => team.id === match.away)!;
          const isHome = match.home === selectedId;
          const choice = choices[fixtureKey(match)];
          const VenueIcon = isHome ? HomeIcon : PlaneTakeoff;

          return (
            <article className="fixture-result-row" key={fixtureKey(match)}>
              <span className="fixture-result-week">{match.week}</span>
              <div className="fixture-result-main">
                <span className="fixture-result-teams">
                  <strong>{home.name}</strong>
                  <b>{match.homeGoals} - {match.awayGoals}</b>
                  <strong>{away.name}</strong>
                </span>
                <span className="fixture-result-meta">
                  <VenueIcon size={14} aria-hidden="true" />
                  {isHome ? 'Ev sahibi' : 'Deplasman'} · {choiceLabel(choice)}
                </span>
              </div>
              <span className={`choice-pill ${choice ?? 'empty'}`}>{choiceShortLabel(choice)}</span>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function StatusBadge({ rank }: { rank: number }) {
  const status = statusForRank(rank);
  if (!status) return <span className="status-badge empty">-</span>;
  const Icon = status.icon;
  return (
    <span className={`status-badge ${status.className}`}>
      <Icon size={15} aria-hidden="true" />
      {status.label}
    </span>
  );
}

function statusForRank(rank: number) {
  if (rank === 1) return { label: 'ŞL', className: 'champions', icon: Trophy };
  if (rank === 2) return { label: 'ŞL Ön Eleme', className: 'qualifier', icon: Medal };
  if (rank === 3 || rank === 4) return { label: 'UEFA', className: 'europa', icon: Medal };
  if (rank === 5) return { label: 'Konferans', className: 'conference', icon: Medal };
  if (rank >= 16) return { label: 'Düşme', className: 'relegation', icon: ShieldAlert };
  return null;
}

function shareStatusLabel(rank: number) {
  if (rank === 1) return 'ŞL';
  if (rank === 2) return 'ŞL Ön';
  if (rank === 3 || rank === 4) return 'UEFA';
  if (rank === 5) return 'Konf.';
  if (rank >= 16) return 'Düşme';
  return '-';
}

function choiceLabel(choice?: Choice) {
  if (choice === 'win') return 'Tahmin: Galibiyet';
  if (choice === 'draw') return 'Tahmin: Beraberlik';
  if (choice === 'loss') return 'Tahmin: Mağlubiyet';
  return 'Tahmin yok';
}

function choiceShortLabel(choice?: Choice) {
  if (choice === 'win') return 'G';
  if (choice === 'draw') return 'B';
  if (choice === 'loss') return 'M';
  return '-';
}

function shareChoiceColors(choice?: Choice) {
  if (choice === 'win') return { bg: '#dcfce7', border: '#86efac', text: '#166534' };
  if (choice === 'draw') return { bg: '#fef3c7', border: '#fde68a', text: '#92400e' };
  if (choice === 'loss') return { bg: '#fee2e2', border: '#fecaca', text: '#991b1b' };
  return { bg: '#f8fafc', border: '#e2e8f0', text: '#94a3b8' };
}

function zoneClass(rank: number) {
  if (rank === 1) return 'zone-champions';
  if (rank === 2) return 'zone-qualifier';
  if (rank === 3 || rank === 4) return 'zone-europa';
  if (rank === 5) return 'zone-conference';
  if (rank >= 16) return 'zone-relegation';
  return '';
}

function createHighlights(results: MatchResult[]) {
  return Array.from({ length: 34 }, (_, index) => {
    const week = index + 1;
    const matches = results.filter((match) => match.week === week);
    return {
      week,
      matches: matches.map((match) => {
        const home = teams.find((team) => team.id === match.home)!;
        const away = teams.find((team) => team.id === match.away)!;
        return {
          key: fixtureKey(match),
          homeName: home.name,
          awayName: away.name,
          homeGoals: match.homeGoals,
          awayGoals: match.awayGoals,
          upset: match.upset,
        };
      }),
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

function drawFittedText(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, maxWidth: number) {
  if (ctx.measureText(text).width <= maxWidth) {
    ctx.fillText(text, x, y);
    return;
  }

  let fitted = text;
  while (fitted.length > 1 && ctx.measureText(`${fitted}...`).width > maxWidth) {
    fitted = fitted.slice(0, -1);
  }
  ctx.fillText(`${fitted}...`, x, y);
}

function roundedRect(ctx: CanvasRenderingContext2D, x: number, y: number, width: number, height: number, radius: number, fill: string, stroke?: string) {
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, radius);
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.stroke();
  }
}

function zoneFill(rank: number, index: number) {
  if (rank === 1) return '#ecfdf5';
  if (rank === 2) return '#eff6ff';
  if (rank === 3 || rank === 4) return '#f5f3ff';
  if (rank === 5) return '#fefce8';
  if (rank >= 16) return '#fef2f2';
  return index % 2 === 0 ? '#ffffff' : '#fbfdff';
}

function badgeColors(className: string) {
  const colors = {
    champions: { bg: '#dcfce7', border: '#bbf7d0', text: '#166534' },
    qualifier: { bg: '#dbeafe', border: '#bfdbfe', text: '#1d4ed8' },
    europa: { bg: '#ede9fe', border: '#ddd6fe', text: '#6d28d9' },
    conference: { bg: '#fef3c7', border: '#fde68a', text: '#92400e' },
    relegation: { bg: '#fee2e2', border: '#fecaca', text: '#991b1b' },
  };
  return colors[className as keyof typeof colors] ?? { bg: '#f8fafc', border: '#e2e8f0', text: '#475569' };
}
