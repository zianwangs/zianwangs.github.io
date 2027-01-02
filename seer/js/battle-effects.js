const BattleEffects = (() => {
'use strict';
// Draw in sprite-sized units with the attacker on the left. The entire scene
// is mirrored for the CPU, including the trails, debris and impact direction.
const TAU = Math.PI * 2;
const clamp = n => Math.max(0, Math.min(1, n));
const easeOut = t => 1 - (1 - clamp(t)) ** 3;
const wave = t => Math.sin(Math.PI * clamp(t));
const white = '#ffffff';

// Outline, body and highlight. The darker edges keep bright magic readable
// against the daylight arena.
const palette = {
  火: ['#ad2128', '#ff5422', '#ffdd54'],
  水: ['#0a539f', '#119fee', '#64faff'],
  草: ['#116241', '#39ce58', '#d6ff68'],
  飞行: ['#495cbd', '#85b9ff', '#dcfcff'],
  电: ['#a24b08', '#ffb300', '#fffc6d'],
  地面: ['#613428', '#bb6c37', '#ffd379'],
  机械: ['#243250', '#7794ba', '#94ffff'],
  冰: ['#1766ba', '#49d8ff', '#e0ffff'],
  超能: ['#532092', '#cd49ff', '#ffb4fb'],
  普通: ['#415473', '#89a0bb', '#f5ffff'],
  战斗: ['#9e1632', '#f04432', '#ffbd55'],
  暗影: ['#1b1039', '#59359e', '#c477ff'],
  光: ['#c67410', '#ffca24', '#ffffb4'],
  龙: ['#751044', '#ec2270', '#ffac74'],
  神秘: ['#174769', '#108394', '#6affdb'],
  圣灵: ['#934097', '#ff86cd', '#fff396'],
  强化: ['#086c83', '#13d9b2', '#b6ffeb'],
  恢复: ['#117049', '#52f691', '#e3ffa2'],
  弱化: ['#621982', '#bc43ef', '#ff9be1'],
};

function ellipse(ctx, x, y, rx, ry, color, width = 0, rotation = 0, start = 0, end = TAU) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rotation, start, end);
  if (width) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  } else {
    ctx.fillStyle = color;
    ctx.fill();
  }
}

function glow(ctx, x, y, radius, color) {
  if (radius <= 0) return;
  const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
  gradient.addColorStop(0, color);
  gradient.addColorStop(1, color + '00');
  ctx.fillStyle = gradient;
  ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
}

function polygon(ctx, points, fill, stroke, width = 1.5) {
  ctx.beginPath();
  for (let i = 0; i < points.length; i += 2) ctx.lineTo(points[i], points[i + 1]);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = width;
    ctx.stroke();
  }
}

function stroke(ctx, color, width) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke();
}

function star(ctx, x, y, r, color, angle = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  polygon(ctx, [-r,0, -r*.16,-r*.16, 0,-r*1.35, r*.16,-r*.16, r,0,
    r*.16,r*.16, 0,r*1.35, -r*.16,r*.16], color);
  ctx.restore();
}

function shard(ctx, x, y, size, angle, [edge, body, light]) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.scale(size, size);
  polygon(ctx, [-23,0, -7,-8, 28,0, -7,8], body, edge);
  polygon(ctx, [-20,0, -7,-7, 26,0], light);
  polygon(ctx, [-7,-7, -10,0, 24,0], white);
  ctx.restore();
}

function leaf(ctx, x, y, scale, angle) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.scale(scale, scale);
  ctx.beginPath();
  ctx.moveTo(-18, 0);
  ctx.quadraticCurveTo(-5, -19, 23, -5);
  ctx.quadraticCurveTo(2, 15, -18, 0);
  ctx.fillStyle = '#53d252';
  ctx.fill();
  stroke(ctx, '#157843', 2);
  ctx.beginPath();
  ctx.moveTo(-16, 0);
  ctx.quadraticCurveTo(1, -1, 19, -5);
  stroke(ctx, '#eaff93', 2);
  ctx.restore();
}

function gear(ctx, x, y, r, angle, [edge, body, light]) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  const teeth = [];
  for (let i = 0; i < 40; i++) {
    const radius = i % 4 < 2 ? r : r * .78;
    teeth.push(radius * Math.cos(i * TAU/40), radius * Math.sin(i * TAU/40));
  }
  polygon(ctx, teeth, body, edge, 2);
  ellipse(ctx, 0, 0, r*.6, r*.6, edge);
  ellipse(ctx, 0, 0, r*.6, r*.6, light, 2);
  for (let i = 0; i < 3; i++) {
    ctx.rotate(TAU/3);
    ellipse(ctx, r*.36, 0, r*.1, r*.1, white);
  }
  ctx.restore();
}

function rock(ctx, x, y, size, angle, [edge, body, light]) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.scale(size, size);
  polygon(ctx, [-20,5, -12,-15, 5,-20, 20,-6, 15,13, -6,18], body, edge, 2);
  polygon(ctx, [-20,5, -5,1, 15,13, -6,18], edge);
  polygon(ctx, [-12,-15, 5,-20, 19,-6, -2,-9], light);
  ctx.restore();
}

