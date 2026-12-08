import { useState } from 'react';
import { hapticTap } from './telegram';

export default function TapScreen({ state, onTap }) {
  const [floats, setFloats] = useState([]);

    const handleTap = (e) => {
        const ok = onTap();
            if (!ok) {
                  hapticTap();
                        return;
                            }
                                hapticTap();

                                    const rect = e.currentTarget.getBoundingClientRect();
                                        const id = Date.now() + Math.random();
                                            const x = e.clientX - rect.left;
                                                const y = e.clientY - rect.top;
                                                    setFloats((prev) => [...prev, { id, x, y }]);
                                                        setTimeout(() => {
                                                              setFloats((prev) => prev.filter((f) => f.id !== id));
                                                                  }, 700);
                                                                    };

                                                                      const energyPercent = (state.energy / state.maxEnergy) * 100;

                                                                        return (
                                                                            <div className="tap-screen">
                                                                                  <div className="top-bar">
                                                                                          <div className="energy-block">
                                                                                                    <div className="energy-label">
                                                                                                                ⚡ {state.energy} / {state.maxEnergy}
                                                                                                                          </div>
                                                                                                                                    <div className="energy-bar">
                                                                                                                                                <div className="energy-fill" style={{ width: `${energyPercent}%` }} />
                                                                                                                                                          </div>
                                                                                                                                                                  </div>
                                                                                                                                                                          <div className="gold-block">🪙 {state.gold}</div>
                                                                                                                                                                                </div>

                                                                                                                                                                                      <div className="tap-area" onClick={handleTap}>
                                                                                                                                                                                              <div className="character">⛏️</div>
                                                                                                                                                                                                      {floats.map((f) => (
                                                                                                                                                                                                                <span key={f.id} className="float-text" style={{ left: f.x, top: f.y }}>
                                                                                                                                                                                                                            +1
                                                                                                                                                                                                                                      </span>
                                                                                                                                                                                                                                              ))}
                                                                                                                                                                                                                                                    </div>

                                                                                                                                                                                                                                                          <div className="bottom-bar">
                                                                                                                                                                                                                                                                  <div className="ore-counter">🪨 Камень: {state.stone}</div>
                                                                                                                                                                                                                                                                        </div>
                                                                                                                                                                                                                                                                            </div>
                                                                                                                                                                                                                                                                              );
                                                                                                                                                                                                                                                                              }