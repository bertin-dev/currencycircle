import {TradeStatus} from "./offerModel";

export type DisplayOffer = {
    id: string;
    status: TradeStatus;
    fromAmount: number;
    fromCurrency: string;
    toAmount: number;
    toCurrency: string;
    rate: number;
    createdAt: string;
    date: string;
    matches: number;
}
