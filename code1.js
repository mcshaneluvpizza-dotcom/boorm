gdjs.titleCode = {};
gdjs.titleCode.localVariables = [];
gdjs.titleCode.idToCallbackMap = new Map();
gdjs.titleCode.GDtitletextObjects1= [];
gdjs.titleCode.GDtitletextObjects2= [];
gdjs.titleCode.GDJOINTEXTObjects1= [];
gdjs.titleCode.GDJOINTEXTObjects2= [];


gdjs.titleCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
{gdjs.multiplayer.openLobbiesWindow(runtimeScene);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.multiplayer.isLobbyGameRunning();
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Untitled scene", false);
}
}

}


};

gdjs.titleCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.titleCode.GDtitletextObjects1.length = 0;
gdjs.titleCode.GDtitletextObjects2.length = 0;
gdjs.titleCode.GDJOINTEXTObjects1.length = 0;
gdjs.titleCode.GDJOINTEXTObjects2.length = 0;

gdjs.titleCode.eventsList0(runtimeScene);
gdjs.titleCode.GDtitletextObjects1.length = 0;
gdjs.titleCode.GDtitletextObjects2.length = 0;
gdjs.titleCode.GDJOINTEXTObjects1.length = 0;
gdjs.titleCode.GDJOINTEXTObjects2.length = 0;


return;

}

gdjs['titleCode'] = gdjs.titleCode;
