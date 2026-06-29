import BladeRunnerCharacterData from './actor/character-data.js';
import BladeRunnerVehicleData from './actor/vehicle-data.js';
import BladeRunnerLootData from './actor/loot-data.js';
import BladeRunnerGenericItemData, {
  BladeRunnerArmorItemData,
  BladeRunnerExplosiveItemData,
  BladeRunnerInjuryItemData,
  BladeRunnerSpecialtyItemData,
  BladeRunnerUpgradeItemData,
  BladeRunnerWeaponItemData,
} from './item/item-data.js';
import { ACTOR_TYPES, CAPACITIES, ITEM_TYPES } from '@system/constants';

/**
 * Registers Blade Runner TypeDataModel classes with Foundry.
 */
export function registerDataModels() {
  Object.assign(CONFIG.Actor.dataModels, {
    [ACTOR_TYPES.CHAR]: BladeRunnerCharacterData,
    [ACTOR_TYPES.VEHICLE]: BladeRunnerVehicleData,
    [ACTOR_TYPES.LOOT]: BladeRunnerLootData,
  });

  Object.assign(CONFIG.Item.dataModels, {
    [ITEM_TYPES.GENERIC]: BladeRunnerGenericItemData,
    [ITEM_TYPES.SYNTHETIC_AUGMENTATION]: BladeRunnerUpgradeItemData,
    [ITEM_TYPES.ARMOR]: BladeRunnerArmorItemData,
    [ITEM_TYPES.WEAPON]: BladeRunnerWeaponItemData,
    [ITEM_TYPES.EXPLOSIVE]: BladeRunnerExplosiveItemData,
    [ITEM_TYPES.SPECIALTY]: BladeRunnerSpecialtyItemData,
    [ITEM_TYPES.CRITICAL_INJURY]: BladeRunnerInjuryItemData,
  });

  CONFIG.Actor.trackableAttributes = {
    [ACTOR_TYPES.CHAR]: {
      bar: [CAPACITIES.HEALTH, CAPACITIES.RESOLVE],
    },
    [ACTOR_TYPES.VEHICLE]: {
      bar: ['hull'],
    },
  };
}