// A tapering ribbon from the moving head back along its path.
function ribbon(ctx, x, y, length, width, color, bend = 0) {
  ctx.beginPath();
  ctx.moveTo(x, y - width);
  ctx.quadraticCurveTo(x - length*.42, y - width + bend, x - length, y);
  ctx.quadraticCurveTo(x - length*.5, y + width + bend, x, y + width);
  ctx.fillStyle = color;
  ctx.fill();
}

function fire(ctx, x, t, colors) {
  const [edge, body, light] = colors;
  glow(ctx, x - 25, 0, 105, body);
  for (let i = 0; i < 3; i++) {
    const size = 31 - i * 8;
    const length = Math.min(x + 32, 180 - i * 34);
    for (let j = -2; j <= 2; j++) {
      const flicker = Math.sin(34*t + 2*j);
      ribbon(ctx, x - 5, j * size*.32, length * (.85 + .15*flicker),
        size*.54, colors[i], j*13 + flicker*14);
    }
    ellipse(ctx, x - 7, 0, size + 6, size, colors[i]);
  }
  ellipse(ctx, x, 1, 15, 9, '#fffee1');
  for (let i = 0; i < 18; i++) {
    const p = (t*2 + i*.618) % 1;
    ellipse(ctx, x - p*Math.min(x+28,195), Math.sin(i*7)*45*p - p*25,
      7*(1-p), 3*(1-p), i%2 ? light : edge);
  }
}

function water(ctx, x, t, [edge, body, light]) {
  for (let i = 0; i < 3; i++) {
    const length = Math.min(x + 20, 220 - 25*i);
    ctx.beginPath();
    ctx.moveTo(x-length, 0);
    ctx.bezierCurveTo(x-length*.7, 54*Math.sin(t*16+i), x-45, -48*Math.sin(t*16+i), x, 0);
    stroke(ctx, [edge,body,light][i], 18-i*6);
  }
  ellipse(ctx,x,0,30,30,body,0);
  for (let i = 0; i < 4; i++) {
    const a = i*TAU/4 + t*10;
    ellipse(ctx,x,0,35,25,i%2 ? light : white,5,a,0,2.2);
  }
  glow(ctx,x,0,20,white);
  for (let i = 0; i < 13; i++) {
    const p = (i*.618 + t*2)%1;
    const bx = x - p*Math.min(x+25,180);
    const by = Math.sin(i*9)*32 - p*29;
    ellipse(ctx,bx,by,6,6,body,2);
    ellipse(ctx,bx-2,by-2,2,2,white);
  }
}

function grass(ctx, x, t, [edge,body,light]) {
  const length = Math.min(x+20,230);
  for (let i = 0; i < 2; i++) {
    ctx.beginPath();
    for (let n = 0; n <= 36; n++) {
      const p = n/36;
      const y = Math.sin(p*8 + i*Math.PI + t*8)*32*wave(p);
      ctx.lineTo(x-length*p,y);
    }
    stroke(ctx,edge,5);
    stroke(ctx,body,3);
  }
  glow(ctx,x,0,45,light);
  for (let i = 8; i >= 0; i--) {
    const angle = i*2.4 + 12*t;
    leaf(ctx, x-length*i/9, Math.sin(angle)*26, 1.3-i*.085, angle);
  }
}

function wind(ctx, x, t, [edge,body,light]) {
  for (let i = 0; i < 4; i++) {
    const px = x - i*Math.min(x/4,39);
    const tilt = Math.sin(t*12 + i)*.48;
    ctx.save();
    ctx.translate(px,0);
    ctx.rotate(tilt);
    ctx.beginPath();
    ctx.moveTo(-36,-65);
    ctx.bezierCurveTo(44,-28,44,28,-36,65);
    ctx.quadraticCurveTo(35,0,-36,-65);
    ctx.fillStyle = i%2 ? light : white;
    ctx.fill();
    stroke(ctx,edge,1.8);
    ellipse(ctx,-12,0,50,75,body,3,0,-.8,.8);
    ctx.restore();
  }
}

function lightning(ctx, x, t, [edge,body,light]) {
  const frame = Math.floor(t*22);
  glow(ctx,x,0,72,body);
  for (let i = -1; i <= 1; i++) {
    const count = Math.max(3,Math.ceil(x/26));
    ctx.beginPath();
    for (let n = 0; n <= count; n++) {
      const p = n/count;
      const y = wave(p)*(i*29 + Math.sin(n*17.3 + frame*5 + i)*20 + Math.cos(n*3.3)*10);
      ctx.lineTo(x*p,y);
      if (n%5===2 && i) {
        ctx.lineTo(x*p-10,y+i*17);
        ctx.lineTo(x*p+20,y+i*42);
        ctx.moveTo(x*p,y);
      }
    }
    stroke(ctx,edge,i ? 4 : 13);
    stroke(ctx,body,i ? 3 : 10);
    stroke(ctx,i ? light : white,i ? 1 : 5);
  }
  star(ctx,x,0,34,white,t);
}

