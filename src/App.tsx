import { useEffect, useState } from 'react';
import { initTelegram } from './telegram';
import { useGameState } from './useGameState';
import TapScreen from './TapScreen';
import MergeScreen from './MergeScreen';
import './App.css';

type Screen = 'tap' | 'merge';

export default function App() {
  useEffect(() => {
      initTelegram();
        }, []);

          const [screen, setScreen] = useState<Screen>('tap');
            const { state, tap, consumeOre, addOre, exchangeGoldForEnergy } = useGameState();

              const handleMergeResult = (from: string) => {
                  if (from === 'addStone') {
                        consumeOre('stone', 1);
                              return;
                                  }
                                      
                                          // Когда 3 камня схлопнулись в железо:
                                              if (from === 'stone') {
                                                    consumeOre('stone', 3);
                                                          addOre('iron', 1);
                                                              }
                                                                  
                                                                      // Когда 3 железа схлопнулись в золото:
                                                                          if (from === 'iron') {
                                                                                consumeOre('iron', 3);
                                                                                      addOre('gold', 1);
                                                                                          }
                                                                                            };

                                                                                              return (
                                                                                                  <div className="app-shell">
                                                                                                        <div className="screen-container">
                                                                                                                {screen === 'tap' && <TapScreen state={state} onTap={tap} />}
                                                                                                                        {screen === 'merge' && (
                                                                                                                                  <MergeScreen
                                                                                                                                              stone={state.stone}
                                                                                                                                                          iron={state.iron}
                                                                                                                                                                      gold={state.gold}
                                                                                                                                                                                  onMergeResult={handleMergeResult}
                                                                                                                                                                                              onExchangeGold={exchangeGoldForEnergy}
                                                                                                                                                                                                        />
                                                                                                                                                                                                                )}
                                                                                                                                                                                                                      </div>

                                                                                                                                                                                                                            <nav className="bottom-nav">
                                                                                                                                                                                                                                    <button
                                                                                                                                                                                                                                              className={screen === 'tap' ? 'nav-btn active' : 'nav-btn'}
                                                                                                                                                                                                                                                        onClick={() => setScreen('tap')}
                                                                                                                                                                                                                                                                >
                                                                                                                                                                                                                                                                          ⛏️ Шахта
                                                                                                                                                                                                                                                                                  </button>
                                                                                                                                                                                                                                                                                          <button
                                                                                                                                                                                                                                                                                                    className={screen === 'merge' ? 'nav-btn active' : 'nav-btn'}
                                                                                                                                                                                                                                                                                                              onClick={() => setScreen('merge')}
                                                                                                                                                                                                                                                                                                                      >
                                                                                                                                                                                                                                                                                                                                📦 Склад
                                                                                                                                                                                                                                                                                                                                        </button>
                                                                                                                                                                                                                                                                                                                                              </nav>
                                                                                                                                                                                                                                                                                                                                                  </div>
                                                                                                                                                                                                                                                                                                                                                    );
                                                                                                                                                                                                                                                                                                                                                    }