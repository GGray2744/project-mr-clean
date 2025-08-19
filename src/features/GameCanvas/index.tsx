import { Application } from 'pixi.js';
import { useEffect, useRef, useState } from 'react';

import cygSpin from '~features/GameCanvas/utils/cygSpin';
import initializeGameCanvas from '~features/GameCanvas/utils/initializeGameCanvas';

// import GameRunner from '@features/GameCanvas/components/GameRunner';

const GameCanvas = () => {
  const canvasReference = useRef<HTMLCanvasElement>(null);
  const [app] = useState(() => new Application());

  useEffect(() => {
    (async () => {
      await initializeGameCanvas(app, canvasReference.current!);
      await cygSpin(app);
    })();
  }, []);

  return (
    <canvas ref={canvasReference} />
  );
};

export default GameCanvas;
