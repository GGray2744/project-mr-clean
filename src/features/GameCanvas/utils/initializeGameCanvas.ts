import type { Application } from 'pixi.js';

const initializeGameCanvas = async (
  app: Application,
  canvas: HTMLCanvasElement,
) => {
  await app.init({
    // application options
    backgroundColor: '0x1099bb',
    resizeTo: globalThis.window,
    view: canvas,
  });
};

export default initializeGameCanvas;
