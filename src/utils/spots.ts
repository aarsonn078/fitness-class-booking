import type { FitnessClass } from '../types';

export function getSpotsLeft(fitnessClass: FitnessClass): number {
  return fitnessClass.capacity - fitnessClass.enrolled;
}