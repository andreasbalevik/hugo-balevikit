// Hurtiglagrer Hugo-ressurser mellom Netlify-bygg.
// resources/_gen inneholder prosesserte bilder og andre ressurser.
// På Netlify ligger Hugo cacheDir i /opt/build/cache/hugo_cache/.
// Cache-API: https://github.com/netlify/build/tree/main/packages/cache-utils

function cachePaths() {
  const paths = ['./resources'];
  const cacheDir =
    process.env.HUGO_CACHEDIR ||
    (process.env.NETLIFY === 'true' ? '/opt/build/cache/hugo_cache' : null);
  if (cacheDir) {
    paths.push(cacheDir);
  }
  return paths;
}

async function restoreCache(utils) {
  for (const cachePath of cachePaths()) {
    try {
      const restored = await utils.cache.restore(cachePath);
      console.log(
        restored
          ? `Gjenopprettet Hugo-cache: ${cachePath}`
          : `Ingen lagret Hugo-cache for ${cachePath}`,
      );
    } catch (error) {
      console.log(`Kunne ikke gjenopprette ${cachePath}: ${error.message}`);
    }
  }
}

async function saveCache(utils) {
  for (const cachePath of cachePaths()) {
    try {
      const saved = await utils.cache.save(cachePath);
      console.log(
        saved ? `Lagret Hugo-cache: ${cachePath}` : `Hoppet over lagring, mangler ${cachePath}`,
      );
    } catch (error) {
      console.log(`Kunne ikke lagre ${cachePath}: ${error.message}`);
    }
  }
}

module.exports = {
  onPreBuild: async ({ utils }) => {
    await restoreCache(utils);
  },
  onPostBuild: async ({ utils }) => {
    await saveCache(utils);
  },
};
