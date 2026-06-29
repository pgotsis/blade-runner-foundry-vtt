import { FLBR } from '@system/config';
import { CAPACITIES } from '@system/constants';
import {
  attributesField,
  bioField,
  capacityField,
  metaCurrenciesField,
  signatureItemField,
} from '../fields.js';

const { HTMLField, ObjectField, StringField } = foundry.data.fields;

export default class BladeRunnerCharacterData extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    return {
      description: new HTMLField({ required: false, blank: true, initial: '' }),
      nature: new StringField({ required: true, blank: false, initial: 'human' }),
      archetype: new StringField({ required: false, blank: true, initial: '' }),
      subtype: new StringField({ required: true, blank: false, initial: 'pc' }),
      attributes: attributesField(),
      skills: new ObjectField({ required: true, initial: {} }),
      bio: bioField(),
      health: capacityField(),
      resolve: capacityField(),
      signatureItem: signatureItemField(),
      metaCurrencies: metaCurrenciesField(),
    };
  }

  /** @inheritDoc */
  prepareDerivedData() {
    super.prepareDerivedData();
    this.#prepareCapacities();
    this.#prepareDrawSize();
  }

  /** @private */
  #prepareCapacities() {
    for (const cap of Object.values(CAPACITIES)) {
      const capacity = this[cap];
      const capData = FLBR.capacitiesMap[cap];
      if (!capacity || !capData) continue;

      const natureModifier = FLBR.natureModifierMap[this.nature]?.[cap] ?? 0;
      const permanentLoss = capacity.permanentLoss ?? 0;

      let max = 0;
      for (const attribute of capData.attributes) {
        max += this.parent.getAttribute(attribute);
      }

      max = Math.ceil(max / 4) + natureModifier + capacity.mod + permanentLoss;
      max += this.parent.getRollModifiers({ targets: [cap] })
        .reduce((tot, m) => tot + m.value, 0);
      max = Math.clamp(max, 0, capData.max);

      capacity.max = max;
      if (capacity.value > max) capacity.value = max;
      capacity.ratio = capacity.max ? capacity.value / capacity.max : 0;
    }
  }

  /** @private */
  #prepareDrawSize() {
    const drawSize = this.parent.getRollModifiers({ targets: 'drawSize' })
      .reduce((tot, m) => tot + m.value, 0);
    if (drawSize > 0) this.drawSize = drawSize + 1;
  }
}
