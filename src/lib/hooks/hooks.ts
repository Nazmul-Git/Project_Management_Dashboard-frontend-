// src/lib/hooks.ts
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from '../store';

/**
 * Typed version of useDispatch hook
 * @returns AppDispatch type that includes thunk middleware types
 */
export const useAppDispatch = () => useDispatch<AppDispatch>();

/**
 * Typed version of useSelector hook
 * @returns TypedUseSelectorHook with RootState type
 */
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;