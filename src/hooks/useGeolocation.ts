import { useState, useEffect } from 'react';
import { useCafeConfig } from './useCafeConfig';

interface GeolocationState {
  latitude: number | null;
  longitude: number | null;
  error: string | null;
  loading: boolean;
  permission: PermissionState | null;
  isValid: boolean | null;
  distance: number | null;
}

interface GeolocationOptions {
  enableHighAccuracy?: boolean;
  timeout?: number;
  maximumAge?: number;
}

export const useGeolocation = (options: GeolocationOptions = {}) => {
  const { config, isLocationValid, calculateDistance } = useCafeConfig();
  
  const [state, setState] = useState<GeolocationState>({
    latitude: null,
    longitude: null,
    error: null,
    loading: false,
    permission: null,
    isValid: null,
    distance: null
  });

  const {
    enableHighAccuracy = true,
    timeout = 10000,
    maximumAge = 300000 // 5 minutes
  } = options;

  const getCurrentPosition = (): Promise<GeolocationPosition> => {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Géolocalisation non supportée par ce navigateur'));
        return;
      }

      setState(prev => ({ ...prev, loading: true, error: null }));

      navigator.geolocation.getCurrentPosition(
        (position) => {
          const latitude = position.coords.latitude;
          const longitude = position.coords.longitude;
          
          // Valider la position par rapport au café
          const isValid = isLocationValid(latitude, longitude);
          const distance = config ? calculateDistance(
            config.latitude,
            config.longitude,
            latitude,
            longitude
          ) : null;
          
          setState(prev => ({
            ...prev,
            latitude,
            longitude,
            loading: false,
            error: null,
            isValid,
            distance
          }));

          resolve(position);
        },
        (error) => {
          let errorMessage = 'Erreur de géolocalisation';
          
          switch (error.code) {
            case error.PERMISSION_DENIED:
              errorMessage = 'Accès à la géolocalisation refusé. Veuillez autoriser l\'accès à votre position.';
              break;
            case error.POSITION_UNAVAILABLE:
              errorMessage = 'Position non disponible. Vérifiez votre connexion GPS.';
              break;
            case error.TIMEOUT:
              errorMessage = 'Délai d\'attente dépassé. Veuillez réessayer.';
              break;
            default:
              errorMessage = 'Erreur inconnue lors de la géolocalisation.';
              break;
          }

          setState(prev => ({
            ...prev,
            loading: false,
            error: errorMessage
          }));
          reject(new Error(errorMessage));
        },
        {
          enableHighAccuracy,
          timeout,
          maximumAge
        }
      );
    });
  };

  const checkPermission = async () => {
    if ('permissions' in navigator) {
      try {
        const permission = await navigator.permissions.query({ name: 'geolocation' as PermissionName });
        setState(prev => ({ ...prev, permission: permission.state }));
        
        permission.onchange = () => {
          setState(prev => ({ ...prev, permission: permission.state }));
        };
      } catch (error) {
        // Permissions non disponibles
      }
    }
  };

  const requestLocation = async (): Promise<{ latitude: number; longitude: number }> => {
    try {
      const position = await getCurrentPosition();
      return {
        latitude: position.coords.latitude,
        longitude: position.coords.longitude
      };
    } catch (error) {
      throw error;
    }
  };

  const clearLocation = () => {
    setState({
      latitude: null,
      longitude: null,
      error: null,
      loading: false,
      permission: null
    });
  };

  useEffect(() => {
    checkPermission();
  }, []);

  return {
    ...state,
    getCurrentPosition,
    requestLocation,
    clearLocation,
    checkPermission
  };
};
