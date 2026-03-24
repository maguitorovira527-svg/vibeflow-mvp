export type TaskIntensity = 'Low-Lift' | 'Maintenance' | 'Deep Work';

export interface Task {
  id: string;
  title: string;
  intensity_level: TaskIntensity;
  duration: number; // in minutes
  completed: boolean;
}

/**
 * Оптимизирует список задач в зависимости от уровня энергии пользователя.
 */
export function optimizeFlow(tasks: Task[], energyScore: number): Task[] {
  const intensityWeights: Record<TaskIntensity, number> = {
    'Deep Work': 3,
    'Maintenance': 2,
    'Low-Lift': 1,
  };

  return [...tasks].sort((a, b) => {
    if (a.completed !== b.completed) return a.completed ? 1 : -1;

    const weightA = intensityWeights[a.intensity_level];
    const weightB = intensityWeights[b.intensity_level];

    if (energyScore >= 8) {
      return weightB - weightA;
    } else if (energyScore >= 4) {
      const optimalWeight = 2; 
      return Math.abs(optimalWeight - weightA) - Math.abs(optimalWeight - weightB);
    } else {
      return weightA - weightB;
    }
  });
}
