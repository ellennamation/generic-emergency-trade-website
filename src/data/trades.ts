import { plumbing } from './plumbing';
import { hvac } from './hvac';
import type { Trade } from './types';

export const trades = [plumbing, hvac];
export type TradeKey = Trade['key'];
export const getTrade = (key: TradeKey) => trades.find((t) => t.key === key)!;

/** Every page under pages/[...trade]/ is built once per trade. */
export const tradePaths = () =>
  trades.map((t) => ({ params: { trade: t.path.slice(1) || undefined }, props: { trade: t.key } }));

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
/** Internal link that keeps the visitor in their current trade. */
export const link = (trade: Trade, path: string) => base + trade.path + path;
export const asset = (path: string) => base + path;
