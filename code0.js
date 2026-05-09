gdjs.Untitled_32sceneCode = {};
gdjs.Untitled_32sceneCode.localVariables = [];
gdjs.Untitled_32sceneCode.idToCallbackMap = new Map();
gdjs.Untitled_32sceneCode.GDPLAYERObjects1= [];
gdjs.Untitled_32sceneCode.GDPLAYERObjects2= [];
gdjs.Untitled_32sceneCode.GDNewSprite2Objects1= [];
gdjs.Untitled_32sceneCode.GDNewSprite2Objects2= [];
gdjs.Untitled_32sceneCode.GDNewSprite3Objects1= [];
gdjs.Untitled_32sceneCode.GDNewSprite3Objects2= [];
gdjs.Untitled_32sceneCode.GDNewSprite4Objects1= [];
gdjs.Untitled_32sceneCode.GDNewSprite4Objects2= [];
gdjs.Untitled_32sceneCode.GDPLAYER_9595TWOObjects1= [];
gdjs.Untitled_32sceneCode.GDPLAYER_9595TWOObjects2= [];
gdjs.Untitled_32sceneCode.GDp1bObjects1= [];
gdjs.Untitled_32sceneCode.GDp1bObjects2= [];
gdjs.Untitled_32sceneCode.GDNewSpriteObjects1= [];
gdjs.Untitled_32sceneCode.GDNewSpriteObjects2= [];
gdjs.Untitled_32sceneCode.GDHP_9595THINGObjects1= [];
gdjs.Untitled_32sceneCode.GDHP_9595THINGObjects2= [];


gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDp1bObjects1Objects = Hashtable.newFrom({"p1b": gdjs.Untitled_32sceneCode.GDp1bObjects1});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDPLAYERObjects1Objects = Hashtable.newFrom({"PLAYER": gdjs.Untitled_32sceneCode.GDPLAYERObjects1});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDPLAYER_95959595TWOObjects1Objects = Hashtable.newFrom({"PLAYER_TWO": gdjs.Untitled_32sceneCode.GDPLAYER_9595TWOObjects1});
gdjs.Untitled_32sceneCode.asyncCallback10675860 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Untitled_32sceneCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("p1b"), gdjs.Untitled_32sceneCode.GDp1bObjects2);

{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDp1bObjects2.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDp1bObjects2[i].deleteFromScene(runtimeScene);
}
}
gdjs.Untitled_32sceneCode.localVariables.length = 0;
}
gdjs.Untitled_32sceneCode.idToCallbackMap.set(10675860, gdjs.Untitled_32sceneCode.asyncCallback10675860);
gdjs.Untitled_32sceneCode.eventsList0 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Untitled_32sceneCode.localVariables);
for (const obj of gdjs.Untitled_32sceneCode.GDp1bObjects1) asyncObjectsList.addObject("p1b", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1.5), (runtimeScene) => (gdjs.Untitled_32sceneCode.asyncCallback10675860(runtimeScene, asyncObjectsList)), 10675860, asyncObjectsList);
}
}

}


};gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDNewSpriteObjects1Objects = Hashtable.newFrom({"NewSprite": gdjs.Untitled_32sceneCode.GDNewSpriteObjects1});
gdjs.Untitled_32sceneCode.asyncCallback10676436 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Untitled_32sceneCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("NewSprite"), gdjs.Untitled_32sceneCode.GDNewSpriteObjects2);

{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDNewSpriteObjects2.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDNewSpriteObjects2[i].deleteFromScene(runtimeScene);
}
}
gdjs.Untitled_32sceneCode.localVariables.length = 0;
}
gdjs.Untitled_32sceneCode.idToCallbackMap.set(10676436, gdjs.Untitled_32sceneCode.asyncCallback10676436);
gdjs.Untitled_32sceneCode.eventsList1 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Untitled_32sceneCode.localVariables);
for (const obj of gdjs.Untitled_32sceneCode.GDNewSpriteObjects1) asyncObjectsList.addObject("NewSprite", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1.5), (runtimeScene) => (gdjs.Untitled_32sceneCode.asyncCallback10676436(runtimeScene, asyncObjectsList)), 10676436, asyncObjectsList);
}
}

}


};gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDNewSpriteObjects1Objects = Hashtable.newFrom({"NewSprite": gdjs.Untitled_32sceneCode.GDNewSpriteObjects1});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDPLAYERObjects1Objects = Hashtable.newFrom({"PLAYER": gdjs.Untitled_32sceneCode.GDPLAYERObjects1});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDp1bObjects1Objects = Hashtable.newFrom({"p1b": gdjs.Untitled_32sceneCode.GDp1bObjects1});
gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDPLAYER_95959595TWOObjects1Objects = Hashtable.newFrom({"PLAYER_TWO": gdjs.Untitled_32sceneCode.GDPLAYER_9595TWOObjects1});
gdjs.Untitled_32sceneCode.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.multiplayer.isCurrentPlayerHost();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("PLAYER"), gdjs.Untitled_32sceneCode.GDPLAYERObjects1);
gdjs.Untitled_32sceneCode.GDp1bObjects1.length = 0;