function ground(ctx, x, t, colors) {
  for (let i = 0; i <= x; i+=58) {
    const age = (x-i)/275;
    if (age>=1) continue;
    ctx.save();
    ctx.globalAlpha *= 1-age;
    const h = 75*wave(age) + 10;
    polygon(ctx, [i-25,83, i+12,83-h, i+28,83],colors[1],colors[0],3);
    polygon(ctx, [i+12,83-h, i+28,83, i+2,83],colors[0]);
    ellipse(ctx,i,82,56,12,colors[2]+'aa');
    ctx.restore();
  }
  const y = 42-80*wave(t);
  rock(ctx,x,y,1.85,t*9,colors);
  rock(ctx,x-40,y+20,.7,-t*12,colors);
  rock(ctx,x-70,y-24,.5,t*12,colors);
}

function metal(ctx, x, t, colors) {
  for (let i = -1; i <= 1; i++) {
    const px = x - Math.abs(i)*Math.min(x*.4,64);
    const py = i*29;
    ribbon(ctx,px,py,Math.min(x,183),6,colors[0]);
    ribbon(ctx,px,py,Math.min(x,174),3,colors[2]);
    gear(ctx,px,py,i ? 19 : 35,t*(i ? -11 : 13),colors);
  }
}

function ice(ctx, x, t, colors) {
  for (let i = -2; i <= 2; i++) {
    const px = x - Math.abs(i)*Math.min(x*.3,45);
    const py = i*(22-11*t);
    ribbon(ctx,px,py,Math.min(x,162),10,colors[1]+'99');
    shard(ctx,px,py,i ? .95 : 1.65,-i*.12,colors);
    star(ctx,px-18,py-8,7*wave((t*2+i+2)%1),white);
  }
}

function psychic(ctx, x, t, [edge,body,light]) {
  glow(ctx,x,0,84,body);
  for (let i = 0; i < 4; i++) {
    const a = t*4 + i*TAU/4;
    ellipse(ctx,x,0,57,19,i%2 ? edge : light,3,a);
    ellipse(ctx,x+57*Math.cos(a),57*Math.sin(a),6,6,white);
  }
  ellipse(ctx,x,0,31,18,edge);
  ellipse(ctx,x,0,26,13,light);
  ellipse(ctx,x,0,10,13,edge);
  ellipse(ctx,x-3,-5,4,4,white);
}

function normal(ctx, x, t, [edge,body,light]) {
  for (let i = 0; i < 5; i++) {
    const px = x-i*Math.min(x*.2,35);
    const r = 55-i*8;
    ellipse(ctx,px,0,r*.44,r,edge,5);
    ellipse(ctx,px-2,0,r*.44,r,light,3);
    ribbon(ctx,x,(i-2)*9,Math.min(x,190),3,body);
  }
  star(ctx,x,0,23,white,t*3);
}

function fighting(ctx, x, t, colors) {
  for (let i = -3; i <= 3; i++) {
    ribbon(ctx,x,i*11,Math.min(x+15,150+50*Math.sin(i*6+t*20)),6,colors[Math.abs(i)%3]);
  }
  ctx.save();
  ctx.translate(x,0);
  ctx.rotate(-.13);
  polygon(ctx,[-56,-17,-14,-28,24,-20,29,24,-4,31,-56,16],colors[1],colors[0],3);
  for(let i=0;i<4;i++){
    const py = i*14-19;
    ellipse(ctx,19-Math.abs(i-1)*3,py,17,10,colors[0]);
    ellipse(ctx,20-Math.abs(i-1)*3,py-2,15,7,colors[2]);
  }
  ellipse(ctx,0,10,10,22,colors[0],0,-.8);
  ellipse(ctx,1,8,8,20,colors[2],0,-.8);
  ctx.restore();
}

function shadow(ctx, x, t, [edge,body,light]) {
  for (let i = 0; i < 6; i++) {
    const length = Math.min(x+20,225-19*i);
    const curl = Math.sin(i*3+t*12)*90;
    ctx.beginPath();
    ctx.moveTo(x-length,Math.sin(i)*25);
    ctx.bezierCurveTo(x-length*.6,curl,x-68,-curl,x,0);
    stroke(ctx,i%2 ? edge : body,12-i*1.7);
  }
  glow(ctx,x,0,71,body);
  ellipse(ctx,x,0,35,35,edge);
  ellipse(ctx,x,0,34,34,light,5,t*9,0,4.7);
  ellipse(ctx,x,0,21,21,body,4,-t*7,0,3.6);
  star(ctx,x+4,0,12,light,-t*5);
}

function lightBeam(ctx, x, t, [edge,body,light]) {
  // Satellite rays meet at the tip of the main beam.
  for (let i = -2; i <= 2; i++) {
    const spread = i*(24+6*Math.sin(t*17));
    ctx.beginPath();
    ctx.moveTo(0,spread*.28);
    ctx.quadraticCurveTo(x*.46,spread,x,0);
    stroke(ctx,edge+'55',i ? 7 : 32);
    stroke(ctx,body,i ? 4 : 25);
    stroke(ctx,i ? white : light,i ? 1.8 : 17);
    if (!i) stroke(ctx,white,9);
  }
  for(let i = 0; i < 3; i++) {
    const px = x*(.15+i*.28);
    ellipse(ctx,px,0,10,45,body,3,.17);
    ellipse(ctx,px,0,9,43,white,2,.17);
    star(ctx,px,Math.sin(i*2+t*5)*33,11,white,t);
  }
  glow(ctx,x,0,65,light);
  star(ctx,x,0,47,white,.3);
}

