(() => {
  const root=document.querySelector('#role-editor');
  if(!root) return;
  const key='moonveil-role-directory-draft-v1';
  const clone=data=>JSON.parse(JSON.stringify(data));
  const published=clone(window.MOONVEIL_ROLES);
  const valid=d=>Array.isArray(d)&&d.length>0&&d.every(c=>typeof c.name==='string'&&typeof c.description==='string'&&Array.isArray(c.groups)&&c.groups.every(g=>typeof g.name==='string'&&Array.isArray(g.roles)&&g.roles.every(r=>typeof r.name==='string'&&['open','closed','pending'].includes(r.status)&&(r.note===undefined||typeof r.note==='string'))));
  let data=clone(published);
  const report=text=>root.querySelector('#editor-feedback').textContent=text;
  try {const raw=localStorage.getItem(key);if(raw){const d=JSON.parse(raw);if(valid(d)){data=d;report('Loaded your saved local draft.');}}}catch{}
  const list=root.querySelector('.editor-category-list');
  const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;};
  function persist(message){try{localStorage.setItem(key,JSON.stringify(data));if(message)report(message);}catch{if(message)report('Local storage is unavailable. Export your draft before leaving.');}}
  function field(label,value,change,cls=''){
    const wrap=el('label','editor-field '+cls);wrap.append(el('span','',label));
    const input=el('input');input.type='text';input.value=value||'';input.addEventListener('input',()=>{change(input.value);persist();});wrap.append(input);return wrap;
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
          const sw=el('label','editor-field');sw.append(el('span','','Availability'));
          const select=el('select');for(const [v,name] of [['open','Open'],['closed','Closed / Taken'],['pending','Not confirmed']]){const op=el('option','',name);op.value=v;select.append(op);}
          select.value=r.status;select.addEventListener('change',()=>{r.status=select.value;persist();});sw.append(select);row.append(sw);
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
  root.querySelector('#reset-directory').addEventListener('click',()=>{if(confirm('Discard the local draft and restore the published role list?')){data=clone(published);try{localStorage.removeItem(key);}catch{}render();report('Restored the published role list.');}});
  root.querySelector('#export-directory').addEventListener('click',()=>{
    const blob=new Blob(['window.MOONVEIL_ROLES = '+JSON.stringify(data,null,2)+';\n'],{type:'text/javascript'});
    const url=URL.createObjectURL(blob),a=el('a');a.href=url;a.download='roles-data.js';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);report('Exported the replacement file. It still needs to be published.');
  });
  root.querySelector('#import-directory').addEventListener('change',async e=>{
    const file=e.target.files[0];if(!file)return;
    try{if(file.size>1000000)throw Error('File too large');const raw=(await file.text()).split('\n').filter(line=>!line.trimStart().startsWith('//')).join('\n').trim();const json=raw.startsWith('window.MOONVEIL_ROLES')?raw.replace(/^window\.MOONVEIL_ROLES\s*=\s*/,'').replace(/;\s*$/,''):raw;const d=JSON.parse(json);if(!valid(d))throw Error('Invalid format');if(confirm('Replace your current local draft with the imported data?')){data=d;update(0);report('Imported role data into the local draft.');}}catch(err){report('Could not import that file. Use a valid exported role data file.');}finally{e.target.value='';}
  });
  render();
})();
