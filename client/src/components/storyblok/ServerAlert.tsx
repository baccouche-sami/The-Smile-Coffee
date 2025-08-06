import React from 'react';
import { storyblokEditable } from '@storyblok/react';

interface ServerAlertProps {
  blok: {
    tableNumber: number;
    message: string;
    timestamp: string;
    status: 'pending' | 'completed';
    completedAt?: string;
  };
}

export const ServerAlert: React.FC<ServerAlertProps> = ({ blok }) => {
  return (
    <div {...storyblokEditable(blok)} className="p-4 border rounded-lg mb-4">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <span className="font-bold text-lg">
              Table {blok.tableNumber.toString().padStart(2, '0')}
            </span>
            <span className="text-sm text-gray-500">
              {new Date(blok.timestamp).toLocaleTimeString('fr-FR')}
            </span>
            {blok.status === 'completed' && blok.completedAt && (
              <span className="text-sm text-green-600">
                Terminé à {new Date(blok.completedAt).toLocaleTimeString('fr-FR')}
              </span>
            )}
          </div>
          <p className="text-gray-900">{blok.message}</p>
        </div>
        <div className="ml-4">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
            blok.status === 'pending' 
              ? 'bg-yellow-100 text-yellow-800' 
              : 'bg-green-100 text-green-800'
          }`}>
            {blok.status === 'pending' ? 'En attente' : 'Terminé'}
          </span>
        </div>
      </div>
    </div>
  );
}; 