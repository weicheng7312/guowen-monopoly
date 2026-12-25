/* 國文大富翁・連線層（PeerJS，不用登入）
   提供和 Claude「room」相同的介面：join(name, role) → {emit,on,onPeers,presence,peers,leave}
   星狀連線：房主的 Peer ID 固定為 PREFIX+房名，其他人連到房主；房主負責轉送。 */
(function(){
const PREFIX='guowen-mf-';
const MAX=4;
function mkPeer(id){
  const o={debug:1};
  const srv=new URLSearchParams(location.search).get('srv'); // 測試用自架伺服器 host:port
  if(srv){const [h,p]=srv.split(':');o.host=h;o.port=+(p||9000);o.path='/';o.secure=false;}
  return id?new Peer(id,o):new Peer(o);
}
function errText(e){
  const t=e&&e.type;
  if(t==='peer-unavailable')return '找不到這個房間，請確認房間碼，或房主是否還開著遊戲';
  if(t==='unavailable-id')return '這個房間碼正在使用中，請再試一次';
  if(t==='network'||t==='server-error'||t==='socket-error'||t==='socket-closed')return '連不到連線伺服器，可能被這個網路擋住了';
  if(t==='browser-incompatible')return '這個瀏覽器不支援連線，請改用 Chrome 或 Safari';
  return (e&&e.message)||'連線失敗';
}
function busy(on,text){
  let d=document.getElementById('netBusy');
  if(!on){if(d)d.remove();return;}
  if(!d){d=document.createElement('div');d.id='netBusy';d.style.cssText='position:fixed;inset:0;z-index:9999;background:rgba(40,28,16,.55);display:flex;align-items:center;justify-content:center';
    d.innerHTML='<div style="background:#fffaf0;border:4px solid #c9a66b;border-radius:20px;padding:22px 28px;text-align:center;font-size:20px;font-weight:700;color:#5a3d22;max-width:86vw"><div style="font-size:40px">🌐</div><div id="netBusyT"></div><div style="font-size:14px;font-weight:400;opacity:.75;margin-top:6px">最多等 15 秒</div></div>';
    document.body.appendChild(d);}
  document.getElementById('netBusyT').textContent=text;
}
function join(name,role,opts){
  busy(true,role==='host'?'建立房間中…':'連線到房主中…');
  return join0(name,role,opts||{}).then(r=>{busy(false);return r;},e=>{busy(false);throw e;});
}
function join0(name,role,opts){opts=opts||{};const MX=opts.max||MAX;
  return new Promise((resolve,reject)=>{
    if(typeof Peer==='undefined'){reject(new Error('連線元件沒有載入，請確認網路後重新整理'));return;}
    const L={topic:{},peers:[]},me={id:null,pres:{}};let peer=null,conns=[],hostConn=null,done=false,closed=false;
    let roster=[]; // [{peer,presence}]
    const fail=e=>{if(done)return;done=true;try{peer&&peer.destroy();}catch(_){}reject(new Error(errText(e)));};
    const deliver=(from,topic,data)=>{(L.topic[topic]||[]).forEach(fn=>{try{fn({peer:from,sameTab:from===me.id,isMe:from===me.id,topic,data});}catch(err){console.error(err);}});};
    let lastIds=[];
    const peersArr=()=>roster.map(r=>Object.freeze({peer:r.peer,presence:r.presence||{},sameTab:r.peer===me.id,isMe:r.peer===me.id,kind:'viewer',guest:false,by:null,updatedAt:Date.now()}));
    const firePeers=()=>{const arr=peersArr(),ids=arr.map(p=>p.peer);
      const joined=arr.filter(p=>!lastIds.includes(p.peer)),left=lastIds.filter(i=>!ids.includes(i)).map(i=>({peer:i,presence:{}}));lastIds=ids;
      L.peers.forEach(fn=>{try{fn({peers:arr,joined,left,updated:arr});}catch(err){console.error(err);}});};
    const api={
      name,
      emitHost(topic,data){if(closed||role==='host')return Promise.resolve();if(hostConn&&hostConn.open)snd(hostConn,{x:'m',from:me.id,topic,data,nr:1});return Promise.resolve();},
      emit(topic,data){
        if(closed)return Promise.resolve();
        const pkt={x:'m',from:me.id,topic,data};
        if(role==='host'){conns.forEach(c=>snd(c,pkt));deliver(me.id,topic,data);}
        else if(hostConn&&hostConn.open){snd(hostConn,pkt);deliver(me.id,topic,data);}
        return Promise.resolve();
      },
      on(topic,fn){(L.topic[topic]=L.topic[topic]||[]).push(fn);return()=>{L.topic[topic]=(L.topic[topic]||[]).filter(f=>f!==fn);};},
      onPeers(fn){L.peers.push(fn);setTimeout(()=>{try{const arr=peersArr();fn({peers:arr,joined:arr,left:[],updated:[]});}catch(e){}},0);return()=>{L.peers=L.peers.filter(f=>f!==fn);};},
      presence(patch){Object.assign(me.pres,patch);
        if(role==='host'){const r=roster.find(x=>x.peer===me.id);if(r)r.presence={...me.pres};sendRoster();firePeers();}
        else if(hostConn&&hostConn.open)snd(hostConn,{x:'p',presence:me.pres});
        return Promise.resolve();},
      peers(){return peersArr();},
      connected(){return role==='host'?!!(peer&&!peer.destroyed):!!(hostConn&&hostConn.open);},
      leave(){closed=true;try{conns.forEach(c=>c.close());hostConn&&hostConn.close();peer&&peer.destroy();}catch(e){}return Promise.resolve();}
    };
    function snd(c,pkt){if(!c||!c.open)return;try{const dc=c.dataChannel;if(dc&&dc.bufferedAmount>1500000&&pkt.x==='m')return;c.send(pkt);}catch(e){console.warn('send fail',e);}}
    function sendRoster(){const pkt={x:'r',roster};conns.forEach(c=>snd(c,pkt));}
    if(role==='host'){
      peer=mkPeer(PREFIX+name);
      const hto=setTimeout(()=>fail({message:'15 秒內連不到連線伺服器（0.peerjs.com）：可能被這個網路擋住了，請換個網路（例如手機 4G）再試'}),15000);
      peer.on('open',id=>{clearTimeout(hto);me.id=id;roster=[{peer:id,presence:{}}];done=true;resolve(api);});
      peer.on('connection',c=>{
        c.on('open',()=>{
          if(roster.length>=MX){c.send({x:'full'});setTimeout(()=>c.close(),400);return;}
          conns.push(c);roster.push({peer:c.peer,presence:{}});sendRoster();firePeers();
        });
        c.on('data',d=>{
          if(!d||typeof d!=='object')return;
          if(d.x==='m'){ // 轉送給其他人，並在房主這邊處理
            const pkt={x:'m',from:c.peer,topic:d.topic,data:d.data};
            if(!d.nr)conns.forEach(o=>{if(o!==c)snd(o,pkt);});
            deliver(c.peer,d.topic,d.data);
          }else if(d.x==='p'){const r=roster.find(x=>x.peer===c.peer);if(r){r.presence=d.presence||{};sendRoster();firePeers();}}
        });
        const gone=()=>{if(!conns.includes(c))return;conns=conns.filter(o=>o!==c);roster=roster.filter(r=>r.peer!==c.peer);sendRoster();firePeers();};
        c.on('close',gone);c.on('error',e=>{console.warn('conn error',e);setTimeout(()=>{if(!c.open)gone();},1500);});
      });
      peer.on('error',e=>{clearTimeout(hto);if(!done)fail(e);else console.warn('peer error',e);});
      peer.on('disconnected',()=>{if(!closed)try{peer.reconnect();}catch(e){}});
    }else{
      peer=mkPeer(null);
      const to=setTimeout(()=>fail({message:'15 秒內連不上房主：請確認房間碼，或這個網路擋住了連線'}),15000);
      peer.on('open',id=>{me.id=id;
        hostConn=peer.connect(PREFIX+name,{reliable:true});
        hostConn.on('open',()=>{clearTimeout(to);roster=[{peer:hostConn.peer,presence:{}},{peer:id,presence:{}}];done=true;resolve(api);});
        hostConn.on('data',d=>{
          if(!d||typeof d!=='object')return;
          if(d.x==='m')deliver(d.from,d.topic,d.data);
          else if(d.x==='r'&&Array.isArray(d.roster)){roster=d.roster;firePeers();}
          else if(d.x==='full'){clearTimeout(to);fail({message:'房間已經滿 4 人了'});}
        });
        hostConn.on('close',()=>{if(closed)return;const h=hostConn.peer;roster=roster.filter(r=>r.peer!==h);firePeers();});
      });
      peer.on('error',e=>{clearTimeout(to);if(!done)fail(e);else console.warn('peer error',e);});
    }
  });
}
window.PeerRoom={join};
window.PeerRoomInvite=()=>{const r=new URLSearchParams(location.search).get('room');return /^\d{4}$/.test(r||'')?r:null;};
window.PeerRoomLink=code=>location.origin+location.pathname+'?room='+code+(new URLSearchParams(location.search).get('srv')?'&srv='+new URLSearchParams(location.search).get('srv'):'');
})();