function dragon(ctx, x, t, [edge,body,light]) {
  // Each scale follows the one in front along a sinuous spine.
  const length = Math.min(x+35,250);
  for (let i = 30; i >= 0; i--) {
    const p = i / 30;
    const px = x-p*length;
    const py = Math.sin(p*10-t*8)*wave(p)*34;
    const r = 19*(1-p)+2;
    if (i%3===0) polygon(ctx,[px-r,py,px-r*2,py-r*2.1,px+r,py],light,edge);
    ellipse(ctx,px,py,r,r,edge);
    ellipse(ctx,px,py,r*.82,r*.82,body);
    ellipse(ctx,px,py+r*.44,r*.72,r*.32,light);
  }
  ctx.save();
  ctx.translate(x,0);
  for(const sign of [-1,1]){
    ctx.save();
    ctx.scale(1,sign);
    polygon(ctx,[4,7,-17,33,-9,20,-54,37,-22,9],body,edge,2);
    polygon(ctx,[6,14,-52,45,-16,14],light,edge);
    ctx.restore();
  }
  polygon(ctx,[-23,0,-5,-22,16,-14,38,-4,39,7,10,18,-16,16],body,edge,3);
  polygon(ctx,[-8,-16,19,-4,5,-3],white,edge,2);
  polygon(ctx,[12,6,43,3,30,13],light,edge);
  star(ctx,35,-3,12,white);
  ctx.restore();
}

function mystic(ctx, x, t, [edge,body,light]) {
  for (let i=1;i<=3;i++){
    const r = 45-7*i;
    const px = x-i*Math.min(x/3,41);
    ellipse(ctx,px,0,r*.5,r,body,5);
    ellipse(ctx,px,0,r*.5,r,light,2);
  }
  ctx.save();
  ctx.translate(x,0);
  ctx.rotate(t*5);
  ellipse(ctx,0,0,47,47,edge);
  ellipse(ctx,0,0,42,42,light,2);
  for(let i=0;i<6;i++){
    ctx.rotate(TAU/6);
    polygon(ctx,[0,-40,10,-23,0,-11,-10,-23],body,light);
    ellipse(ctx,0,-26,3,3,white);
  }
  star(ctx,0,0,13,white,-t*8);
  ctx.restore();
}

function holy(ctx, x, t, colors) {
  glow(ctx,x,0,92,colors[1]);
  for(const sign of [-1,1]){
    ctx.save();
    ctx.translate(x,0);
    ctx.scale(1,sign);
    ctx.rotate(.12*Math.sin(t*10));
    for(let i=0;i<5;i++){
      ctx.beginPath();
      ctx.moveTo(0,5);
      ctx.quadraticCurveTo(-28,44-i*8,-99+i*9,74-i*14);
      ctx.quadraticCurveTo(-72,14-i*4,0,0);
      ctx.fillStyle = i%2 ? '#ffe3fa' : white;
      ctx.fill();
      stroke(ctx,colors[0],1.6);
    }
    ctx.restore();
  }
  ellipse(ctx,x,0,16,53,colors[2],5);
  ellipse(ctx,x,0,18,55,colors[0],1.4);
  shard(ctx,x,0,1.5,0,colors);
  star(ctx,x,0,19,white);
}

const projectiles = {
  火:fire, 水:water, 草:grass, 飞行:wind, 电:lightning, 地面:ground, 机械:metal, 冰:ice,
  超能:psychic, 普通:normal, 战斗:fighting, 暗影:shadow, 光:lightBeam, 龙:dragon, 神秘:mystic, 圣灵:holy,
};

function charge(ctx, progress, colors) {
  const [,body,light] = colors;
  const r = 67-43*progress;
  glow(ctx,0,0,48+30*progress,body);
  for(let i=0;i<10;i++) {
    const a = TAU*i/10+progress*1.7;
    const d = r*(1+i%3*.26);
    ellipse(ctx,d*Math.cos(a),d*Math.sin(a),8,2,light,0,a);
  }
  ellipse(ctx,0,0,r,r,light,3,progress*7,0,4.3);
  star(ctx,0,0,9+progress*22,white,progress*1.6);
}

function slash(ctx,x,t,colors,type){
  for(let i=-1;i<=1;i++){
    const y = 34*i;
    const px = x-Math.abs(i)*25;
    ribbon(ctx,px,y,Math.min(x,235),8,colors[1],i*17);
    ribbon(ctx,px,y,Math.min(x,190),3,colors[2],i*17);
  }
  ellipse(ctx,x-19,0,43,72,colors[0],9,-.18,-1.15,1.15);
  ellipse(ctx,x-19,0,43,72,colors[2],5,-.18,-1.15,1.15);
  // A crest of the move's element rides the leading edge of the lunge.
  ctx.save();
  ctx.translate(x+12,0);
  ctx.scale(.6,.65);
  if(type==='机械'){
    gear(ctx,0,0,43,t*9,colors);
  }else if(type==='地面'){
    rock(ctx,0,0,1.7,t*5,colors);
  }else if(projectiles[type]){
    const length=Math.min(x,130);
    ctx.translate(-length,0);
    projectiles[type](ctx,length,t,colors);
  }
  ctx.restore();
  star(ctx,x+22,0,12+7*t,white);
}

