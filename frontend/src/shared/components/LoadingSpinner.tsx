interface LoadingSpinnerProps {
  message?: string;
}

export default function LoadingSpinner({ message }: LoadingSpinnerProps) {
  return (
    <div>
      <p>{message ?? 'Cargando...'}</p>
    </div>
  );
}