export type Language = 'zh' | 'en';

export interface Garment {
  id: number;
  name: string;
  inWardrobe: boolean;
  disinfected: boolean;
  disinfectionProgress: number;
  lastCheckoutTime?: string;
  lastUser?: string;
}

export interface WardrobeState {
  temperature: number;
  humidity: number;
  isAutoAdjusting: boolean;
  isDisinfecting: boolean;
}

export interface Translation {
  loginTitle: string;
  accountLabel: string;
  passwordLabel: string;
  loginButton: string;
  loginError: string;
  dashboardTitle: string;
  tempLabel: string;
  humidityLabel: string;
  autoAdjustLabel: string;
  disinfectionLabel: string;
  clothesStatusTitle: string;
  garmentId: string;
  status: string;
  inWardrobe: string;
  outWardrobe: string;
  disinfected: string;
  disinfecting: string;
  progress: string;
  checkoutInfo: string;
  user: string;
  time: string;
  on: string;
  off: string;
  logout: string;
  labScenario: string;
  stadiumScenario: string;
}
