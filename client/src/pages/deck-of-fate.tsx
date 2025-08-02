import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import DeckOfFateCard from "@/components/DeckOfFateCard";
import { 
  Sparkles, 
  Shuffle, 
  Star,
  Zap,
  Crown,
  RefreshCw,
  Info 
} from "lucide-react";

interface DeckCard {
  id: string;
  name: string;
  description: string;
  effect: string;
  rarity: string;
  isActive: boolean;
}

export default function DeckOfFate() {
  const [selectedCards, setSelectedCards] = useState<DeckCard[]>([]);
  const [flippedCards, setFlippedCards] = useState<Set<string>>(new Set());
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: allCards = [], isLoading } = useQuery<DeckCard[]>({
    queryKey: ["/api/deck-of-fate"],
  });

  const drawCardsMutation = useMutation({
    mutationFn: async (count: number): Promise<DeckCard[]> => {
      return await apiRequest(`/api/deck-of-fate/random/${count}`, "GET");
    },
    onSuccess: (cards: DeckCard[]) => {
      setSelectedCards(cards);
      setFlippedCards(new Set());
      toast({
        title: "Cards Drawn!",
        description: `Drew ${cards.length} mysterious cards from the Deck of Fate`,
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Failed to Draw Cards",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const flipCard = (cardId: string) => {
    setFlippedCards(prev => {
      const newSet = new Set(prev);
      if (newSet.has(cardId)) {
        newSet.delete(cardId);
      } else {
        newSet.add(cardId);
      }
      return newSet;
    });
  };

  const flipAllCards = () => {
    if (flippedCards.size === selectedCards.length) {
      setFlippedCards(new Set());
    } else {
      setFlippedCards(new Set(selectedCards.map(card => card.id)));
    }
  };

  const rarityStats = allCards.reduce((acc, card) => {
    acc[card.rarity] = (acc[card.rarity] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  if (isLoading) {
    return (
      <div className="container mx-auto py-8">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-2 border-purple-500 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading the mystical cards...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8 space-y-8">
      {/* Header */}
      <div className="text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Sparkles className="w-8 h-8 text-purple-500" />
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
            Deck of Fate
          </h1>
        </div>
        <p className="text-muted-foreground text-lg">
          Draw mystical cards that alter the rules of battle in unexpected ways
        </p>
      </div>

      {/* Info Panel */}
      <Card className="border-purple-500/20 bg-gradient-to-br from-purple-500/5 to-pink-500/5">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Info className="w-5 h-5 text-purple-500" />
            About the Deck of Fate
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-2">How It Works</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Draw random cards to modify battle rules</li>
                <li>• Each card has unique effects and rarity</li>
                <li>• Cards can help or hinder your strategy</li>
                <li>• Embrace the chaos for epic battles!</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Card Rarities</h4>
              <div className="space-y-1">
                {Object.entries(rarityStats).map(([rarity, count]) => (
                  <div key={rarity} className="flex items-center justify-between text-sm">
                    <span className="capitalize">{rarity}</span>
                    <Badge variant="secondary">{count} cards</Badge>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Draw Controls */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
        <Button
          onClick={() => drawCardsMutation.mutate(1)}
          disabled={drawCardsMutation.isPending}
          className="bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700"
          size="lg"
        >
          {drawCardsMutation.isPending ? (
            <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
          ) : (
            <Star className="w-4 h-4 mr-2" />
          )}
          Draw 1 Card
        </Button>
        
        <Button
          onClick={() => drawCardsMutation.mutate(3)}
          disabled={drawCardsMutation.isPending}
          className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
          size="lg"
        >
          {drawCardsMutation.isPending ? (
            <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
          ) : (
            <Zap className="w-4 h-4 mr-2" />
          )}
          Draw 3 Cards
        </Button>
        
        <Button
          onClick={() => drawCardsMutation.mutate(5)}
          disabled={drawCardsMutation.isPending}
          className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700"
          size="lg"
        >
          {drawCardsMutation.isPending ? (
            <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
          ) : (
            <Crown className="w-4 h-4 mr-2" />
          )}
          Draw 5 Cards
        </Button>
      </div>

      {/* Selected Cards Display */}
      {selectedCards.length > 0 && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold">Your Drawn Cards</h2>
            <Button
              onClick={flipAllCards}
              variant="outline"
              className="border-purple-500/50 text-purple-400 hover:bg-purple-500/10"
            >
              <Shuffle className="w-4 h-4 mr-2" />
              {flippedCards.size === selectedCards.length ? "Hide All" : "Reveal All"}
            </Button>
          </div>
          
          <div className="flex flex-wrap justify-center gap-6">
            {selectedCards.map((card) => (
              <DeckOfFateCard
                key={card.id}
                card={card}
                isFlipped={flippedCards.has(card.id)}
                onFlip={() => flipCard(card.id)}
              />
            ))}
          </div>
        </div>
      )}

      {/* All Cards Gallery */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-purple-500" />
            Complete Card Collection
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 justify-items-center">
            {allCards.map((card) => (
              <DeckOfFateCard
                key={card.id}
                card={card}
                isFlipped={true}
                onFlip={() => {}}
              />
            ))}
          </div>
          
          {allCards.length === 0 && (
            <div className="text-center py-8">
              <Sparkles className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No cards available in the deck</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}