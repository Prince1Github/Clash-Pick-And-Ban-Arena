import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { 
  Swords, 
  Users, 
  Play, 
  Copy, 
  UserPlus, 
  Clock,
  Gamepad2,
  Zap,
  Crown,
  Target
} from "lucide-react";

interface BattleRoom {
  id: string;
  roomCode: string;
  hostId: string;
  maxPlayers: number;
  currentPlayers: number;
  isActive: boolean;
  expiresAt: string;
}

export default function Multiplayer() {
  const [roomCode, setRoomCode] = useState("");
  const [createdRoom, setCreatedRoom] = useState<BattleRoom | null>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const createRoomMutation = useMutation({
    mutationFn: async (): Promise<BattleRoom> => {
      return await apiRequest("/api/battle-rooms/create", "POST", {});
    },
    onSuccess: (room: BattleRoom) => {
      setCreatedRoom(room);
      toast({
        title: "Battle Room Created!",
        description: `Room code: ${room.roomCode}. Share this with your opponent.`,
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Failed to Create Room",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const joinRoomMutation = useMutation({
    mutationFn: async (code: string): Promise<BattleRoom> => {
      return await apiRequest("/api/battle-rooms/join", "POST", { roomCode: code });
    },
    onSuccess: (room: BattleRoom) => {
      toast({
        title: "Joined Battle Room!",
        description: `Successfully joined room ${room.roomCode}`,
      });
      // Navigate to multiplayer session creation
      window.location.href = `/multiplayer/session/${room.roomCode}`;
    },
    onError: (error: Error) => {
      toast({
        title: "Failed to Join Room",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const copyRoomCode = (code: string) => {
    navigator.clipboard.writeText(code);
    toast({
      title: "Room Code Copied!",
      description: "Share this code with your opponent",
    });
  };

  return (
    <div className="container mx-auto py-8 space-y-8">
      {/* Header */}
      <div className="text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Swords className="w-8 h-8 text-red-500" />
          <h1 className="text-4xl font-bold bg-gradient-to-r from-red-400 to-orange-600 bg-clip-text text-transparent">
            Multiplayer Arena
          </h1>
        </div>
        <p className="text-muted-foreground text-lg">
          Challenge other commanders in epic pick & ban battles
        </p>
      </div>

      {/* Game Modes Info */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-orange-500/20 bg-gradient-to-br from-orange-500/5 to-red-500/5">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3 mb-3">
              <Zap className="w-6 h-6 text-orange-500" />
              <h3 className="font-semibold">Chaos Mode</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Pure randomness meets strategic banning. Expect the unexpected!
            </p>
          </CardContent>
        </Card>

        <Card className="border-blue-500/20 bg-gradient-to-br from-blue-500/5 to-purple-500/5">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3 mb-3">
              <Target className="w-6 h-6 text-blue-500" />
              <h3 className="font-semibold">Themed Mode</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Focus on specific unit types and create cohesive strategies.
            </p>
          </CardContent>
        </Card>

        <Card className="border-red-500/20 bg-gradient-to-br from-red-500/5 to-pink-500/5">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3 mb-3">
              <Crown className="w-6 h-6 text-red-500" />
              <h3 className="font-semibold">Hardcore Mode</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Advanced rules with more bans and complex restrictions.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Create Room */}
        <Card className="border-green-500/20 bg-gradient-to-br from-green-500/5 to-emerald-500/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Crown className="w-5 h-5 text-green-500" />
              Host a Battle
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              Create a private battle room and invite an opponent to join your epic clash.
            </p>
            
            {!createdRoom ? (
              <Button 
                onClick={() => createRoomMutation.mutate()}
                disabled={createRoomMutation.isPending}
                className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700"
                size="lg"
              >
                {createRoomMutation.isPending ? (
                  <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2" />
                ) : (
                  <Play className="w-4 h-4 mr-2" />
                )}
                Create Battle Room
              </Button>
            ) : (
              <div className="space-y-4">
                <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-green-400">Room Created!</span>
                    <Badge className="bg-green-500/20 text-green-400">
                      <Users className="w-3 h-3 mr-1" />
                      {createdRoom.currentPlayers}/{createdRoom.maxPlayers}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <code className="bg-background px-2 py-1 rounded text-lg font-mono">
                      {createdRoom.roomCode}
                    </code>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyRoomCode(createdRoom.roomCode)}
                    >
                      <Copy className="w-4 h-4" />
                    </Button>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">
                    Share this code with your opponent
                  </p>
                </div>
                
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  Room expires in 1 hour
                </div>

                <Button
                  onClick={() => {
                    window.location.href = `/multiplayer/session/${createdRoom.roomCode}`;
                  }}
                  className="w-full"
                  variant="outline"
                >
                  <Gamepad2 className="w-4 h-4 mr-2" />
                  Start Battle Session
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Join Room */}
        <Card className="border-blue-500/20 bg-gradient-to-br from-blue-500/5 to-cyan-500/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <UserPlus className="w-5 h-5 text-blue-500" />
              Join a Battle
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">
              Enter a room code to join an existing battle and test your strategic skills.
            </p>
            
            <div className="space-y-3">
              <Input
                placeholder="Enter room code (e.g. ABC123)"
                value={roomCode}
                onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
                maxLength={6}
                className="text-center text-lg font-mono"
              />
              
              <Button 
                onClick={() => joinRoomMutation.mutate(roomCode)}
                disabled={!roomCode || roomCode.length !== 6 || joinRoomMutation.isPending}
                className="w-full bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-600 hover:to-cyan-700"
                size="lg"
              >
                {joinRoomMutation.isPending ? (
                  <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2" />
                ) : (
                  <UserPlus className="w-4 h-4 mr-2" />
                )}
                Join Battle
              </Button>
            </div>

            <div className="text-sm text-muted-foreground">
              <p className="mb-2">Tips for joining:</p>
              <ul className="space-y-1 text-xs">
                <li>• Room codes are 6 characters long</li>
                <li>• Case doesn't matter - we'll fix it for you</li>
                <li>• Rooms expire after 1 hour of inactivity</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* How It Works */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Gamepad2 className="w-5 h-5 text-purple-500" />
            How Multiplayer Works
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <Crown className="w-6 h-6 text-green-500" />
              </div>
              <h4 className="font-semibold mb-2">1. Create Room</h4>
              <p className="text-sm text-muted-foreground">
                Host creates a battle room and gets a unique code
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <UserPlus className="w-6 h-6 text-blue-500" />
              </div>
              <h4 className="font-semibold mb-2">2. Join Battle</h4>
              <p className="text-sm text-muted-foreground">
                Opponent enters the code to join the battle room
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-orange-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <Swords className="w-6 h-6 text-orange-500" />
              </div>
              <h4 className="font-semibold mb-2">3. Draft Phase</h4>
              <p className="text-sm text-muted-foreground">
                Take turns picking and banning units strategically
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <Crown className="w-6 h-6 text-purple-500" />
              </div>
              <h4 className="font-semibold mb-2">4. Victory</h4>
              <p className="text-sm text-muted-foreground">
                Battle with your drafted army and claim glory!
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}