export type TradeStatus = 'pending' | 'matched' | 'in_discussion' | 'completed' | 'cancelled';

export interface Offer {
    from: string;
    fromAmount: number;
    to: string;
    toAmount: number;
    rate?: number;
    id: string;
    status: TradeStatus;
    createdAt: Date;
    matchedUsers?: MatchedUser[];
    matchesCount?: number;
}

export type MatchedUser = {
    id: string;
    name: string;
    avatar: string;
    location: string;
    completedTrades: number;
    averageCompletionTime: string;
    rating: number;
};
