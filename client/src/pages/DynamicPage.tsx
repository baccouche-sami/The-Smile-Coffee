import React, { useState, useEffect, startTransition } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useLocation } from 'wouter';
import { StoryblokComponent, getStoryblokApi } from '@storyblok/react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';
import { getStory, createServerAlert } from '@/lib/storyblok';

interface CartItem {
  id: string;
  name: string;
  price: string;
  category: string;
  description?: string;
  quantity: number;
}

export const DynamicPage = (): JSX.Element => {
  const [, setLocation] = useLocation();
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedTable, setSelectedTable] = useState<number | null>(null);
  const [isTableModalOpen, setIsTableModalOpen] = useState(false);
  const [isOrderComplete, setIsOrderComplete] = useState(false);
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set());

  // Fetch Storyblok content
  const { data: storyData, isLoading } = useQuery({
    queryKey: ['storyblok-dynamic'],
    queryFn: () => getStory('dynamic'),
  });

  const toggleCategory = (categoryTitle: string) => {
    startTransition(() => {
      setExpandedCategories(prev => {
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

  const addToCart = (item: any) => {
    startTransition(() => {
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
    });
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (parseFloat(item.price) * item.quantity), 0);
  };

  const handleCallServer = () => {
    if (!selectedTable) {
      alert('Sélectionnez d\'abord une table');
      return;
    }

    // Confirmation alert before proceeding
    const isConfirmed = confirm(`Confirmer l'appel d'un serveur pour la table ${String(selectedTable).padStart(2, '0')} ?`);
    
    if (!isConfirmed) {
      return;
    }

    // Immediately close modal to prevent re-opening
    setIsTableModalOpen(false);

    // Send server alert using Storyblok
    createServerAlert({
      tableNumber: selectedTable,
      message: `Table ${selectedTable} a besoin d'un serveur`
    })
    .then(result => {
      if (result.success) {
        // Immediately close modal and reset states
        setIsTableModalOpen(false);
        setSelectedTable(null);
        
        startTransition(() => {
          setIsOrderComplete(true);
          setTimeout(() => {
            startTransition(() => {
              setIsOrderComplete(false);
              setCart([]);
              // Return to main menu page with categories
              setLocation('/');
            });
          }, 3000);
        });
      } else {
        alert('Erreur lors de l\'envoi de l\'alerte');
      }
    })
    .catch(error => {
      console.error('Error sending alert:', error);
      alert('Erreur lors de l\'envoi de l\'alerte');
    });
  };

  // Order confirmation display
  if (isOrderComplete) {
    return (
      <div className="min-h-screen bg-black relative flex items-center justify-center p-6">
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

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white text-xl">Chargement...</div>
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
        {/* Render Storyblok content */}
        {storyData?.story?.content && (
          <StoryblokComponent 
            blok={storyData.story.content}
            expandedCategories={expandedCategories}
            onToggleCategory={toggleCategory}
            onAddToCart={addToCart}
            onCallServer={() => setIsTableModalOpen(true)}
          />
        )}

        {/* Table selection modal */}
        <Dialog open={isTableModalOpen && !isOrderComplete} onOpenChange={setIsTableModalOpen}>
          <DialogContent className="bg-[#8B6F47] border-none text-white max-w-sm mx-auto rounded-2xl p-8 shadow-2xl [&>button]:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsTableModalOpen(false)}
              className="text-white hover:bg-white/20 h-8 w-8 p-0 rounded-full font-bold text-xl absolute top-4 right-4 z-10"
            >
              ✕
            </Button>
            <div className="mb-8">
              <DialogTitle className="text-white text-lg font-bold tracking-wider text-center leading-tight">
                SÉLECTIONNEZ VOTRE TABLE
              </DialogTitle>
              <DialogDescription className="sr-only">
                Choisissez le numéro de votre table pour appeler un serveur
              </DialogDescription>
              <div className="w-full h-0.5 bg-white/30 mt-2"></div>
            </div>
            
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
                    {String(tableNum).padStart(2, '0')}
                  </Button>
                );
              })}
            </div>

            <Button
              onClick={handleCallServer}
              disabled={!selectedTable}
              className="w-full h-14 bg-[#A0824F] hover:bg-[#7A6039] text-white font-bold text-lg rounded-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg"
            >
              {selectedTable ? `Confirmer - Table ${String(selectedTable).padStart(2, '0')}` : 'Sélectionnez une table'}
            </Button>
          </DialogContent>
        </Dialog>
      </div>
    </main>
  );
}; 