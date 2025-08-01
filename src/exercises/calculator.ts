import { ExerciseResult } from './interfaces';

export const calculateExercises = (
  dailyHours: number[],
  target: number
): ExerciseResult => {
  const trainingDays = dailyHours.filter(h => h > 0).length;
  const totalHours = dailyHours.reduce((sum, h) => sum + h, 0);
  const average = totalHours / dailyHours.length;

  // Lógica simplificada de rating
  let rating: number;
  let ratingDescription: string;

  if (average >= target) {
    rating = 3;
    ratingDescription = '¡Meta alcanzada!';
  } else if (average >= target * 0.5) {
    rating = 2;
    ratingDescription = 'Buen esfuerzo';
  } else {
    rating = 1;
    ratingDescription = 'Necesitas más constancia';
  }

  return {
    periodLength: dailyHours.length,
    trainingDays,
    success: average >= target,
    rating,
    ratingDescription,
    target,
    average: parseFloat(average.toFixed(2)),
  };
};