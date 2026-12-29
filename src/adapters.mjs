// No DOM needed for text clients. Bind replies to the operation and turn.
export function message(view) {
  return {
    text:view.result?'Verified · '+view.result.kind+' · '+view.result.ref:view.title,
    replies:view.actions.map(({event,request})=>({
      label:request?'Check '+request.kind:event,
      event,turn:view.turn,operation:view.operation,request
    })),
    request:view.request
  };
}

export function motionFor({reduced=false,frequent=false,direction='forward'}={}) {
  if(reduced || frequent) return null;
  const y=direction==='back'?-6:6;
  return {frames:[{opacity:0.6,transform:'translateY('+y+'px)'},{opacity:1,transform:'none'}],
    timing:{duration:160,easing:'ease-out'}};
}

// Mount only into the controls region. The host keeps media and input nodes alive.
export function panel(root,onAction) {
  let animation;
  const doc=root.ownerDocument;
  function element(tag,text) {
    const item=doc.createElement(tag);
    if(text!==undefined) item.textContent=text;
    return item;
  }
  return function render(view,{layout='guided',focus=false,frequent=false,direction}={}) {
    if(!['guided','workspace','review'].includes(layout)) throw Error('Unknown layout');
    animation?.cancel();
    const model=message(view);
    root.dataset.ced=layout;
    const main=element('section'), controls=element('div');
    const heading=element('h2',model.text);
    heading.tabIndex=-1;
    const status=model.request?'Pending':view.result?'Verified':
      model.replies.every(a=>a.request)?'Evidence needed':'In progress';
    main.append(element('small','Stage '+view.stage+' · '+status),heading);
    function action(text,payload) {
      const button=element('button',text);
      button.type='button';
      button.onclick=()=>onAction(payload);
      controls.append(button);
    }
    for(const reply of model.replies) action(reply.label,reply);
    if(model.request) action('Check result',{request:model.request,turn:view.turn,operation:view.operation});
    const context=element('details');
    context.open=layout==='review';
    context.append(element('summary','What carries forward'),element('p',view.preserve.join(' · ')),element('p',view.rule));
    root.replaceChildren(main,controls,context);
    if(focus) heading.focus({preventScroll:true});
    const reduced=doc.defaultView?.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const motion=motionFor({reduced,frequent,direction});
    if(focus && motion) animation=main.animate?.(motion.frames,motion.timing);
  };
}
