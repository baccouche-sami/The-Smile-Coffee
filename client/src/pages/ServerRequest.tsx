import React, { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Bell } from "lucide-react";

export const ServerRequest = (): JSX.Element => {
  const [, setLocation] = useLocation();
  const [tableNumber, setTableNumber] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const [isRequestSent, setIsRequestSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate sending request
    setIsRequestSent(true);
    setTimeout(() => {
      setIsRequestSent(false);
      setLocation('/');
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-[#1e1e1e] relative">
      {/* Background logo */}
      <img
        className="absolute inset-0 w-full h-full object-cover opacity-10"
        alt="Trans logo"
        src="/figmaAssets/trans-logo-.svg"
      />

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between p-4 lg:p-6">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setLocation('/')}
          className="text-white hover:bg-[#8b5e3c]/20"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Retour
        </Button>
      </header>

      <div className="relative z-10 flex items-center justify-center px-4 pt-8">
        <div className="max-w-md w-full">
          {!isRequestSent ? (
            <Card className="bg-[#000000cc] border-[#8b5e3c]">
              <CardContent className="p-6">
                <div className="text-center mb-6">
                  <Bell className="w-16 h-16 text-[#8b5e3c] mx-auto mb-4" />
                  <h1 className="text-white text-2xl font-bold mb-2">
                    Demander un serveur
                  </h1>
                  <p className="text-gray-300 text-sm">
                    Remplissez le formulaire ci-dessous pour appeler un serveur à votre table.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="tableNumber" className="text-white">
                      Numéro de table *
                    </Label>
                    <Input
                      id="tableNumber"
                      type="number"
                      min="1"
                      max="20"
                      value={tableNumber}
                      onChange={(e) => setTableNumber(e.target.value)}
                      required
                      className="bg-[#2a2a2a] border-[#8b5e3c] text-white"
                      placeholder="Ex: 5"
                    />
                  </div>

                  <div>
                    <Label htmlFor="message" className="text-white">
                      Message (optionnel)
                    </Label>
                    <Textarea
                      id="message"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="bg-[#2a2a2a] border-[#8b5e3c] text-white min-h-[100px]"
                      placeholder="Décrivez votre demande..."
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-[#8b5e3c] hover:bg-[#7a5134] text-white font-bold"
                  >
                    <Bell className="w-4 h-4 mr-2" />
                    Appeler un serveur
                  </Button>
                </form>
              </CardContent>
            </Card>
          ) : (
            <Card className="bg-[#000000cc] border-[#8b5e3c]">
              <CardContent className="p-8 text-center">
                <div className="mb-6">
                  <div className="w-16 h-16 bg-[#8b5e3c] rounded-full flex items-center justify-center mx-auto mb-4">
                    <Bell className="w-8 h-8 text-white animate-bounce" />
                  </div>
                  <h2 className="text-white text-xl font-bold mb-2">
                    Demande envoyée !
                  </h2>
                  <p className="text-gray-300">
                    Un serveur sera à votre table dans quelques instants.
                  </p>
                </div>
                <div className="text-[#8b5e3c] text-sm">
                  Redirection automatique...
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};