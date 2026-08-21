import {
  EquipmentDataModel,
  WeaponDataModel,
  ProtectionDataModel,
  AbilityDataModel,
  RitualDataModel,
} from "./data/item.mjs";
import {
  AgentDataModel,
  ParanormalThreatDataModel,
  RealityThreatDataModel,
} from "./data/actor.mjs";

Hooks.once("init", async function () {
  console.log("Vínculos do Desespero | Initializing Vínculos do Desespero System");

  CONFIG.Actor.dataModels.agent = AgentDataModel;
  CONFIG.Actor.dataModels.paranormalThreat = ParanormalThreatDataModel;
  CONFIG.Actor.dataModels.realityThreat = RealityThreatDataModel;

  CONFIG.Item.dataModels.equipment = EquipmentDataModel;
  CONFIG.Item.dataModels.weapon = WeaponDataModel;
  CONFIG.Item.dataModels.protection = ProtectionDataModel;
  CONFIG.Item.dataModels.ability = AbilityDataModel;
  CONFIG.Item.dataModels.ritual = RitualDataModel;
}
)