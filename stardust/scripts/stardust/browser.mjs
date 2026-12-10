/**
 * skills/stardust/scripts/browser.mjs
 *
 * The one entry to the browser for every stardust script: load Playwright, open a browser in one of three modes,
 * make contexts and pages, navigate. The live-site rules (identity, pacing, overlays) stay in live-session.mjs,
 * re-exported here, so a script needs only this file. A library: no CLI.
 */
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { launchLiveBrowser, launchStealthHeaded } from './live-session.mjs';

export * from './live-session.mjs';

const INSTALL_LINE = 'npm i -D playwright pixelmatch pngjs cheerio --legacy-peer-deps';

let playwrightModule;

// EMA (Experience Catalyst): connect to the configured Playwright run-server instead of launching.
// The browserless llm-service image has no local browser: Chromium runs in a `playwright run-server`
// (the in-pod sidecar, or the sandbox proxy) named by the `playwright-server-url` flag, which EMA's
// own skill scripts resolve through excat/utils/feature-flags.js. This resolves the same flag the
// same way, once per process, and turns `chromium.launch()` into `chromium.connect()`. Real Chrome
// is never on that server, so a `channel` launch is refused: launchChromeFirst then takes its own
// chromium-fallback path, which keeps the recorded tier honest and keeps installFastClose (it
// signals a LOCAL pid) away from a remote browser. Only `headless` is sent: the server drops
// launch args, and its own proxy env carries egress. No URL resolved: upstream's local launch.
import { existsSync as emaExists } from 'node:fs';
import { homedir as emaHome } from 'node:os';
import { join as emaJoin } from 'node:path';
import { pathToFileURL as emaFileUrl } from 'node:url';

const EMA_MARKETPLACES = process.env.EXCAT_MARKETPLACES_DIR || emaJoin(emaHome(), '.excat-marketplaces');
const emaFirstLine = (error) => String(error?.message ?? error).split('\n')[0];
let emaRemote;

/** `{ url, connectOptions }` of the configured run-server, or null to launch locally. */
function emaRemoteServer() {
  emaRemote ??= (async () => {
    const utils = emaJoin(EMA_MARKETPLACES, 'excat-marketplace', 'excat', 'utils');
    let url = process.env.PLAYWRIGHT_SERVER_URL || '';
    let connectOptions = () => ({});
    if (emaExists(emaJoin(utils, 'feature-flags.js'))) {
      // Scripts print their results on stdout; the resolver's notices belong on stderr.
      const stdout = console.log;
      console.log = console.error;
      try {
        const flags = await import(emaFileUrl(emaJoin(utils, 'feature-flags.js')).href);
        const helpers = await import(emaFileUrl(emaJoin(utils, 'playwright-browser.js')).href);
        // The OpenFeature SDK resolves from this plugin's node_modules (its package.json declares it).
        const callerUrl = emaFileUrl(emaJoin(EMA_MARKETPLACES, 'excat-extended', 'stardust', 'package.json')).href;
        url = await flags.getPlaywrightServerUrl({ callerUrl });
        connectOptions = helpers.remoteConnectOptions;
      } catch (error) {
        console.error(`[browser] EMA: playwright-server-url not resolved (${emaFirstLine(error)}); using PLAYWRIGHT_SERVER_URL`);
      } finally {
        console.log = stdout;
      }
    }
    return url ? { url, connectOptions: connectOptions(url) } : null;
  })();
  return emaRemote;
}

/** Playwright's module with a `chromium` whose launch() connects to the run-server when one is configured. */
function emaRemoteAware(mod) {
  const local = mod?.chromium;
  if (!local || typeof local.connect !== 'function') return mod;
  const chromium = Object.create(local);
  chromium.launch = async (options = {}) => {
    const remote = await emaRemoteServer();
    if (!remote) return local.launch(options);
    if (options.channel) {
      throw new Error(`EMA: no ${options.channel} channel on the remote Playwright server; its Chromium is used instead`);
    }
    try {
      return await local.connect(remote.url, {
        ...remote.connectOptions,
        timeout: 60_000,
        headers: { 'x-playwright-launch-options': JSON.stringify({ headless: true }) },
      });
    } catch (error) {
      const why = emaFirstLine(error);
      console.error(`[browser] EMA: remote Playwright server unavailable (${why}); trying a local browser`);
      try {
        return await local.launch(options);
      } catch (localError) {
        throw new Error(
          `EMA: the remote Playwright server did not connect (${why}) and no local browser launched `
          + `(${emaFirstLine(localError)}). Report this and stop; never install browsers.`,
          { cause: localError },
        );
      }
    }
  };
  return { ...mod, chromium };
}

