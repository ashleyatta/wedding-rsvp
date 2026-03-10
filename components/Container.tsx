interface ContainerProps {
  children: React.ReactNode;
  className?: string;
}

export default function Container({ children, className = "" }: ContainerProps) {
  return (
    <div className={`min-h-screen flex items-center justify-center py-12 px-4 ${className}`}>
      <div className="w-full max-w-2xl mx-auto">
        {children}
      </div>
    </div>
  );
}