(() => {
  const box=document.querySelector('#staffels'), quantity=document.querySelector('#bestelAantal'), form=document.querySelector('#form');
  if(!box||!form||!quantity)return;
  box.innerHTML='<h3>Vergelijk aantallen</h3><p><strong>Prijsdemo · fictieve bedragen</strong><br>Geen offerte. Opties, gewicht en stapelbaarheid zijn nog niet doorgerekend.</p><label>Vervoer<select id="ritkeuze"><option value="8500">Levering met MAN · 8,50 m</option><option value="13600">Zelf afhalen met oplegger · 13,60 m</option></select></label><div id="varianten"></div><div role="status" id="ritinfo"></div>';
  const demo=document.createElement('details');
  demo.id='betaalproef';
  demo.innerHTML='<summary>Bekijk betaalkeuzes · demo</summary><p>Voorgestelde betaalwijzen voor nieuwe klanten. Er wordt geen betaling gestart of bestelling geplaatst.</p><fieldset><legend>Kies een voorbeeld</legend></fieldset><p role="status"></p>';
  box.append(demo);
  for(const name of ['Bancontact','Visa of Mastercard','SEPA-overschrijving','KBC-betaalknop','Belfius Pay Button']){
    const label=document.createElement('label'),choice=document.createElement('input');
    choice.type='radio';choice.name='demo-betaalkeuze';
    choice.onchange=()=>{demo.querySelector('[role=status]').textContent='Voorbeeld · '+name+' · '+demo.dataset.total+' incl. btw. De echte betaalopties verschijnen pas na controle van de offerte in Odoo.'};
    label.append(choice,' '+name);demo.querySelector('fieldset').append(label)
  }
  const sel=box.querySelector('select'),list=box.querySelector('#varianten'),info=box.querySelector('#ritinfo');
  const eur=v=>(v/100).toLocaleString('nl-BE',{style:'currency',currency:'EUR'});
  function update(){
    box.hidden=document.body.dataset.type!=='PBL';
    list.replaceChildren();info.textContent='';
    demo.hidden=true;demo.open=false;demo.querySelector('[role=status]').textContent='';
    demo.querySelectorAll('input').forEach(el=>el.checked=false);
    if(box.hidden)return;
    const n=quantity.valueAsNumber,L=form.elements.namedItem('length').valueAsNumber,W=form.elements.namedItem('width').valueAsNumber;
    if(!Number.isSafeInteger(n)||n<1||n>100000||![L,W].every(x=>Number.isInteger(x)&&x>=200)){info.textContent='Controleer aantal en maten.';return}
    const man=sel.value==='8500', places=Math.floor(+sel.value/L)*Math.floor(2450/W);
    if(!places){info.textContent='Deze maat vraagt een apart laadplan. Vraag een offerte.';return}
    const layers=18,capacity=places*layers, full=Math.ceil(n/capacity)*capacity;
    const options=new Set(n<100?[n,n*2,n*5]:[n,n*2,full]);
    const unit=q=>Math.round((q>=200?1050:q>=100?1100:q>=40?1150:1200)*L*W/960000);
    const total=q=>unit(q)*q+(man?15000*Math.ceil(q/capacity):0);
    for(const q of options){
      const rides=Math.ceil(q/capacity),fee=man?rides*15000:0;
      const button=document.createElement('button');button.type='button';button.dataset.n=q;
      button.setAttribute('aria-pressed',String(q===n));
      const tag=q===full&&n>=100?' · '+(rides===1?'Volle wagen':'Laatste rit vol'):(q===n?' · Uw aantal':'');
      button.innerHTML='<span><b>'+q+' stuks'+tag+'</b><br>'+eur(unit(q))+' per stuk</span><span><b>'+eur(total(q))+'</b><br>'+rides+' rit'+(rides===1?'':'ten')+' · '+eur(fee)+'</span>';
      button.onclick=()=>{quantity.value=q;quantity.dispatchEvent(new Event('input',{bubbles:true}));quantity.dispatchEvent(new Event('change',{bubbles:true}));list.firstElementChild?.focus({preventScroll:true})};
      list.append(button)
    }
    demo.hidden=false;demo.dataset.total=eur(Math.round(total(n)*1.21));
    info.innerHTML='<p>Voorbeeld voor '+L+' × '+W+' mm · '+places+' plaatsen per laag × 18 fictieve lagen = '+capacity+' per rit. '+(full>n?'Nog '+(full-n)+' stuks tot de laatste rit vol is.':'De laatste rit zit in dit voorbeeld vol.')+'</p><p>Inclusief '+(man?'voorbeeldvervoer van € 150 per rit':'€ 0 vervoer door ons. Eigen afhaalkosten niet inbegrepen')+', excl. btw. Zonder draaien. Laat laadhoogte, gewicht en voertuig controleren.</p><hr><strong>Voorbeeld incl. 21% btw · '+eur(Math.round(total(n)*1.21))+'</strong>';
  }
  for(const field of [quantity,form,sel])for(const event of ['change','input'])field.addEventListener(event,update);
  new MutationObserver(update).observe(document.body,{attributes:true,attributeFilter:['data-type']});update()
})();
