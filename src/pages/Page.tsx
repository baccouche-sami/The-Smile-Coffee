import React, { useState, startTransition } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MapPin, AlertCircle } from "lucide-react";
import { useGeolocation } from "@/hooks/useGeolocation";
import { useCafeConfig } from "@/hooks/useCafeConfig";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  ArrowLeft,
  Plus,
  Minus,
  ShoppingCart,
  Bell,
  Check,
} from "lucide-react";
import { api, Product, Category } from "@/lib/api";

interface CartItem extends Product {
  quantity: number;
}

export const Page = (): JSX.Element => {
  const [language, setLanguage] = useState<"fr" | "en">("fr");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedTable, setSelectedTable] = useState<number | null>(null);
  const [isTableModalOpen, setIsTableModalOpen] = useState(false);
  const [isOrderComplete, setIsOrderComplete] = useState(false);
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(
    new Set(),
  );
  const [locationError, setLocationError] = useState<string | null>(null);
  const queryClient = useQueryClient();
  
  // Géolocalisation
  const { requestLocation, loading: locationLoading, error: geoError, distance } = useGeolocation();
  const { config, isLocationValid } = useCafeConfig();

  // Fetch products and categories from Strapi API
  const { data: productsData, isLoading: productsLoading } = useQuery({
    queryKey: ['products'],
    queryFn: () => api.products.getAll({ available: true, populate: '*' }),
  });

  const { data: categoriesData, isLoading: categoriesLoading } = useQuery({
    queryKey: ['categories'],
    queryFn: () => api.categories.getAll(),
  });

  const isLoading = productsLoading || categoriesLoading;

  const orderMutation = useMutation({
    mutationFn: (orderData: any) =>
      api.products.create(orderData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      setCart([]);
      setIsOrderComplete(true);
      setTimeout(() => {
        setIsOrderComplete(false);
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
    },
  };

  const t = translations[language];

  const toggleCategory = (categoryTitle: string) => {
    startTransition(() => {
      setExpandedCategories((prev) => {
        const newSet = new Set(prev);
        if (newSet.has(categoryTitle)) {
          newSet.delete(categoryTitle);
        } else {
          newSet.add(categoryTitle);
        }
        return newSet;
      });
    });
  };

  const addToCart = (item: Product) => {
    startTransition(() => {
      setCart((prev) => {
        const existing = prev.find((cartItem) => cartItem.id === item.id);
        if (existing) {
          return prev.map((cartItem) =>
            cartItem.id === item.id
              ? { ...cartItem, quantity: cartItem.quantity + 1 }
              : cartItem,
          );
        }
        return [...prev, { ...item, quantity: 1 }];
      });
    });
  };

  const removeFromCart = (itemId: number) => {
    setCart((prev) => {
      const existing = prev.find((cartItem) => cartItem.id === itemId);
      if (existing && existing.quantity > 1) {
        return prev.map((cartItem) =>
          cartItem.id === itemId
            ? { ...cartItem, quantity: cartItem.quantity - 1 }
            : cartItem,
        );
      }
      return prev.filter((cartItem) => cartItem.id !== itemId);
    });
  };

  const getTotalPrice = () => {
    return cart.reduce(
      (total, item) => total + item.price * item.quantity,
      0,
    );
  };

  const handleCallServer = async () => {
    if (!selectedTable) {
      alert(t.selectTableFirst);
      return;
    }

    try {
      // Demander la géolocalisation
      setLocationError(null);
      const location = await requestLocation();
      
      // Vérifier si la position est valide côté front-end
      const isValidPosition = isLocationValid(location.latitude, location.longitude);
      if (!isValidPosition) {
        const distanceValue = distance ? Math.round(distance) : 'inconnue';
        const radius = config?.radius || 1000;
        throw new Error(
          `Position non autorisée. Vous êtes à ${distanceValue}m du café. ` +
          `Seules les personnes dans un rayon de ${radius}m peuvent faire des appels.`
        );
      }
      
      // Send server alert using Strapi API with location
      await api.calls.create({
        tableNumber: selectedTable,
        message: `Table ${selectedTable} a besoin d'un serveur`,
        latitude: location.latitude,
        longitude: location.longitude,
      });

      setIsOrderComplete(true);
      setTimeout(() => {
        setIsOrderComplete(false);
        setSelectedTable(null);
        setCart([]);
      }, 3000);
    } catch (error) {
      
      if (error instanceof Error && error.message.includes('géolocalisation')) {
        setLocationError(error.message);
        alert(`Erreur de géolocalisation: ${error.message}`);
      } else if (error instanceof Error && error.message.includes('Position non autorisée')) {
        setLocationError(error.message);
        alert(`Accès refusé: ${error.message}`);
      } else {
        alert("Erreur lors de l'envoi de l'alerte");
      }
    }
  };

  // Grouper les produits par catégorie
  const groupedItems = React.useMemo(() => {
    const groups: { [key: string]: Product[] } = {};
    const products = productsData?.data || [];
    
    products.forEach((item) => {
      // Vérification de sécurité pour éviter les erreurs
      if (!item) {
        return;
      }
      
      const categoryName = item.category?.name || 'Sans catégorie';
      
      if (!groups[categoryName]) {
        groups[categoryName] = [];
      }
      groups[categoryName].push(item);
    });
    return groups;
  }, [productsData]);

  // Affichage de confirmation de commande - style exact maquette
  if (isOrderComplete) {
    return (
      <div className="min-h-screen bg-black relative flex items-center justify-center p-6">
        {/* Background logo */}
        <img
          className="absolute inset-0 w-full h-full object-cover opacity-5"
          alt="Trans logo"
          src="/figmaAssets/trans-logo-.svg"
        />

        <div className="relative z-10 bg-[#8B6F47] rounded-2xl p-12 text-center max-w-sm w-full shadow-2xl border border-[#C4A574]/30">
          <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl">
            <Check className="w-12 h-12 text-[#8B6F47] stroke-[3]" />
          </div>
          <h2 className="text-white text-xl font-bold mb-6 tracking-wider leading-tight">
            VOTRE DEMANDE A ÉTÉ ENVOYÉE.
          </h2>
          <div className="w-full h-0.5 bg-white/30 mb-6"></div>
          <p className="text-white text-lg font-medium">
            UN SERVEUR ARRIVE BIENTÔT
          </p>
        </div>
      </div>
    );
  }

  return (
    <main className="bg-black min-h-screen w-full relative flex flex-col overflow-hidden">
      {/* Background logo */}
      <img
        className="absolute inset-0 w-full h-full object-cover opacity-10"
        alt="Trans logo"
        src="/figmaAssets/trans-logo-.svg"
      />

      {/* Main container */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Header section avec logo */}
        <div className="flex flex-col items-center pt-8 pb-6">
          <img
            className="w-32 h-40 mb-4"
            alt="The Smile Coffee Logo"
            src="/figmaAssets/logo-.png"
          />
          <div className="w-full h-2 bg-gradient-to-r from-transparent via-[#8B6F47] to-transparent"></div>
        </div>

        {/* Contenu principal - système d'accordéon */}
        <div className="flex-1 px-6 pb-24">
          {isLoading ? (
            <div className="text-white text-center py-8">Chargement...</div>
          ) : productsData?.data?.length === 0 ? (
            <div className="text-white text-center py-8">
              Aucun produit disponible. Veuillez ajouter des produits dans l'admin Strapi.
            </div>
          ) : (
            <div className="space-y-4">
              {/* Afficher chaque catégorie avec système d'accordéon */}
              {Object.entries(groupedItems).map(([categoryName, categoryItems]) => {
                const isExpanded = expandedCategories.has(categoryName);

                return (
                  <div key={categoryName}>
                    {/* Titre de la catégorie */}
                    <div
                      onClick={() => toggleCategory(categoryName)}
                      className="relative h-20 cursor-pointer overflow-hidden rounded-lg border border-[#8B6F47] mb-2 bg-[#8B6F47]/20"
                    >
                      {/* Image de fond de la catégorie si disponible */}
                      {(() => {
                        const category = categoriesData?.data?.find(cat => cat.name === categoryName);
                        return category?.image ? (
                          <img
                            src={`http://localhost:1337${category.image.url}`}
                            alt={categoryName}
                            className="absolute inset-0 w-full h-full object-cover opacity-30"
                          />
                        ) : null;
                      })()}
                      
                      {/* Contenu du titre */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="flex flex-col items-center gap-2">
                          <div className="flex items-center gap-3">
                            {(() => {
                              const category = categoriesData?.data?.find(cat => cat.name === categoryName);
                              return category?.image ? (
                                <img
                                  src={`http://localhost:1337${category.image.url}`}
                                  alt={categoryName}
                                  className="w-8 h-8 object-cover rounded-full border-2 border-white/50"
                                />
                              ) : null;
                            })()}
                            <h2 className="text-white text-2xl font-bold tracking-wider text-center">
                              {categoryName.toUpperCase()}
                            </h2>
                          </div>
                          {(() => {
                            const category = categoriesData?.data?.find(cat => cat.name === categoryName);
                            return category?.description ? (
                              <p className="text-white/80 text-sm text-center max-w-xs">
                                {category.description}
                              </p>
                            ) : null;
                          })()}
                        </div>
                      </div>
                    </div>

                    {/* Liste des produits de cette catégorie */}
                    {isExpanded && (
                      <div className="bg-black/80 rounded-lg p-4 mb-4 border border-[#8B6F47]/30 animate-in slide-in-from-top-2 duration-300">
                        <div className="space-y-1">
                          {categoryItems.map((item: Product) => (
                            <div
                              key={item.id}
                              onClick={() => addToCart(item)}
                              className="flex justify-between items-center py-3 px-2 border-b border-gray-700 cursor-pointer hover:bg-[#8B6F47]/10 rounded transition-colors"
                            >
                              <div className="flex items-center gap-3">
                                {item.image && (
                                  <img
                                    src={`http://localhost:1337${item.image.url}`}
                                    alt={item.name}
                                    className="w-12 h-12 object-cover rounded-lg border border-[#8B6F47]/50"
                                  />
                                )}
                                <div className="flex flex-col">
                                  <span className="text-white text-lg font-medium">
                                    {item.name}
                                  </span>
                                  {item.description && (
                                    <span className="text-gray-300 text-sm">
                                      {item.description}
                                    </span>
                                  )}
                                </div>
                              </div>
                              <span className="text-white text-lg font-bold">
                                {item.price.toFixed(2)}€
                              </span>
                            </div>
                          ))}
                          {categoryItems.length === 0 && (
                            <div className="text-gray-500 text-center py-4 italic">
                              Aucun produit disponible dans cette catégorie
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Image "bon" avant le bouton */}
        <div className="flex justify-center px-6 pb-4">
          <img
            className="w-full max-w-md h-24 object-contain opacity-80"
            alt="Bon appétit"
            src="/figmaAssets/bon-.svg"
          />
        </div>

        {/* Bouton fixe en bas avec style Figma */}
        <div className="w-full">
          <Dialog open={isTableModalOpen} onOpenChange={setIsTableModalOpen}>
            <DialogTrigger asChild>
              <Button className="w-full h-20 bg-[#8B6F47] hover:bg-[#7A5C3A] text-white font-bold text-xl rounded-t-xl border-t-2 border-[#C4A574]">
                Demander un serveur
              </Button>
            </DialogTrigger>

            {/* Modal de sélection de table - style exact maquette */}
            <DialogContent className="bg-[#8B6F47] border-none text-white max-w-sm mx-auto rounded-2xl p-8 shadow-2xl">
              {/* Header avec titre et bouton fermer */}
              <div className="flex justify-between items-start mb-8">
                <div className="flex-1">
                  <DialogTitle className="text-white text-lg font-bold tracking-wider text-center leading-tight">
                    SÉLECTIONNEZ VOTRE TABLE
                  </DialogTitle>
                  <div className="w-full h-0.5 bg-white/30 mt-2"></div>
                </div>
              </div>

              {/* Grille des tables avec style maquette */}
              <div className="grid grid-cols-4 gap-3 mb-8">
                {[...Array(16)].map((_, i) => {
                  const tableNum = i + 1;
                  return (
                    <Button
                      key={tableNum}
                      onClick={() => setSelectedTable(tableNum)}
                      className={`h-14 rounded-xl font-bold text-lg transition-all duration-200 border-2 ${
                        selectedTable === tableNum
                          ? "bg-[#C4A574] text-black border-white shadow-lg scale-105"
                          : "bg-[#C4A574] text-black border-transparent hover:border-white/50 hover:scale-102"
                      }`}
                    >
                      {String(tableNum).padStart(2, "0")}
                    </Button>
                  );
                })}
              </div>

              {/* Indicateur de géolocalisation */}
              {locationError && (
                <div className="flex items-center gap-2 p-3 bg-red-100 border border-red-300 rounded-lg text-red-700 text-sm">
                  <AlertCircle className="w-4 h-4" />
                  <span>{locationError}</span>
                </div>
              )}
              
              {/* Bouton de confirmation */}
              <Button
                onClick={handleCallServer}
                disabled={!selectedTable || locationLoading}
                className="w-full h-14 bg-[#A0824F] hover:bg-[#7A6039] text-white font-bold text-lg rounded-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg"
              >
                {locationLoading ? (
                  <div className="flex items-center gap-2">
                    <MapPin className="w-5 h-5 animate-pulse" />
                    <span>Vérification de la position...</span>
                  </div>
                ) : selectedTable ? (
                  `Confirmer - Table ${String(selectedTable).padStart(2, "0")}`
                ) : (
                  "Sélectionnez une table"
                )}
              </Button>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </main>
  );
};
