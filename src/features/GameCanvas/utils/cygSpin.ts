import {
  type Application,
  Assets,
  Container,
  Sprite,
  type Texture,
} from 'pixi.js';

import cyg from '~assets/cygnofrenchgirl.png';

const cygSpin = async (app: Application) => {
  const texture = await Assets.load<Texture>(cyg);
  const container = new Container();

  app.stage.addChild(container);

  // Create a 5x5 grid of bunnies
  for (let index = 0; index < 25; index += 1) {
    const cygSprite = new Sprite(texture);
    cygSprite.x = (index % 5) * 550;
    cygSprite.y = Math.floor(index / 5) * 550;
    container.addChild(cygSprite);
  }

  app.resize();

  container.x = app.screen.width / 2;
  container.y = app.screen.height / 2;

  container.pivot.x = container.width / 2;
  container.pivot.y = container.height / 2;

  app.ticker.add((ticker) => {
    // rotate the container!
    // use delta to create frame-independent transform
    container.rotation -= 0.01 * ticker.deltaTime;
  });
};

export default cygSpin;
