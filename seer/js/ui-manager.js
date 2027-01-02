const UIManager = (() => {
'use strict';
const COLORS={火:'#ee6b43',水:'#3998df',草:'#51aa61',飞行:'#8796dc',电:'#e6ad2c',地面:'#bd8753',机械:'#6d8290',冰:'#61b8dc',超能:'#9b68d4',普通:'#9aa5b1',战斗:'#da7653',暗影:'#695a88',光:'#e2ba42',龙:'#7366cf',神秘:'#5b9da0',圣灵:'#d27aa9',属性:'#6c84a0'};
const STAT={atk:'攻击',def:'防御',spa:'特攻',spd:'特防',spe:'速度',acc:'命中',crit:'暴击'};
const EFFECT={烧伤:'灼烧',冻伤:'冻伤',中毒:'中毒',麻痹:'麻痹',睡眠:'睡眠',害怕:'害怕',疲惫:'疲惫',寄生种子:'寄生',护盾:'护盾',保护:'保护',攻击减半:'攻击减半',神秘守护:'异常免疫',白雾:'能力保护',光之壁:'特攻减伤',透明术:'物攻减伤',玩水:'火伤减半',空间跳跃:'空间跳跃',虚无:'虚无',扎根:'扎根',反击风暴:'反击',灵光反冲:'反冲',星辰守护:'星辰守护',圣洁:'圣洁',镇魂歌:'镇魂歌',攻击必暴:'必定暴击'};
const STATUS_HELP={
 寄生种子:'每回合结束时失去最大体力的1/8，对方出战精灵回复等量体力。草系免疫。',
 生命:'每回合结束时回复100点体力。',
 反伤蓄力:'将受到的伤害反击给对方。',
烧伤:'自身攻击造成的伤害减半；每回合结束时损失最大体力的1/8。',冻伤:'每回合结束时损失最大体力的1/8。',中毒:'每回合结束时损失最大体力的1/8。',麻痹:'持续1到3回合无法行动，计时结束后解除。',睡眠:'睡眠期间无法行动，持续时间结束后醒来。',害怕:'接下来持续1到3回合无法行动，计时结束后解除。',疲惫:'持续指定回合无法行动，计时结束后解除。',追加固伤:'每次攻击额外造成固定伤害。',持续固伤:'每回合受到固定伤害。',暴击提升:'提高攻击暴击率，每点额外增加1/16。',攻击必暴:'攻击必定暴击。',碎梦袭强化:'接下来两回合攻击伤害翻倍。',反击蓄力:'将本回合受到的伤害返还给攻击者。',反击中毒:'受到超过200点伤害后令攻击者中毒。',伤害上限:'单次受到的伤害不超过显示数值。',属性反转:'对战属性相克关系反转。',属性复制:'暂时复制对方的属性。',保护:'抵挡下一次攻击。',护盾:'抵挡显示数值的伤害，护盾耗尽或切换精灵后移除。',攻击减半:'自身攻击造成的伤害减半。'};
// Keep the text labels and tooltips usable even on platforms without emoji.
const statusStyles = {
 fire: {烧伤:'🔥', 火焰壁:'🔥', 太阳能:'☀️', 集火:'🔥', 大晴天:'☀️'},
 frost: {冻伤:'❄️', 雪护盾:'❄️', 冰镜反射:'🪞', 寒冰碎裂:'🧊', 玩水:'💧', 白雾:'🌫️'},
 venom: {中毒:'☠️', 反击中毒:'🧪', 镇魂歌:'🎵', 害怕:'😨', 攻击减半:'🥀', 无尽纠缠:'🕸️'},
 leaf: {寄生种子:'🌱', 扎根:'🌿', 自然的掩护:'🍃', 无限再生:'♻️', 生命:'💚', 三回合复原:'💗', 骁勇战魂:'❤️‍🔥'},
 spark: {麻痹:'⚡', 暴击提升:'🎯', 攻击必暴:'💥', 充电:'🔋', 电能聚合:'⚡', 闪电环:'⚡', 星辰守护:'🌟', 光之壁:'☀️'},
 mist: {睡眠:'💤', 疲惫:'😵', 空间跳跃:'🌀', 虚无:'🌑', 暗影跳跃:'🌘', 属性复制:'🪞', 属性反转:'🔄',
        超能力:'🔮', 模仿术:'🪞', 变化术:'✨', 幻影斗篷:'👻', 五彩音域:'🎶', 平行位面:'🪐', 永恒:'⌛', 心灵共鸣:'💞'},
 guard: {护盾:'🛡️', 保护:'🛡️', 神秘守护:'🔰', 圣洁:'🪽', 透明术:'💎', 电之壁垒:'⚡', 伤害上限:'🔒',
         斗气护体:'🛡️', 护体光环:'⭕', 百变随心:'🔰', 崎岖:'⛰️', 地泉喷涌:'🌊', 反击风暴:'🌪️',
         灵光反冲:'🪃', 回避:'💨', 急转:'💨', 季风:'🌬️', 闪避保护:'💨'},
 force: {追加固伤:'⚔️', 持续固伤:'💢', 反伤蓄力:'🪃', 精神集中:'🎯', 碎梦袭强化:'💥', 幻影双刃:'⚔️'}
};
const statusIcons = new Map();
for(const [theme,icons] of Object.entries(statusStyles)){
 for(const [name,icon] of Object.entries(icons))statusIcons.set(name,{theme,icon});
}

function statusBadge(st,seer){
 const {theme,icon}=statusIcons.get(st.name) || {theme:'guard',icon:'✨'};
 const badge=document.createElement('span');
 badge.className='badge effect';
 badge.dataset.status=st.name;
 badge.dataset.theme=theme;

 let label=EFFECT[st.name] || st.name;
 let hint=STATUS_HELP[st.name] || MOVES[st.name]?.description?.trim() || '该状态效果持续生效。';
 if(st.name==='暴击提升')label=`暴击+${st.value||1}/16`;
 if(st.name==='追加固伤')hint=`每次攻击额外造成${st.value}点固定伤害。`;
 if(st.name==='属性复制'||st.name==='属性反转'){
  const effectiveType=st.effectiveType || seer.tempType || seer.type;
  label+=`·${effectiveType}`;
  hint+=`当前有效属性为${effectiveType}，原属性为${seer.type}。`;
 }
 const symbol=document.createElement('span');
 symbol.className='status-icon';
 symbol.setAttribute('aria-hidden','true');
 symbol.textContent=icon;
 const name=document.createElement('span');
 name.className='status-label';
 name.textContent=label;
 badge.append(symbol,name);

 if(st.duration>0)hint+=` · 剩余${st.duration}回合`;
 if(st.value && st.name!=='追加固伤')hint+=` · 当前数值${st.value}`;
 const count=st.name==='护盾' ? st.value : st.duration;
 if(count>0){
  const counter=document.createElement('span');
  counter.className='status-counter';
  counter.textContent=count;
  badge.append(counter);
 }
 badge.title=hint;
 badge.setAttribute('aria-label',label+'，'+hint);
 return badge;
}

return class UIManager{
 constructor(game){this.game=game;this.displayedSeers=[null,null];this.logEl=document.querySelector('#battleLog');this.logEntries=this.logEl.querySelector('.log-entries');document.querySelector('#moves').addEventListener('click',e=>{const p=e.target.closest('[data-pass]');if(p&&!p.disabled){this.game.choosePass();return}const b=e.target.closest('[data-move]');if(b&&!b.disabled)this.game.chooseMove(Number(b.dataset.move))});document.querySelector('#team').addEventListener('click',e=>{const b=e.target.closest('[data-switch]');if(b&&!b.disabled)this.game.chooseSwitch(Number(b.dataset.switch))});document.querySelector('#forfeitBtn').addEventListener('click',()=>this.game.forfeit());}
 log(text,side='system'){
  const p=document.createElement('p');
  p.className=side;
  p.textContent=text.replace(/ *([+-]?\d+(?:[./]\d+)?%?) */g,' $1 ').trim();
  this.logEntries.append(p);
  this.logEl.scrollTop=0; // Bottom of the reverse flex container.
 }
 clearLog(){this.logEntries.replaceChildren()}
 render(hpPreview, statusPreview){
  const b=this.game.battle;
  if(!b)return;
  b.active.forEach((seer,side)=>{
   this.fighter(side,seer,hpPreview?.get(seer) ?? seer.stats.currentHp,statusPreview?.[side] ?? seer.statuses);
  });
  this.renderMoves();
  this.renderTeam(hpPreview);
  document.querySelector('#levelHint').textContent=`本场等级 Lv.${b.level}`;document.querySelector('#turnHint').textContent=this.game.waiting?'请选择技能或切换精灵':this.game.ended?'战斗结束':'对战进行中';document.querySelector('#forfeitBtn').disabled=!this.game.waiting||this.game.ended;}
 fighter(side,s,currentHp,statuses){const prefix=side?'enemy':'player',sprite=document.querySelector(`#${prefix}Sprite`),effectiveMaxHp=s.effectiveMaxHp??s.stats.maxHp;document.querySelector(`#${prefix}Name`).textContent=s.name;document.querySelector(`#${prefix}Level`).textContent=s.level;sprite.style.backgroundImage=`url('./data/imgs/${s.id}.png')`;const pct=Math.max(0,currentHp/effectiveMaxHp*100),bar=document.querySelector(`#${prefix}Bar`),changed=this.displayedSeers[side]!==s,last=Number(bar.dataset.lastPct);this.displayedSeers[side]=s;if(changed){bar.classList.remove('hp-drop');bar.style.transition='none';bar.style.width=`${pct}%`;bar.dataset.lastPct=pct;void bar.offsetWidth;bar.style.transition=''}else{if(Number.isFinite(last)&&pct<last){bar.classList.remove('hp-drop');void bar.offsetWidth;bar.classList.add('hp-drop');setTimeout(()=>bar.classList.remove('hp-drop'),500)}bar.dataset.lastPct=pct;bar.style.width=`${pct}%`}bar.style.background=pct>50?'#49c878':pct>20?'#efb83a':'#eb554f';document.querySelector(`#${prefix}Hp`).textContent=`${currentHp} / ${effectiveMaxHp}`;const row=document.querySelector(`#${prefix}Status`);row.innerHTML='';for(const [k,v]of Object.entries(s.statLevels)){if(v){const tag=document.createElement('span');tag.className=`badge ${v>0?'up':'down'}`;tag.textContent=`${v>0?'↑':'↓'}${Math.abs(v)} ${STAT[k]}`;const multiplier=STAT_LEVEL_CHART[k]?.[v],detail=k==='crit'?(multiplier?` · 暴击率额外增加${Math.round(multiplier*100)}%`:''):(multiplier?` · 当前倍率${Number(multiplier).toFixed(2)}倍`:'');tag.title=`${STAT[k]}${v>0?'提升':'下降'}${Math.abs(v)}级${detail}`;row.append(tag)}}
  for(const st of statuses)row.append(statusBadge(st,s));
 }
 renderMoves(){const box=document.querySelector('#moves'),s=this.game.battle.player,categoryColor={物理:'#e05252',特殊:'#d95c9d',属性:'#3aab70'};box.innerHTML='';s.moveSet.forEach((m,i)=>{const btn=document.createElement('button');btn.className='move';btn.dataset.move=i;btn.disabled=!this.game.waiting||m.ppNow<=0||s.stats.currentHp<=0;btn.style.setProperty('--effect-color',categoryColor[m.category]||'#66788b');btn.innerHTML=`<span class="move-name"><span class="move-title"><span class="move-label">${m.name}</span> <img class="move-type-icon" src="./data/type_icons/${encodeURIComponent(m.type)}.png" alt="" width="17" height="17"></span><span class="move-power">威力：${m.power||'—'}</span></span><span class="move-info"><span class="type" style="background:${COLORS[m.type]||'#708090'}">${m.type} · ${m.category==='属性'?'变化':m.category}</span><span>PP：${m.ppNow}/${m.pp}</span></span>`;const tooltip=document.createElement('span');tooltip.className='move-tooltip';const heading=document.createElement('strong');heading.textContent=`${m.category}技能`;const description=document.createElement('span');const notes=[],effect=m.description?.trim();if(effect&&effect!=='无特殊效果')notes.push(effect);if(m.category!=='属性'&&m.accuracy===true&&!/必中/.test(effect||''))notes.push('必中');if(m.priority)notes.push(`先制${m.priority>0?'+':''}${m.priority}`);description.textContent=notes.join(' · ')||'无特殊效果';tooltip.append(heading,description);btn.append(tooltip);box.append(btn)});if(!s.moveSet.some(m=>m.ppNow>0)){const pass=document.createElement('button');pass.className='move';pass.dataset.pass='1';pass.disabled=!this.game.waiting||s.stats.currentHp<=0;pass.innerHTML='<span class="move-name">待机</span><span class="move-info">所有技能 PP 已耗尽</span>';box.append(pass)}}
 renderTeam(hpPreview){const team=document.querySelector('#team'),b=this.game.battle;team.innerHTML='';b.teams[0].forEach((s,i)=>{const currentHp=hpPreview?.get(s) ?? s.stats.currentHp,effectiveMaxHp=s.effectiveMaxHp??s.stats.maxHp,pct=currentHp>0?Math.max(1,Math.round(currentHp/effectiveMaxHp*100)):0,btn=document.createElement('button');btn.className=`team-card ${currentHp<=0?'dead':''} ${s===b.player?'current':''} ${pct<25?'low':pct<55?'mid':''}`;btn.dataset.switch=i;btn.disabled=currentHp<=0||s===b.player||!this.game.waiting;btn.title=`${s.name} ${pct}% · ${currentHp}/${effectiveMaxHp}`;btn.innerHTML=`<span class="ring" style="--pct:${pct}%"></span><img src="./data/imgs/${s.id}.png" alt="${s.name}"><span class="hp-percent">${pct}%</span><span class="idx">${i+1}</span>`;team.append(btn)})}
 async animateStatus(side,reason,type,otherAlive){
  const id=side?'enemy':'player';
  const actor=document.querySelector(`#${id}Sprite`);
  const target=document.querySelector(side?'#playerSprite':'#enemySprite');
  const row=document.querySelector(`#${id}Status`);
  const badge=reason==='寄生种子' && type==='heal' ? null : row.querySelector(`[data-status="${reason}"]`);
  if(badge){
   badge.classList.add('firing');
   if(row.scrollHeight>row.clientHeight)row.scrollTop=badge.offsetTop-row.offsetTop;
  }
  this.effects ??= new BattleEffects(document.querySelector('#arena'));
  await this.effects.status(actor,target,reason,type,otherAlive);
 }
 async animate(side,move,result){
  const id=side?'enemy':'player';
  const actor=document.querySelector(`#${id}Sprite`);
  const target=document.querySelector(side?'#playerSprite':'#enemySprite');
  const tag=document.querySelector(`#${id}MoveTag`);
  this.effects ??= new BattleEffects(document.querySelector('#arena'));
  if(result.crit)await this.effects.criticalGlow(actor);
  tag.textContent=move.name;
  tag.style.setProperty('--accent',COLORS[move.type] || '#b8e8ff');
  tag.classList.remove('show');
  void tag.offsetWidth;
  tag.classList.add('show');
  return this.effects.play(actor,target,move,result);
 }
 impact(side,text,heal=false,effectiveness=1,miss=false,lifetime=900){const root=document.querySelector('.arena'),el=document.createElement('span');el.className=`impact ${heal?'heal':''}${miss?' miss':''}`;if(miss){el.textContent='MISS';el.style.color='#ff514f'}else if(!heal&&effectiveness===0){el.textContent='无效';el.style.color='#fff'}else if(!heal&&effectiveness>1){el.textContent=`克制 −${text}`;el.style.color='#ffd34a'}else if(!heal&&effectiveness>0&&effectiveness<1){el.textContent=`微弱 −${text}`;el.style.color='#b9c0c9'}else{el.textContent=(heal?'+':'−')+text;el.style.color=heal?'#76ff9e':'#ff514f'}const sprite=document.querySelector(side?'#enemySprite':'#playerSprite');
  el.style.left=(sprite.parentElement.offsetLeft+sprite.offsetLeft+sprite.offsetWidth*.5)+'px';
  el.style.top=(sprite.parentElement.offsetTop+sprite.offsetTop+sprite.offsetHeight*.25)+'px';
  root.append(el);setTimeout(()=>el.remove(),lifetime);if(lifetime!==900)el.style.animationDuration=`${lifetime}ms`;if(!heal&&!miss&&text>0){
   sprite.classList.add('hit');
   setTimeout(()=>sprite.classList.remove('hit'),350);
  }}
};
})();
