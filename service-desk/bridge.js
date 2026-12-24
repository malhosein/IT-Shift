if(window.parent!==window){
 document.documentElement.classList.add("embedded");
 window.addEventListener("message",e=>{
  if(e.origin!==location.origin||e.source!==parent||!e.data)return;
  if(e.data.type==="workspace-language"){lang=e.data.lang==="ar"?"ar":"en";persist();render()}
  if(e.data.type==="workspace-ticket"&&LABS.some(x=>x.key===e.data.key)){
    if(page==="ticket"&&g?.l.key===e.data.key)return;
    if(page==="ticket"&&g&&!confirm(T("Open another ticket? The current attempt will restart when reopened.","فتح تذكرة أخرى؟ ستبدأ المحاولة الحالية من جديد عند إعادة فتحها.")))return;
    start(e.data.key)
  }
 });
 parent.postMessage({type:"workspace-ready",app:"desk"},location.origin);
}
