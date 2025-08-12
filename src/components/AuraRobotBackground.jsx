import React from 'react';
import { motion } from 'framer-motion';

const AuraRobotBackground = ({ className = '' }) => {
  return (
    <div className={`fixed inset-0 z-[-1] overflow-hidden bg-gradient-to-br from-gray-900 via-slate-900 to-black ${className}`}>
      {/* Debug indicator - temporary */}
      <div className="absolute top-4 left-4 text-cyan-400 text-sm z-50 opacity-70">
        🤖 AURA Robot Active
      </div>

      {/* Grille de fond futuriste */}
      <motion.div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(99, 102, 241, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(99, 102, 241, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px'
        }}
        animate={{
          backgroundPosition: ['0px 0px', '80px 80px']
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
      />

      {/* Particules flottantes */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={`particle-${i}`}
          className="absolute w-1 h-1 bg-indigo-400 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            boxShadow: '0 0 6px rgba(99, 102, 241, 0.8)'
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.3, 1, 0.3],
            scale: [0.5, 1.2, 0.5]
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 3,
            ease: "easeInOut"
          }}
        />
      ))}

      {/* Robot AURA au centre-droit */}
      <div className="absolute right-10 top-1/2 transform -translate-y-1/2 opacity-80">
        <motion.div
          className="relative w-64 h-80"
          animate={{
            y: [-3, 3, -3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          {/* Aura énergétique autour du robot */}
          <motion.div
            className="absolute inset-0 rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, rgba(139, 92, 246, 0.1) 50%, transparent 70%)',
              filter: 'blur(20px)'
            }}
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.5, 0.8, 0.5]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />

          {/* Corps principal du robot */}
          <motion.div
            className="relative z-10 w-32 h-48 mx-auto"
            animate={{
              rotateY: [-2, 2, -2],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            {/* Torse futuriste avec finitions métalliques */}
            <motion.div
              className="w-full h-32 rounded-2xl relative overflow-hidden border border-slate-600"
              style={{
                background: `
                  linear-gradient(135deg,
                    rgba(15, 23, 42, 0.95) 0%,
                    rgba(30, 41, 59, 0.9) 25%,
                    rgba(71, 85, 105, 0.8) 50%,
                    rgba(30, 41, 59, 0.9) 75%,
                    rgba(15, 23, 42, 0.95) 100%
                  ),
                  linear-gradient(45deg, transparent 30%, rgba(148, 163, 184, 0.1) 50%, transparent 70%)
                `,
                boxShadow: `
                  0 0 20px rgba(99, 102, 241, 0.3),
                  inset 0 0 20px rgba(255, 255, 255, 0.08),
                  inset 0 1px 0 rgba(255, 255, 255, 0.15),
                  inset 0 -1px 0 rgba(0, 0, 0, 0.5)
                `
              }}
            >
              {/* Lignes néon sur le torse */}
              <motion.div
                className="absolute top-4 left-1/2 transform -translate-x-1/2 w-16 h-0.5 bg-gradient-to-r from-transparent via-indigo-400 to-transparent"
                animate={{
                  opacity: [0.5, 1, 0.5],
                  scaleX: [0.8, 1.2, 0.8]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              <motion.div
                className="absolute top-8 left-1/2 transform -translate-x-1/2 w-12 h-0.5 bg-gradient-to-r from-transparent via-violet-400 to-transparent"
                animate={{
                  opacity: [0.5, 1, 0.5],
                  scaleX: [1.2, 0.8, 1.2]
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.3
                }}
              />

              {/* Panneau central lumineux */}
              <motion.div
                className="absolute bottom-4 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg"
                style={{
                  boxShadow: '0 0 15px rgba(99, 102, 241, 0.8)'
                }}
                animate={{
                  boxShadow: [
                    '0 0 15px rgba(99, 102, 241, 0.8)',
                    '0 0 25px rgba(139, 92, 246, 1)',
                    '0 0 15px rgba(99, 102, 241, 0.8)'
                  ]
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </motion.div>

            {/* Tête futuriste avec visage pixelisé et finition chrome */}
            <motion.div
              className="absolute -top-8 left-1/2 transform -translate-x-1/2 w-20 h-20 rounded-xl relative overflow-hidden border border-slate-500"
              style={{
                background: `
                  linear-gradient(135deg,
                    rgba(51, 65, 85, 0.95) 0%,
                    rgba(71, 85, 105, 0.9) 30%,
                    rgba(148, 163, 184, 0.8) 50%,
                    rgba(71, 85, 105, 0.9) 70%,
                    rgba(51, 65, 85, 0.95) 100%
                  )
                `,
                boxShadow: `
                  0 0 15px rgba(99, 102, 241, 0.4),
                  inset 0 0 10px rgba(255, 255, 255, 0.1),
                  inset 0 1px 0 rgba(255, 255, 255, 0.2),
                  inset 0 -1px 0 rgba(0, 0, 0, 0.6)
                `
              }}
              animate={{
                rotateX: [-1, 1, -1],
                rotateY: [-3, 3, -3]
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              {/* Visage pixelisé AURA avec motifs plus complexes */}
              <div className="absolute inset-2 grid grid-cols-8 grid-rows-8 gap-0.5">
                {[...Array(64)].map((_, i) => {
                  const row = Math.floor(i / 8);
                  const col = i % 8;
                  const isEyeArea = (row === 2 || row === 3) && (col === 2 || col === 5);
                  const isMouthArea = (row === 5 || row === 6) && (col >= 2 && col <= 5);
                  const isActive = isEyeArea || isMouthArea || Math.random() > 0.8;

                  return (
                    <motion.div
                      key={`pixel-${i}`}
                      className={`rounded-sm ${isEyeArea ? 'bg-cyan-400' : isMouthArea ? 'bg-purple-400' : 'bg-indigo-400'}`}
                      style={{
                        opacity: isActive ? 1 : 0
                      }}
                      animate={{
                        opacity: isEyeArea ? [0.8, 1, 0.8] : [0, 1, 0],
                        backgroundColor: isEyeArea
                          ? ['rgb(34, 211, 238)', 'rgb(99, 102, 241)', 'rgb(34, 211, 238)']
                          : isMouthArea
                          ? ['rgb(139, 92, 246)', 'rgb(168, 85, 247)', 'rgb(139, 92, 246)']
                          : [
                              'rgb(99, 102, 241)',
                              'rgb(139, 92, 246)',
                              'rgb(59, 130, 246)',
                              'rgb(99, 102, 241)'
                            ],
                        scale: isEyeArea ? [1, 1.2, 1] : [0.8, 1, 0.8]
                      }}
                      transition={{
                        duration: isEyeArea ? 1.5 : (1 + Math.random()),
                        repeat: Infinity,
                        delay: isEyeArea ? 0 : Math.random() * 3,
                        ease: "easeInOut"
                      }}
                    />
                  );
                })}
              </div>

              {/* Yeux lumineux */}
              <motion.div
                className="absolute top-3 left-3 w-2 h-2 bg-cyan-400 rounded-full"
                animate={{
                  boxShadow: [
                    '0 0 5px rgba(34, 211, 238, 1)',
                    '0 0 15px rgba(34, 211, 238, 1)',
                    '0 0 5px rgba(34, 211, 238, 1)'
                  ]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              <motion.div
                className="absolute top-3 right-3 w-2 h-2 bg-cyan-400 rounded-full"
                animate={{
                  boxShadow: [
                    '0 0 5px rgba(34, 211, 238, 1)',
                    '0 0 15px rgba(34, 211, 238, 1)',
                    '0 0 5px rgba(34, 211, 238, 1)'
                  ]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.1
                }}
              />
            </motion.div>

            {/* Bras mécaniques articulés avec finition métallique */}
            <motion.div
              className="absolute top-8 -left-8 w-6 h-24 rounded-lg border border-slate-500"
              style={{
                transformOrigin: 'top center',
                background: `
                  linear-gradient(135deg,
                    rgba(15, 23, 42, 0.95) 0%,
                    rgba(30, 41, 59, 0.9) 25%,
                    rgba(71, 85, 105, 0.7) 50%,
                    rgba(30, 41, 59, 0.9) 75%,
                    rgba(15, 23, 42, 0.95) 100%
                  )
                `,
                boxShadow: `
                  0 0 10px rgba(99, 102, 241, 0.3),
                  inset 0 0 8px rgba(255, 255, 255, 0.05),
                  inset 0 1px 0 rgba(255, 255, 255, 0.1)
                `
              }}
              animate={{
                rotate: [-10, 10, -10],
                y: [0, -2, 0]
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              {/* Joint articulé lumineux */}
              <motion.div
                className="absolute top-2 left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full border-2 border-slate-400"
                style={{
                  background: `
                    radial-gradient(circle,
                      rgba(99, 102, 241, 0.8) 0%,
                      rgba(71, 85, 105, 0.9) 70%,
                      rgba(15, 23, 42, 1) 100%
                    )
                  `
                }}
                animate={{
                  boxShadow: [
                    '0 0 5px rgba(99, 102, 241, 0.8), inset 0 0 3px rgba(255, 255, 255, 0.3)',
                    '0 0 12px rgba(99, 102, 241, 1), inset 0 0 6px rgba(255, 255, 255, 0.5)',
                    '0 0 5px rgba(99, 102, 241, 0.8), inset 0 0 3px rgba(255, 255, 255, 0.3)'
                  ],
                  rotate: [0, 360]
                }}
                transition={{
                  boxShadow: { duration: 1.5, repeat: Infinity, ease: "easeInOut" },
                  rotate: { duration: 8, repeat: Infinity, ease: "linear" }
                }}
              />

              {/* Avant-bras articulé */}
              <motion.div
                className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-4 h-16 rounded-lg border border-slate-600"
                style={{
                  transformOrigin: 'top center',
                  background: `
                    linear-gradient(180deg,
                      rgba(30, 41, 59, 0.9) 0%,
                      rgba(15, 23, 42, 1) 50%,
                      rgba(0, 0, 0, 1) 100%
                    )
                  `,
                  boxShadow: `
                    inset 0 0 5px rgba(255, 255, 255, 0.05),
                    inset 0 1px 0 rgba(255, 255, 255, 0.1)
                  `
                }}
                animate={{
                  rotate: [-5, 15, -5]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5
                }}
              >
                {/* Joint du coude */}
                <motion.div
                  className="absolute top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-indigo-500 rounded-full border border-slate-500"
                  animate={{
                    boxShadow: [
                      '0 0 3px rgba(99, 102, 241, 0.6)',
                      '0 0 8px rgba(99, 102, 241, 1)',
                      '0 0 3px rgba(99, 102, 241, 0.6)'
                    ]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.3
                  }}
                />
              </motion.div>
            </motion.div>

            {/* Bras droit avec finition métallique */}
            <motion.div
              className="absolute top-8 -right-8 w-6 h-24 rounded-lg border border-slate-500"
              style={{
                transformOrigin: 'top center',
                background: `
                  linear-gradient(135deg,
                    rgba(15, 23, 42, 0.95) 0%,
                    rgba(30, 41, 59, 0.9) 25%,
                    rgba(71, 85, 105, 0.7) 50%,
                    rgba(30, 41, 59, 0.9) 75%,
                    rgba(15, 23, 42, 0.95) 100%
                  )
                `,
                boxShadow: `
                  0 0 10px rgba(99, 102, 241, 0.3),
                  inset 0 0 8px rgba(255, 255, 255, 0.05),
                  inset 0 1px 0 rgba(255, 255, 255, 0.1)
                `
              }}
              animate={{
                rotate: [10, -10, 10],
                y: [0, -2, 0]
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              {/* Joint articulé lumineux */}
              <motion.div
                className="absolute top-2 left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full border-2 border-slate-400"
                style={{
                  background: `
                    radial-gradient(circle,
                      rgba(99, 102, 241, 0.8) 0%,
                      rgba(71, 85, 105, 0.9) 70%,
                      rgba(15, 23, 42, 1) 100%
                    )
                  `
                }}
                animate={{
                  boxShadow: [
                    '0 0 5px rgba(99, 102, 241, 0.8), inset 0 0 3px rgba(255, 255, 255, 0.3)',
                    '0 0 12px rgba(99, 102, 241, 1), inset 0 0 6px rgba(255, 255, 255, 0.5)',
                    '0 0 5px rgba(99, 102, 241, 0.8), inset 0 0 3px rgba(255, 255, 255, 0.3)'
                  ],
                  rotate: [360, 0]
                }}
                transition={{
                  boxShadow: { duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: 0.2 },
                  rotate: { duration: 8, repeat: Infinity, ease: "linear" }
                }}
              />

              {/* Avant-bras articulé */}
              <motion.div
                className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-4 h-16 rounded-lg border border-slate-600"
                style={{
                  transformOrigin: 'top center',
                  background: `
                    linear-gradient(180deg,
                      rgba(30, 41, 59, 0.9) 0%,
                      rgba(15, 23, 42, 1) 50%,
                      rgba(0, 0, 0, 1) 100%
                    )
                  `,
                  boxShadow: `
                    inset 0 0 5px rgba(255, 255, 255, 0.05),
                    inset 0 1px 0 rgba(255, 255, 255, 0.1)
                  `
                }}
                animate={{
                  rotate: [5, -15, 5]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.7
                }}
              >
                {/* Joint du coude */}
                <motion.div
                  className="absolute top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-indigo-500 rounded-full border border-slate-500"
                  animate={{
                    boxShadow: [
                      '0 0 3px rgba(99, 102, 241, 0.6)',
                      '0 0 8px rgba(99, 102, 241, 1)',
                      '0 0 3px rgba(99, 102, 241, 0.6)'
                    ]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.5
                  }}
                />
              </motion.div>
            </motion.div>

            {/* Jambes avec finition métallique */}
            <motion.div
              className="absolute bottom-0 left-1/4 transform -translate-x-1/2 w-5 h-20 rounded-lg border border-slate-600"
              style={{
                background: `
                  linear-gradient(180deg,
                    rgba(30, 41, 59, 0.9) 0%,
                    rgba(15, 23, 42, 1) 50%,
                    rgba(0, 0, 0, 1) 100%
                  )
                `,
                boxShadow: `
                  inset 0 0 5px rgba(255, 255, 255, 0.05),
                  inset 0 1px 0 rgba(255, 255, 255, 0.1)
                `
              }}
              animate={{
                scaleY: [1, 0.98, 1]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              {/* Genou lumineux */}
              <motion.div
                className="absolute top-8 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-violet-500 rounded-full border border-slate-500"
                animate={{
                  boxShadow: [
                    '0 0 3px rgba(139, 92, 246, 0.6)',
                    '0 0 8px rgba(139, 92, 246, 1)',
                    '0 0 3px rgba(139, 92, 246, 0.6)'
                  ]
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </motion.div>
            <motion.div
              className="absolute bottom-0 right-1/4 transform translate-x-1/2 w-5 h-20 rounded-lg border border-slate-600"
              style={{
                background: `
                  linear-gradient(180deg,
                    rgba(30, 41, 59, 0.9) 0%,
                    rgba(15, 23, 42, 1) 50%,
                    rgba(0, 0, 0, 1) 100%
                  )
                `,
                boxShadow: `
                  inset 0 0 5px rgba(255, 255, 255, 0.05),
                  inset 0 1px 0 rgba(255, 255, 255, 0.1)
                `
              }}
              animate={{
                scaleY: [1, 0.98, 1]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.2
              }}
            >
              {/* Genou lumineux */}
              <motion.div
                className="absolute top-8 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-violet-500 rounded-full border border-slate-500"
                animate={{
                  boxShadow: [
                    '0 0 3px rgba(139, 92, 246, 0.6)',
                    '0 0 8px rgba(139, 92, 246, 1)',
                    '0 0 3px rgba(139, 92, 246, 0.6)'
                  ]
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.2
                }}
              />
            </motion.div>
          </motion.div>

          {/* Effets de lumière autour du robot */}
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={`light-${i}`}
              className="absolute w-1 h-1 bg-indigo-400 rounded-full"
              style={{
                left: `${50 + Math.cos(i * 45 * Math.PI / 180) * 80}px`,
                top: `${50 + Math.sin(i * 45 * Math.PI / 180) * 80}px`,
                boxShadow: '0 0 8px rgba(99, 102, 241, 0.8)'
              }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0.5, 1.5, 0.5]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.2,
                ease: "easeInOut"
              }}
            />
          ))}
        </motion.div>
      </div>

      {/* Rayons de lumière néon sophistiqués */}
      <motion.div
        className="absolute top-1/4 right-32 w-96 h-0.5"
        style={{
          background: 'linear-gradient(to right, transparent, rgba(99, 102, 241, 0.6), rgba(139, 92, 246, 0.4), transparent)',
          filter: 'blur(0.5px)'
        }}
        animate={{
          scaleX: [0.5, 1.5, 0.5],
          opacity: [0.3, 0.8, 0.3]
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute top-3/4 right-40 w-80 h-0.5"
        style={{
          background: 'linear-gradient(to right, transparent, rgba(139, 92, 246, 0.6), rgba(59, 130, 246, 0.4), transparent)',
          filter: 'blur(0.5px)'
        }}
        animate={{
          scaleX: [1.5, 0.5, 1.5],
          opacity: [0.8, 0.3, 0.8]
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
      />

      {/* Éclairage d'ambiance global */}
      <motion.div
        className="absolute top-1/3 right-0 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(99, 102, 241, 0.1) 0%, rgba(139, 92, 246, 0.05) 50%, transparent 80%)',
          filter: 'blur(30px)'
        }}
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.4, 0.7, 0.4]
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Faisceau de lumière depuis le robot */}
      <motion.div
        className="absolute top-1/2 right-20 w-2 h-40 transform -translate-y-1/2 origin-bottom"
        style={{
          background: 'linear-gradient(to top, rgba(99, 102, 241, 0.4), transparent)',
          filter: 'blur(1px)',
          transform: 'rotate(75deg)'
        }}
        animate={{
          opacity: [0.2, 0.6, 0.2],
          scaleY: [0.8, 1.2, 0.8]
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5
        }}
      />
    </div>
  );
};

export default AuraRobotBackground;
