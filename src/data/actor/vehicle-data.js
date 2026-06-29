import {
  hullField,
  vehicleComponentsField,
  vehicleOccupantField,
} from '../fields.js';

const { ArrayField, HTMLField, NumberField } = foundry.data.fields;

export default class BladeRunnerVehicleData extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    return {
      description: new HTMLField({ required: false, blank: true, initial: '' }),
      passengers: new NumberField({ required: true, integer: true, nullable: false, initial: 1, min: 1 }),
      maneuverability: new NumberField({ required: true, integer: true, nullable: false, initial: 12, min: 0 }),
      hull: hullField(),
      armor: new NumberField({ required: true, integer: true, nullable: false, initial: 0, min: 0 }),
      availability: new NumberField({ required: true, integer: true, nullable: false, initial: 2, min: 1, max: 5 }),
      cost: new NumberField({ required: true, integer: true, nullable: false, initial: 5, min: 0 }),
      altitude: new NumberField({ required: true, integer: true, nullable: false, initial: 0 }),
      components: vehicleComponentsField(),
      crew: new ArrayField(vehicleOccupantField(), { required: true, initial: [] }),
    };
  }

  /** @inheritDoc */
  prepareDerivedData() {
    super.prepareDerivedData();
    const hull = this.hull;
    if (hull.value > hull.max) hull.value = hull.max;

    const drawSize = this.parent.getRollModifiers({ targets: 'drawSize' })
      .reduce((tot, m) => tot + m.value, 0);
    if (drawSize > 0) this.drawSize = drawSize + 1;
  }
}
