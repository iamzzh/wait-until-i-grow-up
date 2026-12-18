// Shared Web/WeChat idle warmup. No blocking gate on story, gameplay or saved progress.
(function (root) {
  function install(cc, plan, importRegistry, loader) {
    if (root.__growWarmup) return root.__growWarmup;
    const state = root.__growWarmup = { phase: 'waiting', stage: 'waiting', completed: [], failed: [], packages: [], startedAt: 0, foreground: 0, network: 'unknown' };
    let paused = false, stopped = false, lastBusy = 0, slowUntil = 0;
    const wx = root.wx || (typeof globalThis !== 'undefined' && globalThis.wx);
    const networkChanged = value => { state.network = value.isConnected === false ? 'none' : value.networkType || 'unknown'; };
    if (wx) {
      try { wx.getNetworkType?.({ success: networkChanged, fail() {} }); wx.onNetworkStatusChange?.(networkChanged); }
      catch (_) { /* Unknown network remains eligible only after foreground settles. */ }
    }
    const weakNetwork = () => ['none', '2g', '3g'].includes(state.network) || Date.now() < slowUntil;
    const downloader = cc.assetManager.downloader, wrappers = {};
    for (const [extension, original] of Object.entries(downloader._downloaders)) {
      wrappers[extension] = function (url, options, done) {
        const foreground = !options.__growBackground;
        const started = Date.now();
        if (foreground) { state.foreground++; lastBusy = Date.now(); }
        let completed = false;
        const finish = (...args) => {
          if (completed) return;
          completed = true;
          if (foreground) {
            state.foreground--; lastBusy = Date.now();
            if (args[0] || Date.now() - started > 1500) slowUntil = Date.now() + 15000;
          }
          done(...args);
        };
        try { return original.call(this, url, options, finish); } catch (error) { finish(error); }
      };
    }
    downloader.register(wrappers);
    cc.game.on(cc.Game.EVENT_HIDE, () => { paused = true; });
    cc.game.on(cc.Game.EVENT_SHOW, () => { paused = false; });
    const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
    async function run() {
      // Application scripts/managers are registered by Boot; do not link them before it runs.
      while (cc.director.getScene()?.name !== 'SceneGame') await delay(250);
      const registry = await importRegistry();
      const views = registry.original('ViewManager.ts');
      const guide = registry.original('GuideManager.ts');
      const controller = registry.original('GameController.ts');
      const noAttack = registry.use('RoleYasuo.ts').ATTACK_STATE.NONE ?? 0;
      let lastCombat = -Infinity;
      const combatBusy = () => {
        const role = controller.ins?.role;
        if (role && role.attackState !== noAttack) lastCombat = Date.now();
        return Date.now() - lastCombat < 800;
      };
      // Start once story text or main UI is actually visible, including returning players.
      while (!['PanelConversion1', 'PanelGame'].some(name => views.getPanelByViewName(name)?.isResourceLoaded())) await delay(250);
      state.startedAt = Date.now(); state.phase = 'warming';
      const stages = Array.isArray(plan) ? [{ name: 'early', assets: plan }] : plan.stages;
      for (const stage of stages) {
       state.stage = stage.name;
       for (const asset of stage.assets) {
        while (!stopped && (guide?.isGuideCompleted?.(101) === false || paused || weakNetwork() || state.foreground || combatBusy() || Date.now() - lastBusy < 350)) await delay(200);
        if (stopped) break;
        // One decoded asset at a time, with a frame gap; no background modal/retry loop.
        await new Promise(resolve => cc.assetManager.loadAny({ path: asset, bundle: 'resources', type: cc.Asset },
          { priority: -10, __growBackground: true, maxConcurrency: 1, maxRequestsPerFrame: 1 },
          null, (error, value) => {
            if (error) state.failed.push({ asset, message: String(error) });
            else { state.completed.push(asset); }
            resolve();
          }));
        await delay(stage.name === 'early' ? 150 : 350);
       }
       if (stopped) break;
      }
      state.uiCompletedAt = Date.now();
      if (loader && !stopped && plan.prefetchRemaining !== false) {
        state.stage = 'remaining-packages';
        // Wait here as well as between packages; never start more work while hidden/busy.
        await loader.prefetchRemaining(() => stopped || (!paused && !weakNetwork() && !state.foreground && !combatBusy() && Date.now() - lastBusy >= 700),
          (name, error) => error ? state.failed.push({ package: name, message: String(error) }) : state.packages.push(name),
          () => stopped);
      }
      state.phase = stopped ? 'stopped' : 'complete'; state.stage = state.phase; state.completedAt = Date.now();
    }
    state.stop = () => { stopped = true; };
    run().catch(error => { state.phase = 'failed'; state.failed.push({ message: String(error) }); console.warn('[Background warmup]', error); });
    return state;
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = { install };
  else root.GrowWarmup = { install };
})(typeof GameGlobal !== 'undefined' ? GameGlobal : globalThis);