function burst(ctx, t, type, colors, crit, physical) {
  const [edge,body,light] = colors;
  const spread = easeOut(t);
  ctx.globalAlpha *= 1-t*t;
  if (crit) ctx.scale(1.24,1.24);
  glow(ctx,0,0,105*(1-t),body);
  ellipse(ctx,0,0,22+spread*85,19+spread*70,body,(1-t)*5);
  ellipse(ctx,0,0,18+spread*80,16+spread*66,light,(1-t)*3);
  for (let i=0;i<20;i++){
    const a = i*2.4;
    const distance = spread*(65+(i*47)%81);
    const px = Math.cos(a)*distance;
    const py = Math.sin(a)*distance*.78+t*t*32;
    const size = (1-t)*(.36+.17*(i%3));
    if(i%2){
      ellipse(ctx,px,py,24*size,3*size,i%3 ? body : light,0,a);
      continue;
    }
    switch(type){
      case '草': leaf(ctx,px,py,size,a+5*t); break;
      case '水':
        ellipse(ctx,px,py,size*12,size*7,body,0,a);
        ellipse(ctx,px-1,py-1,size*5,size*3,white,0,a);
        break;
      case '地面': rock(ctx,px,py,size*.75,a+6*t,colors); break;
      case '火':
        glow(ctx,px,py-50*t,32*size,body);
        ellipse(ctx,px,py-50*t,7*size,13*size,light,0,a*.1);
        break;
      case '超能': case '暗影':
        ellipse(ctx,px,py,size*15,size*15,body,3);
        break;
      case '冰': case '龙': case '机械': shard(ctx,px,py,size,a,colors); break;
      default: star(ctx,px,py,17*size,i%3 ? light : body,a+t);
    }
  }
  if(physical){
    ctx.rotate(-.8);
    for(let i=-1;i<=1;i++){
      const x = -15+i*27;
      const y = 30*i;
      polygon(ctx,[x-90,y+3,x+15,y-10,x+108,y-3,x,y+9],white,edge,2);
    }
  }
  star(ctx,0,0,(crit ? 82 : 60)*(1-t),crit ? '#ffca24' : light,.8);
  star(ctx,0,0,44*(1-t),white,-.14);
}

function barrier(ctx,t){
  ctx.globalAlpha *= 1-t*t;
  glow(ctx,0,0,92,'#50ceff');
  for(let i=0;i<7;i++){
    const angle = i*TAU/6;
    const x = i ? Math.cos(angle)*37 : 0;
    const y = i ? Math.sin(angle)*37 : 0;
    const points=[];
    for(let j=0;j<6;j++){
      const a = (j+.5)*TAU/6;
      points.push(x+Math.cos(a)*21,y+Math.sin(a)*21);
    }
    polygon(ctx,points,'#4595f588','#dcffff',2.5);
  }
}

function aura(ctx,t,kind) {
  const [edge,body,light] = palette[kind];
  const down = kind==='弱化';
  const sign = down ? 1 : -1;
  ctx.save();
  ctx.globalAlpha *= wave(t);
  glow(ctx,0,20,129,body);
  // Soft pillars and moving hoops travel in the same direction.
  for(let i=0;i<12;i++) {
    const p = (t+i*.618)%1;
    const x = Math.sin(i*4)*71;
    const y = sign*(p*164-82);
    ctx.save();
    ctx.globalAlpha *= wave(p)*.5;
    polygon(ctx,[x-3,y,x,y+sign*70,x+3,y],light);
    ctx.restore();
    if(kind==='恢复'){
      ctx.fillStyle = white;
      ctx.fillRect(x-2,y-7,4,14);
      ctx.fillRect(x-7,y-2,14,4);
    }else if (i%2) star(ctx,x,y,9*wave(p),light);
  }
  for(let i=0;i<3;i++){
    const progress = clamp((t-i*.14)/.72);
    if(progress<=0 || progress>=1)continue;
    const y = (progress*156-78)*sign;
    const radius = 57 + 32*(down ? 1-progress : progress);
    ctx.save();
    ctx.globalAlpha *= wave(progress);
    ellipse(ctx,0,y,radius,19,edge,6);
    ellipse(ctx,0,y,radius,19,body,4);
    ellipse(ctx,0,y,radius,19,white,2);
    const a = progress*TAU+i*2;
    star(ctx,Math.cos(a)*radius,y+Math.sin(a)*19,13,white);
    ctx.restore();
  }
  if(kind!=='恢复'){
    for(const x of [-54,54]){
      ctx.save();
      ctx.translate(x,sign*(t*86-43));
      ctx.scale(1,sign);
      for(let i=0;i<2;i++){
        polygon(ctx,[-12,0,0,10,12,0,12,9,0,20,-12,9],light,edge,2);
        ctx.translate(0,-17);
      }
      ctx.restore();
    }
  }
  ctx.restore();
}

// Some utility moves list the opponent as the target even though they grant
// a shield or a timed bonus to the caster. Explicit effect recipients win.
function auraKinds(move) {
  if(move.name==='属性反转')return ['强化','弱化'];
  const effects = move.secondaryEffects || [];
  const heal = move.heal || /恢复.*体力/.test(move.description);
  const self = heal || move.target===0 || effects.some(e=>e.target===0);
  const enemy = effects.some(e=>e.target===1) ||
    (!self && /吸取对方|降低对|令对方|使对方|改变对手|若对方|药剂/.test(move.description));
  return [heal ? '恢复' : self || !enemy ? '强化' : null, enemy ? '弱化' : null];
}

