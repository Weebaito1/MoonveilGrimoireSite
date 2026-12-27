(() => {
  const root=document.querySelector('#role-editor');
  if(!root) return;
  const key='moonveil-role-directory-draft-v1';
  const clone=data=>JSON.parse(JSON.stringify(data));
  const published=clone(window.MOONVEIL_ROLES);
  const tracked=r=>Number.isSafeInteger(r.totalSlots)&&r.totalSlots>0&&Number.isSafeInteger(r.filledSlots)&&r.filledSlots>=0&&r.filledSlots<=r.totalSlots;
  const slotFieldsValid=r=>(r.totalSlots===undefined&&r.filledSlots===undefined)||tracked(r);
  const refreshStatus=r=>{if(tracked(r))r.status=r.filledSlots<r.totalSlots?'open':'closed';};
  const normalize=d=>{d.forEach(c=>c.groups.forEach(g=>g.roles.forEach(refreshStatus)));return d;};
  const valid=d=>Array.isArray(d)&&d.length>0&&d.every(c=>typeof c.name==='string'&&typeof c.description==='string'&&Array.isArray(c.groups)&&c.groups.every(g=>typeof g.name==='string'&&Array.isArray(g.roles)&&g.roles.every(r=>typeof r.name==='string'&&['open','closed','pending'].includes(r.status)&&(r.note===undefined||typeof r.note==='string')&&slotFieldsValid(r))));
  let data=normalize(clone(published));
  const report=text=>root.querySelector('#editor-feedback').textContent=text;
  try {const raw=localStorage.getItem(key);if(raw){const d=JSON.parse(raw);if(valid(d)){data=normalize(d);report('Loaded your saved local draft.');}}}catch{}
  const list=root.querySelector('.editor-category-list');
  const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;};
  function persist(message){try{localStorage.setItem(key,JSON.stringify(data));if(message)report(message);}catch{if(message)report('Local storage is unavailable. Export your draft before leaving.');}}
  function field(label,value,change,cls=''){
    const wrap=el('label','editor-field '+cls);wrap.append(el('span','',label));
    const input=el('input');input.type='text';input.value=value||'';input.addEventListener('input',()=>{change(input.value);persist();});wrap.append(input);return wrap;
  }
  function availabilityFields(r){
    const wrap=el('div','editor-field');
    const modeLabel=el('label','editor-field');modeLabel.append(el('span','','Availability mode'));
    const mode=el('select');
    for(const [v,name] of [['manual','Manual status / unlimited'],['slots','Automatic slot count']]){
      const op=el('option','',name);op.value=v;mode.append(op);
    }
    mode.value=tracked(r)?'slots':'manual';
    modeLabel.append(mode);wrap.append(modeLabel);
    const controls=el('div','');wrap.append(controls);
    function mount(){
      controls.replaceChildren();
      if(!tracked(r)){
        const sw=el('label','editor-field');sw.append(el('span','','Availability'));
        const select=el('select');
        for(const [v,name] of [['open','Open'],['closed','Closed / Taken'],['pending','Not confirmed']]){
          const op=el('option','',name);op.value=v;select.append(op);
        }
        select.value=r.status;
        select.addEventListener('change',()=>{r.status=select.value;persist();});
        sw.append(select);controls.append(sw);return;
      }
      const number=(label,value,min,max)=>{
        const lbl=el('label','editor-field');lbl.append(el('span','',label));
        const input=el('input');input.type='number';input.min=String(min);input.max=String(max);
        input.step='1';input.value=String(value);lbl.append(input);controls.append(lbl);return input;
      };
      const total=number('Total slots',r.totalSlots,1,Number.MAX_SAFE_INTEGER);
      const filled=number('Filled slots',r.filledSlots,0,r.totalSlots);
      const result=el('span','');result.setAttribute('aria-live','polite');controls.append(result);
      function sync(){
        refreshStatus(r);total.value=String(r.totalSlots);filled.max=String(r.totalSlots);
        filled.value=String(r.filledSlots);
        result.textContent=(r.totalSlots-r.filledSlots)+' of '+r.totalSlots+' available · '+(r.status==='open'?'Open':'Closed / Taken');
        result.style.color=r.status==='open'?'var(--open)':'var(--closed)';
      }
      total.addEventListener('change',()=>{
        const value=Number(total.value);
        if(total.value.trim()&&Number.isSafeInteger(value)&&value>0){
          if(value<r.filledSlots){
            report('Total slots cannot be lower than filled slots. Reduce filled slots first.');
          }else r.totalSlots=value;
        }else report('Total slots must be a positive whole number.');
        sync();persist();
      });
      filled.addEventListener('change',()=>{
        const value=Number(filled.value);
        if(filled.value.trim()&&Number.isSafeInteger(value)&&value>=0&&value<=r.totalSlots)
          r.filledSlots=value;
        else report('Filled slots must be a whole number between 0 and total slots.');
        sync();persist();
      });
      sync();
    }
    mode.addEventListener('change',()=>{
      if(mode.value==='slots'){
        if(r.status==='pending'&&!confirm('Switch this unconfirmed role to confirmed slot availability?')){mode.value='manual';return;}
        r.totalSlots=1;r.filledSlots=r.status==='closed'?1:0;
      }else{
        refreshStatus(r);delete r.totalSlots;delete r.filledSlots;
      }
      refreshStatus(r);persist();mount();
    });
    mount();return wrap;
  }
  function action(text,fn,cls='btn compact'){
    const b=el('button',cls,text);b.type='button';b.addEventListener('click',fn);return b;
  }
  function update(openIdx){persist();render(openIdx);}
  function render(openIdx=0){
    list.replaceChildren();
    data.forEach((c,ci)=>{
      const block=el('details','editor-category');block.open=ci===openIdx;
      const sum=el('summary','',c.name||'Untitled category');block.append(sum);
      const body=el('div','editor-body');
      body.append(field('Category name',c.name,v=>{c.name=v;sum.textContent=v||'Untitled category';}),field('Description',c.description,v=>c.description=v));
      c.groups.forEach((g,gi)=>{
        const group=el('section','editor-group');
        const head=el('div','editor-group-head');head.append(field('Group name',g.name,v=>g.name=v),action('Remove group',()=>{if(confirm('Remove this group and every role in it?')){c.groups.splice(gi,1);update(ci);}}));group.append(head);
        g.roles.forEach((r,ri)=>{
          const row=el('div','editor-role-row');
          row.append(field('Role name',r.name,v=>r.name=v));
          row.append(availabilityFields(r));
          row.append(field('Optional note',r.note,v=>r.note=v),action('Remove',()=>{if(confirm('Remove this role?')){g.roles.splice(ri,1);update(ci);}}));group.append(row);
        });
        group.append(action('Add role',()=>{g.roles.push({name:'New role',status:'pending'});update(ci);}));body.append(group);
      });
      const extra=el('div','editor-toolbar');
      extra.append(action('Add group',()=>{c.groups.push({name:'New group',roles:[]});update(ci);}),action('Remove category',()=>{if(data.length<=1){report('Keep at least one category.');return;}if(confirm('Remove this category and every role in it?')){data.splice(ci,1);update(Math.max(0,ci-1));}}));body.append(extra);block.append(body);list.append(block);
    });
  }
  root.querySelector('#add-category').addEventListener('click',()=>{data.push({name:'New category',description:'',groups:[{name:'Positions',roles:[]}]});update(data.length-1);});
  root.querySelector('#save-draft').addEventListener('click',()=>persist('Draft saved in this browser. Changes are not published.'));
  root.querySelector('#reset-directory').addEventListener('click',()=>{if(confirm('Discard the local draft and restore the published role list?')){data=normalize(clone(published));try{localStorage.removeItem(key);}catch{}render();report('Restored the published role list.');}});
  root.querySelector('#export-directory').addEventListener('click',()=>{
    const blob=new Blob(['window.MOONVEIL_ROLES = '+JSON.stringify(data,null,2)+';\n'],{type:'text/javascript'});
    const url=URL.createObjectURL(blob),a=el('a');a.href=url;a.download='roles-data.js';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);report('Exported the replacement file. It still needs to be published.');
  });
  root.querySelector('#import-directory').addEventListener('change',async e=>{
    const file=e.target.files[0];if(!file)return;
    try{if(file.size>1000000)throw Error('File too large');const raw=(await file.text()).split('\n').filter(line=>!line.trimStart().startsWith('//')).join('\n').trim();const json=raw.startsWith('window.MOONVEIL_ROLES')?raw.replace(/^window\.MOONVEIL_ROLES\s*=\s*/,'').replace(/;\s*$/,''):raw;const d=JSON.parse(json);if(!valid(d))throw Error('Invalid format');if(confirm('Replace your current local draft with the imported data?')){data=normalize(d);update(0);report('Imported role data into the local draft.');}}catch(err){report('Could not import that file. Use a valid exported role data file.');}finally{e.target.value='';}
  });
  render();
})();
