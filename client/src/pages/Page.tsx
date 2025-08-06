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

  // Affichage de confirmation de commande
  if (isOrderComplete) {
    return (
      <div className="min-h-screen bg-[#1e1e1e] relative flex items-center justify-center">
        <img
          className="absolute inset-0 w-full h-full object-cover opacity-10"
          alt="Trans logo"
          src="/figmaAssets/trans-logo-.svg"
        />
        <div className="relative z-10 px-4 max-w-md w-full">
          <Card className="bg-[#000000cc] border-[#8b5e3c]">
            <CardContent className="p-8 text-center">
              <div className="mb-6">
                <Check className="w-20 h-20 text-[#8b5e3c] mx-auto mb-4" />
                <h1 className="text-white text-2xl font-bold mb-2">
                  {t.serverCalled}
                </h1>
                <p className="text-gray-300">
                  {t.serverMessage} {selectedTable}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <main className="bg-[#1e1e1e] min-h-screen w-full relative overflow-hidden">
      {/* Background logo - responsive */}
      <img
        className="absolute inset-0 w-full h-full object-cover opacity-20"
        alt="Trans logo"
        src="/figmaAssets/trans-logo-.svg"
      />

      {/* Main container - responsive layout */}
      <div className="relative z-10 flex flex-col items-center min-h-screen">
        {/* Header section */}
        <header className="w-full flex justify-between items-start p-4 lg:p-8">
          {/* Back button ou Language Toggle */}
          {selectedCategory ? (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSelectedCategory(null)}
              className="text-white hover:bg-[#8b5e3c]/20"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              {t.backToMenu}
            </Button>
          ) : (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setLanguage(language === 'fr' ? 'en' : 'fr')}
              className="bg-[#8b5e3c] text-white border-[#8b5e3c] hover:bg-[#7a5134]"
            >
              {language === 'fr' ? 'EN' : 'FR'}
            </Button>
          )}

          {/* AR badge */}
          <div className="ml-auto">
            <Badge className="bg-[#8b5e3c] hover:bg-[#8b5e3c] rounded-[5px] font-bold text-white text-xs px-2 py-1">
              AR
            </Badge>
          </div>
        </header>

        {/* Main logo - responsive sizing */}
        <div className="flex justify-center mt-4 lg:mt-8">
          <img
            className="w-24 h-30 sm:w-32 sm:h-40 lg:w-40 lg:h-48"
            alt="Logo"
            src="/figmaAssets/logo-.png"
          />
        </div>

        {/* Divider - responsive width */}
        <Separator className="w-full max-w-md lg:max-w-2xl h-2.5 mt-6 lg:mt-8 bg-[#8b5e3c]" />

        {!selectedCategory ? (
          // Vue des catégories (menu principal)
          <>
            {/* Menu categories - responsive grid */}
            <div className="flex-1 w-full max-w-md lg:max-w-6xl px-4 lg:px-8 mt-6 lg:mt-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
                {menuCategories.map((category) => (
                  <Card
                    key={category.id}
                    className="relative h-32 lg:h-40 border-0 p-0 cursor-pointer hover:scale-105 transition-transform duration-300"
                    onClick={() => handleCategoryClick(category.title)}
                  >
                    <CardContent className="p-0 h-full">
                      <div className="relative w-full h-full">
                        {/* Background image */}
                        <img
                          className="absolute inset-0 w-full h-full object-cover rounded-lg"
                          alt={`${category.title} background`}
                          src={category.image}
                        />

                        {/* Overlay */}
                        <div
                          className={`absolute inset-0 ${category.bgOpacity} rounded-lg border border-solid border-[#8b5e3c]`}
                        />

                        {/* Category title */}
                        <div className="absolute inset-0 flex items-center justify-center text-white font-bold text-xl lg:text-2xl xl:text-3xl text-center tracking-wider [-webkit-text-stroke:1px_#623717] font-inter">
                          {category.title}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Bon image - responsive positioning */}
              <div className="flex justify-center mt-8 lg:mt-12">
                <img
                  className="w-full max-w-md lg:max-w-lg h-32 lg:h-40 object-contain"
                  alt="Bon"
                  src="/figmaAssets/bon-.svg"
                />
              </div>
            </div>
          </>
        ) : (
          // Vue des produits d'une catégorie
          <>
            {/* Category Title */}
            <div className="w-full px-4 lg:px-6 mb-6">
              <h1 className="text-white text-3xl lg:text-4xl font-bold text-center tracking-wider">
                {selectedCategory}
              </h1>
            </div>

            {/* Menu Items */}
            <div className="flex-1 w-full max-w-4xl px-4 lg:px-6 pb-24">
              {isLoading ? (
                <div className="text-white text-center">Chargement...</div>
              ) : (
                <div className="grid gap-4">
                  {(menuItems as MenuItem[]).map((item: MenuItem) => (
                    <Card key={item.id} className="bg-[#000000cc] border-[#8b5e3c]">
                      <CardContent className="p-4">
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <h3 className="text-white font-bold text-lg mb-1">{item.name}</h3>
                            <p className="text-gray-300 text-sm mb-2">{item.description}</p>
                            <p className="text-[#8b5e3c] font-bold text-xl">{item.price} €</p>
                          </div>
                          <div className="flex items-center gap-2">
                            {cart.find(cartItem => cartItem.id === item.id) && (
                              <>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => removeFromCart(item.id)}
                                  className="w-8 h-8 p-0 border-[#8b5e3c] text-white hover:bg-[#8b5e3c]/20"
                                >
                                  <Minus className="w-4 h-4" />
                                </Button>
                                <span className="text-white font-bold w-8 text-center">
                                  {cart.find(cartItem => cartItem.id === item.id)?.quantity || 0}
                                </span>
                              </>
                            )}
                            <Button
                              size="sm"
                              onClick={() => addToCart(item)}
                              className="w-8 h-8 p-0 bg-[#8b5e3c] hover:bg-[#7a5134]"
                            >
                              <Plus className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </>
        )}

        {/* Fixed bottom button */}
        <div className="w-full mt-auto">
          {cart.length > 0 ? (
            // Bouton panier avec modal de sélection de table
            <Dialog open={isTableModalOpen} onOpenChange={setIsTableModalOpen}>
              <DialogTrigger asChild>
                <Button className="w-full h-16 lg:h-20 bg-[#8b5e3c] hover:bg-[#7a5134] rounded-t-lg lg:rounded-t-xl font-bold text-white text-lg lg:text-xl xl:text-2xl font-inter">
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  {t.cart} ({cart.length}) - {getTotalPrice().toFixed(2)} € - {t.callServer}
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-[#1e1e1e] border-[#8b5e3c] text-white max-w-md mx-auto">
                <DialogHeader>
                  <DialogTitle className="text-[#8b5e3c] text-center">{t.selectTable}</DialogTitle>
                </DialogHeader>
                <div className="space-y-6">
                  {/* Sélection de table */}
                  <div>
                    <Label className="text-white text-lg mb-4 block">{t.table}</Label>
                    <div className="grid grid-cols-4 gap-2">
                      {[...Array(12)].map((_, i) => {
                        const tableNum = i + 1;
                        return (
                          <Button
                            key={tableNum}
                            variant={selectedTable === tableNum ? "default" : "outline"}
                            className={`h-12 ${
                              selectedTable === tableNum
                                ? "bg-[#8b5e3c] text-white"
                                : "bg-transparent text-white border-[#8b5e3c] hover:bg-[#8b5e3c]/20"
                            }`}
                            onClick={() => setSelectedTable(tableNum)}
                          >
                            {String(tableNum).padStart(2, '0')}
                          </Button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Résumé de commande */}
                  <div className="space-y-2">
                    <h3 className="text-[#8b5e3c] font-bold">{t.cart}:</h3>
                    {cart.map((item) => (
                      <div key={item.id} className="flex justify-between items-center text-sm">
                        <span>{item.name} x{item.quantity}</span>
                        <span>{(parseFloat(item.price) * item.quantity).toFixed(2)} €</span>
                      </div>
                    ))}
                    <Separator className="bg-[#8b5e3c]" />
                    <div className="flex justify-between items-center font-bold">
                      <span>{t.total}:</span>
                      <span className="text-[#8b5e3c]">{getTotalPrice().toFixed(2)} €</span>
                    </div>
                  </div>

                  <Button
                    onClick={handleCallServer}
                    disabled={!selectedTable}
                    className="w-full bg-[#8b5e3c] hover:bg-[#7a5134]"
                  >
                    <Bell className="w-4 h-4 mr-2" />
                    {t.callServer}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          ) : (
            // Bouton demander un serveur normal
            <Dialog open={isTableModalOpen} onOpenChange={setIsTableModalOpen}>
              <DialogTrigger asChild>
                <Button className="w-full h-16 lg:h-20 bg-[#8b5e3c] hover:bg-[#7a5134] rounded-t-lg lg:rounded-t-xl font-bold text-white text-lg lg:text-xl xl:text-2xl font-inter">
                  <Bell className="w-5 h-5 mr-2" />
                  Demander un serveur
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-[#1e1e1e] border-[#8b5e3c] text-white max-w-md mx-auto">
                <DialogHeader>
                  <DialogTitle className="text-[#8b5e3c] text-center">{t.selectTable}</DialogTitle>
                </DialogHeader>
                <div className="space-y-6">
                  <div>
                    <Label className="text-white text-lg mb-4 block">{t.table}</Label>
                    <div className="grid grid-cols-4 gap-2">
                      {[...Array(12)].map((_, i) => {
                        const tableNum = i + 1;
                        return (
                          <Button
                            key={tableNum}
                            variant={selectedTable === tableNum ? "default" : "outline"}
                            className={`h-12 ${
                              selectedTable === tableNum
                                ? "bg-[#8b5e3c] text-white"
                                : "bg-transparent text-white border-[#8b5e3c] hover:bg-[#8b5e3c]/20"
                            }`}
                            onClick={() => setSelectedTable(tableNum)}
                          >
                            {String(tableNum).padStart(2, '0')}
                          </Button>
                        );
                      })}
                    </div>
                  </div>

                  <Button
                    onClick={handleCallServer}
                    disabled={!selectedTable}
                    className="w-full bg-[#8b5e3c] hover:bg-[#7a5134]"
                  >
                    <Bell className="w-4 h-4 mr-2" />
                    {t.callServer}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          )}
        </div>
      </div>
    </main>
  );
};
