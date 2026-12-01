(function(){
  /* Roadmap (Gantt). Los colores salen de las variables CSS vía data-s, no hay duplicados aquí. */
  /* "now" se calcula a partir de la fecha actual, así el roadmap no se queda viejo */
  var today=new Date();
  var NOW=today.getFullYear()+today.getMonth()/12+(today.getDate()-1)/365;
  var START=2014,END=Math.max(2027,Math.floor(NOW)+1);
  var LAST_TICK=END-1;
  function pct(y){return ((y-START)/(END-START)*100).toFixed(3)+"%";}
  var rows=[
    {n:"Earlier",s:"Professor · Consultant",st:5,a:2014.0,b:2017.0},
    {n:"LnPhi",s:"Co-founder",st:5,a:2016.6,b:2020.8,note:"39 people · 17 clients",hl:1},
    {n:"Pubgenius",s:"Product & Project Manager",st:5,a:2021.25,b:2022.9,note:"9 → 22 engineers · 100K subs"},
    {n:"Hubtype",s:"Project Manager",st:5,a:2023.0,b:2024.4,note:"−12% escalations · 20+ projects"},
    {n:"Entrelampistas",s:"Co-founder · Product Lead",st:3,a:2025.0,b:NOW},
    {n:"Agent skills library",s:"In review",st:4,a:2025.5,b:NOW},
    {n:"Independent",s:"AI Product Consultant",st:3,a:2026.0,b:NOW},
    {n:"Sports data agent",s:"In review · pre-launch",st:4,a:2026.3,b:NOW},
    {n:"Next role",s:"Ready",st:2,a:NOW,b:END,dash:0},
    {n:"Ideas",s:"Inbox",st:1,a:NOW,b:END,dash:1}
  ];
  var g=document.getElementById("gantt");
  if(g){
    var h="",ticks="";
    for(var y=START;y<=LAST_TICK;y+=2){ticks+='<span class="tick" style="left:'+pct(y)+'"></span>';}
    h+='<div class="g-row axis"><div></div><div class="g-track">';
    for(var y2=START;y2<=LAST_TICK;y2+=2){h+='<span class="tick" style="left:'+pct(y2)+'"></span><span class="yr" style="left:'+pct(y2)+'">'+y2+'</span>';}
    h+='</div></div>';
    rows.forEach(function(r){
      var bar='<span class="g-bar'+(r.dash?' dash':'')+'" style="left:'+pct(r.a)+';width:calc('+pct(r.b)+' - '+pct(r.a)+')"></span>';
      var note="";
      if(r.note){
        note = r.b<2021 ? '<span class="g-note" style="left:calc('+pct(r.b)+' + 10px)">'+r.note+'</span>'
                        : '<span class="g-note" style="right:calc(100% - '+pct(r.a)+' + 10px)">'+r.note+'</span>';
      }
      h+='<div class="g-row'+(r.hl?' hl':'')+'" data-s="'+r.st+'"><div class="g-label"><b>'+r.n+'</b><span class="mono">'+r.s+'</span></div><div class="g-track">'+ticks+bar+note+'</div></div>';
    });
    g.innerHTML=h+'<div class="now" style="left:calc(200px + (100% - 200px) * '+((NOW-START)/(END-START)).toFixed(4)+')"><span>now</span></div>';
  }

  /* Año del pie y fin del roadmap */
  var yr=document.getElementById("year");if(yr)yr.textContent=today.getFullYear();
  var re=document.getElementById("road-end");if(re)re.textContent=END;

  /* Estado activo en la barra sticky */
  var links=document.querySelectorAll(".statebar a");
  if("IntersectionObserver" in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){
        if(e.isIntersecting){
          links.forEach(function(l){l.classList.toggle("active",l.dataset.target===e.target.id);});
        }
      });
    },{rootMargin:"-40% 0px -55% 0px"});
    document.querySelectorAll("section.state").forEach(function(s){io.observe(s);});
  }
})();