{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDPLAYERObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDPLAYERObjects1[i].getBehavior("FireBullet").FireTowardPosition((gdjs.Untitled_32sceneCode.GDPLAYERObjects1[i].getPointX("")), (gdjs.Untitled_32sceneCode.GDPLAYERObjects1[i].getPointY("")), gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDp1bObjects1Objects, gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0), 500, null);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtsExt__RepeatEveryXSeconds__Repeat.func(runtimeScene, "lolers", 0.1, null);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("HP_THING"), gdjs.Untitled_32sceneCode.GDHP_9595THINGObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.Untitled_32sceneCode.GDNewSpriteObjects1);
gdjs.copyArray(runtimeScene.getObjects("PLAYER"), gdjs.Untitled_32sceneCode.GDPLAYERObjects1);
gdjs.copyArray(runtimeScene.getObjects("PLAYER_TWO"), gdjs.Untitled_32sceneCode.GDPLAYER_9595TWOObjects1);
gdjs.copyArray(runtimeScene.getObjects("p1b"), gdjs.Untitled_32sceneCode.GDp1bObjects1);
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDp1bObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDp1bObjects1[i].getBehavior("Boomerang").TrackingThrower(gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDPLAYERObjects1Objects, null);
}
}
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDNewSpriteObjects1[i].getBehavior("Boomerang").TrackingThrower(gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDPLAYER_95959595TWOObjects1Objects, null);
}
}
{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDHP_9595THINGObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDHP_9595THINGObjects1[i].getBehavior("Text").setText("PLAYER ONE HAS " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(1))) + " hp left, and blue has " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(0))) + " hp left");
}
}
{runtimeScene.getScene().getVariables().getFromIndex(3).setNumber(gdjs.evtTools.input.getCursorY(runtimeScene, "", 0));
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0));
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("p1b"), gdjs.Untitled_32sceneCode.GDp1bObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Untitled_32sceneCode.GDp1bObjects1.length;i<l;++i) {
    if ( gdjs.Untitled_32sceneCode.GDp1bObjects1[i].getBehavior("Boomerang").IsBoomerangReturning(null) ) {
        isConditionTrue_0 = true;
        gdjs.Untitled_32sceneCode.GDp1bObjects1[k] = gdjs.Untitled_32sceneCode.GDp1bObjects1[i];
        ++k;
    }
}
gdjs.Untitled_32sceneCode.GDp1bObjects1.length = k;
if (isConditionTrue_0) {

{ //Subevents
gdjs.Untitled_32sceneCode.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.multiplayer.isCurrentPlayerHost());
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("PLAYER_TWO"), gdjs.Untitled_32sceneCode.GDPLAYER_9595TWOObjects1);
gdjs.Untitled_32sceneCode.GDNewSpriteObjects1.length = 0;

{for(var i = 0, len = gdjs.Untitled_32sceneCode.GDPLAYER_9595TWOObjects1.length ;i < len;++i) {
    gdjs.Untitled_32sceneCode.GDPLAYER_9595TWOObjects1[i].getBehavior("FireBullet").FireTowardPosition((gdjs.Untitled_32sceneCode.GDPLAYER_9595TWOObjects1[i].getPointX("")), (gdjs.Untitled_32sceneCode.GDPLAYER_9595TWOObjects1[i].getPointY("")), gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDNewSpriteObjects1Objects, gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0), 500, null);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.Untitled_32sceneCode.GDNewSpriteObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Untitled_32sceneCode.GDNewSpriteObjects1.length;i<l;++i) {
    if ( gdjs.Untitled_32sceneCode.GDNewSpriteObjects1[i].getBehavior("Boomerang").IsBoomerangReturning(null) ) {
        isConditionTrue_0 = true;
        gdjs.Untitled_32sceneCode.GDNewSpriteObjects1[k] = gdjs.Untitled_32sceneCode.GDNewSpriteObjects1[i];
        ++k;
    }
}
gdjs.Untitled_32sceneCode.GDNewSpriteObjects1.length = k;
if (isConditionTrue_0) {

{ //Subevents
gdjs.Untitled_32sceneCode.eventsList1(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.Untitled_32sceneCode.GDNewSpriteObjects1);
gdjs.copyArray(runtimeScene.getObjects("PLAYER"), gdjs.Untitled_32sceneCode.GDPLAYERObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDNewSpriteObjects1Objects, gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDPLAYERObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(0).sub(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PLAYER_TWO"), gdjs.Untitled_32sceneCode.GDPLAYER_9595TWOObjects1);
gdjs.copyArray(runtimeScene.getObjects("p1b"), gdjs.Untitled_32sceneCode.GDp1bObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDp1bObjects1Objects, gdjs.Untitled_32sceneCode.mapOfGDgdjs_9546Untitled_959532sceneCode_9546GDPLAYER_95959595TWOObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).sub(1);
}
}

}


};

gdjs.Untitled_32sceneCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Untitled_32sceneCode.GDPLAYERObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDPLAYERObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewSprite2Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewSprite2Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewSprite3Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewSprite3Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewSprite4Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewSprite4Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDPLAYER_9595TWOObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDPLAYER_9595TWOObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDp1bObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDp1bObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewSpriteObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewSpriteObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDHP_9595THINGObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDHP_9595THINGObjects2.length = 0;

gdjs.Untitled_32sceneCode.eventsList2(runtimeScene);
gdjs.Untitled_32sceneCode.GDPLAYERObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDPLAYERObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewSprite2Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewSprite2Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewSprite3Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewSprite3Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewSprite4Objects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewSprite4Objects2.length = 0;
gdjs.Untitled_32sceneCode.GDPLAYER_9595TWOObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDPLAYER_9595TWOObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDp1bObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDp1bObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDNewSpriteObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDNewSpriteObjects2.length = 0;
gdjs.Untitled_32sceneCode.GDHP_9595THINGObjects1.length = 0;
gdjs.Untitled_32sceneCode.GDHP_9595THINGObjects2.length = 0;


return;

}

gdjs['Untitled_32sceneCode'] = gdjs.Untitled_32sceneCode;
