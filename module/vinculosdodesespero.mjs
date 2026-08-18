
Hooks.once("init", function() {
  console.log("Inicializando sistema...");
  
  CONFIG.Actor.dataModels.agente = AgenteDataModel;
});