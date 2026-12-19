// Experimental local inference. No application data, tokens or calendar records are requested.
const MODEL='Qwen2.5-0.5B-Instruct-q4f32_1-MLC';
let engine=null;
self.onmessage=async ({data:m})=>{
 if(!m||!['load','chat'].includes(m.type))return;
 try{
  if(m.type==='load'){
   if(!self.navigator.gpu||!await self.navigator.gpu.requestAdapter())throw Error('WebGPUが利用できません');
   const {CreateMLCEngine}=await import('https://esm.run/@mlc-ai/web-llm@0.2.89');
   engine=await CreateMLCEngine(MODEL,{initProgressCallback:p=>self.postMessage({type:'progress',progress:p.progress,text:p.text})},{context_window_size:2048});
   self.postMessage({type:'done',id:m.id});
  }else{
   if(!engine)throw Error('モデルが読み込まれていません');
   const result=await engine.chat.completions.create({messages:m.messages,max_tokens:192,temperature:0.6,stream:false});
   self.postMessage({type:'done',id:m.id,text:result.choices?.[0]?.message?.content||''});
  }
 }catch(err){self.postMessage({type:'error',id:m.id,text:String(err?.message||err).slice(0,300)});}
};