function spriteMotion(sprite, distance, type, contact, miss) {
  // Individual translate/scale properties preserve the sprite's facing.
  const frames = type==='物理' ? [
    {translate:'0px', scale:1, offset:0},
    {translate:'-5% 0', scale:'.96 1.04', offset:.21},
    {translate:distance*.38+'px -12%', scale:'1.1 .97', offset:.36},
    {translate:distance+'px 0', scale:'1.06', offset:.5},
    {translate:distance+'px 0', scale:'1.04', offset:.56},
    {translate:distance*.16+'px -6%', scale:1, offset:.81},
    {translate:'0px', scale:1, offset:1},
  ] : [
    {translate:'0px', scale:1},
    {translate:-Math.sign(distance)*5+'% -4%', scale:1.05, offset:.22},
    {translate:'0px -2%', scale:1.015, offset:.55},
    {translate:'0px', scale:1},
  ];
  if(type==='物理'&&distance<0)frames[1].translate='5% 0';
  sprite.animate(frames,{duration:contact*2,easing:'linear'});
  if(miss && type==='物理')sprite.animate([{opacity:1},{opacity:.66},{opacity:1}],{duration:contact*2});
}

function drawAttack(ctx,scene,elapsed) {
  const {move,colors,contact,miss,guarded,shieldBlocked,crit,distance,physical} = scene;
  const progress = clamp(elapsed/contact);
  const after = clamp((elapsed-contact)/360);
  const flight = clamp((progress-.24)/.76);
  const travel = physical ? clamp((progress-.42)/.58) : flight;
  const head = travel*distance;
  if(progress<.4){
    ctx.save();
    ctx.globalAlpha *= wave(progress/.4);
    charge(ctx,progress/.4,colors);
    ctx.restore();
  }
  if(travel>0 && after<.43){
    ctx.save();
    ctx.globalAlpha *= clamp(travel*7)*(1-after/.43);
    const x = head + (miss ? after*320 : 0);
    if(miss)ctx.translate(0,-95*travel*travel);
    if(physical)slash(ctx,x,travel,colors,move.type);
    else (projectiles[move.type] || normal)(ctx,x,travel,colors);
    ctx.restore();
  }
  if(progress===1 && !miss && after<1){
    ctx.translate(distance,0);
    if(guarded || shieldBlocked){
      ctx.save();
      barrier(ctx,after);
      ctx.restore();
    }
    if(!guarded)burst(ctx,after,move.type,colors,crit,physical);
  }
}

// Status scenes are anchored to the affected sprite. Only seed lights cross
// the field, travelling toward the seer that receives the recovery.
function burn(ctx,t) {
  const heat=wave(t);
  glow(ctx,0,43,134*heat,'#ff6314');
  for(let i=-3;i<=3;i++){
    const sway=Math.sin(t*19+i*2);
    const height=(108-13*Math.abs(i)+18*Math.cos(t*22+i*3))*heat;
    ctx.save();
    ctx.translate(i*22,75-2*i*i);
    for(const color of ['#e4390c','#ff9421','#ffef7a']){
      ctx.beginPath();
      ctx.moveTo(0,0);
      ctx.bezierCurveTo(-43,-height*.23,4,-height*.66,15*sway,-height);
      ctx.bezierCurveTo(16,-height*.62,34,-height*.20,0,0);
      ctx.fillStyle=color;
      ctx.fill();
      ctx.scale(.73,.7);
    }
    ctx.restore();
  }
  for(let i=0;i<18;i++){
    const p=(i*.618+t*1.4)%1;
    const x=85*Math.sin(i*4)+Math.cos(10*t+i)*12, y=60-176*p;
    glow(ctx,x,y,14*wave(p),'#ff6400');
    ellipse(ctx,x,y,3*wave(p),7*wave(p),'#ffdc62',0,x*.004);
  }
}

function frost(ctx,t) {
  glow(ctx,0,32,134,'#52e4ff');
  const crack=easeOut((t-.58)/.42);
  for(let i=-3;i<=3;i++){
    const growth=easeOut((t-.045*Math.abs(i))/.36);
    const size=growth*(1-.65*crack)*(i%2 ? 1.35 : 1.95);
    const x=i*(22+crack*13), y=69-size*23-55*crack;
    shard(ctx,x,y,size,-Math.PI/2+i*(.16+.75*crack),palette.冰);
    star(ctx,x,y-19*size,10*wave(t),white,2*t);
  }
  for(let i=0;i<7;i++){
    const p=(t+.618*i)%1;
    ctx.save();
    ctx.translate(Math.sin(i*8+1)*83,-110+168*p);
    ctx.rotate(t*2+i);
    ctx.scale(wave(p),wave(p));
    ctx.beginPath();
    for(let j=0;j<6;j++){
      ctx.rotate(TAU/6);
      ctx.moveTo(0,0);ctx.lineTo(0,16);
      ctx.moveTo(-5,12);ctx.lineTo(0,8);ctx.lineTo(5,12);
    }
    stroke(ctx,'#158adb',4);
    stroke(ctx,white,2);
    ctx.restore();
  }
}

