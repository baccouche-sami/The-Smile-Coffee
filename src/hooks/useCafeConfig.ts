import { useState, useEffect } from 'react';

interface CafeConfig {
  name: string;
  latitude: number;
  longitude: number;
  radius: number;
}

interface UseCafeConfigReturn {
  config: CafeConfig | null;
  loading: boolean;
  error: string | null;
  updateConfig: (newConfig: Partial<CafeConfig>) => Promise<void>;
  isLocationValid: (latitude: number, longitude: number) => boolean;
  calculateDistance: (lat1: number, lon1: number, lat2: number, lon2: number) => number;
}

// Configuration par défaut depuis les variables d'environnement
const DEFAULT_CONFIG: CafeConfig = {
  name: import.meta.env.VITE_CAFE_NAME,
  latitude: parseFloat(import.meta.env.VITE_CAFE_LATITUDE),
  longitude: parseFloat(import.meta.env.VITE_CAFE_LONGITUDE),
  radius: parseInt(import.meta.env.VITE_CAFE_RADIUS), // 50km pour les tests
};

export function useCafeConfig(): UseCafeConfigReturn {
  const [config, setConfig] = useState<CafeConfig | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fonction pour calculer la distance entre deux points
  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
    const R = 6371e3; // Rayon de la Terre en mètres
    const φ1 = lat1 * Math.PI / 180;
    const φ2 = lat2 * Math.PI / 180;
    const Δφ = (lat2 - lat1) * Math.PI / 180;
    const Δλ = (lon2 - lon1) * Math.PI / 180;

    const a = Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
      Math.cos(φ1) * Math.cos(φ2) *
      Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c; // Distance en mètres
  };

  // Fonction pour valider si la position est dans la zone autorisée
  const isLocationValid = (latitude: number, longitude: number): boolean => {
    if (!config) {
      return false;
    }
    
    const distance = calculateDistance(
      config.latitude,
      config.longitude,
      latitude,
      longitude
    );
    
    return distance <= config.radius;
  };

  // Charger la configuration depuis l'API
  const loadConfig = async () => {
    try {
      setLoading(true);
      setError(null);

      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:1337';
      const response = await fetch(`${apiUrl}/api/cafe-configs/active`);
      
      if (response.ok) {
        const result = await response.json();
        setConfig(result.data);
      } else {
        // Utiliser la configuration par défaut si l'API n'est pas disponible
        setConfig(DEFAULT_CONFIG);
      }
    } catch (err) {
      setConfig(DEFAULT_CONFIG);
    } finally {
      setLoading(false);
    }
  };

  // Mettre à jour la configuration
  const updateConfig = async (newConfig: Partial<CafeConfig>) => {
    try {
      setError(null);

      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:1337';
      const response = await fetch(`${apiUrl}/api/cafe-configs/upsert`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          data: {
            ...config,
            ...newConfig,
          },
        }),
      });

      if (response.ok) {
        const result = await response.json();
        setConfig(result.data);
      } else {
        throw new Error('Erreur lors de la mise à jour de la configuration');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erreur inconnue';
      setError(errorMessage);
    }
  };

  // Charger la configuration au montage du composant
  useEffect(() => {
    loadConfig();
  }, []);

  return {
    config,
    loading,
    error,
    updateConfig,
    isLocationValid,
    calculateDistance,
  };
}
