gdjs.ganhouCode = {};
gdjs.ganhouCode.localVariables = [];
gdjs.ganhouCode.GDganogObjects1= [];
gdjs.ganhouCode.GDganogObjects2= [];
gdjs.ganhouCode.GDNewTextObjects1= [];
gdjs.ganhouCode.GDNewTextObjects2= [];
gdjs.ganhouCode.GDNewPanelSpriteObjects1= [];
gdjs.ganhouCode.GDNewPanelSpriteObjects2= [];


gdjs.ganhouCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Cena sem título", false);
}}

}


};

gdjs.ganhouCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.ganhouCode.GDganogObjects1.length = 0;
gdjs.ganhouCode.GDganogObjects2.length = 0;
gdjs.ganhouCode.GDNewTextObjects1.length = 0;
gdjs.ganhouCode.GDNewTextObjects2.length = 0;
gdjs.ganhouCode.GDNewPanelSpriteObjects1.length = 0;
gdjs.ganhouCode.GDNewPanelSpriteObjects2.length = 0;

gdjs.ganhouCode.eventsList0(runtimeScene);
gdjs.ganhouCode.GDganogObjects1.length = 0;
gdjs.ganhouCode.GDganogObjects2.length = 0;
gdjs.ganhouCode.GDNewTextObjects1.length = 0;
gdjs.ganhouCode.GDNewTextObjects2.length = 0;
gdjs.ganhouCode.GDNewPanelSpriteObjects1.length = 0;
gdjs.ganhouCode.GDNewPanelSpriteObjects2.length = 0;


return;

}

gdjs['ganhouCode'] = gdjs.ganhouCode;
