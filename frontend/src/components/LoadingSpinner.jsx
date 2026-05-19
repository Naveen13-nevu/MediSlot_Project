import { FiLoader } from 'react-icons/fi';

const sizes = {
  sm: 'h-5 w-5',
  md: 'h-8 w-8',
  lg: 'h-12 w-12',
};

export default function LoadingSpinner({ size = 'md', className = '' }) {
  return (
    <FiLoader
      className={`animate-spin text-primary-600 ${sizes[size]} ${className}`}
      aria-label="Loading"
    />
  );
}
