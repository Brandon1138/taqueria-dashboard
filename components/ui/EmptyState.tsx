import React from 'react';
import Card from './Card';
import { Button } from './Button';

interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  action?: { label: string; onClick: () => void };
}

export const EmptyState: React.FC<EmptyStateProps> = ({ icon, title, description, action }) => {
  return (
    <Card
      hoverable={false}
      className="p-10 flex flex-col items-center justify-center text-center animate-fade-in opacity-0"
      style={{ animation: 'fadeIn 0.5s ease-out forwards' }}
    >
      <div className="text-neutral-500" style={{ width: 64, height: 64 }}>
        {icon}
      </div>
      <h3 className="mt-4 text-xl font-bold font-mono text-neutral-300">{title}</h3>
      <p className="mt-2 text-sm text-neutral-400">{description}</p>
      {action && (
        <div className="mt-4">
          <Button variant="secondary" onClick={action.onClick}>{action.label}</Button>
        </div>
      )}
    </Card>
  );
};

export default EmptyState;

