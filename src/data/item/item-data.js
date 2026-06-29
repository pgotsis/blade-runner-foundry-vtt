import { baseItemFields, offensiveItemFields, physicalItemFields } from '../fields.js';

const { BooleanField, HTMLField, NumberField, ObjectField, StringField } = foundry.data.fields;

export default class BladeRunnerGenericItemData extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    return physicalItemFields();
  }
}

export class BladeRunnerUpgradeItemData extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    return baseItemFields();
  }
}

export class BladeRunnerArmorItemData extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    return {
      ...physicalItemFields(),
      armor: new NumberField({ required: true, integer: true, nullable: false, initial: 6, min: 0 }),
    };
  }
}

export class BladeRunnerWeaponItemData extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    return {
      ...physicalItemFields(),
      ...offensiveItemFields(),
    };
  }
}

export class BladeRunnerExplosiveItemData extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    return {
      ...physicalItemFields(),
      ...offensiveItemFields(),
      blast: new NumberField({ required: true, integer: true, nullable: false, initial: 8, min: 0 }),
      consumable: new BooleanField({ required: true, initial: true }),
    };
  }
}

export class BladeRunnerSpecialtyItemData extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    return {
      description: new HTMLField({ required: false, blank: true, initial: '' }),
      special: new HTMLField({ required: false, blank: true, initial: '' }),
      actions: new ObjectField({ required: true, initial: {} }),
      modifiers: new ObjectField({ required: true, initial: {} }),
    };
  }
}

export class BladeRunnerInjuryItemData extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    return {
      description: new HTMLField({ required: false, blank: true, initial: '' }),
      special: new HTMLField({ required: false, blank: true, initial: '' }),
      modifiers: new ObjectField({ required: true, initial: {} }),
      category: new NumberField({ required: true, integer: true, nullable: false, initial: 1, min: 1 }),
      lethal: new BooleanField({ required: true, initial: false }),
      permanent: new BooleanField({ required: true, initial: false }),
      deathSave: new StringField({ required: false, blank: true, initial: '' }),
      healing: new StringField({ required: false, blank: true, initial: '' }),
    };
  }
}
