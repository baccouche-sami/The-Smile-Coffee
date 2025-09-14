import React, { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Bell, Check, X, Clock } from 'lucide-react';
import { api } from '@/lib/api';

interface ServerAlert {
  id: number;
  attributes: {
    tableNumber: number;
    message: string;
    status: 'pending' | 'completed';
    createdAt: string;
    updatedAt: string;
  };
}

export const ServerInterface = (): JSX.Element => {
  const queryClient = useQueryClient();
  const [refreshInterval, setRefreshInterval] = useState(5000); // 5 seconds

  // Fetch server alerts
  const { data: alertsData, isLoading } = useQuery({
    queryKey: ['server-alerts'],
    queryFn: () => api.calls.getAll(),
    refetchInterval: refreshInterval,
  });

  // Update alert status mutation
  const updateStatusMutation = useMutation({
    mutationFn: ({ id, status }: { id: number; status: 'pending' | 'completed' }) =>
      api.calls.updateStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['server-alerts'] });
    },
  });

  // Delete alert mutation
  const deleteAlertMutation = useMutation({
    mutationFn: (id: number) => api.calls.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['server-alerts'] });
    },
  });

  const handleCompleteAlert = (alert: ServerAlert) => {
    updateStatusMutation.mutate({ id: alert.id, status: 'completed' });
  };

  const handleDeleteAlert = (alertId: number) => {
    deleteAlertMutation.mutate(alertId);
  };

  const alerts = alertsData?.data || [];
  const pendingAlerts = alerts.filter((alert: ServerAlert) => alert.attributes.status === 'pending');
  const completedAlerts = alerts.filter((alert: ServerAlert) => alert.attributes.status === 'completed');

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString('fr-FR', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-xl">Chargement...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Header */}
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Interface Serveur</h1>
            <p className="text-gray-600 mt-2">Gestion des alertes de tables</p>
          </div>
          <div className="flex items-center space-x-4">
            <Badge variant="secondary" className="text-sm">
              {pendingAlerts.length} alertes en attente
            </Badge>
            <Button
              variant="outline"
              onClick={() => setRefreshInterval(prev => prev === 5000 ? 1000 : 5000)}
            >
              {refreshInterval === 5000 ? 'Rafraîchissement lent' : 'Rafraîchissement rapide'}
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Pending Alerts */}
          <Card>
            <CardHeader className="bg-yellow-50 border-b">
              <CardTitle className="flex items-center space-x-2">
                <Bell className="w-5 h-5 text-yellow-600" />
                <span>Alertes en attente</span>
                <Badge variant="destructive">{pendingAlerts.length}</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {pendingAlerts.length === 0 ? (
                <div className="p-6 text-center text-gray-500">
                  Aucune alerte en attente
                </div>
              ) : (
                <div className="divide-y">
                  {pendingAlerts.map((alert: ServerAlert) => (
                    <div key={alert.id} className="p-4 hover:bg-gray-50">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <Badge variant="outline" className="font-bold">
                              Table {alert.attributes.tableNumber.toString().padStart(2, '0')}
                            </Badge>
                            <span className="text-sm text-gray-500">
                              {formatTime(alert.attributes.createdAt)}
                            </span>
                          </div>
                          <p className="text-gray-900">{alert.attributes.message}</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button
                            size="sm"
                            onClick={() => handleCompleteAlert(alert)}
                            disabled={updateStatusMutation.isPending}
                            className="bg-green-600 hover:bg-green-700"
                          >
                            <Check className="w-4 h-4 mr-1" />
                            Terminé
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleDeleteAlert(alert.id)}
                            disabled={deleteAlertMutation.isPending}
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Completed Alerts */}
          <Card>
            <CardHeader className="bg-green-50 border-b">
              <CardTitle className="flex items-center space-x-2">
                <Check className="w-5 h-5 text-green-600" />
                <span>Alertes terminées</span>
                <Badge variant="secondary">{completedAlerts.length}</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {completedAlerts.length === 0 ? (
                <div className="p-6 text-center text-gray-500">
                  Aucune alerte terminée
                </div>
              ) : (
                <div className="divide-y">
                  {completedAlerts.slice(0, 10).map((alert: ServerAlert) => (
                    <div key={alert.id} className="p-4 hover:bg-gray-50">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <Badge variant="outline" className="font-bold">
                              Table {alert.attributes.tableNumber.toString().padStart(2, '0')}
                            </Badge>
                            <span className="text-sm text-gray-500">
                              Terminé à {formatTime(alert.attributes.updatedAt)}
                            </span>
                          </div>
                          <p className="text-gray-900">{alert.attributes.message}</p>
                        </div>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleDeleteAlert(alert.id)}
                          disabled={deleteAlertMutation.isPending}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Instructions */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Instructions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="flex items-start space-x-2">
                <Bell className="w-4 h-4 text-yellow-600 mt-0.5" />
                <div>
                  <strong>Nouvelle alerte :</strong> Une table a besoin d'un serveur
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <Check className="w-4 h-4 text-green-600 mt-0.5" />
                <div>
                  <strong>Terminé :</strong> Cliquez quand vous avez pris en charge la table
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <X className="w-4 h-4 text-gray-600 mt-0.5" />
                <div>
                  <strong>Supprimer :</strong> Retirez l'alerte de la liste
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}; 