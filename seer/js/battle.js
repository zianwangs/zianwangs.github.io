const Battle = (() => {
'use strict';
const STATS={atk:'攻击',def:'防御',spa:'特攻',spd:'特防',spe:'速度',acc:'命中',crit:'暴击'};
const ACTION_BLOCKING_STATUSES=['疲惫','睡眠','害怕','麻痹'];
const EVASION_MOVES=['回避','空间跳跃','急转','暗影跳跃','虚无'];
// These boosts start on the turn after casting. 伤害 doubles the damage
// roll, while 威力 doubles the skill's base power before the damage formula.
const ATTACK_BOOSTS={
  太阳能:{turns:1,kind:'伤害'}, 集火:{turns:1,kind:'伤害'},
  超能力:{turns:2,kind:'伤害'}, 无尽纠缠:{turns:2,kind:'伤害'},
  碎梦袭强化:{turns:2,kind:'伤害'},
  充电:{turns:1,kind:'伤害',type:'电'}, 电能聚合:{turns:2,kind:'伤害',type:'电'},
  精神集中:{turns:1,kind:'威力',type:'超能'}, 季风:{turns:1,kind:'威力',type:'飞行'},
  大晴天:{turns:2,kind:'威力',type:'光'},
};
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const pick=a=>a[Math.floor(Math.random()*a.length)];

return class Battle {
  constructor(log=()=>{}, count=1) {
    this.logCallback=log; this.count=count; this.turn=0; this.teams=[[],[]]; this.active=[null,null];
    this.level=Math.floor(Math.random()*100)+1; this.pendingSuccessorBoosts=[{},{}];
    this.teams[0]=this.makeTeam(count); this.teams[1]=this.makeTeam(count);
    this.active=[this.teams[0][0],this.teams[1][0]];
    this.lastDamage=[0,0]; this.lastHealing=[0,0]; this.lastStatusFirings=[]; this.pendingEntryHpReduction=[false,false]; this.events=[];
  }
  log(text, side='system'){this.logCallback(text,side);}
  makeTeam(count){
    const eligible=Object.values(SEERS).filter(s=>this.level>=s.minLevel&&this.level<=s.maxLevel&&s.baseStats&&s.id);
    // Special-evolution forms may remain unevolved above their threshold;
    // each evolved branch is independently gated by its minLevel in seers.js.
    const pool=[...eligible], out=[];
    while(out.length<count&&pool.length){const i=Math.floor(Math.random()*pool.length), data=pool.splice(i,1)[0];out.push(this.makeSeer(data));}
    return out;
  }
  movesFor(data){
    const src=Array.isArray(data.moves)?data.moves:(SEERS[data.moves]?.moves||[]);
    const list=src.filter(x=>x&&x.level<=this.level&&MOVES[x.name]).map(x=>MOVES[x.name]);
    const seen=new Set();return list.filter(m=>!seen.has(m.name)&&seen.add(m.name)).sort(()=>Math.random()-.5).slice(0,4).map(m=>({...m,ppNow:m.pp}));
  }
  makeSeer(data){
    const level=this.level, iv=Math.floor(Math.random()*32), nature=pick(NATURES), b=data.baseStats;
    const stat=k=>Math.floor((Math.floor((b[k]*2+iv)*level/100)+5)*(nature[k]||1));
    const hp=Math.floor((b.hp*2+iv)*level/100)+level+10;
    return {...data,level,nature,IV:iv,effectiveMaxHp:hp,stats:{maxHp:hp,currentHp:hp,atk:stat('atk'),def:stat('def'),spa:stat('spa'),spd:stat('spd'),spe:stat('spe')},statLevels:{atk:0,def:0,spa:0,spd:0,spe:0,acc:0,crit:0},statuses:[],moveSet:this.movesFor(data)};
  }
  maxHp(seer){return seer.effectiveMaxHp??seer.stats.maxHp;}
  get player(){return this.active[0]} get enemy(){return this.active[1]}
  team(side){return this.teams[side]}
  alive(side){return this.teams[side].filter(s=>s.stats.currentHp>0)}
  switch(side,seer){
    if(!this.teams[side].includes(seer)||seer.stats.currentHp<=0||seer===this.active[side])return false;
    const old=this.active[side];
    if(old){
      old.effectiveMaxHp=old.stats.maxHp;
      this.clearTypeEffect(old);
      old.statLevels={atk:0,def:0,spa:0,spd:0,spe:0,acc:0,crit:0};
      old.statuses=[];
      old.lastMoveName=null;
      old.consecutiveMoveUses=0;
    }
    this.active[side]=seer;
    seer.statLevels={atk:0,def:0,spa:0,spd:0,spe:0,acc:0,crit:0};
    seer.statuses=[];
    delete seer.tempType;
    this.log(`${seer.name}上场了！`,side?'enemy':'player');
    if(this.pendingEntryHpReduction[side]){
      this.pendingEntryHpReduction[side]=false;
      const maxHp=this.maxHp(seer);
      seer.effectiveMaxHp=Math.max(1,Math.floor(maxHp*2/3));
      const loss=maxHp-seer.effectiveMaxHp;
      this.log(`${seer.name}的最大体力降低了${loss}点！`,side?'enemy':'player');
      this.hurt(seer,loss,side,'受疲乏撕咬影响');
    }
    if(seer.stats.currentHp>0){
      for(const [stat,amount] of Object.entries(this.pendingSuccessorBoosts[side]))this.changeStat(seer,stat,amount,side);
      this.pendingSuccessorBoosts[side]={};
    }
    return true;
  }
  moveUsable(seer,m){return m.ppNow>0}
  effectiveSpeed(s){let v=s.stats.spe*STAT_LEVEL_CHART.spe[s.statLevels.spe];if(s.statuses.some(x=>x.name==='麻痹'))v*=.25;return v}
  status(s,name){return s.statuses.find(x=>x.name===name)}
  clearTypeEffect(seer){const pairIds=new Set(seer.statuses.filter(st=>st.name==='属性反转'&&st.pairId).map(st=>st.pairId));for(const team of this.teams)for(const member of team){if(pairIds.size&&member.statuses.some(st=>st.name==='属性反转'&&pairIds.has(st.pairId))){member.statuses=member.statuses.filter(st=>st.name!=='属性反转'||!pairIds.has(st.pairId));delete member.tempType;}}seer.statuses=seer.statuses.filter(st=>!['属性复制','属性反转'].includes(st.name));delete seer.tempType;}
  addStatus(s,name,duration=0,value=0){
    if(typeof name!=='string'||!name)return false;
    if(ACTION_BLOCKING_STATUSES.includes(name)&&this.status(s,name))return false;
    if(['烧伤','冻伤','中毒','麻痹','睡眠','害怕','疲惫'].includes(name)&&duration<1)duration=1+Math.floor(Math.random()*3);
    if(['烧伤','中毒','冻伤','麻痹','睡眠','害怕'].includes(name)&&['神秘守护','斗气护体'].some(n=>this.status(s,n))){this.log(`${s.name}受到守护保护，没有陷入${name}！`);return false;}
    if(['中毒','烧伤'].includes(name)&&s.type==='机械'){this.log(`${s.name}是机械系，不受${name}影响！`);return false;}
    if(['烧伤','冻伤','中毒','麻痹','睡眠'].some(n=>this.status(s,n))&&['烧伤','冻伤','中毒','麻痹','睡眠'].includes(name))return false;
    s.statuses=s.statuses.filter(x=>x.name!==name);const dotStatus=['烧伤','冻伤','中毒'].includes(name),st={name,duration,value,fresh:!dotStatus&&name!=='寄生种子'};s.statuses.push(st);this.log(`${s.name}${name==='疲惫'?'陷入疲惫':`陷入${name}`}！`);return true;
  }
  refreshCritBoost(seer,duration,value){const active=this.status(seer,'暴击提升');if(active){active.value=Math.max(active.value||1,value);active.duration=duration;active.fresh=true;}else this.addStatus(seer,'暴击提升',duration,value);}
  async use(side,move,priorityFirst=null){
    const foe=1-side, user=this.active[side], target=this.active[foe]; if(!user||user.stats.currentHp<=0)return {acted:false};
    this.lastHealing=[0,0];
    this.lastStatusFirings=[];
    if(!move){user.lastMoveName=null;user.consecutiveMoveUses=0;this.log(`${user.name}无可用技能，只能被动等待。`,side?'enemy':'player');this.endAction(side);return {acted:false,healing:[...this.lastHealing]};}
    if(move.ppNow<=0){this.log(`${move.name}的PP已耗尽！`);return {acted:false};}
    const blockingStatus=ACTION_BLOCKING_STATUSES.find(name=>this.status(user,name));
    if(blockingStatus){
      user.lastMoveName=null;
      user.consecutiveMoveUses=0;
      this.log(`${user.name}因${blockingStatus}无法行动！`);
      this.endAction(side,true);
      return {acted:true,blocked:true,blockingStatus,healing:[...this.lastHealing]};
    }
    user.consecutiveMoveUses=user.lastMoveName===move.name?(user.consecutiveMoveUses||0)+1:1;user.lastMoveName=move.name;
    move.ppNow--; this.log(`${user.name}使用了${move.name}！`,side?'enemy':'player');
    let aim=move.target===0?user:target;
    if(aim.statuses.some(s=>s.name==='闪避保护')&&move.category==='属性'&&move.target!==0){this.log(`${move.name}被圣洁挡下了！`);this.endAction(side);return {acted:true};}
    if(move.accuracy!==true&&Math.random()>move.accuracy/100*STAT_LEVEL_CHART.acc[user.statLevels.acc]){this.log(`${move.name}没有命中！`);this.endAction(side);return {acted:true,hit:false,miss:true,damage:0,healing:[...this.lastHealing]};}
    const desc=move.description||'';
    if(move.category!=='属性'){
      let typeEffect=TYPE_CHART[move.type]?.[target.tempType||target.type]??1;
      if((user.statuses.some(s=>s.name==='属性反转')||target.statuses.some(s=>s.name==='属性反转'))&&typeEffect===0)typeEffect=2;
      if(typeEffect===0){this.log(`${target.name}免疫了${move.type}系攻击！`,foe?'enemy':'player');this.endAction(side);return {acted:true,hit:false,damage:0,crit:false,effectiveness:0,healing:[...this.lastHealing]};}
    }
    // 回避类技能 only work when their user actually acts before the incoming
    // attack this turn. The turn order can come from move priority, so speed
    // comparison alone gives the wrong answer here.
    if(move.category!=='属性'&&target.statuses.some(s=>s.name==='虚无'?this.turn<=s.evasionTurn+1:priorityFirst===false&&EVASION_MOVES.includes(s.name)&&s.evasionTurn===this.turn)){this.log(`${target.name}及时回避，${move.name}未命中！`);this.endAction(side);return {acted:true,hit:false,miss:true,damage:0,healing:[...this.lastHealing]};}
    if(move.category==='属性'&&move.target!==0&&target.statuses.some(s=>s.name==='圣洁')){this.log(`${target.name}的圣洁使属性技能无效！`);this.endAction(side);return {acted:true,healing:[...this.lastHealing]};}
    let damage=0,hit=true,crit=false,effectiveness=1,shieldBlocked=false,protectedBlocked=false,heldBack=false;
    if(move.category!=='属性'){
      const phys=move.category==='物理',defKey=phys?'def':'spd';
      let usesDamageFormula=false;
      if(move.name==='极度冰点'){damage=target.stats.currentHp;}
      else if(move.name==='同生共死'){if(target.stats.currentHp<=user.stats.currentHp){hit=false;this.log('对方体力不高于自身，技能未命中！')}else damage=target.stats.currentHp-user.stats.currentHp;}
      else if(move.name==='献祭'){damage=user.level;}
      else if(move.name==='克制'||move.name==='能量'){damage=(this.lastDamage[foe]||0)*2;this.log(`${move.name}返还了${damage}点伤害！`);}
      else if(move.name==='幻化利刃'){damage=Math.floor(user.stats.currentHp/2)+user.IV;}
      else {
        usesDamageFormula=true;
        let power=move.power||0;
        const consecutive=desc.match(/连续使用每次威力增加(\d+)，最高威力(\d+)/);if(consecutive){const increase=Number(consecutive[1]),maximum=Number(consecutive[2]),priorUses=Math.max(0,(user.consecutiveMoveUses||1)-1);power=Math.min(maximum,power+increase*priorUses);}
        const randomPowerRange=desc.match(/随机范围\s*(\d+)\s*[~～至-]\s*(\d+)/);if(randomPowerRange){const low=Number(randomPowerRange[1]),high=Number(randomPowerRange[2]);power=low+Math.floor(Math.random()*(high-low+1));this.log(`${move.name}本次随机威力为${power}！`,side?'enemy':'player');}
        if(/对方体力小于1\/2时威力加倍/.test(desc)&&target.stats.currentHp<this.maxHp(target)/2)power*=2;
        if(/自身HP小于1\/2时威力为2倍/.test(desc)&&user.stats.currentHp<this.maxHp(user)/2)power*=2;
        if(/自身HP小于1\/3时威力为2倍/.test(desc)&&user.stats.currentHp<this.maxHp(user)/3)power*=2;
        if(/后出手的话威力为2倍/.test(desc)&&this.effectiveSpeed(user)<this.effectiveSpeed(target))power*=2;
        if(/先出手的话威力为2倍/.test(desc)&&this.effectiveSpeed(user)>this.effectiveSpeed(target))power*=2;
        if(/惩罚/.test(desc))power+=Object.values(target.statLevels).filter(v=>v>0).reduce((a,v)=>a+v,0)*10;
        // General damage boosts share one multiplier. Elemental boosts are independent.
        let doubleDamage=false,elementMultiplier=1;
        for(const st of user.statuses){
          const boost=ATTACK_BOOSTS[st.name];
          if(!boost || (boost.type && boost.type!==move.type))continue;
          if(boost.kind==='威力')power*=2;
          else if(boost.type)elementMultiplier*=2;
          else doubleDamage=true;
        }
        if(move.name==='铁山靠'&&['烧伤','冻伤','中毒'].some(n=>this.status(user,n)))power*=2;
        if(user.statuses.some(s=>s.name==='幻影双刃')&&Math.random()< (user.stats.currentHp<this.maxHp(user)/2?.6:.2))power*=2;
        if(user.statuses.some(s=>s.name==='攻击必暴'))crit=true;
        else {const critBoost=this.status(user,'暴击提升');crit=Math.random()<((move.crit||0)+(STAT_LEVEL_CHART.crit[user.statLevels.crit]||0)+(critBoost?(critBoost.value||1)/16:0));}
        const atkKey=phys?'atk':'spa';
        let atk=user.stats[atkKey]*STAT_LEVEL_CHART[atkKey][user.statLevels[atkKey]],def=target.stats[defKey]*STAT_LEVEL_CHART[defKey][target.statLevels[defKey]];
        if(target.statuses.some(s=>s.name==='模仿术')&&phys)def=user.stats.def;
        if(target.statuses.some(s=>s.name==='变化术')&&phys)atk=target.stats.atk;
        if(crit){if(target.statLevels[defKey]>0)def=target.stats[defKey];this.log('打出了致命一击！',side?'enemy':'player');}
        effectiveness=TYPE_CHART[move.type]?.[target.tempType||target.type]??1;if(user.statuses.some(s=>s.name==='属性反转')||target.statuses.some(s=>s.name==='属性反转'))effectiveness=effectiveness?1/effectiveness:2;
        const stab=(user.tempType||user.type)===move.type?1.5:1;
        let strikes=1;if(move.multiStrike){strikes=Math.floor(Math.random()*(move.multiStrike[1]-move.multiStrike[0]+1))+move.multiStrike[0];this.log(`${move.name}连续击中${strikes}次！`,side?'enemy':'player');}
        damage=Math.max(1,Math.floor(((.4*user.level+2)*power*(atk/Math.max(1,def))/50+2)*(217+Math.floor(Math.random()*39))/255*stab*(crit?2:1)*effectiveness*strikes));
        damage*=elementMultiplier*(doubleDamage ? 2 : 1);
        const fixed=desc.match(/(?:额外增加|额外附加)(\d+)点固定伤害/);if(fixed)damage+=Number(fixed[1]);
        if(/附加所造成伤害值10%的固定伤害/.test(desc))damage+=Math.floor(damage*.1);
      }
      // Apply outgoing modifiers once, before the defender absorbs or reflects damage.
      if(hit){
        const fixedBuff=this.status(user,'追加固伤');
        if(fixedBuff)damage+=fixedBuff.value;
        if(this.status(user,'烧伤') && move.name!=='铁山靠')damage=Math.floor(damage/2);
        if(this.status(user,'攻击减半'))damage=Math.floor(damage/2);
      }
      if(usesDamageFormula){
        const hitCap=target.statuses.find(s=>s.name==='伤害上限');if(hitCap)damage=Math.min(damage,hitCap.value);
        const counter=target.statuses.find(s=>s.name==='反伤蓄力');
        if(counter){const reflected=damage*counter.value;target.statuses=target.statuses.filter(s=>s!==counter);damage=0;this.hurt(user,reflected,side,'被反击');}
        for(const reflector of target.statuses.filter(s=>['反击风暴','灵光反冲','冰镜反射','心灵共鸣','闪电环'].includes(s.name))){const ratio=reflector.name==='反击风暴'?.25:reflector.name==='闪电环'?.5:1/3;this.hurt(user,Math.floor(damage*ratio),side,'被反弹');}
        if(target.statuses.some(s=>['光之壁','雪护盾','幻影斗篷','五彩音域','地泉喷涌'].includes(s.name))&&move.category==='特殊')damage=Math.floor(damage/2);
        if(target.statuses.some(s=>['透明术','电之壁垒','平行位面','崎岖'].includes(s.name))&&move.category==='物理')damage=Math.floor(damage/2);
        if(target.statuses.some(s=>s.name==='玩水')&&move.type==='火')damage=Math.floor(damage/2);
        if(target.statuses.some(s=>s.name==='火焰壁')&&move.type==='火')damage=Math.floor(damage/2);
        const damageReduction=target.statuses.find(s=>s.name==='骁勇战魂');if(damageReduction)damage=Math.max(0,damage-250);
        const endure=target.statuses.find(s=>s.name==='星辰守护');if(endure&&damage>=target.stats.currentHp){damage=Math.max(0,target.stats.currentHp-1);target.statuses=target.statuses.filter(s=>s!==endure);this.log(`${target.name}凭借星辰守护坚持了下来！`)}
        const shield=target.statuses.find(s=>s.name==='护盾');if(shield){const block=Math.min(damage,shield.value);damage-=block;shield.value-=block;if(block>0)shieldBlocked=true;if(!shield.value)target.statuses=target.statuses.filter(s=>s!==shield);this.log(`${target.name}的护盾抵挡了${block}点伤害！`)}
      }
      if(hit){
        const protectedStatus=target.statuses.find(s=>s.name==='保护');if(protectedStatus){target.statuses=target.statuses.filter(s=>s!==protectedStatus);damage=0;protectedBlocked=true;this.log(`${target.name}完全抵挡了攻击！`)}
        if(move.name==='手下留情'&&damage>=target.stats.currentHp){
          heldBack=true;
          damage=Math.max(0,target.stats.currentHp-1);
        }
        target.stats.currentHp=Math.max(0,target.stats.currentHp-damage);this.log(`${target.name}受到${damage}点伤害！`,foe?'enemy':'player');
        this.lastDamage[side]=damage;
        if(damage>200&&target.statuses.some(s=>s.name==='反击中毒'))this.addStatus(user,'中毒');
        // Apply the reset before any stat changes from the move itself.
        if(crit && damage>0 && target.statLevels[defKey]>0){
          target.statLevels[defKey]=0;
          this.log(`${target.name}的${STATS[defKey]}强化被致命一击消除了！`,foe?'enemy':'player');
        }
        for(const e of move.secondaryEffects||[])if(Math.random()*100<(e.chance??100)){const recipient=e.target===0?user:target;if(e.type==='statChange'||(e.type==='status'&&!e.status&&e.stat&&e.change!==undefined)){if(Array.isArray(e.stat))e.stat.forEach((stat,i)=>this.changeStat(recipient,stat,Array.isArray(e.change)?e.change[i]:e.change,side));else this.changeStat(recipient,e.stat,e.change,side)}if(e.type==='status'&&e.status)this.addStatus(recipient,e.status,e.duration||0)}
        if(move.drain&&damage){const n=Math.floor(damage*move.drain);this.heal(user,n,side);}
        if(move.recoil&&damage){this.hurt(user,Math.floor(damage*move.recoil),side,'反作用力');}
        if(desc.includes('额外增加30点固定伤害')===false&&['电火花','空气切裂','旋转冲击','龙之怒','海啸','伤害射线','渗透劲','撼地震波','断空破','元素喷吐','元素'].includes(move.name)){}
      }
    }
    if(hit&&move.category==='属性'){
      const effects=move.secondaryEffects||[];
      const statusOnly=move.target===1&&!move.heal&&effects.length>0&&
        effects.every(effect=>effect.type==='status'&&effect.status&&effect.target===1);
      let effectRolled=false;
      for(const effect of effects){
        if(Math.random()*100>=(effect.chance??100))continue;
        effectRolled=true;
        const recipient=effect.target===0?user:target;
        if(effect.type==='statChange'||(effect.type==='status'&&!effect.status&&effect.stat&&effect.change!==undefined)){
          if(Array.isArray(effect.stat)){
            effect.stat.forEach((stat,i)=>this.changeStat(recipient,stat,Array.isArray(effect.change)?effect.change[i]:effect.change,side));
          }else this.changeStat(recipient,effect.stat,effect.change,side);
        }
        if(effect.type==='status'&&effect.status)this.addStatus(recipient,effect.status,effect.duration||0);
      }
      if(statusOnly&&!effectRolled){
        hit=false;
        this.log(`${move.name}没有触发异常状态！`,side?'enemy':'player');
      }
    }
    if(hit)this.applySpecial(user,target,move,side,damage,desc);
    if(move.heal)this.heal(user,Math.floor(this.maxHp(user)*move.heal),side);
    if(move.name==='永恒')user.moveSet.forEach(m=>{if(m!==move)m.ppNow=m.pp;});
    this.endAction(side);return {acted:true,hit,damage,crit,effectiveness,shieldBlocked,protectedBlocked,heldBack,healing:[...this.lastHealing]};
  }
  changeStat(s,stat,delta,side){if(s.statuses.some(x=>['白雾','护体光环','百变随心','镜影术','斗气护体'].includes(x.name))&&delta<0){if(this.status(s,'镜影术'))this.changeStat(this.active[1-side],stat,delta,1-side);else this.log(`${s.name}受到保护，能力没有下降！`);return;}const old=s.statLevels[stat]||0;s.statLevels[stat]=clamp(old+delta,-6,6);if(old!==s.statLevels[stat])this.log(`${s.name}的${STATS[stat]||stat}${delta>0?'提升':'下降'}了${Math.abs(s.statLevels[stat]-old)}级！`,side?'enemy':'player');}
  heal(s,n,side,reason=''){if(s.stats.currentHp<=0)return;const beforeHp=s.stats.currentHp,got=Math.min(n,this.maxHp(s)-beforeHp);s.stats.currentHp+=got;if(got){this.lastHealing[side]=(this.lastHealing[side]||0)+got;this.log(`${s.name}回复了${got}点体力！`,side?'enemy':'player');if(['寄生种子','无限再生','生命','扎根','自然的掩护','三回合复原','骁勇战魂'].includes(reason))this.lastStatusFirings.push({type:'heal',side,amount:got,reason,seer:s,beforeHp,afterHp:s.stats.currentHp});}}
  hurt(s,n,side,reason=''){const beforeHp=s.stats.currentHp,got=Math.min(n,beforeHp);s.stats.currentHp-=got;if(got){this.log(`${s.name}${reason}受到${got}点伤害！`,side?'enemy':'player');if(['烧伤','冻伤','中毒','寄生种子','被技能削减体力','镇魂歌'].includes(reason))this.lastStatusFirings.push({type:'damage',side,amount:got,reason,seer:s,beforeHp,afterHp:s.stats.currentHp});}}
  applySpecial(user,target,m,side,damage,desc){
    const name=m.name, foe=1-side;
    const put=(s,n,d=0,v=0)=>this.addStatus(s,n,d,v);
    if(name==='寄生种子'&&target.type!=='草')put(target,'寄生种子',5);
    if(name==='玩水')put(user,'玩水',5); if(name==='白雾')put(user,'白雾',5);
    if(ATTACK_BOOSTS[name])put(user,name,ATTACK_BOOSTS[name].turns);
    if(['光之壁','雪护盾','电之壁垒','透明术','幻影斗篷','五彩音域','地泉喷涌','平行位面','崎岖','反击风暴','灵光反冲','冰镜反射','闪电环','模仿术','变化术',...EVASION_MOVES,'神秘守护','斗气护体','扎根','寒冰碎裂','三回合复原','骁勇战魂','幻影双刃','反击中毒','伤害上限','星辰守护','圣洁','护体光环','百变随心','白雾','玩水','反伤蓄力','攻击必暴','火焰壁','永恒','闪避保护','反击风暴','心灵共鸣','自然的掩护'].includes(name)){
      let duration=5, value=0;
      if(name==='反击风暴'||name==='心灵共鸣')duration=4+Math.floor(Math.random()*2);
      if(name==='斗气护体')duration=4;
      if(name==='灵光反冲'||name==='冰镜反射')duration=2+Math.floor(Math.random()*2);
      if(name==='闪电环')duration=3;
      if(EVASION_MOVES.includes(name))duration=1;if(name==='虚无')duration=2;
      if(name==='五彩音域'||name==='地泉喷涌')duration=3;if(name==='扎根'||name==='三回合复原'||name==='骁勇战魂'||name==='反击中毒'||name==='伤害上限'||name==='末日宣告'||name==='紧勒')duration=3;
      const reductionTurns=desc.match(/(\d+)回合.*受到的?(?:特殊|物理|火系)攻击伤害减半/);if(reductionTurns)duration=Number(reductionTurns[1]);
      if(name==='寒冰碎裂')duration=2;if(name==='星辰守护')duration=1;
      if(name==='护盾')value=50;if(name==='伤害上限')value=250;if(name==='反伤蓄力')value=2;
      if(name==='攻击必暴')duration=2;
      if(name==='圣洁')put(user,'圣洁',5);else put(user,name,duration,value);
      if(EVASION_MOVES.includes(name)){const evasion=this.status(user,name);if(evasion)evasion.evasionTurn=this.turn;}
    }
    const fixedShield=desc.match(/(?:可|可以)抵挡(\d+)点伤害/);if(fixedShield)put(user,'护盾',0,Number(fixedShield[1]));
    if(name==='寒冰碎裂')put(user,'攻击必暴',2);
    const critRate=desc.match(/(?:要害概率增加|致命一击率上升)(\d+)\/16/);if(critRate){const turns=name==='斗气护体'?3:Number(desc.match(/(\d+)回合/)?.[1]||5);this.refreshCritBoost(user,turns,Number(critRate[1]));}
    if(/必定.*(?:致命一击|暴击)/.test(desc)){const guaranteedTurns=Number(desc.match(/(?:下|接下来的)(\d+)回合/)?.[1]||2);put(user,'攻击必暴',guaranteedTurns);}
    if(/抵挡(?:下)?1次(?:对手的)?攻击/.test(desc))put(user,'保护');if(name==='圣洁')put(user,'圣洁',5);
    const opponentReduction=desc.match(/(\d+)回合使对方攻击伤害是正常状态下的1\/2倍/);if(opponentReduction)put(target,'攻击减半',Number(opponentReduction[1]));
    if(name==='玩水'||name==='白雾'||name==='光之壁'||name==='透明术'||name==='神秘守护'||name==='充电'||name==='电能聚合'||name==='精神集中'||name==='季风'||name==='空间跳跃'||name==='虚无'||name==='绿光波'||name==='蓝色彗星'||name==='星辰守护'||name==='模仿术'||name==='变化术'||name==='反击风暴'||name==='灵光反冲'||name==='冰镜反射'||name==='扎根'||name==='寒冰碎裂'||name==='圣洁'||name==='百变随心'||name==='护体光环'||name==='太阳能'||name==='超能力'||name==='大晴天'||name==='自然的掩护'||name==='心灵共鸣'){}
    if(name==='消化不良'||name==='冰凌之光'||name==='飞翔之光'||name==='派派光线'||name==='时空感应'||name==='日月皆伤'||name==='石破天惊'||name==='圣堂之门'){const raised=Object.entries(target.statLevels).filter(([,v])=>v>0).map(([k])=>STATS[k]||k);target.statLevels=Object.fromEntries(Object.entries(target.statLevels).map(([k,v])=>[k,Math.min(0,v)]));if(raised.length)this.log(`${target.name}的${raised.join('、')}提升效果消失了！`,foe?'enemy':'player');}
    if(['胃液','高速旋转','万丈光芒','回光返照','浩瀚苍穹','千烈虚光闪'].includes(name))user.statLevels=Object.fromEntries(Object.entries(user.statLevels).map(([k,v])=>[k,Math.max(0,v)]));
    if(name==='水晶之柩'||name==='宝石脉冲'){if(target.stats.currentHp<=0)this.heal(user,Math.floor(this.maxHp(user)/3),side)}
    if(name==='疲乏撕咬'&&damage>0&&target.stats.currentHp<=0)this.pendingEntryHpReduction[foe]=true;
    if(name==='海洋之心'||name==='魑魅魍魉'||name==='圣灵魔闪光'){const fraction=name==='海洋之心'?1/4:name==='魑魅魍魉'?1/5:1/8;this.hurt(target,Math.floor(target.stats.currentHp*fraction),foe,'被技能削减体力')}
    if(['灵魂附体','能量灌注','眼球的掌控'].includes(name)){user.stats.currentHp=0;const boosts=name==='灵魂附体'?['spa','spd']:name==='能量灌注'?['def','spa']:['def','spd'];if(this.teams[side].some(s=>s!==user&&s.stats.currentHp>0)){const pending=this.pendingSuccessorBoosts[side];for(const stat of boosts)pending[stat]=(pending[stat]||0)+1;this.log(`${user.name}牺牲自身，下一只上场精灵将获得${boosts.map(stat=>STATS[stat]).join('与')}强化！`)}}
    const cap=desc.match(/受到(?:的)?伤害不超过(\d+)/);if(cap){const capTurns=desc.match(/(\d+)回合/);put(user,'伤害上限',capTurns?Number(capTurns[1]):2,Number(cap[1]));}
    const maxHpReduction=desc.match(/降低对方(\d+)点战斗时的最高HP/);if(maxHpReduction){const oldMax=this.maxHp(target);target.effectiveMaxHp=Math.max(1,oldMax-Number(maxHpReduction[1]));target.stats.currentHp=Math.min(target.stats.currentHp,target.effectiveMaxHp);const amount=oldMax-target.effectiveMaxHp;this.log(`${target.name}的战斗最高体力降低了${amount}点！`,foe?'enemy':'player');}
    if(name==='同生共死'&&damage)target.stats.currentHp=user.stats.currentHp;
    if(name==='极度冰点')target.stats.currentHp=0;
    if(name==='幻空魔牙冲'||name==='幻魔空牙冲')target.statuses=target.statuses.filter(s=>s.duration===0&&!['保护','护盾','反伤蓄力'].includes(s.name));
    if(name==='无限再生'){this.heal(user,Math.floor(this.maxHp(user)/5),side,'无限再生');put(user,'无限再生',5);}
    if(name==='生命')put(user,'生命',5);
    if(name==='属性复制'){const effectiveType=target.tempType||target.type;this.clearTypeEffect(user);user.tempType=effectiveType;put(user,name,5);const typeStatus=this.status(user,name);if(typeStatus){typeStatus.originalType=user.type;typeStatus.effectiveType=effectiveType;}}
    if(name==='属性反转'){const userType=user.tempType||user.type,targetType=target.tempType||target.type;this.clearTypeEffect(user);this.clearTypeEffect(target);user.tempType=targetType;target.tempType=userType;const pairId={};put(user,'属性反转',5);put(target,'属性反转',5);for(const seer of [user,target]){const typeStatus=this.status(seer,'属性反转');if(typeStatus){typeStatus.pairId=pairId;typeStatus.owner=seer===user;typeStatus.originalType=seer===user?userType:targetType;typeStatus.effectiveType=seer.tempType;}}}
    if(name==='碎梦袭'){const raised=Object.entries(target.statLevels).filter(([,v])=>v>0);if(raised.length){for(const [k,v]of raised){user.statLevels[k]=clamp(user.statLevels[k]+v,-6,6);target.statLevels[k]=0;}put(user,'碎梦袭强化',ATTACK_BOOSTS.碎梦袭强化.turns)}}
    if(name==='模仿术')put(user,'模仿术',5);if(name==='变化术')put(user,'变化术',5);
    if(name==='疲惫撕咬'){}
    if(name==='镇魂歌'){
      put(target,'镇魂歌',3);
      const countdown=this.status(target,'镇魂歌');
      countdown.source=user;
      countdown.appliedTurn=this.turn;
    }
    if(name==='精神控制'){for(const m of target.moveSet){const lost=Math.min(2,m.ppNow);m.ppNow-=lost;if(lost)this.log(`${target.name}的${m.name}损失了${lost}点PP！`)}}
    if(name==='刺刃甲壳'){put(user,'神秘守护',4);put(user,'反击中毒',3)}
    if(name==='极度冰点')this.log(`${target.name}被极度冰点击倒！`);
    if(name==='寄生种子'&&target.type==='草')this.log('草系精灵不受寄生种子影响！');
    if(['刺身撞击','枷锁','荆棘','末日宣告','紧勒','魂之挽歌','旋灭裂空阵','腐蚀','刀轮冲撞'].includes(name)){const value=name==='刺身撞击'?50:name==='枷锁'?60:name==='荆棘'?20:name==='魂之挽歌'?50:30;put(user,'追加固伤',['刺身撞击','枷锁','荆棘','腐蚀','刀轮冲撞','魂之挽歌','旋灭裂空阵'].includes(name)?5:3,value);}
    if(name==='三回合复原'){}
  }
  endAction(side,blocked=false){
    const s=this.active[side];if(!s)return;
    for(const st of s.statuses){
      // Preserve the casting turn. endTurn clears fresh without spending duration.
      if(ATTACK_BOOSTS[st.name])continue;
      if(!ACTION_BLOCKING_STATUSES.includes(st.name)||blocked)st.fresh=false;
    }
  }
  endTurn(){
    this.lastStatusFirings=[];
    for(let side=0;side<2;side++){
      const seer=this.active[side];if(!seer||seer.stats.currentHp<=0)continue;
      for(const st of [...seer.statuses]){
        if(seer.stats.currentHp<=0)break;
        if(['烧伤','冻伤','中毒'].includes(st.name)){
          if(st.lastTickTurn!==this.turn){this.hurt(seer,Math.max(1,Math.floor(this.maxHp(seer)/8)),side,st.name);st.lastTickTurn=this.turn;st.duration--;}
          if(st.duration<=0)seer.statuses=seer.statuses.filter(x=>x!==st);
          continue;
        }
        if(st.name==='属性反转'){
          if(!st.owner)continue;
          if(st.fresh){st.fresh=false;continue;}
          st.duration--;
          for(const team of this.teams)for(const member of team)for(const linked of member.statuses)if(linked.name==='属性反转'&&linked.pairId===st.pairId)linked.duration=st.duration;
          if(st.duration<=0)this.clearTypeEffect(seer);
          continue;
        }
        if(st.name==='寄生种子'){const n=Math.max(1,Math.floor(this.maxHp(seer)/8));this.hurt(seer,n,side,'寄生种子');this.heal(this.active[1-side],n,1-side,'寄生种子');}
        if(st.name==='扎根')this.heal(seer,Math.floor(this.maxHp(seer)/6),side,'扎根');
        if(st.name==='自然的掩护')this.heal(seer,Math.floor(this.maxHp(seer)/5),side,'自然的掩护');
        if(st.name==='无限再生')this.heal(seer,Math.floor(this.maxHp(seer)/10),side,'无限再生');
        if(st.name==='生命')this.heal(seer,100,side,'生命');
        if(st.name==='三回合复原'||st.name==='骁勇战魂'){this.heal(seer,250,side,st.name);st.value=(st.value||0)+250;}
        if(st.name==='镇魂歌')continue;
        if(st.name==='虚无')continue;
        // A new action blocker spends its first turn only if it blocked an action.
        if(st.fresh){st.fresh=false;continue;}
        if(st.duration>0){st.duration--;if(st.duration===0&&!['护盾','保护','反伤蓄力'].includes(st.name)){if(st.name==='属性复制')delete seer.tempType;seer.statuses=seer.statuses.filter(x=>x!==st);}}
      }
    }
    // Resolve both countdowns against the same state after other residual effects.
    const expired=[];
    this.active.forEach((seer,side)=>{
      const countdown=seer&&this.status(seer,'镇魂歌');
      if(!countdown)return;
      countdown.duration=countdown.source.stats.currentHp<=0
        ?0
        :Math.max(0,3-(this.turn-countdown.appliedTurn));
      if(countdown.duration===0&&countdown.source.stats.currentHp>0&&seer.stats.currentHp>0){
        expired.push({seer,side});
      }
    });
    for(const {seer,side} of expired)this.hurt(seer,seer.stats.currentHp,side,'镇魂歌');
    for(const team of this.teams)for(const seer of team)seer.statuses=seer.statuses.filter(st=>st.duration!==0||['护盾','保护','寄生种子','反伤蓄力'].includes(st.name));
    return this.lastStatusFirings.slice();
  }
};
})();
