const { HTMLField, NumberField, SchemaField, StringField, BooleanField, ArrayField } = foundry.data.fields;

export class RitualDataModel extends foundry.abstract.TypeDataModel {
    static defineSchema() {
        return {
            elementType: new StringField({ required: true, initial: "none", options: ["none", "blood", "energy", "death", "knowledge", "fear"] }),
            ritualCircle: new NumberField({ required: true, integer: true, min: 0, initial: 0 }),
            actionCost: new StringField({ required: true, initial: "none", options: ["freeAction", "reactionAction", "moveAction", "standardAction"] }),
            effortCost: new NumberField({ required: true, integer: true, min: 0, initial: 0 }),
            range: new StringField({ required: true, initial: "none", options: ["none", "self", "touch", "close", "medium", "long"] }),
            target: new StringField({ required: true, initial: "none", options: ["none", "self", "creature", "object", "area", "person"] }),
            duration: new StringField({ required: true, initial: "none", options: ["none", "instantaneous", "sustained", "scene", "permanent"] }),
            description: new HTMLField({ required: true, initial: "", blank: true }),
            effect: new HTMLField({ required: true, initial: "", blank: true }),
            awakenedEffect: new HTMLField({ required: true, initial: "", blank: true }),
            trueformEffect: new HTMLField({ required: true, initial: "", blank: true }),
            damageFormula: new StringField({ required: true, initial: "none", blank: true }),
        }

    };
}

export class EquipmentDataModel extends foundry.abstract.TypeDataModel {
    static defineSchema() {
        return {
            subType: new StringField({
                required: true, initial: "operationalItem", options: ["operationalItem", "weapon",
                    "accessory", "ammunition", "protection", "paranormalItem", "explosive", "vestment"]
            }),
            description: new HTMLField({ required: true, initial: "", blank: true }),
            category: new NumberField({ required: true, integer: true, min: 0, initial: 4 }),
            cost: new NumberField({ required: true, integer: true, min: 0, initial: 0 }),
            slots: new NumberField({ required: true, integer: true, min: 0, initial: 0 }),
            effect: new HTMLField({ required: true, initial: "", blank: true }),
            modification: new ArrayField(
                new SchemaField({
                    name: new StringField({ required: true, initial: "", blank: true }),
                    effect: new HTMLField({ required: true, initial: "", blank: true }),
                    cost: new NumberField({ required: true, integer: true, min: 0, initial: 0 }),
                })
            ),
            curseModification: new ArrayField(
                new SchemaField({
                    name: new StringField({ required: true, initial: "", blank: true }),
                    effect: new HTMLField({ required: true, initial: "", blank: true }),
                    cost: new NumberField({ required: true, integer: true, min: 0, initial: 0 }),
                    elementType: new StringField({ required: true, initial: "none", options: ["none", "blood", "energy", "death", "knowledge", "fear"] }),
                })
            ),
            isParanormal: new BooleanField({ required: true, initial: false }),
            element: new StringField({ required: true, initial: "none", options: ["none", "blood", "energy", "death", "knowledge", "fear"] }),
        }
    };
}

export class WeaponDataModel extends EquipmentDataModel {
    static defineSchema() {
        return {
            ...super.defineSchema(),
            damageType: new StringField({
                required: true, initial: "ballisticDamage", options:
                    ["bloodDamage", "energyDamage", "deathDamage", "knowledgeDamage", "fearDamage", "ballisticDamage",
                        "slashingDamage", "stabbingDamage", "shockDamage", "coldDamage", "fireDamage", "impactDamage", "chemicalDamage"]
            }),
            damage: new StringField({ required: true, initial: "0" }),
            damageBonus: new NumberField({ required: true, integer: true, min: 0, initial: 0 }),
            criticalChance: new NumberField({ required: true, integer: true, min: 1, max: 20, initial: 20 }),
            criticalMultiplier: new NumberField({ required: true, integer: true, min: 1, initial: 1 }),
            weaponProficiency: new StringField({ required: true, initial: "simple", options: ["simple", "tactical", "heavy"] }),
            weaponType: new StringField({ required: true, initial: "melee", options: ["melee", "firearm", "projectileWeapon"] }),
            weaponRange: new StringField({ required: true, initial: "melee", options: ["melee", "close", "medium", "long"] }),
            handHold: new StringField({ required: true, initial: "light", options: ["light", "oneHanded", "twoHanded"] }),
            ammunition: new StringField({ required: true, initial: "none", }),
            ammoCapacity: new NumberField({ required: true, integer: true, min: 0, initial: 0 }),
            reloadTime: new StringField({
                required: true, initial: "none", options: ["none", "freeAction", "reactionAction",
                    "moveAction", "standardAction"]
            }),
            isConsumable: new BooleanField({ required: true, initial: false }),
            areaOfEffect: new StringField({ required: true, initial: "none", options: ["none", "small", "medium", "large"] }),
        }
    };
}

export class AmmunitionDataModel extends EquipmentDataModel {
    static defineSchema() {
        return {
            ...super.defineSchema(),
            trackingMode: new StringField({ required: true, options: ["numeric", "usageDie", "scene"] }),
            currentUsageDie: new StringField({ required: true, options: ["none ", "d4", "d6", "d8", "d10", "d12"] }),
            currentAmmo: new NumberField({ required: true, integer: true, min: 0, initial: 0 }),
        };
    }
}

export class ProtectionDataModel extends EquipmentDataModel {
    static defineSchema() {
        return {
            ...super.defineSchema(),
            protectionType: new StringField({ required: true, initial: "light", options: ["shield", "light", "medium", "heavy"] }),
            defenseBonus: new NumberField({ required: true, integer: true, min: 0, initial: 0 }),
            damageResistance: new ArrayField(
                new SchemaField({
                    type: new StringField({
                        required: true, initial: "none", options: ["none", "blood", "energy", "death", "knowledge", "fear",
                            "ballistic", "slashing", "stabbing", "shock", "cold", "fire", "impact",
                            "mental", "chemical"]
                    }),
                    resistanceValue: new NumberField({ required: true, integer: true, min: 0, initial: 0 })
                }
                )
            )
        }
    };
}

export class AbilityDataModel extends foundry.abstract.TypeDataModel {
    static defineSchema() {
        return {
            description: new HTMLField({ required: true, initial: "", blank: true }),
            actionCost: new StringField({ required: true, initial: "none", options: ["freeAction", "reactionAction", "moveAction", "standardAction"] }),
            effortCost: new NumberField({ required: true, integer: true, min: 0, initial: 0 }),
            abilityType: new StringField({ required: true, initial: "none", options: ["class", "origin", "paranormal", "classPath", "general", "other"] }),
            tree: new StringField({ required: true, initial: "none", options: ["none", "general", "combatant", "occultist", "specialist"] }),
            isParanormal: new BooleanField({ required: true, initial: false }),
            element: new StringField({ required: true, initial: "none", options: ["none", "blood", "energy", "death", "knowledge", "fear"] }),
        }
    }


}
