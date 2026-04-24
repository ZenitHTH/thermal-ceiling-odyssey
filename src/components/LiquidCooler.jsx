import React from 'react';

export default function LiquidCooler() {
  const WIDTH = 576;
  const HEIGHT = 384;
  const CENTER_X = WIDTH / 2;
  const LEFT_X = CENTER_X - 192;
  const RIGHT_X = CENTER_X + 192;
  const TOP_Y = 40;

  return (
    <div
      className="relative scale-90 md:scale-100 group"
      style={{ width: WIDTH, height: HEIGHT }}
    >
      {/* 0. PC Chassis Frame */}
      <div className="absolute inset-0 border-4 border-flat-midnight/20 bg-flat-midnight/5 rounded-[2rem] shadow-inner z-0" />
      
      {/* Rest of tasks will fill this in */}
    </div>
  );
}
