/**
 * Type Definitions
 * 
 * @description Central location for all TypeScript interfaces and type definitions
 * used throughout the application, following design system patterns.
 */

// Component Variants
export type ButtonVariant = 'primary' | 'secondary' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';
export type InputType = 'text' | 'email' | 'password' | 'number' | 'tel';

// Button Component Props
export interface ButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: React.ReactNode;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  'aria-label'?: string;
}

// Card Component Props
export interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

// Input Component Props
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  type?: InputType;
  placeholder?: string;
  value?: string;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  required?: boolean;
  'aria-label'?: string;
}

// Badge Component Props
export interface BadgeProps {
  children: React.ReactNode;
  className?: string;
}

// Counter Hook State
export interface CounterState {
  count: number;
}

// Counter Hook Result
export interface CounterResult extends CounterState {
  increment: () => void;
  decrement: () => void;
  reset: () => void;
}

// Error Boundary State
export interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

export interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  onError?: (error: Error, errorInfo: React.ErrorInfo) => void;
}
