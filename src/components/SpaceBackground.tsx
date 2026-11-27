"use client";

import { useEffect, useRef } from "react";

const SPACE_PATTERN = `                ..                      /  '+  +                             .  
                          .-.          /                      .                 
                  .      (   )     +  *            .                          ' 
                          \`-'   |     .        _|_                              
  o         '         '        -o-'             |           .                 ' 
     .                          |           ..                        .      o  
                                                   .   .           +            
                          '                                _|_              +   
                                               o  *         |    '+'          ' 
           .':.      *            o '          .         '           +          
              '::._   o    +                 .                                  
 +'     +    +  '._)                '+        '         .    .      +           
 |     .      *       '                  +                                      
-+-                                                      .          o          *
 |                                     ' .       .                   o          
   .                     o                      .      .             o          
           ''     *    _|_  o              '  ':.               .         '     
                        |          +            '::._    .                      
         .           +                            '._)                 '        
             '                           . o                 .                  `;

export default function SpaceBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const lines = SPACE_PATTERN.split("\n");
    const patRows = lines.length;
    const patCols = Math.max(...lines.map((l) => l.length));

    const cellW = 10;
    const cellH = 16;

    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    let animId: number;
    const render = (now: number) => {
      ctx.clearRect(0, 0, width, height);
      ctx.font = '500 13px "JetBrains Mono", monospace';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      const totalCols = Math.ceil(width / cellW) + 2;
      const totalRows = Math.ceil(height / cellH) + 2;

      for (let r = 0; r < totalRows; r++) {
        const srcLine = lines[r % patRows];
        for (let c = 0; c < totalCols; c++) {
          const ch = srcLine[c % patCols] ?? " ";
          if (ch === " ") continue;

          const x = c * cellW + cellW / 2;
          const y = r * cellH + cellH / 2;

          const phase = (r * 0.7 + c * 0.45) + now * 0.0022;
          const pulse = 0.55 + 0.45 * Math.sin(phase);

          const isHighlight = ch === "*" || ch === "o" || ch === "+" || ch === ":";
          if (isHighlight) {
            ctx.fillStyle =
              (r + c) % 3 === 0
                ? `rgba(232, 180, 184, ${0.22 + pulse * 0.28})`
                : `rgba(168, 199, 250, ${0.2 + pulse * 0.25})`;
          } else {
            ctx.fillStyle = `rgba(251, 245, 255, ${0.12 + pulse * 0.14})`;
          }

          ctx.fillText(ch, x, y);
        }
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 select-none"
    />
  );
}