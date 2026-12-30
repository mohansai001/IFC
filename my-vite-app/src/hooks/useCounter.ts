/**
 * useCounter Hook
 * 
 * @description Custom hook for managing counter state with increment, decrement, and reset functions.
 * Demonstrates hook composition and state management pattern.
 * 
 * Features:
 * - Initialize with custom starting value
 * - Increment counter
 * - Decrement counter
 * - Reset to initial value
 * - Memoized return value for performance
 * 
 * @hook
 * @example
 * const { count, increment, decrement, reset } = useCounter(0);
 * 
 * @param {number} [initialValue=0] - Initial counter value
 * @returns {Object} Counter state and functions
 * @returns {number} count - Current counter value
 * @returns {function} increment - Increment counter by 1
 * @returns {function} decrement - Decrement counter by 1
 * @returns {function} reset - Reset counter to initial value
 */
import { useState, useCallback } from 'react';
import type { CounterResult } from '../types';

function useCounter(initialValue: number = 0): CounterResult {
  const [count, setCount] = useState<number>(initialValue);

  const increment = useCallback(() => {
    setCount((prev) => prev + 1);
  }, []);

  const decrement = useCallback(() => {
    setCount((prev) => prev - 1);
  }, []);

  const reset = useCallback(() => {
    setCount(initialValue);
  }, [initialValue]);

  return { count, increment, decrement, reset };
}

export default useCounter;
