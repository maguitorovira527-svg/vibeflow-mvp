"use client";

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BatteryMedium, BatteryFull, BatteryLow, Wind, CheckCircle2, Circle } from 'lucide-react';
import { optimizeFlow, Task } from '@/lib/optimizeFlow';
import './globals.css';

const initialTasks: Task[] = [
  { id: '1', title: 'Написать архитектурный документ', intensity_level: 'Deep Work', duration: 90, completed: false },
  { id: '2', title: 'Ответить на email инвестора', intensity_level: 'Maintenance', duration: 15, completed: false },
  { id: '3', title: 'Очистить корзину загрузок', intensity_level: 'Low-Lift', duration: 10, completed: false },
  { id: '4', title: 'Рефакторинг API Supabase', intensity_level: 'Deep Work', duration: 120, completed: false },
  { id: '5', title: 'Оплата подписок сервера', intensity_level: 'Low-Lift', duration: 5, completed: false },
];

export default function VibeFlowDashboard() {
  const [energy, setEnergy] = useState<number>(7);
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  const optimizedTasks = useMemo(() => optimizeFlow(tasks, energy), [tasks, energy]);

  const toggleTask = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const getEnergyIcon = () => {
    if (energy >= 8) return <BatteryFull className="w-6 h-6 text-vibe-green-deep" />;
    if (energy >= 4) return <BatteryMedium className="w-6 h-6 text-vibe-green" />;
    return <BatteryLow className="w-6 h-6 text-vibe-charcoal-light" />;
  };

  return (
    <div className="min-h-screen bg-vibe-bg text-vibe-charcoal font-sans selection:bg-vibe-green-soft">
      <main className="max-w-3xl mx-auto px-6 py-16">
        
        <header className="flex items-center justify-between mb-16">
          <div className="flex items-center gap-3">
            <Wind className="w-8 h-8 text-vibe-green-deep" />
            <h1 className="text-2xl font-light tracking-wide">VibeFlow</h1>
          </div>
          <p className="text-sm font-medium text-vibe-charcoal-light uppercase tracking-widest">
            {new Date().toLocaleDateString('ru-RU', { weekday: 'long', month: 'short', day: 'numeric' })}
          </p>
        </header>

        <section className="mb-14 p-8 bg-white rounded-3xl shadow-soft border border-vibe-green-soft/30">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-medium flex items-center gap-3">
              Как вы себя чувствуете сейчас?
              {getEnergyIcon()}
            </h2>
            <span className="text-3xl font-light text-vibe-green-deep">{energy}/10</span>
          </div>
          <input 
            type="range" 
            min="1" max="10" 
            value={energy}
            onChange={(e) => setEnergy(Number(e.target.value))}
            className="w-full h-2 bg-vibe-green-soft rounded-lg appearance-none cursor-pointer accent-vibe-green-deep"
          />
          <p className="mt-4 text-sm text-vibe-charcoal-light">
            *Мы адаптируем ваш план, чтобы сохранить баланс и уберечь от выгорания.
          </p>
        </section>

        <section>
          <h3 className="text-lg font-medium mb-6">Ваш поток на сегодня</h3>
          
          <div className="space-y-4">
            <AnimatePresence mode="popLayout">
              {optimizedTasks.map((task) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  key={task.id}
                  className={`p-5 rounded-2xl flex items-center justify-between transition-colors
                    ${task.completed ? 'bg-transparent border border-dashed border-vibe-green-soft opacity-50' : 'bg-white shadow-sm border border-vibe-green-soft/20'}
                  `}
                >
                  <div className="flex items-center gap-4">
                    <button 
                      onClick={() => toggleTask(task.id)}
                      className="text-vibe-green-deep hover:scale-110 transition-transform focus:outline-none"
                    >
                      {task.completed ? <CheckCircle2 className="w-6 h-6" /> : <Circle className="w-6 h-6" />}
                    </button>
                    <div>
                      <p className={`text-base ${task.completed ? 'line-through text-vibe-charcoal-light' : 'font-medium'}`}>
                        {task.title}
                      </p>
                      <div className="flex gap-3 mt-1 text-xs text-vibe-charcoal-light">
                        <span className="flex items-center gap-1">
                          <span className={`w-2 h-2 rounded-full ${
                            task.intensity_level === 'Deep Work' ? 'bg-red-400' :
                            task.intensity_level === 'Maintenance' ? 'bg-yellow-400' : 'bg-green-400'
                          }`} />
                          {task.intensity_level}
                        </span>
                        <span>•</span>
                        <span>{task.duration} мин</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </section>

      </main>
    </div>
  );
}
