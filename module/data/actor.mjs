const { HTMLField, NumberField, SchemaField, StringField, BooleanField, ArrayField } = foundry.data.fields;

function skillFiller(defaultAttribute) {
    return new SchemaField({
        attribute: new StringField({ required: true, initial: defaultAttribute }),
        training: new StringField({ required: true, initial: "untrained", options: ["untrained", "trained", "veteran", "expert"] }),
        bonus: new NumberField({ required: true, integer: true, min: 0, initial: 0 })
    });
}

//para preencher os recursos e poupar linhas
function baseResourceFiller() {
    return new SchemaField({
        min: new NumberField({ required: true, integer: true, min: 0, initial: 0 }),
        value: new NumberField({ required: true, integer: true, min: 0, initial: 0 }),
        max: new NumberField({ required: true, integer: true, min: 0, initial: 0 })
    });
}

class ActorDataModel extends foundry.abstract.TypeDataModel {
    static getResources() {
        return {
            healthPoints: baseResourceFiller(),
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
        };
    }

    static defineSchema() {

        return {
            //instancia os recursos do ator, como vida, defesa, redução de dano e fraquezas
            resources: new SchemaField(this.getResources()),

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

        // Guarda o schema da classe pai
        const schema = super.defineSchema();

        schema.resources = new SchemaField({
            ...this.getResources(),
            sanity: baseResourceFiller(),
            effortPoints: baseResourceFiller(),
            determination: baseResourceFiller(),

        });

        schema.class = new StringField({ required: true, initial: "none", options: ["survivor", "combatant", "occultist", "specialist"] });
        schema.origin = new StringField({ required: true, initial: "none", });
        schema.patent = new StringField({ required: true, initial: "none", });
        schema.credit = new NumberField({ required: true, integer: true, min: 0, initial: 0 });
        schema.creditLimit = new NumberField({ required: true, integer: true, min: 0, initial: 0 });
        schema.prestige = new NumberField({ required: true, integer: true, min: 0, initial: 0 });
        schema.inventoryCapacity = new NumberField({ required: true, integer: true, min: 0, initial: 0 });
        schema.vestmentCapacity = new NumberField({ required: true, integer: true, min: 0, initial: 0 });
        schema.nex = new NumberField({ required: true, integer: true, min: 0, initial: 1, max: 99 });
        schema.proficiencies = new StringField({ required: true, initial: "none", blank: true });
        return schema;
    }
}

class ThreatBaseDataModel extends ActorDataModel {
    static defineSchema() {
        return {
            ...super.defineSchema(),
            difficultyLevel: new NumberField({ required: true, integer: true, min: 0, initial: 5, max: 400 }),
        };
    }
}

export class ParanormalThreatDataModel extends ThreatBaseDataModel {
    static defineSchema() {

        const schema = super.defineSchema();

        schema.resources = new SchemaField({
            ...this.getResources(),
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
        });
        schema.elementalType = new StringField({ required: true, initial: "none", options: ["none", "blood", "energy", "death", "knowledge", "fear"] });
        schema.isItARelic = new BooleanField({ required: true, initial: false });
        schema.enigmaOfFear = new StringField({ required: true, initial: "none", blank: true });
        schema.disturbingPresence = new SchemaField({
            sanityDamage: new StringField({ required: true, initial: "none", blank: true }),
            difficulty: new NumberField({ required: true, integer: true, min: 0, initial: 0 })
        });

        return schema;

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