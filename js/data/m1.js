/* Module 1 — Comprendre l'IA. Contenu complet : 5 leçons. */
(function(){
const A='var(--accent)',S='var(--accent-soft)',I='var(--ink)',I2='var(--ink2)',I3='var(--ink3)',L='var(--line2)',OK='var(--ok)',G='var(--gold)';
const T=(x,y,t,o='')=>`<text x="${x}" y="${y}" ${o} font-family="inherit">${t}</text>`;

const FIG={
nested:`<svg viewBox="0 0 520 340" role="img" aria-label="IA contient le ML, qui contient le deep learning, qui contient l'IA générative">
<circle cx="260" cy="175" r="160" fill="var(--surface2)" stroke="${L}"/>
<circle cx="260" cy="200" r="118" fill="${S}" stroke="${A}" stroke-opacity=".35"/>
<circle cx="260" cy="224" r="78" fill="${A}" fill-opacity=".22" stroke="${A}" stroke-opacity=".6"/>
<circle cx="260" cy="246" r="42" fill="${A}"/>
${T(260,45,'Intelligence artificielle','text-anchor="middle" font-size="17" font-weight="700" fill="'+I+'"')}
${T(260,107,'Machine learning','text-anchor="middle" font-size="16" font-weight="650" fill="'+A+'"')}
${T(260,170,'Deep learning','text-anchor="middle" font-size="15" font-weight="650" fill="'+I+'"')}
${T(260,243,'IA','text-anchor="middle" font-size="14" font-weight="750" fill="#fff"')}
${T(260,260,'générative','text-anchor="middle" font-size="12" font-weight="650" fill="#fff"')}
</svg>`,
loop:`<svg viewBox="0 0 520 330" role="img" aria-label="Boucle d'entraînement">
<defs><marker id="ar1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="${A}"/></marker></defs>
<g font-size="15" font-weight="650" text-anchor="middle">
<rect x="195" y="18" width="130" height="54" rx="14" fill="var(--surface2)" stroke="${L}"/>${T(260,51,'Données',`fill="${I}"`)}
<rect x="375" y="138" width="130" height="54" rx="14" fill="${A}"/>${T(440,171,'Modèle','fill="#fff"')}
<rect x="195" y="258" width="130" height="54" rx="14" fill="var(--surface2)" stroke="${L}"/>${T(260,291,'Prédiction',`fill="${I}"`)}
<rect x="15" y="138" width="130" height="54" rx="14" fill="var(--gold-soft)" stroke="${G}"/>${T(80,171,'Erreur',`fill="${I}"`)}
</g>
<g fill="none" stroke="${A}" stroke-width="2.2" marker-end="url(#ar1)">
<path d="M330 52 Q420 60 438 130"/><path d="M438 200 Q420 280 332 286"/><path d="M190 286 Q100 280 82 200"/><path d="M82 130 Q100 60 190 52"/>
</g>
${T(260,170,'On répète','text-anchor="middle" font-size="13" fill="'+I3+'"')}${T(260,188,'des milliers de fois','text-anchor="middle" font-size="13" fill="'+I3+'"')}
${T(120,92,'ajuster les paramètres','text-anchor="middle" font-size="12" fill="'+I2+'" font-style="italic"')}
</svg>`,
data:`<svg viewBox="0 0 520 330" role="img" aria-label="Un jeu de données et son découpage">
<g font-size="13">
<rect x="10" y="10" width="500" height="34" rx="9" fill="var(--surface2)"/>
${['Âge','Ancienneté','Appels support','Forfait'].map((h,i)=>T(28+i*104,32,h,`font-weight="700" fill="${I2}"`)).join('')}
<rect x="424" y="10" width="86" height="34" rx="9" fill="${A}"/>${T(436,32,'Résilie ?','font-weight="700" fill="#fff"')}
${[['34','2 ans','1','Basic','Non'],['51','6 mois','7','Pro','Oui'],['27','4 ans','0','Pro','Non'],['45','1 an','5','Basic','Oui']].map((r,j)=>r.map((c,i)=>T(28+i*104,74+j*30,c,`fill="${i==4?A:I}" ${i==4?'font-weight="700"':''}`)).join('')).join('')}
</g>
${T(14,194,'Caractéristiques (features)','font-size="12.5" font-weight="650" fill="'+I3+'"')}${T(424,194,'Étiquette','font-size="12.5" font-weight="650" fill="'+A+'"')}
<g font-size="13" font-weight="700">
<rect x="10" y="230" width="350" height="46" rx="10" fill="${A}"/>${T(185,258,'Entraînement · 70 %','text-anchor="middle" fill="#fff"')}
<rect x="364" y="230" width="72" height="46" rx="10" fill="var(--gold)"/>${T(400,258,'Valid.','text-anchor="middle" fill="#fff"')}
<rect x="440" y="230" width="70" height="46" rx="10" fill="${OK}"/>${T(475,258,'Test','text-anchor="middle" fill="#fff"')}
</g>
${T(185,302,'le modèle apprend','text-anchor="middle" font-size="12.5" fill="'+I3+'"')}${T(400,302,'on règle','text-anchor="middle" font-size="12.5" fill="'+I3+'"')}${T(475,302,'note finale','text-anchor="middle" font-size="12.5" fill="'+I3+'"')}
</svg>`,
tasks:`<svg viewBox="0 0 540 250" role="img" aria-label="Classification, régression, clustering">
${[0,1,2].map(k=>`<rect x="${k*182+4}" y="4" width="168" height="196" rx="14" fill="var(--surface2)"/>`).join('')}
<g>${[[30,60],[48,90],[70,52],[40,130],[64,112],[86,80]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6" fill="${A}"/>`).join('')}${[[110,150],[130,120],[150,160],[120,175],[142,90],[100,130]].map(([x,y])=>`<rect x="${x-6}" y="${y-6}" width="12" height="12" rx="2" fill="${G}"/>`).join('')}<path d="M40 185 L160 40" stroke="${I2}" stroke-width="2" stroke-dasharray="5 5"/></g>
<g>${[[206,170],[226,158],[246,150],[262,128],[282,120],[300,100],[318,92],[336,70]].map(([x,y],i)=>`<circle cx="${x}" cy="${y+(i%2?8:-6)}" r="6" fill="${A}"/>`).join('')}<path d="M198 178 L344 60" stroke="${OK}" stroke-width="3" stroke-linecap="round"/></g>
<g><circle cx="410" cy="70" r="32" fill="none" stroke="${A}" stroke-dasharray="4 4"/><circle cx="480" cy="80" r="28" fill="none" stroke="${G}" stroke-dasharray="4 4"/><circle cx="440" cy="150" r="30" fill="none" stroke="${OK}" stroke-dasharray="4 4"/>
${[[400,60],[418,78],[404,84],[420,58]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5.5" fill="${A}"/>`).join('')}${[[476,72],[490,88],[470,92]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5.5" fill="${G}"/>`).join('')}${[[432,144],[450,158],[440,140],[452,140]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5.5" fill="${OK}"/>`).join('')}</g>
<g font-size="14" font-weight="700" text-anchor="middle" fill="${I}">${T(88,232,'Classification')}${T(270,232,'Régression')}${T(452,232,'Clustering')}</g>
</svg>`,
tokens:`<svg viewBox="0 0 520 300" role="img" aria-label="Prédiction du mot suivant">
<g font-size="15" font-weight="650">${['Le',' chat',' dort',' sur',' le'].map((w,i)=>`<rect x="${10+i*80}" y="14" width="72" height="40" rx="10" fill="var(--surface2)" stroke="${L}"/>${T(46+i*80,40,w.trim(),`text-anchor="middle" fill="${I}"`)}`).join('')}
<rect x="410" y="14" width="100" height="40" rx="10" fill="${S}" stroke="${A}" stroke-dasharray="5 4"/>${T(460,40,'?','text-anchor="middle" fill="'+A+'" font-size="19"')}</g>
${[['canapé',42],['lit',27],['tapis',13],['toit',8],['clavier',5]].map(([w,p],i)=>T(18,104+i*40,w,`font-size="15" fill="${I}" font-weight="${i?500:700}"`)+`<rect x="110" y="${88+i*40}" width="340" height="22" rx="7" fill="var(--surface2)"/><rect x="110" y="${88+i*40}" width="${p*8}" height="22" rx="7" fill="${i?A:OK}" fill-opacity="${i?.45:1}"/>`+T(462,105+i*40,p+' %',`font-size="14" font-weight="700" fill="${I2}"`)).join('')}
</svg>`
};

window.MOD_CONTENT=window.MOD_CONTENT||{};
window.MOD_CONTENT.m1=[
{
 id:'m1l1', t:"Qu'est-ce que l'IA, vraiment ?", min:7, video:'m1-l1',
 goals:["Définir l'intelligence artificielle en une phrase","Distinguer IA, machine learning, deep learning et IA générative","Comprendre la différence entre programmer des règles et apprendre à partir d'exemples"],
 explain:{title:"Une machine qui fait des tâches « intelligentes »",
  body:`<p>L'<b>intelligence artificielle</b> regroupe les systèmes informatiques capables de réaliser des tâches qui demandent normalement de l'intelligence humaine : reconnaître un visage, comprendre une phrase, recommander un film, écrire un texte.</p>
<p>Il existe deux grandes façons d'y arriver. La première : <b>écrire des règles</b> à la main (« si le mail contient “gagnant”, alors c'est un spam »). La seconde : <b>laisser la machine apprendre ces règles toute seule</b> à partir de milliers d'exemples. C'est le <span class="em">machine learning</span> (apprentissage automatique).</p>
<p>Le <span class="em">deep learning</span> est une famille de machine learning qui utilise des <b>réseaux de neurones à plusieurs couches</b>, très forts pour les images, le son et le langage. Et l'<span class="em">IA générative</span> est une branche du deep learning qui <b>crée du contenu nouveau</b> : texte, images, code, musique.</p>`,
  analogy:"Pour apprendre à un enfant à reconnaître un chat, tu ne lui donnes pas une liste de règles (quatre pattes, des moustaches…). Tu lui montres des chats. C'est exactement l'idée du machine learning : apprendre par l'exemple plutôt que par des règles écrites.",
  key:"Toute l'IA moderne dont on parle (assistants, traduction, reconnaissance d'images) repose sur l'apprentissage à partir de données, pas sur des règles écrites à la main."},
 figure:{svg:FIG.nested,cap:"Chaque cercle est un sous-ensemble du précédent."},
 examples:[
  {h:"Le filtre anti-spam de ta messagerie",p:"Machine learning : il a appris à partir de millions de mails marqués « spam » ou « pas spam »."},
  {h:"Face ID sur ton iPhone",p:"Deep learning : un réseau de neurones reconnaît ton visage, même avec des lunettes ou une barbe."},
  {h:"Claude, ChatGPT, Gemini",p:"IA générative : ils écrivent des réponses nouvelles, mot après mot."},
  {h:"Le minuteur de ton four",p:"Pas d'IA : il suit une règle fixe programmée, il n'apprend rien."}],
 exercise:{type:'classify',prompt:"Range chaque système dans la bonne catégorie.",buckets:["Règles écrites à la main","Apprentissage à partir de données"],
  items:[["Calculatrice",0],["Filtre anti-spam moderne",1],["Feu tricolore minuté",0],["Reconnaissance faciale",1],["Recommandations Netflix",1],["Formule Excel de TVA",0]],
  why:"Les règles écrites donnent toujours le même résultat et n'évoluent pas. Les systèmes qui apprennent s'améliorent avec les données."},
 quiz:[
  {q:"Quelle relation est correcte ?",o:["Le machine learning contient l'IA","Le deep learning fait partie du machine learning, qui fait partie de l'IA","Le deep learning et le machine learning n'ont aucun lien","L'IA générative ne fait pas partie du deep learning"],a:1,why:"IA ⊃ machine learning ⊃ deep learning ⊃ IA générative. Chaque niveau est un cas particulier du précédent."},
  {q:"Qu'est-ce qui distingue le machine learning de la programmation classique ?",o:["Il est plus rapide","Il apprend lui-même les règles à partir d'exemples","Il n'a pas besoin d'ordinateur","Il ne fait jamais d'erreur"],a:1,why:"En programmation classique, l'humain écrit les règles. En machine learning, le système les déduit des données."},
  {q:"Un système qui compose un poème original relève de…",o:["La programmation par règles","L'IA générative","Une base de données","Un tableur"],a:1,why:"Créer du contenu nouveau est la définition même de l'IA générative."},
  {q:"Lequel de ces exemples n'utilise PAS d'apprentissage automatique ?",o:["La traduction automatique","La détection de fraude bancaire","Le minuteur d'un four","La reconnaissance vocale de Siri"],a:2,why:"Le minuteur exécute une règle fixe. Les trois autres ont appris à partir de grandes quantités de données."}],
 summary:["L'IA, ce sont des machines qui font des tâches demandant normalement de l'intelligence humaine.","Le machine learning apprend des règles à partir d'exemples au lieu de les recevoir écrites.","IA ⊃ machine learning ⊃ deep learning ⊃ IA générative."],
 cards:[["Qu'est-ce que le machine learning ?","Une branche de l'IA où la machine apprend des règles à partir d'exemples (données), au lieu qu'un humain les écrive."],["Deep learning ?","Machine learning utilisant des réseaux de neurones à plusieurs couches. Très performant sur images, son et langage."],["IA générative ?","Branche du deep learning qui crée du contenu nouveau : texte, images, code, audio."],["Ordre d'inclusion IA / ML / DL / GenAI ?","IA ⊃ ML ⊃ Deep learning ⊃ IA générative."]]
},
{
 id:'m1l2', t:"Comment une machine apprend", min:8, video:'m1-l2',
 goals:["Connaître les 4 ingrédients : données, modèle, entraînement, inférence","Distinguer apprentissage supervisé, non supervisé et par renforcement","Comprendre le rôle de l'erreur (la « fonction de perte »)"],
 explain:{title:"Essayer, mesurer l'erreur, corriger, recommencer",
  body:`<p>Un <b>modèle</b> est une fonction mathématique avec des milliers, voire des milliards de <b>paramètres</b> : des petits boutons de réglage. Au départ, ils sont réglés au hasard et le modèle répond n'importe quoi.</p>
<p>Pendant l'<span class="em">entraînement</span>, on lui montre un exemple, il fait une prédiction, puis on mesure <b>à quel point il s'est trompé</b> grâce à une <b>fonction de perte</b>. On ajuste légèrement les paramètres pour réduire cette erreur. Et on recommence, des milliers ou des millions de fois.</p>
<p>Une fois entraîné, on utilise le modèle sur des données nouvelles : c'est l'<span class="em">inférence</span>. Les paramètres ne bougent plus.</p>
<p>Trois grandes façons d'apprendre : <b>supervisé</b> (on donne la bonne réponse avec chaque exemple), <b>non supervisé</b> (pas de réponse : le modèle cherche des structures, des groupes) et <b>par renforcement</b> (un agent essaie des actions et reçoit des récompenses ou des pénalités).</p>`,
  analogy:"Apprendre à marquer au basket : tu tires, tu vois de combien tu as raté, tu corriges ton geste, tu retires. L'écart avec le panier, c'est la perte. La correction du geste, c'est l'ajustement des paramètres.",
  key:"Bonus important pour les certifs : les LLM apprennent en « auto-supervisé ». Ils cachent le mot suivant d'un texte et essaient de le deviner. Les étiquettes viennent du texte lui-même, sans annotation humaine."},
 figure:{svg:FIG.loop,cap:"La boucle d'entraînement : prédire, mesurer l'erreur, ajuster."},
 examples:[
  {h:"Supervisé · prix d'un appartement",p:"Chaque exemple contient la surface, le quartier… et le vrai prix de vente (l'étiquette). Le modèle apprend à prédire le prix."},
  {h:"Non supervisé · segmenter des clients",p:"Aucune catégorie donnée. L'algorithme découvre seul des groupes : « petits paniers fréquents », « gros achats rares »…"},
  {h:"Renforcement · AlphaGo",p:"Le programme a joué des millions de parties ; chaque victoire renforce les coups qui y ont mené."}],
 exercise:{type:'match',prompt:"Associe chaque notion à sa définition.",
  pairs:[["Supervisé","Des exemples avec la bonne réponse"],["Non supervisé","Trouver des groupes sans réponse donnée"],["Renforcement","Apprendre par essais et récompenses"],["Inférence","Utiliser le modèle sur une donnée nouvelle"]],
  why:"Retiens la question clé : est-ce que je donne la bonne réponse au modèle (supervisé), aucune réponse (non supervisé), ou une récompense après coup (renforcement) ?"},
 quiz:[
  {q:"Une banque possède 100 000 transactions marquées « fraude » ou « normale ». Quel type d'apprentissage utiliser ?",o:["Supervisé","Non supervisé","Par renforcement","Aucun"],a:0,why:"Les exemples sont étiquetés (fraude / normale) : c'est de l'apprentissage supervisé, ici une classification."},
  {q:"On veut regrouper des clients sans catégories définies à l'avance. C'est…",o:["De la régression","Du clustering, en non supervisé","Du renforcement","De l'inférence"],a:1,why:"Pas d'étiquettes, on cherche des groupes : clustering, la tâche phare du non supervisé."},
  {q:"Que se passe-t-il pendant l'inférence ?",o:["Le modèle modifie ses paramètres","Le modèle applique ce qu'il a appris à de nouvelles données","On collecte les données","On efface le modèle"],a:1,why:"L'inférence, c'est l'utilisation. L'apprentissage (modification des paramètres) a lieu pendant l'entraînement."},
  {q:"À quoi sert la fonction de perte ?",o:["À compresser le modèle","À mesurer l'écart entre la prédiction et la bonne réponse","À stocker les données","À accélérer l'inférence"],a:1,why:"Elle chiffre l'erreur. L'entraînement consiste à la faire baisser."}],
 summary:["Un modèle a des paramètres qu'on ajuste pendant l'entraînement pour réduire l'erreur.","Supervisé = avec les réponses ; non supervisé = sans ; renforcement = par récompenses.","L'inférence = utiliser le modèle entraîné sur de nouvelles données."],
 cards:[["Entraînement vs inférence ?","Entraînement : on ajuste les paramètres pour réduire l'erreur. Inférence : on utilise le modèle figé sur de nouvelles données."],["Fonction de perte ?","Mesure de l'écart entre la prédiction du modèle et la bonne réponse. L'entraînement cherche à la minimiser."],["Apprentissage supervisé ?","Apprendre à partir d'exemples étiquetés (avec la bonne réponse)."],["Apprentissage par renforcement ?","Un agent apprend par essais, en recevant des récompenses ou des pénalités."],["Auto-supervisé ?","Les étiquettes viennent des données elles-mêmes (ex. : deviner le mot suivant). C'est ainsi qu'on pré-entraîne les LLM."]]
},
{
 id:'m1l3', t:"Les données, carburant de l'IA", min:8, video:'m1-l3',
 goals:["Distinguer caractéristiques (features) et étiquette (label)","Savoir à quoi servent les jeux d'entraînement, de validation et de test","Reconnaître le surapprentissage et les biais dans les données"],
 explain:{title:"Un modèle ne vaut que ses données",
  body:`<p>Un jeu de données ressemble souvent à un tableau. Chaque <b>ligne</b> est un exemple, chaque <b>colonne</b> une <span class="em">caractéristique</span> (feature). La colonne qu'on veut prédire s'appelle l'<span class="em">étiquette</span> (label).</p>
<p>On sépare les données en trois parts. L'<b>entraînement</b> (environ 70 à 80 %) sert à apprendre. La <b>validation</b> sert à régler le modèle et à comparer des versions. Le <b>test</b>, jamais vu pendant l'apprentissage, donne la note finale honnête.</p>
<p>Le piège n°1 est le <span class="em">surapprentissage</span> (overfitting). Le modèle apprend par cœur ses exemples, y compris leur bruit : excellent à l'entraînement, mauvais sur des données nouvelles. L'inverse, le <b>sous-apprentissage</b>, c'est un modèle trop simple, mauvais partout.</p>
<p>Enfin, <b>« garbage in, garbage out »</b> : des données fausses, incomplètes ou déséquilibrées donnent un modèle faux. Si une population est sous-représentée dans les données, le modèle sera moins bon pour elle. C'est un <b>biais</b>.</p>`,
  analogy:"Un étudiant qui apprend par cœur les annales a 20/20 sur les annales… et rate l'examen dès que les questions changent. C'est le surapprentissage. Le jeu de test, c'est l'examen final avec des questions jamais vues.",
  key:"Données structurées = tableaux (ventes, capteurs). Données non structurées = texte, images, audio, vidéo : la grande majorité des données du monde, et le terrain de jeu du deep learning."},
 figure:{svg:FIG.data,cap:"Les colonnes décrivent l'exemple, l'étiquette est ce qu'on prédit. On garde toujours un test jamais vu."},
 examples:[
  {h:"Prédire la résiliation d'un abonnement",p:"Features : âge, ancienneté, appels au support, forfait. Étiquette : a résilié, oui ou non."},
  {h:"Un surapprentissage typique",p:"99 % de bonnes réponses sur l'entraînement, 62 % sur le test : le modèle a mémorisé au lieu de comprendre."},
  {h:"Un biais réel",p:"Des systèmes de reconnaissance faciale entraînés surtout sur des visages clairs se sont révélés moins précis sur les peaux foncées."}],
 exercise:{type:'classify',prompt:"On veut prédire si un client va résilier. Range chaque colonne.",buckets:["Caractéristique (feature)","Étiquette (ce qu'on prédit)"],
  items:[["Âge",0],["Ancienneté",0],["Nombre d'appels au support",0],["Type de forfait",0],["A résilié : oui / non",1]],
  why:"Il n'y a qu'une étiquette : ce qu'on cherche à prédire. Tout le reste, ce sont les indices qui aident à la prédire."},
 quiz:[
  {q:"Un modèle obtient 99 % à l'entraînement et 62 % au test. Que se passe-t-il ?",o:["Sous-apprentissage","Surapprentissage","Le modèle est parfait","Le test est trop facile"],a:1,why:"Grand écart entre entraînement et test : il a appris par cœur au lieu de généraliser."},
  {q:"À quoi sert le jeu de test ?",o:["À entraîner le modèle plus vite","À évaluer le modèle sur des données jamais vues","À choisir les étiquettes","À stocker les erreurs"],a:1,why:"Il mesure la performance réelle, celle qu'on aura sur de nouvelles données."},
  {q:"Lequel de ces jeux de données est NON structuré ?",o:["Un tableau de ventes mensuelles","Des relevés de température","Des enregistrements audio d'appels clients","Une liste de prix"],a:2,why:"L'audio, le texte libre, les images et la vidéo n'ont pas de format en lignes et colonnes : ce sont des données non structurées."},
  {q:"Un outil de tri de CV est entraîné sur un historique où 90 % des embauchés étaient des hommes. Le risque ?",o:["Aucun risque","Qu'il reproduise ce déséquilibre et défavorise les femmes","Qu'il soit trop lent","Qu'il oublie les données"],a:1,why:"Le modèle reproduit les régularités des données, y compris les discriminations passées. C'est un biais classique."}],
 summary:["Features = les indices ; étiquette = ce qu'on prédit.","Entraînement pour apprendre, validation pour régler, test jamais vu pour la note finale.","Surapprentissage = apprendre par cœur ; des données biaisées donnent un modèle biaisé."],
 cards:[["Feature vs étiquette ?","Feature : une caractéristique d'entrée (colonne). Étiquette (label) : la valeur qu'on veut prédire."],["Rôle du jeu de validation ?","Régler le modèle (hyperparamètres) et comparer des versions, sans toucher au jeu de test."],["Surapprentissage (overfitting) ?","Le modèle mémorise les données d'entraînement : très bon dessus, mauvais sur des données nouvelles."],["Sous-apprentissage ?","Modèle trop simple : mauvais à l'entraînement comme au test."],["Données non structurées ?","Texte, images, audio, vidéo : pas de format tableau."]]
},
{
 id:'m1l4', t:"Les grandes familles de tâches", min:8, video:'m1-l4',
 goals:["Reconnaître classification, régression et clustering","Connaître les grands domaines : vision, langage, parole, génération","Choisir le bon type de tâche face à un problème concret"],
 explain:{title:"Une catégorie, un nombre ou un groupe ?",
  body:`<p>Face à un problème, pose-toi une seule question : <b>quelle forme a la réponse ?</b></p>
<p><span class="em">Classification</span> : la réponse est une <b>catégorie</b>. Spam ou pas spam (binaire), chat, chien ou oiseau (multiclasse). <span class="em">Régression</span> : la réponse est un <b>nombre</b> : un prix, une température, un délai en minutes. <span class="em">Clustering</span> : pas de réponse connue, on <b>regroupe</b> les éléments qui se ressemblent.</p>
<p>Ces tâches se retrouvent dans de grands domaines. La <b>vision par ordinateur</b> : classer des images, détecter des objets et leur position, lire du texte scanné (OCR). Le <b>traitement du langage (NLP)</b> : analyse de sentiment, traduction, extraction d'entités (noms, dates), résumé. La <b>parole</b> : transcrire (speech-to-text) et synthétiser une voix (text-to-speech). Et l'<b>IA générative</b> : créer du texte, des images, du code.</p>
<p>D'autres classiques : la <b>détection d'anomalies</b> (fraude, panne), la <b>recommandation</b> (Netflix, Amazon) et la <b>prévision</b> de séries temporelles (ventes de la semaine prochaine).</p>`,
  analogy:"Un médecin fait les trois. Diagnostiquer une grippe ou non : classification. Estimer la fièvre de demain : régression. Repérer des groupes de patients aux symptômes proches : clustering.",
  key:"Les examens de certification adorent les questions « voici un besoin métier, quelle tâche ou quel service choisir ? ». Identifier la forme de la réponse règle la moitié des cas."},
 figure:{svg:FIG.tasks,cap:"Séparer des catégories, suivre une tendance numérique, découvrir des groupes."},
 examples:[
  {h:"Prévoir les ventes de demain",p:"Régression (et prévision de série temporelle) : la réponse est un nombre."},
  {h:"Bloquer une transaction suspecte",p:"Classification (fraude ou non), ou détection d'anomalies si on n'a pas d'exemples étiquetés."},
  {h:"Lire automatiquement des factures scannées",p:"Vision : OCR et extraction de champs (montant, date, fournisseur)."},
  {h:"Sous-titrer une réunion",p:"Parole : speech-to-text."}],
 exercise:{type:'classify',prompt:"Quelle tâche pour chaque besoin ?",buckets:["Classification","Régression","Clustering"],
  items:[["Ce mail est-il du spam ?",0],["Prix de vente d'une maison",1],["Segmenter les clients en groupes",2],["Température de demain",1],["Chat, chien ou oiseau ?",0],["Regrouper des articles similaires",2]],
  why:"Catégorie = classification. Nombre = régression. Groupes sans étiquette = clustering."},
 quiz:[
  {q:"Prédire la durée d'une livraison en minutes, c'est…",o:["De la classification","De la régression","Du clustering","De l'OCR"],a:1,why:"La réponse est un nombre continu : régression."},
  {q:"Repérer les voitures et les piétons sur une image, avec leur position, c'est…",o:["De la détection d'objets","De la traduction","De la régression linéaire","Du text-to-speech"],a:0,why:"La détection d'objets trouve quels objets sont présents et où (boîtes englobantes). C'est de la vision par ordinateur."},
  {q:"Savoir si des avis clients sont positifs ou négatifs, c'est…",o:["De l'analyse de sentiment (NLP)","Du clustering d'images","De la prévision","De la synthèse vocale"],a:0,why:"L'analyse de sentiment est une classification de texte, une tâche clé du NLP."},
  {q:"Transformer l'enregistrement d'une réunion en texte, c'est…",o:["Text-to-speech","Speech-to-text (transcription)","OCR","Recommandation"],a:1,why:"De la parole vers le texte : speech-to-text. L'inverse (texte vers voix) est le text-to-speech."}],
 summary:["Catégorie = classification · nombre = régression · groupes = clustering.","Grands domaines : vision, langage (NLP), parole, IA générative.","Aussi : détection d'anomalies, recommandation, prévision."],
 cards:[["Classification vs régression ?","Classification : prédire une catégorie. Régression : prédire un nombre continu."],["Clustering ?","Regrouper des éléments similaires sans étiquettes (non supervisé)."],["OCR ?","Reconnaissance optique de caractères : lire du texte dans une image ou un scan."],["Speech-to-text vs text-to-speech ?","STT : transcrire la voix en texte. TTS : synthétiser une voix à partir d'un texte."],["Détection d'objets ?","Identifier les objets d'une image et leur position (boîtes)."]]
},
{
 id:'m1l5', t:"L'IA générative et les modèles de fondation", min:9, video:'m1-l5',
 goals:["Expliquer ce qu'est un modèle de fondation et un LLM","Comprendre comment un LLM génère du texte, token par token","Connaître les limites (hallucinations) et les 4 façons d'adapter un modèle"],
 explain:{title:"Prédire la suite la plus probable",
  body:`<p>Un <span class="em">modèle de fondation</span> est un très grand modèle <b>pré-entraîné</b> sur d'énormes volumes de données variées (textes, images, code). Il n'est pas spécialisé : on peut l'adapter à des centaines de tâches. Un <span class="em">LLM</span> (grand modèle de langage) est un modèle de fondation dédié au texte.</p>
<p>Comment écrit-il ? Il découpe le texte en <b>tokens</b> (des morceaux de mots), puis calcule la probabilité de chaque token suivant possible, en choisit un, l'ajoute, et recommence. Une réponse, c'est des centaines de prédictions enchaînées. Le réglage de <b>température</b> contrôle la part de hasard : basse = réponses plus prévisibles, haute = plus variées.</p>
<p>Les modèles <b>multimodaux</b> comprennent aussi images, audio ou vidéo. Leurs limites : les <b>hallucinations</b> (une réponse plausible mais fausse, dite avec assurance), une <b>date de coupure</b> des connaissances et des biais hérités des données.</p>
<p>Pour adapter un modèle à ton besoin, du moins cher au plus cher : le <b>prompt engineering</b> (bien formuler la demande), le <b>RAG</b> (lui fournir tes documents au moment de la question), le <b>fine-tuning</b> (le ré-entraîner un peu sur tes exemples), et enfin <b>pré-entraîner</b> un modèle de zéro (réservé aux géants).</p>`,
  analogy:"C'est l'autocomplétion de ton téléphone, en des millions de fois plus puissant. Elle a lu une bibliothèque immense et devine la suite la plus probable. C'est aussi pour ça qu'elle peut se tromper avec aplomb : « probable » ne veut pas dire « vrai ».",
  key:"Un LLM ne « consulte » pas une base de faits. Il génère ce qui est statistiquement plausible. Pour des faits précis et à jour, on lui donne des sources (RAG) et on vérifie."},
 figure:{svg:FIG.tokens,cap:"À chaque étape, le modèle attribue une probabilité à chaque token possible."},
 examples:[
  {h:"Texte",p:"Claude, ChatGPT, Gemini, Mistral : rédiger, résumer, raisonner, coder."},
  {h:"Images et vidéo",p:"Génération d'images à partir d'une description, ou de vidéos à partir d'une image."},
  {h:"Une hallucination classique",p:"Demander les sources d'une affirmation et recevoir une référence d'article qui n'existe pas, au format parfait."}],
 exercise:{type:'order',prompt:"Classe ces façons d'adapter un modèle, de la moins coûteuse à la plus coûteuse.",
  items:["Prompt engineering","RAG (fournir des documents)","Fine-tuning","Pré-entraîner un modèle de zéro"],
  why:"On commence toujours par le prompt. Si le modèle manque d'informations, on passe au RAG. Si on veut changer son comportement ou son style en profondeur, on passe au fine-tuning. Le pré-entraînement coûte des millions."},
 quiz:[
  {q:"Qu'est-ce qu'un modèle de fondation ?",o:["Un petit modèle pour une seule tâche","Un grand modèle pré-entraîné sur des données vastes, adaptable à de nombreuses tâches","Une base de données de faits","Un logiciel de règles"],a:1,why:"Pré-entraîné à grande échelle, généraliste et adaptable : c'est la définition."},
  {q:"Comment un LLM produit-il sa réponse ?",o:["Il copie un texte stocké","Il prédit le token suivant, encore et encore","Il cherche sur Google","Il traduit une réponse écrite par un humain"],a:1,why:"Génération autorégressive : un token à la fois, chacun conditionné par les précédents."},
  {q:"Une « hallucination », c'est…",o:["Une panne du serveur","Une réponse fausse présentée avec assurance","Un refus de répondre","Une réponse trop longue"],a:1,why:"Le modèle produit un contenu plausible mais inexact. D'où l'importance de vérifier et de fournir des sources."},
  {q:"Une entreprise veut que son assistant réponde à partir de ses documents internes récents, sans ré-entraîner de modèle. Quelle approche ?",o:["Pré-entraînement","Fine-tuning","RAG","Baisser la température"],a:2,why:"Le RAG récupère les passages pertinents de tes documents et les fournit au modèle au moment de la question. Pas d'entraînement, et c'est facile à mettre à jour."},
  {q:"Tu veux des réponses plus créatives et variées. Que règles-tu ?",o:["Tu augmentes la température","Tu baisses la température","Tu supprimes le prompt","Tu réduis les tokens"],a:0,why:"Une température plus haute aplatit les probabilités : le modèle choisit plus souvent des tokens moins probables, donc plus variés."}],
 summary:["Un modèle de fondation est pré-entraîné à grande échelle et s'adapte à de nombreuses tâches.","Un LLM génère du texte en prédisant le token suivant ; la température règle la variété.","Il peut halluciner. Pour l'adapter : prompt, puis RAG, puis fine-tuning, puis pré-entraînement."],
 cards:[["Modèle de fondation ?","Grand modèle pré-entraîné sur des données vastes et variées, adaptable à de nombreuses tâches."],["Token ?","Morceau de texte (souvent un bout de mot) que le modèle lit et produit. Les coûts se comptent en tokens."],["Hallucination ?","Réponse plausible mais fausse, présentée avec assurance."],["Température ?","Réglage de la part de hasard dans la génération : basse = stable, haute = variée."],["Prompt, RAG ou fine-tuning ?","Prompt d'abord (gratuit). RAG pour donner des connaissances à jour. Fine-tuning pour changer le comportement ou le style."]]
}
];
})();
