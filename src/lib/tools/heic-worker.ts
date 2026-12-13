/**
 * Decodes HEIC photos off the main thread for browsers that can't (everything but Safari). libheif's
 * WebAssembly build is loaded the first time a photo arrives. The worker script is served from /_astro/,
 * so the page's Content Security Policy doesn't block compiling WebAssembly here, and it has no network
 * access it uses: the photo comes in as bytes and goes back as pixels.
 */
// @ts-expect-error: libheif-js ships no types for its ES module build.
import factory from 'libheif-js/libheif-wasm/libheif-bundle.mjs';
import { decodeHeic, type Libheif } from './heic';

let lib: Libheif | null = null;

self.onmessage = async (e: MessageEvent<{ id: number; bytes: ArrayBuffer }>) => {
  const { id, bytes } = e.data;
  try {
    lib ??= factory() as Libheif;
    const out = await decodeHeic(lib, new Uint8Array(bytes));
    (self as unknown as Worker).postMessage({ id, width: out.width, height: out.height, data: out.data.buffer }, [out.data.buffer]);
  } catch (err) {
    (self as unknown as Worker).postMessage({ id, error: err instanceof Error ? err.message : 'The photo couldn’t be decoded.' });
  }
};
