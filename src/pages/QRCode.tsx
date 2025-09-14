import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { QrCode, Smartphone, Monitor } from 'lucide-react';

export const QRCode = (): JSX.Element => {
  const baseUrl = window.location.origin;
  const menuUrl = `${baseUrl}/dynamic`;
  const serverUrl = `${baseUrl}/server`;

  const generateQRCode = (text: string, size: number = 200) => {
    // Simple QR code generation using a service
    return `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(text)}`;
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Codes QR The Smile Coffee</h1>
          <p className="text-gray-600">Scannez pour accéder au menu ou à l'interface serveur</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Menu QR Code */}
          <Card>
            <CardHeader className="text-center">
              <CardTitle className="flex items-center justify-center space-x-2">
                <Smartphone className="w-5 h-5" />
                <span>Menu Client</span>
              </CardTitle>
              <p className="text-sm text-gray-600">
                Pour que les clients consultent le menu
              </p>
            </CardHeader>
            <CardContent className="text-center">
              <div className="mb-4">
                <img
                  src={generateQRCode(menuUrl)}
                  alt="QR Code Menu"
                  className="mx-auto border-2 border-gray-200 rounded-lg"
                />
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium text-gray-900">URL du menu</p>
                <p className="text-xs text-gray-500 break-all bg-gray-50 p-2 rounded">
                  {menuUrl}
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => navigator.clipboard.writeText(menuUrl)}
                >
                  Copier l'URL
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Server Interface QR Code */}
          <Card>
            <CardHeader className="text-center">
              <CardTitle className="flex items-center justify-center space-x-2">
                <Monitor className="w-5 h-5" />
                <span>Interface Serveur</span>
              </CardTitle>
              <p className="text-sm text-gray-600">
                Pour que les serveurs gèrent les alertes
              </p>
            </CardHeader>
            <CardContent className="text-center">
              <div className="mb-4">
                <img
                  src={generateQRCode(serverUrl)}
                  alt="QR Code Serveur"
                  className="mx-auto border-2 border-gray-200 rounded-lg"
                />
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium text-gray-900">URL de l'interface serveur</p>
                <p className="text-xs text-gray-500 break-all bg-gray-50 p-2 rounded">
                  {serverUrl}
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => navigator.clipboard.writeText(serverUrl)}
                >
                  Copier l'URL
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Instructions */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <QrCode className="w-5 h-5" />
              <span>Instructions d'utilisation</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold mb-2">Pour les clients :</h3>
                <ol className="list-decimal list-inside space-y-1 text-sm text-gray-600">
                  <li>Scannez le QR code "Menu Client"</li>
                  <li>Consultez le menu et les prix</li>
                  <li>Sélectionnez votre numéro de table</li>
                  <li>Appuyez sur "Demander un serveur"</li>
                  <li>Le serveur sera alerté automatiquement</li>
                </ol>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Pour les serveurs :</h3>
                <ol className="list-decimal list-inside space-y-1 text-sm text-gray-600">
                  <li>Scannez le QR code "Interface Serveur"</li>
                  <li>Consultez les alertes en temps réel</li>
                  <li>Cliquez "Terminé" quand vous prenez en charge</li>
                  <li>Les alertes se rafraîchissent automatiquement</li>
                </ol>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}; 