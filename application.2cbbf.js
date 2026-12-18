System.register([], function (_export, _context) {
  "use strict";

  var cc, Application;

  function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

  function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

  function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

  return {
    setters: [],
    execute: function () {
      _export("Application", Application = /*#__PURE__*/function () {
        function Application() {
          _classCallCheck(this, Application);

          this.settingsPath = 'src/settings.93b43.json';
          this.showFPS = false;
        }

        _createClass(Application, [{
          key: "init",
          value: function init(engine) {
            cc = engine;
// GROW_IDLE_WARMUP
GrowWarmup.install(cc,{"version":3,"prefetchRemaining":false,"stages":[{"name":"early","assets":["ui/paper145","ui/menu265","fgui/attributeUp_atlas0","fgui/attributeUp","icon/decisionIcon/decision_1","icon/commonIcon/coin_01","icon/decisionIcon/decision_6","icon/decisionIcon/decision_3","icon/decisionIcon/decision_5","fgui/rankVs_atlas0","fgui/rankVs_atlas0_1","fgui/rankVs","fgui/rank_atlas0","fgui/rank","icon/rankIcon/rank_01_2","icon/rankIcon/rank_01_3","icon/rankIcon/rank_01_1","icon/rankIcon/rank_02_4","icon/rankIcon/rank_02_3","icon/rankIcon/rank_11_100","icon/enemyIcon/monster137_01","icon/enemyIcon/monster137_02","icon/enemyIcon/monster137_03","icon/enemyIcon/monster137_04","icon/enemyIcon/monster137_05","icon/enemyIcon/monster137_06","icon/enemyIcon/monster137_07","icon/enemyIcon/monster137_08","icon/enemyIcon/monster137_09","fgui/gotItem_atlas0","fgui/gotItem","fgui/role_atlas0","fgui/role","icon/commonIcon/coin_02","icon/signIcon/signIcon_02","icon/signIcon/signIcon_03","icon/signIcon/signIcon_04","icon/signIcon/signIcon_05","fgui/sign_atlas0","fgui/sign","icon/skinIcon/skin_08","icon/skinIcon/skin_03","fgui/vip_atlas0","fgui/vip","fgui/autoClick_atlas0","fgui/autoClick","fgui/skinShop_atlas0","fgui/skinShop_atlas_kpaut","fgui/skinShop","icon/skinIcon/skin_01","icon/skinIcon/skin_02","icon/skinIcon/skin_04","icon/skinIcon/skin_09","icon/skinIcon/skin_07","icon/skinIcon/skin_06"]},{"name":"main-menu","assets":["fgui/equipment_atlas0","fgui/equipment","fgui/artifactDrop_atlas0","fgui/artifactDrop","fgui/setting_atlas0","fgui/setting","fgui/love_atlas0","fgui/love","fgui/conversion_atlas0","fgui/conversion_atlas_sh1zn","fgui/conversion","fgui/announcement_atlas0","fgui/announcement","fgui/professionalPlayer_atlas0","fgui/professionalPlayer"]},{"name":"advanced-menu","assets":["fgui/pet_atlas0","fgui/pet_atlas_kcgj1x","fgui/pet_atlas_kyu21","fgui/pet","fgui/petBag_atlas0","fgui/petBag","fgui/petHatchTip_atlas0","fgui/petHatchTip","fgui/petEquipment_atlas0","fgui/petEquipment_atlas_kysj1","fgui/petEquipment","fgui/rune_atlas0","fgui/rune_atlas_ghqt2f","fgui/rune_atlas_k5hu4b","fgui/rune_atlas_ugu15g","fgui/rune","fgui/runeItem","fgui/voidSpaceChallenge_atlas0","fgui/voidSpaceChallenge_atlas_lg3w4y","fgui/voidSpaceChallenge","fgui/roleTurnTable_atlas0","fgui/roleTurnTable_atlas_n4ef5","fgui/roleTurnTable","fgui/invite_atlas0","fgui/invite","fgui/hexgift_atlas0","fgui/hexgift","fgui/cloudStorage_atlas0","fgui/cloudStorage","fgui/bugReport_atlas0","fgui/bugReport","fgui/access_atlas0","fgui/access","fgui/ad_atlas0","fgui/ad","fgui/channel_atlas0","fgui/channel","fgui/star_atlas0","fgui/star","fgui/monkey_atlas0","fgui/monkey","fgui/uzi_atlas0","fgui/uzi_atlas_f9xya","fgui/uzi"]}]}, () => System.import('chunks:///_virtual/ModuleRegistry.ts'));

            // GROW_WEB_STARTUP: keep the branded screen through engine/Boot scene startup.
            cc.game.onPostBaseInitDelegate.add(function () {
              cc.settings.overrideSettings('splashScreen', 'totalTime', 0);
            });
            var hideStartup = function () {
              var scene = cc.director.getScene();
              if (scene && scene.name !== 'Boot') {
                var cover = document.getElementById('grow-startup');
                if (cover) cover.remove();
                cc.director.off(cc.Director.EVENT_AFTER_DRAW, hideStartup);
              }
            };
            cc.director.on(cc.Director.EVENT_AFTER_DRAW, hideStartup);
            cc.game.onPostBaseInitDelegate.add(this.onPostInitBase.bind(this));
            cc.game.onPostSubsystemInitDelegate.add(this.onPostSystemInit.bind(this));
          }
        }, {
          key: "onPostInitBase",
          value: function onPostInitBase() {// cc.settings.overrideSettings('assets', 'server', '');
            // do custom logic
          }
        }, {
          key: "onPostSystemInit",
          value: function onPostSystemInit() {// do custom logic
          }
        }, {
          key: "start",
          value: function start() {
            return cc.game.init({
              debugMode: false ? cc.DebugMode.INFO : cc.DebugMode.ERROR,
              settingsPath: this.settingsPath,
              overrideSettings: {
                // assets: {
                //      preloadBundles: [{ bundle: 'main', version: 'xxx' }],
                // }
                profiling: {
                  showFPS: this.showFPS
                }
              }
            }).then(function () {
              return cc.game.run();
            });
          }
        }]);

        return Application;
      }());
    }
  };
});