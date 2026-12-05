const quizzes = {
  power: {
    category: "TON SUPER-POUVOIR",
    questions: [
      {q:"Dans un nouveau groupe, que fais-tu naturellement ?",a:["Je lance la conversation","J'écoute et j'observe","Je propose une idée originale","J'aide chacun à trouver sa place"]},
      {q:"Un problème arrive au dernier moment. Tu…",a:["Trouves rapidement une solution","Gardes ton calme et analyses","Imagines une autre approche","Rassembles les personnes pour agir"]},
      {q:"Tes amis viennent te voir surtout pour…",a:["Ton énergie","Tes conseils réfléchis","Tes idées surprenantes","Ton écoute"]},
      {q:"Dans un projet, tu préfères…",a:["Donner l'élan de départ","Préparer un plan solide","Créer quelque chose de nouveau","Faire avancer l'équipe"]},
      {q:"Quelle phrase te correspond le mieux ?",a:["On peut y arriver !","Prenons le temps de comprendre","Et si on essayait autrement ?","Ensemble, ce sera plus simple"]}
    ],
    results:[
      ["L'énergie positive","Tu sais donner de l'élan et encourager les autres. Ta présence peut transformer une idée en action."],
      ["L'esprit observateur","Tu prends le temps de comprendre avant d'agir. Ton regard réfléchi aide à voir ce qui échappe aux autres."],
      ["La créativité","Tu aimes explorer des pistes originales. Tu apportes des idées fraîches et des façons différentes de voir les choses."],
      ["Le lien rassembleur","Tu fais attention aux personnes et à l'ambiance du groupe. Tu sais créer un esprit d'équipe."]
    ]
  },
  friend: {
    category:"TON STYLE D'AMITIÉ",
    questions:[
      {q:"Un ami a eu une journée difficile. Tu…",a:["Lui proposes une sortie amusante","L'écoutes sans le presser","Lui envoies un message encourageant","Cherches une solution avec lui"]},
      {q:"Dans une sortie entre amis, tu es souvent…",a:["Celui qui met l'ambiance","Celui à qui on se confie","Celui qui organise","Celui qui improvise"]},
      {q:"Le meilleur souvenir entre amis, c'est…",a:["Un fou rire inattendu","Une longue discussion","Un projet réussi ensemble","Une aventure improvisée"]},
      {q:"Le groupe hésite sur le programme. Tu…",a:["Proposes une activité drôle","Demandes l'avis de chacun","Fais un petit planning","Lances une idée spontanée"]},
      {q:"Une qualité importante en amitié ?",a:["La bonne humeur","La confiance","La fiabilité","La spontanéité"]}
    ],
    results:[
      ["Le rayon de soleil","Tu apportes de la bonne humeur et tu sais rendre les moments simples mémorables."],
      ["Le confident","Tu accordes de l'importance à l'écoute et à la confiance. Tes amis savent qu'ils peuvent parler avec toi."],
      ["Le pilier","Tu aimes être fiable et aider le groupe à avancer. On apprécie ton sens de l'organisation."],
      ["L'aventurier","Tu aimes les surprises et les expériences nouvelles. Avec toi, une journée ordinaire peut devenir une aventure."]
    ]
  },
  world: {
    category:"TON UNIVERS IMAGINAIRE",
    questions:[
      {q:"Tu trouves une porte secrète. Que fais-tu ?",a:["Je l'ouvre pour explorer","Je cherche des indices","J'imagine ce qu'il y a derrière","J'invite mes amis à venir"]},
      {q:"Tu peux choisir un compagnon de voyage.",a:["Un oiseau rapide","Un renard malin","Un petit robot inventif","Un chien fidèle"]},
      {q:"Sur une carte mystérieuse, tu repères…",a:["Une île inconnue","Une ancienne bibliothèque","Une cité dans les nuages","Un village chaleureux"]},
      {q:"Tu découvres un objet étrange. Tu…",a:["Le testes immédiatement","L'étudies attentivement","Cherches à le transformer","Le montres à ton équipe"]},
      {q:"Ta devise pour l'aventure serait…",a:["Osons découvrir","Chaque détail compte","Tout est à inventer","À plusieurs, c'est mieux"]}
    ],
    results:[
      ["L'explorateur","Tu es attiré par la découverte et les nouveaux horizons. La curiosité guide tes aventures."],
      ["Le chercheur","Tu aimes les mystères, les indices et les histoires cachées. Tu préfères comprendre avant de conclure."],
      ["L'inventeur","Tu imagines facilement d'autres possibilités. Dans ton univers, les idées deviennent des aventures."],
      ["Le compagnon","Tu apprécies les expériences partagées. Pour toi, les plus belles découvertes se vivent ensemble."]
    ]
  }
};

const panel=document.getElementById("quiz-panel"), resultPanel=document.getElementById("result-panel");
let current=null, index=0, totals=[0,0,0,0], lastResult="";
document.getElementById("year").textContent=new Date().getFullYear();

document.querySelectorAll("[data-quiz]").forEach(button=>{
  button.addEventListener("click",()=>startQuiz(button.dataset.quiz));
});
function startQuiz(key){
  current=quizzes[key];index=0;totals=[0,0,0,0];
  resultPanel.classList.add("hidden");panel.classList.remove("hidden");
  document.getElementById("quiz-category").textContent=current.category;
  showQuestion();panel.scrollIntoView({behavior:"smooth",block:"start"});
}
function showQuestion(){
  const item=current.questions[index];
  document.getElementById("progress-label").textContent=`QUESTION ${index+1} / ${current.questions.length}`;
  document.getElementById("progress-bar").style.width=`${(index+1)/current.questions.length*100}%`;
  document.getElementById("question-title").textContent=item.q;
  const answers=document.getElementById("answers");answers.innerHTML="";
  item.a.forEach((answer,i)=>{
    const button=document.createElement("button");button.className="answer-btn";button.type="button";button.textContent=answer;
    button.addEventListener("click",()=>choose(i));answers.appendChild(button);
  });
}
function choose(choice){
  totals[choice]++;
  index++;
  if(index<current.questions.length)showQuestion();else showResult();
}
function showResult(){
  panel.classList.add("hidden");
  const best=totals.indexOf(Math.max(...totals));
  lastResult=current.results[best][0];
  document.getElementById("result-title").textContent=lastResult;
  document.getElementById("result-description").textContent=current.results[best][1];
  resultPanel.classList.remove("hidden");resultPanel.scrollIntoView({behavior:"smooth",block:"center"});
}
document.getElementById("retry-btn").addEventListener("click",()=>{
  resultPanel.classList.add("hidden");document.getElementById("quizzes").scrollIntoView({behavior:"smooth"});
});
document.getElementById("share-btn").addEventListener("click",async()=>{
  const text=`Mon résultat sur FLYERS : ${lastResult} ✨ Découvre ton profil toi aussi !`;
  if(navigator.share){try{await navigator.share({title:"Mon résultat FLYERS",text});}catch(e){}}
  else if(navigator.clipboard){try{await navigator.clipboard.writeText(text);alert("Résultat copié ! Tu peux le partager à tes amis.");}catch(e){alert(text);}}
  else alert(text);
});
