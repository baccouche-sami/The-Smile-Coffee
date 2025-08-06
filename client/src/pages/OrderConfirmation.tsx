import React from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, ArrowLeft } from "lucide-react";

export const OrderConfirmation = (): JSX.Element => {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-[#1e1e1e] relative flex items-center justify-center">
      {/* Background logo */}
      <img
        className="absolute inset-0 w-full h-full object-cover opacity-10"
        alt="Trans logo"
        src="/figmaAssets/trans-logo-.svg"
      />

      <div className="relative z-10 px-4 max-w-md w-full">
        <Card className="bg-[#000000cc] border-[#8b5e3c]">
          <CardContent className="p-8 text-center">
            <div className="mb-6">
              <CheckCircle className="w-20 h-20 text-[#8b5e3c] mx-auto mb-4" />
              <h1 className="text-white text-2xl font-bold mb-2">
                Commande confirmée !
              </h1>
              <p className="text-gray-300">
                Votre commande a été envoyée à la cuisine. 
                Un serveur vous apportera vos consommations sous peu.
              </p>
            </div>

            <div className="space-y-4">
              <Button
                onClick={() => setLocation('/')}
                className="w-full bg-[#8b5e3c] hover:bg-[#7a5134] text-white"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Retour au menu principal
              </Button>
              
              <Button
                variant="outline"
                onClick={() => setLocation('/server-request')}
                className="w-full border-[#8b5e3c] text-white hover:bg-[#8b5e3c]/20"
              >
                Demander un serveur
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};