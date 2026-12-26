const $=id=>document.getElementById(id);const cv=$('tree'),ctx=cv.getContext('2d');
const SEASONS={spring:{trunk:'#5b4632',leaf:['#2f9e5f','#6ee7a0','#b8ffd2'],sky:['#07140d','#0e2a1a']},
 autumn:{trunk:'#4a3220',leaf:['#c2410c','#f59e0b','#ffd84d'],sky:['#160d05','#2a1a0e']},
 winter:{trunk:'#3a4149',leaf:['#8fa3b8','#c9d2dc','#ffffff'],sky:['#070a10','#141c28']},
 blossom:{trunk:'#4a2c3a',leaf:['#e75480','#ff9ec4','#ffd6e7'],sky:['#140810','#2a1220']}};
let sway=false,phase=0,raf=null,branchCount=0;
function branch(x,y,len,angle,depth,season,wind){
 branchCount++;
 const x2=x+Math.cos(angle)*len,y2=y+Math.sin(angle)*len;
 const t=1-depth/12;
 ctx.strokeStyle=depth<=2?season.leaf[depth]:season.trunk;
 ctx.lineWidth=Math.max(1,depth*1.15);ctx.lineCap='round';
 ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x2,y2);ctx.stroke();
 if(depth<=0){ctx.fillStyle=season.leaf[2];ctx.beginPath();ctx.arc(x2,y2,3.2,0,7);ctx.fill();return;}
 const spread=(+$('angle').value)*Math.PI/180,ratio=(+$('ratio').value)/100;
 const w=wind*Math.sin(phase+x*0.01+depth)*0.02*(12-depth)/12;
 branch(x2,y2,len*ratio,angle-spread+w,depth-1,season,wind);
 branch(x2,y2,len*ratio,angle+spread+w,depth-1,season,wind);}
function draw(){const season=SEASONS[$('season').value];branchCount=0;
 const g=ctx.createLinearGradient(0,0,0,560);g.addColorStop(0,season.sky[1]);g.addColorStop(1,season.sky[0]);
 ctx.fillStyle=g;ctx.fillRect(0,0,900,560);
 ctx.fillStyle='#f4f7fa';ctx.beginPath();ctx.arc(800,72,26,0,7);ctx.fill();
 ctx.fillStyle='rgba(255,255,255,.75)';
 for(let i=0;i<60;i++){const x=(i*167)%900,y=(i*89)%300;ctx.beginPath();ctx.arc(x,y,1.3,0,7);ctx.fill();}
 ctx.fillStyle='rgba(0,0,0,.45)';ctx.beginPath();ctx.ellipse(450,532,330,26,0,0,7);ctx.fill();
 branch(450,530,128,-Math.PI/2,+$('depth').value,season,sway?1:0);
 $('status').textContent='Depth '+$('depth').value+' · '+branchCount.toLocaleString()+' branches drawn with pure recursion. '+
  (sway?'Wind is swaying the canopy.':'Turn on Wind sway to see it move.');}
function loop(){if(!sway)return;phase+=0.035;draw();raf=requestAnimationFrame(loop);}
['depth','angle','ratio','season'].forEach(id=>$(id).addEventListener('input',()=>{
 $('depthVal').textContent=$('depth').value;$('angleVal').textContent=$('angle').value+'°';
 $('ratioVal').textContent=((+$('ratio').value)/100).toFixed(2);draw();}));
$('windBtn').onclick=()=>{sway=!sway;$('windBtn').textContent=sway?'❚❚ Stop wind':'▶ Wind sway';
 if(sway)loop();else{cancelAnimationFrame(raf);draw();}};
$('randomBtn').onclick=()=>{$('depth').value=7+Math.floor(Math.random()*6);
 $('angle').value=12+Math.floor(Math.random()*30);$('ratio').value=66+Math.floor(Math.random()*20);
 $('season').selectedIndex=Math.floor(Math.random()*4);
 $('depth').dispatchEvent(new Event('input'));};
$('downloadBtn').onclick=()=>{const a=document.createElement('a');
 a.download='era-fractal-tree.png';a.href=cv.toDataURL('image/png');a.click();
 $('status').className='status ok';$('status').textContent='✓ PNG download started.';};
draw();
