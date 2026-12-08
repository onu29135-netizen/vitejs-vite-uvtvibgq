import { useState, useEffect, useCallback, useRef } from 'react';

const STORAGE_KEY = 'mine_game_state_v1';

const DEFAULT_STATE = {
  energy: 100,
    maxEnergy: 100,
      stone: 0,
        iron: 0,
          gold: 0,
            lastRegen: Date.now(),
            };

            const ENERGY_REGEN_MS = 30000;

            function loadState() {
              try {
                  const raw = localStorage.getItem(STORAGE_KEY);
                      if (!raw) return { ...DEFAULT_STATE };
                          const parsed = JSON.parse(raw);
                              return { ...DEFAULT_STATE, ...parsed };
                                } catch {
                                    return { ...DEFAULT_STATE };
                                      }
                                      }

                                      export function useGameState() {
                                        const [state, setState] = useState(loadState);
                                          const stateRef = useRef(state);
                                            stateRef.current = state;

                                              useEffect(() => {
                                                  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
                                                    }, [state]);

                                                      useEffect(() => {
                                                          const interval = setInterval(() => {
                                                                setState((prev) => {
                                                                        if (prev.energy >= prev.maxEnergy) {
                                                                                  return { ...prev, lastRegen: Date.now() };
                                                                                          }
                                                                                                  const now = Date.now();
                                                                                                          const elapsed = now - prev.lastRegen;
                                                                                                                  const gained = Math.floor(elapsed / ENERGY_REGEN_MS);
                                                                                                                          if (gained <= 0) return prev;

                                                                                                                                  const newEnergy = Math.min(prev.maxEnergy, prev.energy + gained);
                                                                                                                                          return {
                                                                                                                                                    ...prev,
                                                                                                                                                              energy: newEnergy,
                                                                                                                                                                        lastRegen: prev.lastRegen + gained * ENERGY_REGEN_MS,
                                                                                                                                                                                };
                                                                                                                                                                                      });
                                                                                                                                                                                          }, 1000);
                                                                                                                                                                                              return () => clearInterval(interval);
                                                                                                                                                                                                }, []);

                                                                                                                                                                                                  const tap = useCallback(() => {
                                                                                                                                                                                                      const s = stateRef.current;
                                                                                                                                                                                                          if (s.energy <= 0) return false;
                                                                                                                                                                                                              setState((prev) => ({
                                                                                                                                                                                                                    ...prev,
                                                                                                                                                                                                                          energy: prev.energy - 1,
                                                                                                                                                                                                                                stone: prev.stone + 1,
                                                                                                                                                                                                                                    }));
                                                                                                                                                                                                                                        return true;
                                                                                                                                                                                                                                          }, []);

                                                                                                                                                                                                                                            const consumeOre = useCallback((type, count) => {
                                                                                                                                                                                                                                                setState((prev) => {
                                                                                                                                                                                                                                                      if (prev[type] < count) return prev;
                                                                                                                                                                                                                                                            return { ...prev, [type]: prev[type] - count };
                                                                                                                                                                                                                                                                });
                                                                                                                                                                                                                                                                  }, []);

                                                                                                                                                                                                                                                                    const addOre = useCallback((type, count) => {
                                                                                                                                                                                                                                                                        setState((prev) => ({
                                                                                                                                                                                                                                                                              ...prev,
                                                                                                                                                                                                                                                                                    [type]: prev[type] + count,
                                                                                                                                                                                                                                                                                        }));
                                                                                                                                                                                                                                                                                          }, []);

                                                                                                                                                                                                                                                                                            const exchangeGoldForEnergy = useCallback(() => {
                                                                                                                                                                                                                                                                                                setState((prev) => {
                                                                                                                                                                                                                                                                                                      if (prev.gold <= 0) return prev;
                                                                                                                                                                                                                                                                                                            return {
                                                                                                                                                                                                                                                                                                                    ...prev,
                                                                                                                                                                                                                                                                                                                            gold: prev.gold - 1,
                                                                                                                                                                                                                                                                                                                                    energy: Math.min(prev.maxEnergy, prev.energy + 10),
                                                                                                                                                                                                                                                                                                                                          };
                                                                                                                                                                                                                                                                                                                                              });
                                                                                                                                                                                                                                                                                                                                                }, []);

                                                                                                                                                                                                                                                                                                                                                  return { state, tap, consumeOre, addOre, exchangeGoldForEnergy };
                                                                                                                                                                                                                                                                                                                                                  }