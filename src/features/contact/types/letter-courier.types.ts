export type LetterCourier = {
  onSign: () => Promise<void>;
  onReturned: () => Promise<void>;
  onDelivered: () => Promise<void>;
};
