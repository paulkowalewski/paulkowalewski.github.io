import{i as e,n as t,t as n}from"./cn-CpgNsr4o.js";import{Co as r,Do as i,Qi as a,Qo as o,ao as s,bo as c,es as l}from"./refs-DE9zhRtH.js";import{rr as u}from"./path-Dj72AFo8.js";import{d,l as f}from"./nextStep-FEa8y64W.js";import{a as p,o as m,r as h}from"./layoutWidth-CmEwn03I.js";var g=`
class Capture extends AudioWorkletProcessor {
  constructor() {
    super()
    this.buf = new Float32Array(4096)
    this.n = 0
    this.started = false
    this.port.onmessage = (e) => {
      if (e.data === 'flush') {
        this.port.postMessage({ type: 'chunk', data: this.buf.slice(0, this.n) })
        this.n = 0
        this.port.postMessage({ type: 'flushed' })
      }
    }
  }
  process(inputs) {
    const ch = inputs[0] && inputs[0][0]
    if (!ch) return true
    if (!this.started) {
      this.started = true
      this.port.postMessage({ type: 'start', time: currentTime })
    }
    for (let i = 0; i < ch.length; i++) {
      this.buf[this.n++] = ch[i]
      if (this.n === this.buf.length) {
        this.port.postMessage({ type: 'chunk', data: this.buf.slice(0) })
        this.n = 0
      }
    }
    return true
  }
}
registerProcessor('reading-capture', Capture)
`,_=new WeakMap;function v(e){let t=navigator;try{t.audioSession&&(t.audioSession.type=e)}catch{}}var y=new Set,b=0;function x(){b++;for(let e of[...y])e()}async function S(e){let t=b;v(`play-and-record`);let n;try{n=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:e.echoCancellation,noiseSuppression:!1,autoGainControl:!1,channelCount:1}})}catch(e){throw v(`playback`),f(e)&&d(!1),e}d(!0);let i=()=>t!==b;if(i()){for(let e of n.getTracks())e.stop();throw v(`playback`),Error(`cancelled`)}let a=c(),o=r();try{a.state===`suspended`&&await a.resume();let e=_.get(a);if(e||(e=(async()=>{let e=URL.createObjectURL(new Blob([g],{type:`application/javascript`}));try{await a.audioWorklet.addModule(e)}finally{URL.revokeObjectURL(e)}})(),_.set(a,e),e.catch(()=>_.delete(a))),await e,i())throw Error(`cancelled`)}catch(e){o();for(let e of n.getTracks())e.stop();throw v(`playback`),e}let s=a.createMediaStreamSource(n),l=new AudioWorkletNode(a,`reading-capture`,{numberOfInputs:1,numberOfOutputs:1,channelCount:1}),u=a.createGain();u.gain.value=0,s.connect(l),l.connect(u),u.connect(a.destination);let p=!1,m=null,h=()=>{if(!p){p=!0,y.delete(h),s.disconnect(),l.disconnect(),u.disconnect();for(let e of n.getTracks())e.stop();v(`playback`),o(),m?.(),C?.()}};y.add(h);let x=[],S=0,C=null;if(await new Promise(e=>{m=e,l.port.onmessage=t=>{let n=t.data;n.type===`start`?(S=n.time??0,e()):n.type===`chunk`&&n.data?x.push(n.data):n.type===`flushed`&&C?.()}}),p)throw Error(`cancelled`);return{startTime:S,async stop(){p||await new Promise(e=>{C=e,l.port.postMessage(`flush`)}),h();let e=x.reduce((e,t)=>e+t.length,0),t=new Float32Array(e),n=0;for(let e of x)t.set(e,n),n+=e.length;return{samples:t,sampleRate:a.sampleRate,startTime:S}},cancel:h}}function C(){return typeof navigator<`u`&&!!navigator.mediaDevices?.getUserMedia&&typeof AudioWorkletNode<`u`}var w=null,T=null,E=-1;function D(e){let t=navigator;try{t.audioSession&&(t.audioSession.type=e)}catch{}}function O(){return typeof navigator<`u`&&!!navigator.mediaDevices?.getUserMedia}var k=0,A=null,j=null,M=!1,N=!1,P=-1,F=new Set;function I(e){return F.add(e),()=>{F.delete(e)}}function L(e){for(let t of e.getTracks())t.stop()}function R(){if(M=!0,w)return Promise.resolve(w);if(T&&E===k)return T;if(!O())return Promise.reject(`unsupported`);let e=k,t=()=>E!==e,n=!1,i=(async()=>{D(`play-and-record`);let i;try{i=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!1,autoGainControl:!1}})}catch(e){throw t()||D(`playback`),f(e)?(d(!1),`denied`):`unavailable`}if(d(!0),e!==k)throw L(i),!t()&&!w&&D(`playback`),e===P?`unavailable`:`denied`;try{let t=c();if(j===null&&(j=r(),n=!0),t.state===`suspended`&&await t.resume(),e!==k)throw e===P?`unavailable`:`denied`;A=t.createMediaStreamSource(i);let a=t.createAnalyser();return a.fftSize=2048,A.connect(a),w={stream:i,analyser:a,block:new Float32Array(a.fftSize)},w}catch(e){throw t()||(A?.disconnect(),A=null),n&&!t()?B(i):L(i),e===`denied`?e:`unavailable`}})();T=i,E=e;let a=()=>{T===i&&(T=null)};return i.then(a,a),i}function z(){return w?(w.analyser.getFloatTimeDomainData(w.block),u(w.block,w.analyser.context.sampleRate)):null}function B(e){L(e),D(`playback`),j?.(),j=null,i()}function V(){if(k++,!w)return;A?.disconnect(),A=null,w.analyser.disconnect();let{stream:e}=w;w=null,B(e)}function H(){M=!1,V()}function U(){H(),x()}function W(){(w||T)&&(N=!0),T&&(P=k),V(),x()}function G(){N&&(N=!1,M&&R().catch(e=>{let t=e===`denied`||e===`unsupported`?e:`unavailable`;F.forEach(e=>e(t))}))}typeof document<`u`&&typeof document.addEventListener==`function`&&(document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`hidden`?W():document.visibilityState===`visible`&&G()}),typeof window<`u`&&typeof window.addEventListener==`function`&&window.addEventListener(`pagehide`,W));var K=e(l(),1),q=t(),J=o();function Y(e){let t=e.split(`
`),n=t.findIndex(e=>/^K:/.test(e));if(n<0)return e;let r=t.slice(n+1).filter(e=>e.trim()!==``);return r.length<2||r.some(e=>/^[A-Za-z]:/.test(e)||/^%%/.test(e))||r.slice(0,-1).some(e=>!/\|\s*$/.test(e))?e:[...t.slice(0,n+1),r.map(e=>e.trim()).join(` `)].join(`
`)}function X({abc:e,lyrics:t,staffWidth:r=248,wrapWide:i,wrapBars:a,className:o,ariaLabel:c}){let l=(0,K.useRef)(null),u=p(l),d=m(),f=h(u,d),g=Math.round(r*f),_=a?`%%stretchlast true
${Z(e).abc}`:i&&f>=1.7?Y(e):e,v=t&&t.length>0&&!/^\s*w:/m.test(_)?`${_.trimEnd()}\nw: ${t.join(` `)}`:_;return(0,K.useLayoutEffect)(()=>{let e=l.current;e&&(e.innerHTML=``,(0,q.renderAbc)(e,v,{add_classes:!0,foregroundColor:`currentColor`,selectionColor:`currentColor`,staffwidth:g,...a?{timeBasedLayout:{minWidth:Math.round(g*.92),minPadding:6,align:`left`}}:{},scale:.88,paddingtop:2,paddingbottom:2,paddingleft:2,paddingright:2,initialClef:!0,responsive:`resize`,ariaLabel:c??s({en:`Music notation`,pl:`Zapis nutowy`})}))},[v,g,c]),(0,J.jsx)(`div`,{ref:l,className:n(`abc-score w-full overflow-hidden`,o)})}function Z(e,t=16){let n=e.split(`
`),r=n.findIndex(e=>/^K:/.test(e)),i=r+1;for(;i<n.length&&(/^[A-Za-z]:/.test(n[i])||n[i].trim()===``);)i++;let o=n.slice(0,i),s=n.slice(i);if(r<0||s.some(e=>/^%%/.test(e)||/^[A-Za-z]:/.test(e)))return{abc:e,bars:0,rows:0};let c=s.join(` `).split(`|`).map(e=>e.trim()).filter(e=>e!==``&&e!==`]`),l=[],u=0;for(let e of c){let n=a(e).length,r=l[l.length-1];r&&r.length<2&&u+n<=t?(r.push(e),u+=n):(l.push([e]),u=n)}return{abc:[...o,l.map(e=>e.join(` | `)).join(` |
`)+` |`].join(`
`),bars:c.length,rows:l.length}}export{I as a,U as c,O as i,C as l,Z as n,R as o,H as r,z as s,X as t,S as u};