function poison(ctx,t) {
  // Layer soft plumes behind rising, glassy bubbles.
  ctx.save();
  ctx.globalAlpha*=.56;
  for(let i=0;i<15;i++){
    const p=(t+i*.618)%1;
    const x=66*Math.sin(i*4)+18*Math.sin(i+8*p), y=88-p*165;
    glow(ctx,x,y,64*wave(p),i%2 ? '#8122b4' : '#cf4cfd');
  }
  ctx.restore();
  for(let i=0;i<12;i++){
    const p=(t*1.16+i*.382)%1;
    const x=78*Math.sin(i*7.5)+12*Math.cos(7*p), y=79-p*192;
    const r=(8+i%4*3)*wave(p);
    ellipse(ctx,x,y,r,r,'#ab31dc88');
    ellipse(ctx,x,y,r,r,'#601594',2*wave(p));
    ellipse(ctx,x-r*.3,y-r*.4,r*.29,r*.17,'#fff3ff',0,-.6);
  }
}

function drain(ctx,t,span) {
  glow(ctx,0,15,105*(1-t),'#48d74c');
  for(let i=0;i<5;i++){
    const a=i*TAU/5+t*3;
    leaf(ctx,Math.cos(a)*65,Math.sin(a)*51,1-t,a+1.7);
  }
  if(!span)return;
  // Stagger the lights along separate arcs. Sample each arc again for
  // its tail so the motion still reads on narrow screens.
  for(let i=0;i<6;i++){
    const p=(t-i*.055)/.71;
    if(p<0 || p>1)continue;
    let tail;
    for(let j=10;j>=0;j--){
      const u=Math.max(0,p-j*.013);
      const x=span*(.5-.5*Math.cos(u*Math.PI));
      const y=wave(u)*(-79+i*25)+Math.sin(i*3+u*9)*13;
      const r=9-j*.79;
      if(tail){
        ctx.beginPath();
        ctx.moveTo(tail.x,tail.y);
        ctx.lineTo(x,y);
        stroke(ctx,'#16c84b88',r*1.9);
        stroke(ctx,'#c3ff84',r*.78);
      }
      tail={x,y};
      if(!j){
        glow(ctx,x,y,31,'#1bc34a');
        ellipse(ctx,x,y,r,r,'#aaff52');
        star(ctx,x,y,12,white,t*5);
      }
    }
  }
  glow(ctx,span,0,118*easeOut((t-.64)/.36),'#63ff84');
}

function statusSymbols(ctx,t,symbol,color,direction) {
  // Undo the CPU mirror for lettering.
  ctx.scale(direction,1);
  ctx.textAlign='center';
  ctx.lineWidth=5;
  ctx.strokeStyle=color;
  ctx.fillStyle=white;
  for(let i=0;i<3;i++){
    const p=clamp((t-i*.1)/.8);
    const x=(i-1)*49+Math.sin(p*5+i)*12, y=8-p*94;
    ctx.font='900 '+(22+23*p)+'px system-ui';
    ctx.strokeText(symbol,x,y);
    ctx.fillText(symbol,x,y);
  }
}

function drawStatus(ctx,t,span,direction,reason,type,otherAlive) {
  if(type==='heal'){
    aura(ctx,t,'恢复');
    if(['寄生种子','扎根','自然的掩护'].includes(reason)){
      for(let i=0;i<5;i++)leaf(ctx,Math.sin(i*4+t*4)*79,85-165*t, wave(t)*.8,t*6+i);
    }
    return;
  }
  ctx.globalAlpha*=Math.min(1,t*6,(1-t)*5);
  switch(reason){
    case '烧伤': burn(ctx,t); break;
    case '冻伤': frost(ctx,t); break;
    case '中毒': poison(ctx,t); break;
    case '寄生种子': drain(ctx,t,otherAlive ? span : 0); break;
    case '麻痹':
      ctx.rotate(Math.sin(17*t)*.65);
      ctx.translate(-75,0);
      lightning(ctx,150,t,palette.电);
      break;
    case '睡眠': statusSymbols(ctx,t,'Z','#4645aa',direction); break;
    case '害怕': statusSymbols(ctx,t,'!','#831652',direction); break;
    case '疲惫':
      for(let i=0;i<3;i++){
        const x=68-i*15,y=65*clamp(t*1.5-i*.25)-71;
        ellipse(ctx,x,y,7,11,'#2fa2ea',0,-.35);
        ellipse(ctx,x-2,y-3,2,4,white);
      }
      break;
    case '镇魂歌':
      glow(ctx,0,0,136,'#4b167f');
      statusSymbols(ctx,t,'♪','#470c6d',direction);
      break;
    default: burst(ctx,t,'暗影',palette.暗影,false,false);
  }
}

