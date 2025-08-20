gdjs.Cena_32sem_32t_237tuloCode = {};
gdjs.Cena_32sem_32t_237tuloCode.localVariables = [];
gdjs.Cena_32sem_32t_237tuloCode.GDpirataObjects1= [];
gdjs.Cena_32sem_32t_237tuloCode.GDpirataObjects2= [];
gdjs.Cena_32sem_32t_237tuloCode.GDNewTileMapObjects1= [];
gdjs.Cena_32sem_32t_237tuloCode.GDNewTileMapObjects2= [];
gdjs.Cena_32sem_32t_237tuloCode.GDNewTiledSpriteObjects1= [];
gdjs.Cena_32sem_32t_237tuloCode.GDNewTiledSpriteObjects2= [];
gdjs.Cena_32sem_32t_237tuloCode.GDmoedinhaObjects1= [];
gdjs.Cena_32sem_32t_237tuloCode.GDmoedinhaObjects2= [];
gdjs.Cena_32sem_32t_237tuloCode.GDpontu_95231_95227oObjects1= [];
gdjs.Cena_32sem_32t_237tuloCode.GDpontu_95231_95227oObjects2= [];
gdjs.Cena_32sem_32t_237tuloCode.GDdemoinhoObjects1= [];
gdjs.Cena_32sem_32t_237tuloCode.GDdemoinhoObjects2= [];
gdjs.Cena_32sem_32t_237tuloCode.GDBAUObjects1= [];
gdjs.Cena_32sem_32t_237tuloCode.GDBAUObjects2= [];


gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDpirataObjects1Objects = Hashtable.newFrom({"pirata": gdjs.Cena_32sem_32t_237tuloCode.GDpirataObjects1});
gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDmoedinhaObjects1Objects = Hashtable.newFrom({"moedinha": gdjs.Cena_32sem_32t_237tuloCode.GDmoedinhaObjects1});
gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDpirataObjects1Objects = Hashtable.newFrom({"pirata": gdjs.Cena_32sem_32t_237tuloCode.GDpirataObjects1});
gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDdemoinhoObjects1Objects = Hashtable.newFrom({"demoinho": gdjs.Cena_32sem_32t_237tuloCode.GDdemoinhoObjects1});
gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDpirataObjects1Objects = Hashtable.newFrom({"pirata": gdjs.Cena_32sem_32t_237tuloCode.GDpirataObjects1});
gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDBAUObjects1Objects = Hashtable.newFrom({"BAU": gdjs.Cena_32sem_32t_237tuloCode.GDBAUObjects1});
gdjs.Cena_32sem_32t_237tuloCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("moedinha"), gdjs.Cena_32sem_32t_237tuloCode.GDmoedinhaObjects1);
gdjs.copyArray(runtimeScene.getObjects("pirata"), gdjs.Cena_32sem_32t_237tuloCode.GDpirataObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDpirataObjects1Objects, gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDmoedinhaObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32sem_32t_237tuloCode.GDmoedinhaObjects1 */
gdjs.copyArray(runtimeScene.getObjects("pontução"), gdjs.Cena_32sem_32t_237tuloCode.GDpontu_95231_95227oObjects1);
{for(var i = 0, len = gdjs.Cena_32sem_32t_237tuloCode.GDmoedinhaObjects1.length ;i < len;++i) {
    gdjs.Cena_32sem_32t_237tuloCode.GDmoedinhaObjects1[i].deleteFromScene(runtimeScene);
}
}{runtimeScene.getScene().getVariables().getFromIndex(0).add(1);
}{for(var i = 0, len = gdjs.Cena_32sem_32t_237tuloCode.GDpontu_95231_95227oObjects1.length ;i < len;++i) {
    gdjs.Cena_32sem_32t_237tuloCode.GDpontu_95231_95227oObjects1[i].getBehavior("Text").setText("pontuação: " + runtimeScene.getScene().getVariables().getFromIndex(0).getAsString());
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("demoinho"), gdjs.Cena_32sem_32t_237tuloCode.GDdemoinhoObjects1);
gdjs.copyArray(runtimeScene.getObjects("pirata"), gdjs.Cena_32sem_32t_237tuloCode.GDpirataObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDpirataObjects1Objects, gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDdemoinhoObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "morreu F", false);
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("BAU"), gdjs.Cena_32sem_32t_237tuloCode.GDBAUObjects1);
gdjs.copyArray(runtimeScene.getObjects("pirata"), gdjs.Cena_32sem_32t_237tuloCode.GDpirataObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDpirataObjects1Objects, gdjs.Cena_32sem_32t_237tuloCode.mapOfGDgdjs_9546Cena_959532sem_959532t_9595237tuloCode_9546GDBAUObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Cena_32sem_32t_237tuloCode.GDBAUObjects1 */
{for(var i = 0, len = gdjs.Cena_32sem_32t_237tuloCode.GDBAUObjects1.length ;i < len;++i) {
    gdjs.Cena_32sem_32t_237tuloCode.GDBAUObjects1[i].deleteFromScene(runtimeScene);
}
}{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "ganhou", false);
}}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.Cena_32sem_32t_237tuloCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Cena_32sem_32t_237tuloCode.GDpirataObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDpirataObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDNewTileMapObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDNewTileMapObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDmoedinhaObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDmoedinhaObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDpontu_95231_95227oObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDpontu_95231_95227oObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDdemoinhoObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDdemoinhoObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDBAUObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDBAUObjects2.length = 0;

gdjs.Cena_32sem_32t_237tuloCode.eventsList0(runtimeScene);
gdjs.Cena_32sem_32t_237tuloCode.GDpirataObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDpirataObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDNewTileMapObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDNewTileMapObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDmoedinhaObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDmoedinhaObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDpontu_95231_95227oObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDpontu_95231_95227oObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDdemoinhoObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDdemoinhoObjects2.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDBAUObjects1.length = 0;
gdjs.Cena_32sem_32t_237tuloCode.GDBAUObjects2.length = 0;


return;

}

gdjs['Cena_32sem_32t_237tuloCode'] = gdjs.Cena_32sem_32t_237tuloCode;
