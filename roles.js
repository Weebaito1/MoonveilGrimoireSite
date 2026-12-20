(() => {
  const root = document.querySelector('#role-directory');
  if (!root) return;
  const data = window.MOONVEIL_ROLES;
  const tabs = root.querySelector('.role-tabs'), panel = root.querySelector('.role-panel');
  const filter = root.querySelector('#open-only');
  const states = {open:'Open',closed:'Closed / Taken',pending:'Not confirmed'};
  let active = 0;
  function el(tag, className, text) {
    const item = document.createElement(tag);
    if (className) item.className = className;
    if (text !== undefined) item.textContent = text;
    return item;
  }
  function count(category) {return category.groups.flatMap(g=>g.roles).filter(r=>r.status==='open').length;}
  function renderTabs() {
    tabs.replaceChildren();
    data.forEach((c,i)=>{
      const btn=el('button','role-tab');
      btn.type='button';
      btn.setAttribute('aria-pressed', String(active===i));
      btn.append(el('span','role-tab-text',c.name),el('span','role-tab-count'+(count(c)===0?' none':''),count(c)+' open'));
      btn.addEventListener('click',()=>{active=i;renderTabs();renderPanel();tabs.children[i].focus();});
      tabs.append(btn);
    });
  }
  function renderPanel() {
    panel.replaceChildren();
    const category=data[active];
    if (!category) return;
    const header=el('div','role-panel-heading');
    const info=el('div');
    info.append(el('h2','',category.name),el('p','',category.description||''));
    header.append(info,el('span','role-open-count'+(count(category)===0?' none':''),count(category)+' open'));
    panel.append(header);
    let visible=0;
    category.groups.forEach(g=>{
      const rows=g.roles.filter(r=>!filter.checked||r.status==='open');
      if (!rows.length) return;
      visible+=rows.length;
      const section=el('section','role-group');
      section.append(el('h3','',g.name));
      const list=el('ul','role-list');
      rows.forEach(r=>{
        const row=el('li','role-row');
        const name=el('div','role-name');
        name.append(el('strong','',r.name));
        if(r.note) name.append(el('span','role-note',r.note));
        const status=el('span','role-status '+(states[r.status]?r.status:'pending'));
        const dot=el('span','role-dot');dot.setAttribute('aria-hidden','true');
        status.append(dot,el('span','',states[r.status]||states.pending));
        row.append(name,status);list.append(row);
      });
      section.append(list);panel.append(section);
    });
    if(!visible) panel.append(el('p','role-empty',filter.checked?'No confirmed open positions in this category.':'No positions have been listed yet.'));
  }
  filter.addEventListener('change',renderPanel);
  renderTabs();renderPanel();
})();
