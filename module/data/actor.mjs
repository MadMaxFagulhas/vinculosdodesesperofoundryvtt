const { HTMLField, NumberField, SchemaField, StringField, BooleanField, ArrayField } = foundry.data.fields;

function skillFiller(defaultAttribute) {
    return new SchemaField({
        attribute: new StringField({ required: true, initial: defaultAttribute }),
        training: new NumberField({ required: true, integer: true, min: 0, max: 15, initial: 0 }),
        bonus: new NumberField({ required: true, integer: true, min: 0, initial: 0 })
    });
}

export class ActorDataModel extends foundry.abstract.TypeDataModel {
    static defineSchema() {

        return {
            resources: new SchemaField({
                health: new SchemaField({
                    min: new NumberField({ required: true, integer: true, min: 0, initial: 0 }),
                    value: new NumberField({ required: true, integer: true, min: 0, initial: 0 }),
                    max: new NumberField({ required: true, integer: true, min: 0, initial: 0 })
                }),
                defense: new NumberField({ required: true, integer: true, min: 10, initial: 10 }),
                damageReduction: new ArrayField(
                    new SchemaField({
                        type: new StringField({
                            required: true, initial: "none", options:
                                ["none", "blood", "energy", "death", "knowledge",
                                    "fear", "ballistic", "slashing", "stabbing",
                                    "shock", "cold", "fire", "impact", "mental",
                                    "sanity", "chemical", "general"]
                        }),
                        value: new NumberField({ required: true, integer: true, min: 0, initial: 0 })
                    })),
                weakness: new ArrayField(
                    new StringField({
                        required: true, initial: "none", options:
                            ["none", "blood", "energy", "death", "knowledge",
                                "fear", "ballistic", "slashing", "stabbing",
                                "shock", "cold", "fire", "impact",
                                "mental", "chemical"]
                    })
                ),
            }),
            
            attributes: new SchemaField({
                strength: new NumberField({ required: true, integer: true, min: 0, initial: 0 }),
                agility: new NumberField({ required: true, integer: true, min: 0, initial: 0 }),
                intelligence: new NumberField({ required: true, integer: true, min: 0, initial: 0 }),
                vigor: new NumberField({ required: true, integer: true, min: 0, initial: 0 }),
                presence: new NumberField({ required: true, integer: true, min: 0, initial: 0 }),
            }),

            skills: new SchemaField({
                acrobatics: skillFiller("agility"),
                animalHandling: skillFiller("presence"),
                arts: skillFiller("presence"),
                athletics: skillFiller("strength"),
                crime: skillFiller("agility"),
                deception: skillFiller("presence"),
                diplomacy: skillFiller("presence"),
                fight: skillFiller("strength"),
                fortitude: skillFiller("vigor"),
                science: skillFiller("intelligence"),
                generalKnowledge: skillFiller("intelligence"),
                initiative: skillFiller("agility"),
                intimidation: skillFiller("presence"),
                intuition: skillFiller("presence"),
                investigation: skillFiller("intelligence"),
                medicine: skillFiller("intelligence"),
                occultism: skillFiller("intelligence"),
                perception: skillFiller("presence"),
                piloting: skillFiller("agility"),
                profession: skillFiller("intelligence"),
                reflexes: skillFiller("agility"),
                religion: skillFiller("presence"),
                shooting: skillFiller("agility"),
                stealth: skillFiller("agility"),
                survival: skillFiller("intelligence"),
                tactics: skillFiller("intelligence"),
                technology: skillFiller("intelligence"),
                willpower: skillFiller("presence")
            }),
            
            movementSpeed: new NumberField({ required: true, integer: true, min: 0, initial: 0 }),
            biography: new HTMLField({ required: true, initial: "", blank: true }),
        };
    }
}



export class AgentDataModel extends ActorDataModel {
    static defineSchema() {
        return {
            ...super.defineSchema(),
            resources: new SchemaField({
                ...super.defineSchema().resources.fields,
                sanity: new SchemaField({
                    min: new NumberField({ required: true, integer: true, min: 0, initial: 0 }),
                    value: new NumberField({ required: true, integer: true, min: 0, initial: 0 }),
                    max: new NumberField({ required: true, integer: true, min: 0, initial: 0 })
                }),
                effort: new SchemaField({
                    min: new NumberField({ required: true, integer: true, min: 0, initial: 0 }),
                    value: new NumberField({ required: true, integer: true, min: 0, initial: 0 }),
                    max: new NumberField({ required: true, integer: true, min: 0, initial: 0 })
                }),
                determination: new SchemaField({
                    min: new NumberField({ required: true, integer: true, min: 0, initial: 0 }),
                    value: new NumberField({ required: true, integer: true, min: 0, initial: 0 }),
                    max: new NumberField({ required: true, integer: true, min: 0, initial: 0 })
                })
            }),

            class: new StringField({ required: true, initial: "none", options: ["survivor", "combatant", "occultist", "specialist"] }),
            origin: new StringField({ required: true, initial: "none", }),
            patent: new StringField({ required: true, initial: "none", }),
            credit: new NumberField({ required: true, integer: true, min: 0, initial: 0 }),
            creditLimit: new NumberField({ required: true, integer: true, min: 0, initial: 0 }),
            prestige: new NumberField({ required: true, integer: true, min: 0, initial: 0 }),
            inventoryCapacity: new NumberField({ required: true, integer: true, min: 0, initial: 0 }),
            vestmentCapacity: new NumberField({ required: true, integer: true, min: 0, initial: 0 }),
            nex: new NumberField({ required: true, integer: true, min: 0, initial: 0, max: 99 }),
            proficiencies: new StringField({ required: true, initial: "none", blank: true }),
        };
    }
}

export class ThreatBaseDataModel extends ActorDataModel {
    static defineSchema() {
        return {
            ...super.defineSchema(),
            difficultyLevel: new NumberField({ required: true, integer: true, min: 0, initial: 5, max: 400 }),
        };
    }
}

export class ParanormalThreatDataModel extends ThreatBaseDataModel {
    static defineSchema() {
        return {
            ...super.defineSchema(),
            elementalType: new StringField({ required: true, initial: "none", options: ["none", "blood", "energy", "death", "knowledge", "fear"] }),
            isItARelic: new BooleanField({ required: true, initial: false }),
            enigmaOfFear: new StringField({ required: true, initial: "none", blank: true }),
            disturbingPresence: new SchemaField({
                sanityDamage: new StringField({ required: true, initial: "none", blank: true }),
                difficulty: new NumberField({ required: true, integer: true, min: 0, initial: 0 })
            }),
            immunities: new SchemaField({
                damage: new ArrayField(
                    new StringField({
                        required: true, initial: "none", options:
                            ["none", "blood", "energy", "death", "knowledge", "fear",
                                "ballistic", "slashing", "stabbing", "shock", "cold", "fire",
                                "impact", "mental", "sanity", "chemical", "damage"]
                    })),
                condition: new ArrayField(
                    new StringField({
                        required: true, initial: "none", options:
                            ["none"]
                    },
                    )
                )
            })
        }

    };
}

export class RealityThreatDataModel extends ThreatBaseDataModel {
    static defineSchema() {
        return {
            ...super.defineSchema(),
            creatureType: new StringField({ required: true, options: ["human", "animal", "supernaturalAnimal", "supernaturalHuman"] })
        };
    }
}