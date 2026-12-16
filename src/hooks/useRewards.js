import { useCallback, useEffect, useRef, useState } from 'react';
import { BADGES, BADGE_MAP, GAME_IDS, RANKS } from '../data/games.js';
import { ECOSYSTEM_MAP, EXPLORE_POINTS } from '../data/explore.js';
import { clamp, readStorage, writeStorage } from '../utils/storage.js';

const STORAGE_KEY = 'yaguari.juegos.v1';
const DEFAULT_NAME = 'Explorador';
const ACTIVITY_LIMIT = 40;

function emptyExplore() {
  return {
    visited: [],
    completed: [],
    discovered: [],
    quiz: {},
    species: [],
    points: 0,
    flags: [],
  };
}

function emptyState(name = DEFAULT_NAME) {
  return {
    name,
    best: { trivia: 0, puzzle: 0, memory: 0, mission: 0 },
    plays: { trivia: 0, puzzle: 0, memory: 0, mission: 0 },
    badges: [],
    history: [],
    activity: [],
    explore: emptyExplore(),
  };
}

const cloneState = (state) => JSON.parse(JSON.stringify(state));

function uniqueStrings(value, limit = 200) {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.filter((item) => typeof item === 'string' && item.trim()).map((item) => item.trim().slice(0, 120)))].slice(0, limit);
}

