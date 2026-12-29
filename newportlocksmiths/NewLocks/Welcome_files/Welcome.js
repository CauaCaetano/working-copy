// Created by iWeb 3.0.4 local-build-20130805

setTransparentGifURL('Media/transparent.gif');function applyEffects()
{var registry=IWCreateEffectRegistry();registry.registerEffects({reflection_0:new IWReflection({opacity:0.50,offset:1.00}),stroke_0:new IWStrokeParts([{rect:new IWRect(-5,5,10,311),url:'Welcome_files/stroke.png'},{rect:new IWRect(-5,-5,10,10),url:'Welcome_files/stroke_1.png'},{rect:new IWRect(5,-5,575,10),url:'Welcome_files/stroke_2.png'},{rect:new IWRect(580,-5,10,10),url:'Welcome_files/stroke_3.png'},{rect:new IWRect(580,5,10,311),url:'Welcome_files/stroke_4.png'},{rect:new IWRect(580,316,10,11),url:'Welcome_files/stroke_5.png'},{rect:new IWRect(5,316,575,11),url:'Welcome_files/stroke_6.png'},{rect:new IWRect(-5,316,10,11),url:'Welcome_files/stroke_7.png'}],new IWSize(585,321))});registry.applyEffects();}
function hostedOnDM()
{return false;}
function onPageLoad()
{loadMozillaCSS('Welcome_files/WelcomeMoz.css')
adjustLineHeightIfTooBig('id1');adjustFontSizeIfTooBig('id1');adjustLineHeightIfTooBig('id2');adjustFontSizeIfTooBig('id2');adjustLineHeightIfTooBig('id3');adjustFontSizeIfTooBig('id3');adjustLineHeightIfTooBig('id4');adjustFontSizeIfTooBig('id4');adjustLineHeightIfTooBig('id5');adjustFontSizeIfTooBig('id5');adjustLineHeightIfTooBig('id6');adjustFontSizeIfTooBig('id6');Widget.onload();fixupAllIEPNGBGs();fixAllIEPNGs('Media/transparent.gif');applyEffects()}
function onPageUnload()
{Widget.onunload();}
