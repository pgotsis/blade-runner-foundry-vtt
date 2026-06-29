const { BooleanField, NumberField, SchemaField, StringField, ObjectField, HTMLField } = foundry.data.fields;

/** @returns {SchemaField} */
export function attributeValueField(initial = 8) {
  return new SchemaField({
    value: new NumberField({ required: true, integer: true, nullable: false, initial }),
  });
}

/** @returns {SchemaField} */
export function attributesField() {
  return new SchemaField({
    str: attributeValueField(),
    agi: attributeValueField(),
    int: attributeValueField(),
    emp: attributeValueField(),
    mvr: attributeValueField(0),
  });
}

/** @returns {SchemaField} */
export function capacityField(initial = 4) {
  return new SchemaField({
    value: new NumberField({ required: true, integer: true, nullable: false, initial }),
    max: new NumberField({ required: true, integer: true, nullable: false, initial }),
    mod: new NumberField({ required: true, integer: true, nullable: false, initial: 0 }),
    permanentLoss: new NumberField({ required: true, integer: true, nullable: false, initial: 0 }),
  });
}

/** @returns {SchemaField} */
export function bioField() {
  return new SchemaField({
    keyMemory: new HTMLField({ required: false, blank: true, initial: '' }),
    keyRelationship: new HTMLField({ required: false, blank: true, initial: '' }),
    home: new HTMLField({ required: false, blank: true, initial: '' }),
    appearance: new HTMLField({ required: false, blank: true, initial: '' }),
    yearsOnTheForce: new NumberField({ required: true, integer: true, nullable: false, initial: 0, min: 0 }),
    cover: new HTMLField({ required: false, blank: true, initial: '' }),
    coverStatus: new HTMLField({ required: false, blank: true, initial: '' }),
    handler: new HTMLField({ required: false, blank: true, initial: '' }),
    hideout: new HTMLField({ required: false, blank: true, initial: '' }),
  });
}

/** @returns {SchemaField} */
export function metaCurrenciesField() {
  return new SchemaField({
    promotion: new NumberField({ required: true, integer: true, nullable: false, initial: 0, min: 0 }),
    humanity: new NumberField({ required: true, integer: true, nullable: false, initial: 0, min: 0 }),
    chinyen: new NumberField({ required: true, integer: true, nullable: false, initial: 0, min: 0 }),
  });
}

/** @returns {SchemaField} */
export function signatureItemField() {
  return new SchemaField({
    name: new StringField({ required: false, blank: true, initial: '' }),
    used: new BooleanField({ required: true, initial: false }),
  });
}

/** @returns {SchemaField} */
export function hullField() {
  return new SchemaField({
    value: new NumberField({ required: true, integer: true, nullable: false, initial: 2, min: 0 }),
    max: new NumberField({ required: true, integer: true, nullable: false, initial: 2, min: 0 }),
  });
}

/** @returns {SchemaField} */
export function vehicleComponentsField() {
  return new SchemaField({
    engine: new BooleanField({ required: true, initial: true }),
  });
}

/** @returns {SchemaField} */
export function vehicleOccupantField() {
  return new SchemaField({
    id: new StringField({ required: true, blank: false }),
  });
}

/** @returns {Record<string, foundry.data.fields.DataField>} */
export function baseItemFields() {
  return {
    qty: new NumberField({ required: true, integer: true, nullable: false, initial: 1, min: 0 }),
    cost: new NumberField({ required: true, integer: true, nullable: false, initial: 0, min: 0 }),
    availability: new NumberField({ required: true, integer: true, nullable: false, initial: 4, min: 1, max: 5 }),
    description: new HTMLField({ required: false, blank: true, initial: '' }),
    special: new HTMLField({ required: false, blank: true, initial: '' }),
    actions: new ObjectField({ required: true, initial: {} }),
    modifiers: new ObjectField({ required: true, initial: {} }),
  };
}

/** @returns {Record<string, foundry.data.fields.DataField>} */
export function physicalItemFields() {
  return {
    ...baseItemFields(),
    consumable: new BooleanField({ required: true, initial: false }),
  };
}

/** @returns {Record<string, foundry.data.fields.DataField>} */
export function offensiveItemFields() {
  return {
    attacks: new ObjectField({ required: true, initial: {} }),
    mounted: new BooleanField({ required: true, initial: false }),
  };
}