function normalizeState(raw) {
  const base = emptyState();
  if (!raw || typeof raw !== 'object') return base;

  const name =
    typeof raw.name === 'string' && raw.name.trim()
      ? raw.name.trim().slice(0, 18)
      : DEFAULT_NAME;

  const best = { ...base.best };
  const plays = { ...base.plays };
  GAME_IDS.forEach((id) => {
    const score = Number(raw.best?.[id]);
    best[id] = Number.isFinite(score) ? clamp(Math.round(score), 0, 100) : 0;
    const count = Number(raw.plays?.[id]);
    plays[id] = Number.isFinite(count) ? clamp(Math.floor(count), 0, 9999) : 0;
  });

  const validBadgeIds = new Set(BADGES.map((badge) => badge.id));
  const badges = Array.isArray(raw.badges)
    ? [...new Set(raw.badges.filter((id) => validBadgeIds.has(id)))]
    : [];

  const history = Array.isArray(raw.history)
    ? raw.history
        .filter((item) => item && GAME_IDS.includes(item.gameId))
        .slice(-30)
        .map((item) => ({
          gameId: item.gameId,
          score: clamp(Math.round(Number(item.score) || 0), 0, 100),
          date: typeof item.date === 'string' ? item.date : new Date().toISOString(),
        }))
    : [];

  const activity = Array.isArray(raw.activity)
    ? raw.activity
        .filter((item) => item && typeof item.label === 'string')
        .slice(-ACTIVITY_LIMIT)
        .map((item) => ({
          id: typeof item.id === 'string' ? item.id : `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          type: ['juego', 'exploracion', 'insignia', 'compromiso'].includes(item.type) ? item.type : 'juego',
          label: item.label.slice(0, 140),
          points: clamp(Math.round(Number(item.points) || 0), -100, 200),
          date: typeof item.date === 'string' ? item.date : new Date().toISOString(),
        }))
    : [];

  const rawExplore = raw.explore && typeof raw.explore === 'object' ? raw.explore : {};
  const quiz = {};
  if (rawExplore.quiz && typeof rawExplore.quiz === 'object') {
    Object.keys(rawExplore.quiz).forEach((key) => {
      if (rawExplore.quiz[key] === 'correct' && ECOSYSTEM_MAP[key]) quiz[key] = 'correct';
    });
  }
  const explore = {
    visited: uniqueStrings(rawExplore.visited).filter((id) => ECOSYSTEM_MAP[id]),
    completed: uniqueStrings(rawExplore.completed).filter((id) => ECOSYSTEM_MAP[id]),
    discovered: uniqueStrings(rawExplore.discovered),
    quiz,
    species: uniqueStrings(rawExplore.species, 80),
    points: 0,
    flags: uniqueStrings(rawExplore.flags, 40),
  };
  const rawPoints = Number(rawExplore.points);
  explore.points = Number.isFinite(rawPoints) ? clamp(Math.round(rawPoints), 0, 400) : 0;

  return { name, best, plays, badges, history, activity, explore };
}

export function totalPointsFor(state) {
  return GAME_IDS.reduce((sum, id) => sum + (state.best?.[id] || 0), 0) + (state.explore?.points || 0);
}

export function rankFor(points) {
  return RANKS.find((rank) => points >= rank.min) || RANKS[RANKS.length - 1];
}

export function nextRankFor(points) {
  const higher = [...RANKS].reverse().find((rank) => rank.min > points);
  return higher || null;
}

function pushActivity(next, { type, label, points = 0 }) {
  next.activity.push({
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    type,
    label,
    points,
    date: new Date().toISOString(),
  });
  if (next.activity.length > ACTIVITY_LIMIT) {
    next.activity = next.activity.slice(-ACTIVITY_LIMIT);
  }
}

function evaluateBadges(next, meta = {}) {
  const newBadges = [];
  BADGES.forEach((badge) => {
    if (next.badges.includes(badge.id)) return;
    let earned = false;
    try {
      earned = Boolean(badge.check(next, meta));
    } catch {
      earned = false;
    }
    if (earned) {
      next.badges.push(badge.id);
      newBadges.push(badge);
      pushActivity(next, { type: 'insignia', label: `Insignia conseguida: ${badge.name}`, points: 0 });
    }
  });
  return newBadges;
}

function completeEcosystemIfReady(next, ecosystemId) {
  if (!ECOSYSTEM_MAP[ecosystemId]) return { bonus: 0, completedNow: false };
  if (next.explore.completed.includes(ecosystemId)) return { bonus: 0, completedNow: false };

  const discoveredCount = next.explore.discovered.filter((id) =>
    id.startsWith(`${ecosystemId}:`)
  ).length;
  const neededSpots = ECOSYSTEM_MAP[ecosystemId].hotspots?.length || 1;

  if (discoveredCount >= neededSpots) {
    next.explore.completed.push(ecosystemId);
    next.explore.points += EXPLORE_POINTS.complete;
    pushActivity(next, {
      type: 'exploracion',
      label: `Parada completada: ${ECOSYSTEM_MAP[ecosystemId].name}`,
      points: EXPLORE_POINTS.complete,
    });
    return { bonus: EXPLORE_POINTS.complete, completedNow: true };
  }
  return { bonus: 0, completedNow: false };
}

export function useRewards() {
  const [state, setState] = useState(() => normalizeState(readStorage(STORAGE_KEY, null)));
  const stateRef = useRef(state);

  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  const persist = useCallback((next) => {
    stateRef.current = next;
    setState(next);
    writeStorage(STORAGE_KEY, next);
  }, []);

  const totalPoints = totalPointsFor(state);

  const recordResult = useCallback((gameId, result) => {
    if (!GAME_IDS.includes(gameId)) return null;
    const prev = stateRef.current;
    const next = cloneState(prev);
    const score = clamp(Math.round(Number(result?.score) || 0), 0, 100);
    const meta = { ...(result?.meta || {}), gameId, score };
    const previousBest = prev.best[gameId] || 0;
    const best = Math.max(previousBest, score);
    const gained = best - previousBest;

    next.best[gameId] = best;
    next.plays[gameId] = (prev.plays[gameId] || 0) + 1;
    next.history.push({ gameId, score, date: new Date().toISOString() });
    if (next.history.length > 30) next.history = next.history.slice(-30);
    pushActivity(next, {
      type: 'juego',
      label: `${gameId === 'mission' ? 'Misión' : gameId === 'trivia' ? 'Trivia' : gameId === 'puzzle' ? 'Rompecabezas' : 'Memoria'} · ${score} pts`,
      points: gained,
    });

    const newBadges = evaluateBadges(next, meta);
    persist(next);

    return {
      gained,
      previousBest,
      best,
      total: totalPointsFor(next),
      newBadges,
      score,
    };
  }, [persist]);

  const renamePlayer = useCallback((value) => {
    const clean = String(value || '').trim().slice(0, 18) || DEFAULT_NAME;
    const next = cloneState(stateRef.current);
    next.name = clean;
    persist(next);
    return clean;
  }, [persist]);

  const resetProgress = useCallback(() => {
    const next = emptyState(stateRef.current.name);
    persist(next);
    return next;
  }, [persist]);

  const visitEcosystem = useCallback((ecosystemId) => {
    const prev = stateRef.current;
    if (!ECOSYSTEM_MAP[ecosystemId] || prev.explore.visited.includes(ecosystemId)) {
      return { firstVisit: false };
    }
    const next = cloneState(prev);
    next.explore.visited.push(ecosystemId);
    persist(next);
    return { firstVisit: true };
  }, [persist]);

  const discoverSpot = useCallback((ecosystemId, spotId, label) => {
    const ecosystem = ECOSYSTEM_MAP[ecosystemId];
    if (!ecosystem) return { awarded: 0, bonus: 0, completedNow: false, newBadges: [] };
    const discoveryId = `${ecosystemId}:${spotId}`;
    const prev = stateRef.current;
    if (prev.explore.discovered.includes(discoveryId)) {
      return { awarded: 0, bonus: 0, completedNow: false, newBadges: [], already: true };
    }

    const next = cloneState(prev);
    if (!next.explore.visited.includes(ecosystemId)) next.explore.visited.push(ecosystemId);
    next.explore.discovered.push(discoveryId);
    next.explore.points += EXPLORE_POINTS.hotspot;
    pushActivity(next, {
      type: 'exploracion',
      label: `Pista descubierta en ${ecosystem.shortName}: ${label}`,
      points: EXPLORE_POINTS.hotspot,
    });
    const completion = completeEcosystemIfReady(next, ecosystemId);
    const newBadges = evaluateBadges(next);
    persist(next);
    return {
      awarded: EXPLORE_POINTS.hotspot + completion.bonus,
      bonus: completion.bonus,
      completedNow: completion.completedNow,
      newBadges,
    };
  }, [persist]);

  const meetSpecies = useCallback((speciesId, name) => {
    const cleanId = String(speciesId || '').slice(0, 60);
    const prev = stateRef.current;
    if (!cleanId || prev.explore.species.includes(cleanId)) {
      return { awarded: 0, newBadges: [], already: true };
    }
    const next = cloneState(prev);
    next.explore.species.push(cleanId);
    next.explore.points += EXPLORE_POINTS.species;
    pushActivity(next, {
      type: 'exploracion',
      label: `Conociste a ${String(name || 'una nueva especie').slice(0, 60)}`,
      points: EXPLORE_POINTS.species,
    });
    const newBadges = evaluateBadges(next);
    persist(next);
    return { awarded: EXPLORE_POINTS.species, newBadges, already: false };
  }, [persist]);

  const answerEcosystemQuiz = useCallback((ecosystemId, correct) => {
    const ecosystem = ECOSYSTEM_MAP[ecosystemId];
    if (!ecosystem || !correct) {
      return { awarded: 0, bonus: 0, completedNow: false, newBadges: [], already: false };
    }
    const prev = stateRef.current;
    if (prev.explore.quiz[ecosystemId] === 'correct') {
      return { awarded: 0, bonus: 0, completedNow: false, newBadges: [], already: true };
    }

    const next = cloneState(prev);
    if (!next.explore.visited.includes(ecosystemId)) next.explore.visited.push(ecosystemId);
    next.explore.quiz[ecosystemId] = 'correct';
    next.explore.points += EXPLORE_POINTS.quiz;
    pushActivity(next, {
      type: 'exploracion',
      label: `Reto superado en ${ecosystem.shortName}`,
      points: EXPLORE_POINTS.quiz,
    });
    const completion = completeEcosystemIfReady(next, ecosystemId);
    const newBadges = evaluateBadges(next);
    persist(next);
    return {
      awarded: EXPLORE_POINTS.quiz + completion.bonus,
      bonus: completion.bonus,
      completedNow: completion.completedNow,
      newBadges,
      already: false,
    };
  }, [persist]);

  const recordActivity = useCallback(({ key, points = 0, label, type = 'compromiso' }) => {
    const cleanKey = String(key || '').slice(0, 80);
    if (!cleanKey) return { awarded: 0, newBadges: [], already: true };
    const prev = stateRef.current;
    if (prev.explore.flags.includes(cleanKey)) {
      return { awarded: 0, newBadges: [], already: true };
    }
    const next = cloneState(prev);
    next.explore.flags.push(cleanKey);
    next.explore.points += Math.max(0, Math.round(points));
    pushActivity(next, {
      type,
      label: String(label || 'Actividad completada').slice(0, 140),
      points: Math.max(0, Math.round(points)),
    });
    const newBadges = evaluateBadges(next);
    persist(next);
    return { awarded: Math.max(0, Math.round(points)), newBadges, already: false };
  }, [persist]);

  return {
    rewards: state,
    totalPoints,
    rank: rankFor(totalPoints),
    nextRank: nextRankFor(totalPoints),
    recordResult,
    renamePlayer,
    resetProgress,
    visitEcosystem,
    discoverSpot,
    meetSpecies,
    answerEcosystemQuiz,
    recordActivity,
    badgeMap: BADGE_MAP,
  };
}
