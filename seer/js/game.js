import Battle from './battle.js';
import UIManager from './ui-manager.js';
import TYPE_CHART from '../data/type-chart.js';
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
class Game{
 constructor(){this.ui=new UIManager(this);this.battle=null;this.pendingMaxHpLoss=null;this.waiting=false;this.ended=false;this.lock=false;this.audio=document.querySelector('#bgm');this.audio.volume=.35;document.querySelector('#start1').onclick=()=>this.start(1);document.querySelector('#start6').onclick=()=>this.start(6);document.querySelector('#soundToggle').onclick=()=>{this.audio.muted=!this.audio.muted;document.querySelector('#soundToggle').textContent=`♫ 音乐：${this.audio.muted?'关':'开'}`};}
 start(count){this.pendingMaxHpLoss=null;this.audio.currentTime=0;this.audio.play().catch(()=>{});document.querySelector('#overlay').style.display='none';this.ended=false;this.lock=false;this.waiting=true;this.ui.clearLog();this.battle=new Battle((text,side)=>this.ui.log(text,side),count);this.ui.render();this.ui.log(`双方随机到 Lv.${this.battle.level}！`);this.ui.log(`战斗开始！${this.battle.player.name} VS ${this.battle.enemy.name}`);}
 async chooseMove(i){if(!this.waiting||this.lock||this.ended)return;const me=this.battle.player,move=me.moveSet[i];if(!move||move.ppNow<=0)return;await this.takeTurn(move);}
 async choosePass(){if(!this.waiting||this.lock||this.ended||this.battle.player.moveSet.some(m=>m.ppNow>0))return;await this.takeTurn(null)}
 forfeit(){if(!this.battle||!this.waiting||this.lock||this.ended)return;this.ui.log('你选择认输。','player');for(const seer of this.battle.teams[0])seer.stats.currentHp=0;this.finishIfEnded();}
 async chooseSwitch(i){if(!this.waiting||this.lock||this.ended)return;const b=this.battle,next=b.teams[0][i];if(!next||next===b.player||next.stats.currentHp<=0)return;this.lock=true;this.waiting=false;const forced=b.player.stats.currentHp<=0;if(!forced)b.lastDamage=[0,0];b.switch(0,next);this.ui.render();this.showPendingMaxHpLoss(next);if(!forced){await sleep(350);await this.enemyAction();}this.completeTurn();}
 async takeTurn(playerMove){
  if(!this.waiting||this.lock||this.ended)return;
  this.lock=true;this.waiting=false;
  const b=this.battle;b.lastDamage=[0,0];const enemySwitch=this.chooseEnemySwitch();
  if(enemySwitch){b.switch(1,enemySwitch);this.ui.log(`CPU判断需要调整阵容，让${enemySwitch.name}上场！`,'enemy');this.ui.render();}
  const enemyMove=enemySwitch?null:this.chooseEnemyMove();
  const playerFirst=!!playerMove&&(playerMove.priority>(enemyMove?.priority||0)||(playerMove.priority===(enemyMove?.priority||0)&&b.effectiveSpeed(b.player)>=b.effectiveSpeed(b.enemy)));
  const order=enemySwitch?(playerMove?[[0,playerMove]]:[]):(playerFirst?[[0,playerMove],[1,enemyMove]]:[[1,enemyMove],[0,playerMove]]);
  if(!playerMove)this.ui.log(`${b.player.name}没有可用技能，只能被动等待。`,'player');
  try{
   for(const [side,move] of order){
    if(!move){b.lastHealing=[0,0];b.lastStatusFirings=[];if(side===1)this.ui.log(`${b.enemy.name}已没有可用技能，只能被动等待。`,'enemy');b.endAction(side);const statusFirings=b.lastStatusFirings.slice();this.showHealing({healing:[...b.lastHealing],statusFirings});await this.showStatusFirings(statusFirings);this.ui.render();continue;}
    const actor=b.active[side],victim=b.active[1-side];
    if(actor.stats.currentHp<=0||victim.stats.currentHp<=0)continue;
    const actorHpBefore=actor.stats.currentHp;
    const result=await b.use(side,move,side===order[0]?.[0]);result.statusFirings=b.lastStatusFirings.slice();if(result.maxHpLoss)this.pendingMaxHpLoss=result.maxHpLoss;
    if(!result.blocked){this.ui.animate(side===1,move);if(result.crit)this.ui.critical(side===1);await sleep(260);}
    this.showHealing(result);
    const statusSelfDamage=(result.statusFirings||[]).filter(e=>e.type==='damage'&&e.side===side).reduce((sum,e)=>sum+e.amount,0);const selfDamage=Math.max(0,actorHpBefore-actor.stats.currentHp-statusSelfDamage);if(selfDamage>0)this.ui.impact(side===1,selfDamage,false,1,false,result.statusFirings?.length?350:900);
    if(result.miss||result.hit===false&&result.effectiveness!==0)this.ui.impact(side===0,'MISS',false,1,true,result.statusFirings?.length?350:900);else if((result.shieldBlocked||result.protectedBlocked)&&result.damage===0)this.ui.impact(side===0,0,false,1,false,result.statusFirings?.length?350:900);else if(result.damage>0||result.effectiveness===0)this.ui.impact(side===0,result.damage,false,result.effectiveness,false,result.statusFirings?.length?350:900);
    await this.showStatusFirings(result.statusFirings||[]);this.ui.render();await sleep(330);
    if(this.finishIfEnded())return;
    if(victim.stats.currentHp<=0){
     this.ui.log(`${victim.name}倒下了！`,side===0?'enemy':'player');
     if(side===0){const next=this.chooseEnemySwitch(true);if(next){await sleep(500);b.switch(1,next);}this.ui.render();if(next)this.showPendingMaxHpLoss(next);this.completeTurn();return;}
     if(b.alive(0).length){this.waiting=true;this.lock=false;this.ui.log('请选择下一只出战精灵！');this.ui.render();return;}
     this.finishIfEnded();return;
    }
    if(actor.stats.currentHp<=0){
     this.ui.log(`${actor.name}倒下了！`,side===1?'enemy':'player');
     if(side===1){const next=b.alive(1)[0];if(next)b.switch(1,next);this.ui.render();this.completeTurn();return;}
     if(b.alive(0).length){this.waiting=true;this.lock=false;this.ui.log('请选择下一只出战精灵！');this.ui.render();return;}
     this.finishIfEnded();return;
    }
   }
   this.completeTurn();
  }catch(error){
   console.error('Battle turn failed:',error);
   this.ui.log(`回合处理出现问题：${error.message||'未知错误'}`,'system');
   this.waiting=true;this.lock=false;this.ui.render();
  }
 }
 chooseEnemyMove(){
  const b=this.battle,enemy=b.enemy,player=b.player,usable=enemy.moveSet.filter(m=>m.ppNow>0);
  if(!usable.length)return null;
  const scored=usable.map(move=>{
   const d=move.description||'';let score=0,statUtility=0;
   if(move.category==='物理'||move.category==='特殊'){
    const atk=move.category==='物理'?enemy.stats.atk:enemy.stats.spa;
    const def=move.category==='物理'?player.stats.def:player.stats.spd;
    const eff=TYPE_CHART[move.type]?.[player.tempType||player.type]??1;
    score=(move.power||0)*(atk/Math.max(1,def))*eff*(move.type===enemy.type?1.45:1)+12;
    if(move.power===0&&/随机范围\s*\d+\s*[~～至-]\s*\d+/.test(d))score=80*eff;
    if(/小于1\/2/.test(d)&&player.stats.currentHp<player.stats.maxHp/2)score*=1.8;
    if(['海洋之心','魑魅魍魉','圣灵魔闪光'].includes(move.name))score=45;
    if(move.name==='极度冰点')score=95;
   }
   if(move.heal)score=enemy.stats.currentHp<enemy.stats.maxHp*.45?125*move.heal:1;
   for(const effect of move.secondaryEffects||[]){
    if(effect.type==='status'&&!player.statuses.some(s=>s.name===effect.status))score+=Math.max(0,effect.chance||0)*(move.category==='属性'?.6:.28);
    if(effect.type==='statChange'){const recipient=effect.target===0?enemy:player,stats=Array.isArray(effect.stat)?effect.stat:[effect.stat],changes=Array.isArray(effect.change)?effect.change:[effect.change];score+=changes.reduce((a,n,i)=>{const stat=stats[i]||stats[0],level=recipient.statLevels[stat]||0;return a+(n>0&&recipient===enemy&&level<6?18:n<0&&recipient===player&&level>-6?16:0)},0);if(move.category==='属性'){const chance=(effect.chance??100)/100,protectedFromDrop=player.statuses.some(st=>['白雾','护体光环','百变随心','镜影术','斗气护体'].includes(st.name));for(let i=0;i<changes.length;i++){const stat=stats[i]||stats[0],delta=Number(changes[i])||0;if(effect.target===0&&delta>0){const level=enemy.statLevels[stat]||0;statUtility+=Math.min(delta,Math.max(0,6-level))*chance;}else if(effect.target!==0&&delta<0&&!protectedFromDrop){const level=player.statLevels[stat]||0;statUtility+=Math.min(-delta,Math.max(0,level+6))*chance;}}}}
   }
   if(move.category==='属性'){
    if(statUtility>0)score=Math.max(score,Math.min(112,66+statUtility*14));
    const active=name=>enemy.statuses.some(s=>s.name===name);
    const hpRatio=enemy.stats.currentHp/enemy.stats.maxHp;
    const physicalThreat=player.moveSet.some(m=>m.ppNow>0&&m.category==='物理');
    const specialThreat=player.moveSet.some(m=>m.ppNow>0&&m.category==='特殊');
    const fireThreat=player.moveSet.some(m=>m.ppNow>0&&m.type==='火'&&m.category!=='属性');
    const atkTypes=new Set(enemy.moveSet.filter(m=>m.ppNow>0&&m.category!=='属性').map(m=>m.type));
    const reduction=(/受到(?:的)?特殊攻击伤害减半/.test(d)&&specialThreat)||(/受到(?:的)?物理攻击伤害减半/.test(d)&&physicalThreat)||(/受到的火系攻击伤害减半/.test(d)&&fireThreat);
    const shielding=/抵挡\d+点伤害|抵挡(?:下)?1次(?:对手的)?攻击/.test(d);
    if(move.heal)score=Math.max(score,hpRatio<.7?110*move.heal:0);
    if(reduction&&!active(move.name))score=Math.max(score,hpRatio<.7?112:88);
    if(shielding&&!active('护盾')&&!active('保护'))score=Math.max(score,hpRatio<.85?118:82);
    if(/伤害不超过\d+|伤害减少\d+/.test(d)&&!active(move.name)&&!active('伤害上限'))score=Math.max(score,hpRatio<.7?110:84);
    if(/每回合(?:使用技能)?恢复/.test(d)&&hpRatio<.88&&!active(move.name))score=Math.max(score,104);
    if(/(?:免疫.*异常状态|不会出现异常状态)/.test(d)&&!active(move.name)&&player.moveSet.some(m=>(m.secondaryEffects||[]).some(e=>e.type==='status')))score=Math.max(score,84);
    if(/攻击伤害是正常状态下的2倍|威力为2倍/.test(d)&&!active(move.name)){
     const matchesType=!/电系|超能系|飞行系|光系/.test(d)||(/电系/.test(d)&&atkTypes.has('电'))||(/超能系/.test(d)&&atkTypes.has('超能'))||(/飞行系/.test(d)&&atkTypes.has('飞行'))||(/光系/.test(d)&&atkTypes.has('光'));
     if(matchesType)score=Math.max(score,98);
    }
    if(move.name==='斗气护体'&&!active(move.name))score=Math.max(score,90);
    if(['空间跳跃','回避','急转','暗影跳跃','虚无'].includes(move.name)&&!active(move.name))score=Math.max(score,52);
    if(['反击风暴','灵光反冲','冰镜反射','闪电环'].includes(move.name)&&!active(move.name)&&(physicalThreat||specialThreat))score=Math.max(score,78);
    if(move.name==='寄生种子'&&player.type!=='草'&&!player.statuses.some(s=>s.name==='寄生种子'))score=Math.max(score,74);
    if(move.name==='属性复制'&&!active('属性复制'))score=Math.max(score,50);
    if(move.name==='永恒'&&enemy.moveSet.some(m=>m!==move&&m.ppNow<m.pp*.35))score=Math.max(score,70);
    if(active(move.name))score=0;
   }
   if(move.name==='眼球的掌控'&&b.alive(1).length<2)score=-100;
   const turnsSinceAttribute=Number.isFinite(enemy.lastAttributeActionTurn)?b.turn-enemy.lastAttributeActionTurn:Infinity;
   if(move.category==='属性'&&turnsSinceAttribute<3&&!(move.heal&&enemy.stats.currentHp/enemy.stats.maxHp<.3))score=0;
   return {move,score,statUtility};
  }).sort((a,c)=>c.score-a.score);
  const turnsSinceAttribute=Number.isFinite(enemy.lastAttributeActionTurn)?b.turn-enemy.lastAttributeActionTurn:Infinity;
  const buffChoices=scored.filter(x=>x.move.category==='属性'&&x.statUtility>=1);
  if(turnsSinceAttribute>=3&&buffChoices.length&&enemy.stats.currentHp/enemy.stats.maxHp>.4&&player.stats.currentHp/player.stats.maxHp>.2&&Math.random()<.12){const bestBuff=buffChoices.sort((a,c)=>c.statUtility-a.statUtility).slice(0,3);const chosen=bestBuff[Math.floor(Math.random()*bestBuff.length)].move;enemy.lastAttributeActionTurn=b.turn;return chosen;}
  const finalists=scored.filter(x=>x.score>=Math.max(1,scored[0].score*.78)).slice(0,3);
  const choices=finalists.length?finalists:scored.slice(0,1);
  const chosen=choices[Math.floor(Math.random()*choices.length)].move;if(chosen.category==='属性')enemy.lastAttributeActionTurn=b.turn;return chosen;
 }
 chooseEnemySwitch(force=false){
  const b=this.battle,current=b.enemy,player=b.player;
  const bench=b.alive(1).filter(s=>s!==current&&(force||s.moveSet.some(m=>m.ppNow>0)));
  if(!bench.length)return null;
  const value=seer=>{
   const activeMoves=seer.moveSet.filter(m=>m.ppNow>0);
   const offense=activeMoves.reduce((best,m)=>{
    if(!['物理','特殊'].includes(m.category))return best;
    const atk=m.category==='物理'?seer.stats.atk:seer.stats.spa,def=m.category==='物理'?player.stats.def:player.stats.spd;
    const effect=TYPE_CHART[m.type]?.[player.tempType||player.type]??1;
    return Math.max(best,(m.power||0)*(atk/Math.max(1,def))*effect*(m.type===seer.type?1.4:1));
   },0);
   const incoming=player.moveSet.filter(m=>m.ppNow>0&&['物理','特殊'].includes(m.category)).reduce((worst,m)=>{
    const attack=m.category==='物理'?player.stats.atk:player.stats.spa,def=m.category==='物理'?seer.stats.def:seer.stats.spd;
    const effect=TYPE_CHART[m.type]?.[seer.tempType||seer.type]??1;
    return Math.max(worst,(m.power||0)*(attack/Math.max(1,def))*effect);
   },0);
   return offense*.75-incoming*.65+seer.stats.currentHp/seer.stats.maxHp*28+(activeMoves.length?8:-80);
  };
  const currentValue=value(current),best=bench.map(seer=>({seer,score:value(seer)})).sort((a,c)=>c.score-a.score)[0];
  const noMoves=!current.moveSet.some(m=>m.ppNow>0);
  const emergency=current.stats.currentHp/current.stats.maxHp<.24&&best.seer.stats.currentHp/best.seer.stats.maxHp>.35&&best.score>=currentValue-5;
  return force||noMoves||emergency||best.score>currentValue+18?best.seer:null;
 }
 showPendingMaxHpLoss(seer){const loss=this.pendingMaxHpLoss;if(loss&&loss.seer===seer){this.ui.impact(loss.side===1,loss.amount,false,1);this.pendingMaxHpLoss=null}}
 showHealing(result){const statusHealing=[0,0];for(const event of result.statusFirings||[])if(event.type==='heal')statusHealing[event.side]+=event.amount;(result.healing||[]).forEach((amount,side)=>{const otherHealing=Math.max(0,amount-statusHealing[side]);if(otherHealing>0)this.ui.impact(side===1,otherHealing,true,1,false,result.statusFirings?.length?350:900)});}
 async showStatusFirings(events){if(!events.length)return;await sleep(370);for(let i=0;i<events.length;i++){const event=events[i];this.ui.render();this.ui.impact(event.side===1,event.amount,event.type==='heal',1,false,350);if(i<events.length-1)await sleep(370);}}
 async enemyAction(){const move=this.chooseEnemyMove();if(!move){this.battle.lastHealing=[0,0];this.battle.lastStatusFirings=[];this.ui.log(`${this.battle.enemy.name}已没有可用技能，只能被动等待。`,'enemy');this.battle.endAction(1);const statusFirings=this.battle.lastStatusFirings.slice();this.showHealing({healing:[...this.battle.lastHealing],statusFirings});await this.showStatusFirings(statusFirings);this.ui.render();return}const actor=this.battle.enemy,actorHpBefore=actor.stats.currentHp,result=await this.battle.use(1,move,false);result.statusFirings=this.battle.lastStatusFirings.slice();if(result.maxHpLoss)this.pendingMaxHpLoss=result.maxHpLoss;if(!result.blocked){this.ui.animate(true,move);if(result.crit)this.ui.critical(true);await sleep(250)}this.showHealing(result);const statusSelfDamage=(result.statusFirings||[]).filter(e=>e.type==='damage'&&e.side===1).reduce((sum,e)=>sum+e.amount,0);const selfDamage=Math.max(0,actorHpBefore-actor.stats.currentHp-statusSelfDamage);if(selfDamage>0)this.ui.impact(true,selfDamage,false,1,false,result.statusFirings?.length?350:900);if(result.miss||result.hit===false&&result.effectiveness!==0)this.ui.impact(false,'MISS',false,1,true,result.statusFirings?.length?350:900);else if((result.shieldBlocked||result.protectedBlocked)&&result.damage===0)this.ui.impact(false,0,false,1,false,result.statusFirings?.length?350:900);else if(result.damage>0||result.effectiveness===0)this.ui.impact(false,result.damage,false,result.effectiveness,false,result.statusFirings?.length?350:900);await this.showStatusFirings(result.statusFirings||[]);this.ui.render();await sleep(300);if(this.finishIfEnded())return;if(this.battle.player.stats.currentHp<=0){this.ui.log(`${this.battle.player.name}倒下了！`,'player');if(this.battle.alive(0).length){this.waiting=true;this.lock=false;this.ui.log('请选择下一只出战精灵！');this.ui.render();return}}if(this.battle.enemy.stats.currentHp<=0){this.ui.log(`${this.battle.enemy.name}倒下了！`,'enemy');const next=this.chooseEnemySwitch(true);if(next){await sleep(500);this.battle.switch(1,next);this.ui.render()}}}
 completeTurn(){if(this.ended)return;for(const team of this.battle.teams)for(const seer of team)seer.statuses=seer.statuses.filter(st=>!(['回避','空间跳跃','急转','暗影跳跃','虚无'].includes(st.name)&&st.evasionTurn===this.battle.turn));this.battle.turn++;this.waiting=true;this.lock=false;this.ui.render();}
 finishIfEnded(){if(this.ended)return true;const p=this.battle.alive(0).length,e=this.battle.alive(1).length;if(p&&e)return false;this.ended=true;this.waiting=false;this.lock=true;this.ui.render();const endingBattle=this.battle;setTimeout(()=>{if(this.battle!==endingBattle)return;this.audio.pause();this.audio.currentTime=0;const overlay=document.querySelector('#overlay');overlay.style.display='grid';overlay.innerHTML=`<div class="mode-card"><div class="end-title">${p?'🎉 对战胜利！':'战斗失败'}</div><p>本场对战结束 · 共进行 ${endingBattle.turn+1} 回合</p><div class="end-actions"><button class="primary" id="again1">再来一场 1v1</button><button class="secondary" id="again6">再来一场 6v6</button></div></div>`;overlay.querySelector('#again1').onclick=()=>this.start(1);overlay.querySelector('#again6').onclick=()=>this.start(6);this.ui.log(p?'战斗胜利！':'战斗失败！');},1500);return true}
}
window.game=new Game();
