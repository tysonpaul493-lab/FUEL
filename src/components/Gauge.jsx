import React, { useEffect, useRef, useState } from 'react';

export default function Gauge({ targetValue, maxValue, thresholds, animate = true, width = 360, height = 260, style = {} }) {
  const canvasRef = useRef(null);
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const w = width;
    const h = height;

    // Scale for HiDPI if not already scaled
    if (canvas.width !== w * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      ctx.scale(dpr, dpr);
    }

    const centerX = w / 2;
    const centerY = h * 0.78;
    const radius = Math.min(w, h) * 0.42;
    const lineWidth = radius * 0.16;

    const startAngle = (210 * Math.PI) / 180;
    const endAngle = (330 * Math.PI) / 180;
    const totalSweep = endAngle - startAngle;

    const thresh1 = thresholds ? thresholds[0] / maxValue : 0.33;
    const thresh2 = thresholds ? thresholds[1] / maxValue : 0.66;

    const zones = [
      { start: 0, end: thresh1, color: '#ef4444', shadow: 'rgba(239,68,68,0.3)' },
      { start: thresh1, end: thresh2, color: '#eab308', shadow: 'rgba(234,179,8,0.3)' },
      { start: thresh2, end: 1.0, color: '#22c55e', shadow: 'rgba(34,197,94,0.3)' }
    ];

    let animationFrameId;
    const animDuration = animate ? 1500 : 0;
    const animStart = performance.now();

    function easeOutCubic(t) {
      return 1 - Math.pow(1 - t, 3);
    }

    function render(now) {
      const elapsed = now - animStart;
      const progress = animate ? Math.min(elapsed / animDuration, 1) : 1;
      const currentValue = targetValue * easeOutCubic(progress);
      setDisplayValue(Math.round(currentValue));

      ctx.clearRect(0, 0, w, h);

      // Draw background track
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, startAngle, endAngle);
      ctx.strokeStyle = 'rgba(255,255,255,0.06)';
      ctx.lineWidth = lineWidth;
      ctx.lineCap = 'round';
      ctx.stroke();

      // Draw colored zones
      zones.forEach(zone => {
        const zoneStart = startAngle + totalSweep * zone.start;
        const zoneEnd = startAngle + totalSweep * zone.end;

        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, zoneStart, zoneEnd);
        ctx.strokeStyle = zone.color;
        ctx.lineWidth = lineWidth;
        ctx.lineCap = 'butt';
        ctx.globalAlpha = 0.25;
        ctx.stroke();
        ctx.globalAlpha = 1;
      });

      // Draw active arc
      const valueRatio = Math.min(currentValue / maxValue, 1);
      const valueAngle = startAngle + totalSweep * valueRatio;

      let activeColor = '#ef4444';
      let activeShadow = 'rgba(239,68,68,0.5)';
      if (valueRatio >= thresh2) {
        activeColor = '#22c55e';
        activeShadow = 'rgba(34,197,94,0.5)';
      } else if (valueRatio >= thresh1) {
        activeColor = '#eab308';
        activeShadow = 'rgba(234,179,8,0.5)';
      }

      if (valueRatio > 0.005) {
        ctx.save();
        ctx.shadowBlur = 20;
        ctx.shadowColor = activeShadow;
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, startAngle, valueAngle);
        ctx.strokeStyle = activeColor;
        ctx.lineWidth = lineWidth;
        ctx.lineCap = 'round';
        ctx.stroke();
        ctx.restore();
      }

      // Draw needle
      const needleLength = radius * 0.75;
      const needleAngle = valueAngle;
      const needleX = centerX + needleLength * Math.cos(needleAngle);
      const needleY = centerY + needleLength * Math.sin(needleAngle);

      ctx.save();
      ctx.shadowBlur = 12;
      ctx.shadowColor = activeShadow;
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(needleX, needleY);
      ctx.strokeStyle = activeColor;
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.stroke();
      ctx.restore();

      // Center circle
      ctx.beginPath();
      ctx.arc(centerX, centerY, 8, 0, Math.PI * 2);
      ctx.fillStyle = activeColor;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(centerX, centerY, 4, 0, Math.PI * 2);
      ctx.fillStyle = '#0a0e17';
      ctx.fill();

      // Small tick marks
      for (let i = 0; i <= 10; i++) {
        const tickAngle = startAngle + (totalSweep * i) / 10;
        const outerR = radius + lineWidth / 2 + 6;
        const innerR = radius + lineWidth / 2 + (i % 5 === 0 ? 14 : 10);

        const x1 = centerX + outerR * Math.cos(tickAngle);
        const y1 = centerY + outerR * Math.sin(tickAngle);
        const x2 = centerX + innerR * Math.cos(tickAngle);
        const y2 = centerY + innerR * Math.sin(tickAngle);

        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.strokeStyle = i % 5 === 0 ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.12)';
        ctx.lineWidth = i % 5 === 0 ? 2 : 1;
        ctx.stroke();
      }

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(render);
      }
    }

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [targetValue, maxValue, animate, width, height]);

  return (
    <div style={{ position: 'relative', width, height, ...style }}>
      <canvas ref={canvasRef} style={{ display: 'block' }}></canvas>
      <div className="hero-gauge-label" style={{ position: 'absolute', bottom: '10%', left: 0, right: 0, textAlign: 'center' }}>
        <span className="gauge-value">{displayValue}</span>
        <span className="gauge-unit">km/l</span>
      </div>
    </div>
  );
}
