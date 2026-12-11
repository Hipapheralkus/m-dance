// src/config.ts
interface EnabledFeatures {
  ACHIEVEMENTS: boolean;
  TRAINERS: boolean;
  CONTACTS: boolean;
}

export const ENABLED_FEATURES: EnabledFeatures = {
  ACHIEVEMENTS: false,
  TRAINERS: false,
  CONTACTS: true
};