const notFound = (error) => error?.code === 'MODULE_NOT_FOUND' || error?.code === 'ERR_MODULE_NOT_FOUND';
const firstLine = (error) => String(error?.message ?? error).split('\n')[0];
function broken(where, cause) {
  return Object.assign(new Error(`playwright is installed (${where}) but failed to load: ${firstLine(cause)}`, { cause }), { code: 'PLAYWRIGHT_BROKEN' });
}

// Where playwright resolves from, or null when it is not installed there. Resolving loads nothing, so "not
// found" here is about playwright itself, never about one of its dependencies.
function resolveFrom(where, resolve) {
  try { return resolve(); } catch (error) {
    if (notFound(error)) return null;
    throw broken(where, error);
  }
}

// The project at the working directory first, then this file's own location. The first copy that resolves
// is the one that loads: a copy that fails to load is an error, never replaced by the other one (another
// playwright brings another bundled browser).
async function importPlaywright() {
  const here = dirname(fileURLToPath(import.meta.url));
  const entry = resolveFrom(process.cwd(), () => ({ where: process.cwd(), url: pathToFileURL(createRequire(join(process.cwd(), 'package.json')).resolve('playwright')).href }))
    ?? resolveFrom(here, () => ({ where: here, url: import.meta.resolve('playwright') }));
  if (!entry) {
    throw Object.assign(new Error(`playwright is not importable from ${here} or from ${process.cwd()}. Inside Experience Catalyst do NOT run ${INSTALL_LINE} (it prunes the repo's devDependencies): link the baked modules into the project root's node_modules instead (skills/extract/SKILL.md § Setup, EMA notice)`), { code: 'PLAYWRIGHT_MISSING' });
  }
  let mod;
  try { mod = await import(entry.url); } catch (error) { throw broken(entry.where, error); }
  return mod.chromium ? mod : mod.default;
}

/** The playwright module ({ chromium, … }), loaded once. Tries the working directory's project, then the script's own location. */
export function loadPlaywright() {
  playwrightModule ??= importPlaywright().then(emaRemoteAware).catch((error) => { playwrightModule = undefined; throw error; });
  return playwrightModule;
}

/**
 * Open a browser. `mode`: 'chrome' (default, real Chrome headless), 'headed' (the stealth escalation tier) or
 * 'plain' (`chromium.launch(launchOptions)`, tagged `tier`, default 'chromium'). `launchOptions` and `tier` belong
 * to 'plain' only. `playwright` is a stub module for tests.
 */
export async function openBrowser({ mode = 'chrome', launchOptions, tier, playwright } = {}) {
  if (!['chrome', 'headed', 'plain'].includes(mode)) throw new Error(`openBrowser: unknown mode '${mode}' (chrome, headed or plain)`);
  if (mode !== 'plain' && (launchOptions !== undefined || tier !== undefined)) throw new Error(`openBrowser: launchOptions and tier are for mode 'plain' only, not '${mode}'`);
  const { chromium } = playwright ?? await loadPlaywright();
  if (mode === 'chrome') return launchLiveBrowser(chromium);
  if (mode === 'headed') return launchStealthHeaded(chromium);
  const browser = await chromium.launch(launchOptions ?? {});
  browser.stardustTier = tier || 'chromium';
  return browser;
}

export const newContext = (browser, options = {}) => browser.newContext(options);
export const newPage = (browser, options = {}) => browser.newPage(options);
export const goto = (page, url, options = {}) => page.goto(url, options);
