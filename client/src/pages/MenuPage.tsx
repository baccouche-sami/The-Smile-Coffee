import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Plus, Minus, ShoppingCart, Check } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import type { MenuItem } from "@shared/schema";

interface MenuPageProps {
  category: string;
}

interface CartItem extends MenuItem {
  quantity: number;
}

export const MenuPage = ({ category }: MenuPageProps): JSX.Element => {
  const [, setLocation] = useLocation();
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedTable, setSelectedTable] = useState<number | null>(null);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [language, setLanguage] = useState<'fr' | 'en'>('fr');
  const queryClient = useQueryClient();

  const { data: menuItems = [], isLoading } = useQuery<MenuItem[]>({
    queryKey: ['/api/menu', category],
    enabled: !!category,
  });

  const orderMutation = useMutation({
    mutationFn: (orderData: any) => apiRequest("/api/orders", "POST", orderData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/orders'] });
      setCart([]);
      setIsOrderModalOpen(false);
      setLocation('/order-confirmation');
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
      placeOrder: "Passer la commande",
      orderConfirmed: "Commande confirmée",
      backToMenu: "Retour au menu",
      done: "Terminé",
      selectTableFirst: "Sélectionnez d'abord une table",
      language: "Langue",
    },
    en: {
      menu: "Menu",
      selectTable: "Select your table",
      table: "Table No.",
      addToCart: "Add to cart",
      cart: "Cart",
      total: "Total",
      placeOrder: "Place order",
      orderConfirmed: "Order confirmed",
      backToMenu: "Back to menu",
      done: "Done",
      selectTableFirst: "Please select a table first",
      language: "Language",
    }
  };

  const t = translations[language];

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

  const handlePlaceOrder = () => {
    if (!selectedTable) {
      alert(t.selectTableFirst);
      return;
    }

    const orderData = {
      tableNumber: selectedTable,
      items: JSON.stringify(cart.map(item => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity
      }))),
      totalPrice: getTotalPrice().toFixed(2),
      status: "pending"
    };

    orderMutation.mutate(orderData);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#1e1e1e] flex items-center justify-center">
        <div className="text-white text-xl">Chargement...</div>
      </div>
    );
  }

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
          {t.backToMenu}
        </Button>

        <div className="flex items-center gap-4">
          {/* Language Toggle */}
          <Button
            variant="outline"
            size="sm"
            onClick={() => setLanguage(language === 'fr' ? 'en' : 'fr')}
            className="bg-[#8b5e3c] text-white border-[#8b5e3c] hover:bg-[#7a5134]"
          >
            {language === 'fr' ? 'EN' : 'FR'}
          </Button>

          {/* AR Badge */}
          <Badge className="bg-[#8b5e3c] hover:bg-[#8b5e3c] text-white">
            AR
          </Badge>
        </div>
      </header>

      {/* Table Selection */}
      <div className="relative z-10 px-4 lg:px-6 mb-6">
        <Label className="text-white text-lg mb-4 block">{t.selectTable}</Label>
        <div className="grid grid-cols-4 gap-2 max-w-md">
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
        {selectedTable && (
          <p className="text-[#8b5e3c] mt-2 font-medium">
            {t.table} {String(selectedTable).padStart(2, '0')}
          </p>
        )}
      </div>

      <Separator className="bg-[#8b5e3c] h-1 mx-4 lg:mx-6 mb-6" />

      {/* Category Title */}
      <div className="relative z-10 px-4 lg:px-6 mb-6">
        <h1 className="text-white text-3xl lg:text-4xl font-bold text-center tracking-wider">
          {category}
        </h1>
      </div>

      {/* Menu Items */}
      <div className="relative z-10 px-4 lg:px-6 pb-24">
        <div className="grid gap-4 max-w-4xl mx-auto">
          {menuItems.map((item) => (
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
      </div>

      {/* Cart Button */}
      {cart.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-[#1e1e1e] border-t border-[#8b5e3c] z-20">
          <Dialog open={isOrderModalOpen} onOpenChange={setIsOrderModalOpen}>
            <DialogTrigger asChild>
              <Button className="w-full h-16 bg-[#8b5e3c] hover:bg-[#7a5134] text-white font-bold text-lg">
                <ShoppingCart className="w-5 h-5 mr-2" />
                {t.cart} ({cart.length}) - {getTotalPrice().toFixed(2)} €
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-[#1e1e1e] border-[#8b5e3c] text-white max-w-md mx-auto">
              <DialogHeader>
                <DialogTitle className="text-[#8b5e3c]">{t.cart}</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                {cart.map((item) => (
                  <div key={item.id} className="flex justify-between items-center">
                    <div>
                      <p className="font-medium">{item.name}</p>
                      <p className="text-sm text-gray-300">{item.price} € x {item.quantity}</p>
                    </div>
                    <p className="font-bold">{(parseFloat(item.price) * item.quantity).toFixed(2)} €</p>
                  </div>
                ))}
                <Separator className="bg-[#8b5e3c]" />
                <div className="flex justify-between items-center text-lg font-bold">
                  <span>{t.total}:</span>
                  <span className="text-[#8b5e3c]">{getTotalPrice().toFixed(2)} €</span>
                </div>
                <Button
                  onClick={handlePlaceOrder}
                  disabled={orderMutation.isPending}
                  className="w-full bg-[#8b5e3c] hover:bg-[#7a5134]"
                >
                  {orderMutation.isPending ? "..." : t.placeOrder}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      )}
    </div>
  );
};