// EPISÓDIO 02: Jessé envia Davi, e Davi vence Golias.
// Sem legendas e sem narração. A história é contada pela animação e pela trilha instrumental.
(function () {
  const U = globalThis.U, G = globalThis.G, S = globalThis.SCORE, Studio = globalThis.Studio;
  const CAST = globalThis.CAST, SCENES = globalThis.SCENES;
  const { clamp, lerp, ease } = U;
  const { W, H, ev } = S;
  const K = Math.min(W, H) / 1080;
  const GROUND = Math.round(H * 800 / 1080);
  const INK = G.C.ink;
  const davidY = GROUND + 175 * K;
  const at = (a,b,t) => ease.inOutCubic(clamp((t-a)/(b-a)));
  function person(ctx,x,y,scale,shirt,hair,expr='peaceful',opts={}) {
    CAST.stickman(ctx,{x,y,scale:scale*K,outfit:'tunic',shirtColor:shirt,accentColor:opts.accent||'#8B5436',
      hairStyle:opts.hair||'shepherd',hairColor:hair,expr,walkPhase:opts.walk??null,
      leftArm:opts.leftArm||{elbow:[-28,32],hand:[-18,72]},
      rightArm:opts.rightArm||{elbow:[25,32],hand:[18,72]}});
  }
  function ground(ctx,t,war=false) {
    SCENES.camp(ctx,t,{W,H,groundY:GROUND,daylight:1,sunRise:1,foreground:true});
    if(war) {
      // faixa de vale e acampamentos ao longe
      ctx.fillStyle='#B5A078'; ctx.beginPath();
      ctx.moveTo(0,GROUND-30*K); ctx.quadraticCurveTo(W*.5,GROUND-190*K,W,GROUND-35*K);
      ctx.lineTo(W,GROUND+70*K);ctx.lineTo(0,GROUND+70*K);ctx.fill();
      for(let i=0;i<7;i++){
        const x=(i+.4)*W/7, y=GROUND-95*K+(i%2)*24*K;
        ctx.fillStyle='#9B5835';ctx.beginPath();ctx.moveTo(x-38*K,y);ctx.lineTo(x,y-70*K);ctx.lineTo(x+38*K,y);ctx.closePath();ctx.fill();
        ctx.fillStyle='#E5C99A';ctx.fillRect(x-34*K,y,68*K,4*K);
      }
    }
  }
  function sling(ctx,x,y,t) {
    ctx.save();ctx.translate(x,y);ctx.strokeStyle='#6E4528';ctx.lineWidth=7*K;ctx.lineCap='round';
    ctx.beginPath();ctx.moveTo(-12*K,-25*K);ctx.quadraticCurveTo(-42*K,-82*K,0,-105*K);
    ctx.quadraticCurveTo(42*K,-82*K,12*K,-25*K);ctx.stroke();
    ctx.restore();
  }
  function stone(ctx,x,y,r=9) {
    ctx.fillStyle='#77736C';ctx.strokeStyle=INK;ctx.lineWidth=3*K;
    ctx.beginPath();ctx.arc(x,y,r*K,0,Math.PI*2);ctx.fill();ctx.stroke();
  }
  function giant(ctx,x,y,t,fallen=false) {
    ctx.save();ctx.translate(x,y);
    if(fallen) ctx.rotate(Math.PI/2);
    const bob=fallen?0:Math.sin(t*1.8)*2*K;
    // armadura grande, elmo e escudo
    CAST.stickman(ctx,{x:0,y:0,scale:2.05*K,outfit:'uniform',shirtColor:'#65717A',accentColor:'#A88B55',
      hairStyle:'short',hairColor:'#332820',expr:fallen?'surprised':'angry',
      leftArm:{elbow:[-55,20],hand:[-95,72]},rightArm:{elbow:[58,12],hand:[105,55]}});
    ctx.fillStyle='#A88B55';ctx.strokeStyle=INK;ctx.lineWidth=5*K;
    ctx.beginPath();ctx.ellipse(-118*K,15*K,42*K,88*K,-.12,0,Math.PI*2);ctx.fill();ctx.stroke();
    ctx.restore();
  }
  function draw(ctx,t) {
    if(t<.1)return;
    const war=t>=24;
    ground(ctx,t,war);
    if(t<13) {
      // Jessé entrega provisões e aponta para o caminho dos irmãos.
      person(ctx,W*.30,davidY,1.02,'#E8D7B5','#4E2F1B','attentive');
      person(ctx,W*.70,davidY,1.18,'#B8A18A','#6C6258','happy',{hair:'grandpa',
        rightArm:{elbow:[48,-18],hand:[108,-58]}});
      // cesta de mantimentos
      ctx.fillStyle='#A96C36';ctx.strokeStyle=INK;ctx.lineWidth=4*K;
      ctx.beginPath();ctx.roundRect(W*.19,GROUND+80*K,90*K,58*K,12*K);ctx.fill();ctx.stroke();
      for(let i=0;i<3;i++){ctx.fillStyle=['#D6A34F','#7E9A4B','#C77D45'][i];ctx.beginPath();ctx.arc(W*.22+i*25*K,GROUND+75*K,15*K,0,Math.PI*2);ctx.fill();}
      if(t>6) person(ctx,lerp(W*.30,W*.43,at(6,13,t)),davidY,1.02,'#E8D7B5','#4E2F1B','determined',{walk:Math.sin(t*3)*.7});
    } else if(t<24) {
      person(ctx,lerp(W*.2,W*.82,at(13,24,t)),davidY,1.05,'#E8D7B5','#4E2F1B','determined',{walk:Math.sin(t*3)*.8});
      // cesta carregada
      ctx.fillStyle='#A96C36';ctx.strokeStyle=INK;ctx.lineWidth=4*K;
      ctx.beginPath();ctx.roundRect(W*.48,GROUND+90*K,64*K,42*K,10*K);ctx.fill();ctx.stroke();
    } else if(t<34) {
      // Davi encontra os irmãos no acampamento.
      person(ctx,W*.24,davidY,1.02,'#E8D7B5','#4E2F1B','happy');
      [0.52,0.72,0.88].forEach((x,i)=>person(ctx,W*x,davidY,1.12,['#C9B69A','#A9B5A4','#D6C5A9'][i],'#493020','attentive'));
      if(t>30) person(ctx,W*.24,davidY,1.02,'#E8D7B5','#4E2F1B','surprised');
    } else if(t<45) {
      // Golias surge enorme no vale, enquanto os soldados recuam.
      [0.18,0.34,0.49].forEach((x,i)=>person(ctx,W*x,davidY,0.85,'#B8A18A','#493020','surprised'));
      giant(ctx,W*.76,GROUND+170*K,t,false);
    } else if(t<54) {
      // Davi recusa a armadura pesada e escolhe pedras no riacho.
      person(ctx,W*.42,davidY,1.04,'#E8D7B5','#4E2F1B','determined');
      ctx.fillStyle='#5B9EAB';ctx.beginPath();ctx.ellipse(W*.70,GROUND+110*K,190*K,48*K,0,0,Math.PI*2);ctx.fill();
      for(let i=0;i<5;i++)stone(ctx,W*(.61+i*.045),GROUND+(95+(i%2)*20)*K,8);
      sling(ctx,W*.43,GROUND+85*K,t);
    } else if(t<68) {
      // Confronto: Davi gira a funda e a pedra segue até Golias.
      person(ctx,W*.22,davidY,1.04,'#E8D7B5','#4E2F1B','determined');
      giant(ctx,W*.78,GROUND+170*K,t,t>66.5);
      sling(ctx,W*.24,GROUND+45*K,t);
      const p=clamp((t-58)/8);
      const sx=lerp(W*.28,W*.77,p), sy=GROUND-180*K-Math.sin(p*Math.PI)*180*K;
      stone(ctx,sx,sy,10);
    } else {
      // Golias cai; Davi permanece em pé e os soldados celebram.
      giant(ctx,W*.76,GROUND+170*K,t,true);
      person(ctx,W*.25,davidY,1.08,'#E8D7B5','#4E2F1B','happy');
      [0.43,0.54,0.65].forEach(x=>person(ctx,W*x,davidY,1.0,'#B8A18A','#493020','happy',{
        leftArm:{elbow:[-32,-10],hand:[-45,-65]},rightArm:{elbow:[32,-10],hand:[45,-65]}}));
    }
  }
  Studio.film({
    async init() {},
    draw(ctx,t){draw(ctx,t);},
    fadeOut:1.0,
    post:{paper:0.3,vignette:0.22,grain:0.04},
  });
})();
