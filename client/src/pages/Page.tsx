import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ArrowLeft, Plus, Minus, ShoppingCart, Bell, Check } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import type { MenuItem } from "@shared/schema";

interface CartItem extends MenuItem {
  quantity: number;
}

export const Page = (): JSX.Element => {
  const [language, setLanguage] = useState<'fr' | 'en'>('fr');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedTable, setSelectedTable] = useState<number | null>(null);
  const [isTableModalOpen, setIsTableModalOpen] = useState(false);
  const [isOrderComplete, setIsOrderComplete] = useState(false);
  const queryClient = useQueryClient();

  // Menu category data for mapping
  const menuCategories = [
    {
      id: 1,
      title: "COFFEE",
      image: "/figmaAssets/mask-group.png",
      bgOpacity: "bg-[#000000d9]",
    },
    {
      id: 2,
      title: "COCKTAIL",
      image: "/figmaAssets/mask-group-1.png",
      bgOpacity: "bg-[#000000cc]",
    },
    {
      id: 3,
      title: "PETIT DEJEUNER",
      image: "/figmaAssets/mask-group-2.png",
      bgOpacity: "bg-[#000000e6]",
    },
    {
      id: 4,
      title: "MILKSHAKE",
      image: "/figmaAssets/mask-group-3.png",
      bgOpacity: "bg-[#000000cc]",
    },
    {
      id: 5,
      title: "THE SMILE BOX",
      image: "/figmaAssets/mask-group-4.png",
      bgOpacity: "bg-[#000000d9]",
    },
  ];

  const { data: menuItems = [], isLoading } = useQuery({
    queryKey: ['/api/menu', selectedCategory],
    enabled: !!selectedCategory,
  });

  const orderMutation = useMutation({
    mutationFn: (orderData: any) => apiRequest("/api/orders", "POST", orderData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/orders'] });
      setCart([]);
      setIsOrderComplete(true);
      setTimeout(() => {
        setIsOrderComplete(false);
        setSelectedCategory(null);
        setSelectedTable(null);
      }, 3000);
    },
  });

  const translations = {
    fr: {
      menu: "Menu",
      selectTable: "Sélectionner votre table",
      table: "Table N°",
      addToCart: "Ajouter au panier",
      cart: "Panier",
      total: "Total",
      callServer: "Appeler un serveur",
      orderSent: "Commande envoyée !",
      backToMenu: "Retour au menu",
      selectTableFirst: "Sélectionnez d'abord une table",
      language: "Langue",
      serverCalled: "Serveur appelé !",
      serverMessage: "Un serveur viendra prendre votre commande à la table",
    },
    en: {
      menu: "Menu", 
      selectTable: "Select your table",
      table: "Table No.",
      addToCart: "Add to cart",
      cart: "Cart",
      total: "Total",
      callServer: "Call server",
      orderSent: "Order sent!",
      backToMenu: "Back to menu",
      selectTableFirst: "Please select a table first",
      language: "Language",
      serverCalled: "Server called!",
      serverMessage: "A server will come to take your order at table",
    }
  };

  const t = translations[language];

  const handleCategoryClick = (category: string) => {
    setSelectedCategory(category);
  };

  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(cartItem => cartItem.id === item.id);
      if (existing) {
        return prev.map(cartItem =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId: number) => {
    setCart(prev => {
      const existing = prev.find(cartItem => cartItem.id === itemId);
      if (existing && existing.quantity > 1) {
        return prev.map(cartItem =>
          cartItem.id === itemId
            ? { ...cartItem, quantity: cartItem.quantity - 1 }
            : cartItem
        );
      }
      return prev.filter(cartItem => cartItem.id !== itemId);
    });
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (parseFloat(item.price) * item.quantity), 0);
  };

  const handleCallServer = () => {
    if (!selectedTable) {
      alert(t.selectTableFirst);
      return;
    }

    // Simuler l'appel du serveur
    setIsOrderComplete(true);
    setTimeout(() => {
      setIsOrderComplete(false);
      setSelectedCategory(null);
      setSelectedTable(null);
      setCart([]);
    }, 3000);
  };

  // Affichage de confirmation de commande - style simple marron
  if (isOrderComplete) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-6">
        <div className="bg-[#8B6F47] rounded-2xl p-12 text-center max-w-sm w-full">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="w-8 h-8 text-[#8B6F47]" />
          </div>
          <h2 className="text-white text-xl font-bold mb-4">
            VOTRE DEMANDE A ÉTÉ ENVOYÉE.
          </h2>
          <p className="text-white text-lg">
            UN SERVEUR ARRIVE BIENTÔT
          </p>
        </div>
      </div>
    );
  }

  return (
    <main className="bg-black min-h-screen w-full relative flex flex-col">
      {/* Header with logo */}
      <div className="flex flex-col items-center pt-8 pb-6">
        <div className="w-16 h-16 mb-4">
          <svg viewBox="0 0 100 100" className="w-full h-full text-[#8B6F47]">
            <circle cx="50" cy="35" r="8" fill="currentColor"/>
            <path d="M42 45 C42 45 42 55 50 65 C58 55 58 45 58 45 Z" fill="currentColor"/>
            <path d="M35 50 Q35 45 42 45 Q50 40 58 45 Q65 45 65 50 Q65 65 50 75 Q35 65 35 50 Z" fill="none" stroke="currentColor" strokeWidth="2"/>
          </svg>
        </div>
        <h1 className="text-[#8B6F47] text-xl font-bold tracking-wider">THE SMILE</h1>
        <h2 className="text-[#8B6F47] text-lg">COFFEE</h2>
        <div className="w-full h-1 bg-[#8B6F47] mt-4"></div>
      </div>

      {!selectedCategory ? (
        // Menu principal - liste verticale simple
        <div className="flex-1 px-6 pb-24">
          <div className="space-y-4">
            {menuCategories.map((category) => (
              <div
                key={category.id}
                onClick={() => handleCategoryClick(category.title)}
                className="bg-gray-900 rounded-lg p-6 cursor-pointer border border-gray-700 hover:border-[#8B6F47] transition-colors"
              >
                <h3 className="text-white text-2xl font-bold text-center tracking-wider">
                  {category.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      ) : (
        // Vue des produits - liste simple
        <div className="flex-1 px-6 pb-24">
          {/* Titre de la catégorie */}
          <div className="bg-gray-900 rounded-lg p-4 mb-6 border border-[#8B6F47]">
            <h2 className="text-white text-2xl font-bold text-center tracking-wider">
              {selectedCategory}
            </h2>
          </div>

          {/* Liste des produits */}
          <div className="space-y-3">
            {isLoading ? (
              <div className="text-white text-center py-8">Chargement...</div>
            ) : (
              (menuItems as MenuItem[]).map((item: MenuItem) => (
                <div
                  key={item.id}
                  onClick={() => addToCart(item)}
                  className="flex justify-between items-center py-4 border-b border-gray-600 cursor-pointer hover:bg-gray-900/50 px-2 rounded"
                >
                  <span className="text-white text-lg">{item.name}</span>
                  <span className="text-white text-lg font-bold">{item.price}DT</span>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Bouton fixe en bas */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-black">
        <Dialog open={isTableModalOpen} onOpenChange={setIsTableModalOpen}>
          <DialogTrigger asChild>
            <Button className="w-full h-16 bg-gray-600 hover:bg-gray-500 text-white font-bold text-lg rounded-lg">
              Demander un serveur
            </Button>
          </DialogTrigger>
          
          {/* Modal de sélection de table - style marron/beige */}
          <DialogContent className="bg-[#8B6F47] border-none text-white max-w-sm mx-auto rounded-2xl">
            <div className="flex justify-between items-center mb-6">
              <DialogTitle className="text-white text-lg font-bold">
                SÉLECTIONNEZ VOTRE TABLE
              </DialogTitle>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsTableModalOpen(false)}
                className="text-black hover:bg-[#A0824F] h-8 w-8 p-0 rounded-full"
              >
                ✕
              </Button>
            </div>
            
            <div className="grid grid-cols-4 gap-3 mb-6">
              {[...Array(16)].map((_, i) => {
                const tableNum = i + 1;
                return (
                  <Button
                    key={tableNum}
                    onClick={() => setSelectedTable(tableNum)}
                    className={`h-12 rounded-lg font-bold text-lg ${
                      selectedTable === tableNum
                        ? "bg-[#A0824F] text-white"
                        : "bg-[#C4A574] text-black hover:bg-[#A0824F] hover:text-white"
                    }`}
                  >
                    {String(tableNum).padStart(2, '0')}
                  </Button>
                );
              })}
            </div>

            <Button
              onClick={handleCallServer}
              disabled={!selectedTable}
              className="w-full h-12 bg-[#A0824F] hover:bg-[#7A6039] text-white font-bold rounded-lg disabled:opacity-50"
            >
              Confirmer
            </Button>
          </DialogContent>
        </Dialog>
      </div>

      {/* Bouton retour si dans une catégorie */}
      {selectedCategory && (
        <Button
          onClick={() => setSelectedCategory(null)}
          className="absolute top-4 left-4 bg-transparent text-white hover:bg-gray-800/50 border border-gray-600"
          size="sm"
        >
          <ArrowLeft className="w-4 h-4 mr-1" />
          Retour
        </Button>
      )}
    </main>
  );
};