return class BattleEffects {
  constructor(arena) {
    this.arena = arena;
    this.canvas = document.createElement('canvas');
    this.canvas.className = 'battle-effects';
    this.canvas.setAttribute('aria-hidden','true');
    arena.append(this.canvas);
    this.ctx = this.canvas.getContext('2d');
    this.reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  }

  layout(actor,target) {
    const {canvas,arena} = this;
    const pixelRatio = Math.min(window.devicePixelRatio || 1,2);
    const width = Math.round(arena.clientWidth*pixelRatio);
    const height = Math.round(arena.clientHeight*pixelRatio);
    if(canvas.width!==width || canvas.height!==height){
      canvas.width=width;
      canvas.height=height;
    }
    const ax=actor.parentElement.offsetLeft+actor.offsetLeft+actor.offsetWidth/2;
    const bx=target.parentElement.offsetLeft+target.offsetLeft+target.offsetWidth/2;
    const y=actor.parentElement.offsetTop+actor.offsetTop+actor.offsetHeight*.52;
    const scale=actor.offsetWidth/220;
    const direction=Math.sign(bx-ax);
    return {ax,y,scale,direction,pixelRatio,span:Math.abs(bx-ax)/scale};
  }

  async criticalGlow(actor) {
    const gold = 'sepia(1) saturate(3.2) brightness(1.55) ' +
      'drop-shadow(0 0 5px #fff9ad) drop-shadow(0 0 16px #ffad00)';
    const frames = this.reduced.matches ? [{filter:gold},{filter:gold}] : [
      {filter:'none'},
      {filter:gold,offset:.42},
      {filter:gold,offset:.75},
      {filter:'sepia(.5) brightness(1.2) drop-shadow(0 0 12px #ffd12c)'},
    ];
    const glow = actor.animate(frames,{duration:400,easing:'ease-in-out'});
    // A cancelled visual should still let the turn proceed.
    await glow.finished.catch(()=>{});
  }

  play(actor,target,move,result) {
    if(!this.ctx || this.reduced.matches)return Promise.resolve();
    const attribute=move.category==='属性';
    const physical=move.category==='物理';
    const miss=!!result.miss || (result.hit===false && result.effectiveness!==0);
    const guarded=result.effectiveness===0 || result.protectedBlocked ||
      (result.shieldBlocked && !result.damage) || (attribute && !result.hit);
    const kinds=attribute ? auraKinds(move) : [];
    const colors=palette[move.type] || palette.普通;
    const contact=physical ? 310 : attribute ? 360 : 480;
    const duration=contact+360;
    const scene={move,colors,contact,physical,miss,guarded,shieldBlocked:result.shieldBlocked,crit:result.crit};
    const {span,scale,direction}=this.layout(actor,target);
    const lunge=(span-(miss ? 142 : 91))*scale*direction;
    spriteMotion(actor,lunge,move.category,contact,miss);
    if(miss && (!attribute || kinds[1])){
      target.animate([{translate:'0px'},{translate:direction*9+'% -20%'},{translate:'0px'}],
        {duration:420,delay:contact-210,easing:'ease-in-out'});
    }

    return this.runScene(actor,target,duration,contact,(ctx,t,elapsed,span)=>{
      if(attribute){
        if(kinds[0])aura(ctx,t,kinds[0]);
        ctx.translate(span,0);
        if(guarded && !miss)barrier(ctx,t);
        else if(kinds[1]){
          if(miss)ctx.globalAlpha*=clamp(1-t*2);
          aura(ctx,t,kinds[1]);
        }
      }else{
        ctx.translate(56,0);
        scene.distance=span-56-(physical ? 58 : 26);
        drawAttack(ctx,scene,elapsed);
      }
    });
  }

  status(actor,target,reason,type,otherAlive) {
    const transfer=reason==='寄生种子' && type==='damage' && otherAlive;
    const duration=transfer ? 720 : type==='blocked' ? 500 : 600;
    if(!this.ctx || this.reduced.matches){
      return new Promise(resolve=>setTimeout(resolve,500));
    }
    return this.runScene(actor,target,duration,duration,(ctx,t,elapsed,span,direction)=>{
      drawStatus(ctx,t,span,direction,reason,type,otherAlive);
    });
  }

  // Moves release at contact so HP can change during the impact tail.
  // Status ticks play to completion before the next one starts.
  runScene(actor,target,duration,contact,paint) {
    const ctx=this.ctx;
    cancelAnimationFrame(this.frame);
    const start=performance.now();
    return new Promise(resolve=>{
      const draw=now=>{
        const elapsed=Math.max(0,now-start);
        ctx.clearRect(0,0,this.canvas.width,this.canvas.height);
        if(elapsed>=duration){
          resolve();
          return;
        }
        const {ax,y,scale,span,direction,pixelRatio}=this.layout(actor,target);
        const t=elapsed/duration;
        ctx.save();
        ctx.scale(pixelRatio,pixelRatio);
        ctx.globalAlpha=wave(t)*(contact===duration ? .09 : .22);
        ctx.fillStyle='#10193b';
        ctx.fillRect(0,0,this.arena.clientWidth,this.arena.clientHeight);
        ctx.globalAlpha=1;
        ctx.translate(ax,y);
        ctx.scale(scale*direction,scale);
        ctx.lineCap='round';
        ctx.lineJoin='round';
        paint(ctx,t,elapsed,span,direction);
        ctx.restore();
        if(elapsed>=contact)resolve();
        this.frame=requestAnimationFrame(draw);
      };
      this.frame=requestAnimationFrame(draw);
    });
  }
};
})();
