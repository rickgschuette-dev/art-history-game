import sys,json,re
root=sys.argv[1]
H={
"EM-01":"After decades of civil war in the third century C.E., Emperor Diocletian divided rule among four co-emperors. This arrangement, called the Tetrarchy, needed to persuade people that power could be shared without falling apart.",
"EM-29":"The painting represents the Flight into Egypt, a story from the Gospel of Matthew. It has survived on the wall of the monastery church for more than a thousand years.",
"EM-05":"Painted icons such as this one were important images for Christian devotion, and they survive today as evidence of early Byzantine painting.",
"EM-06":"This page opens the Gospel of Matthew in the Lindisfarne Gospels, a book made in the early Middle Ages.",
"LM-06":"This painting comes from Sant Climent de Taüll, a church consecrated in 1123. Its maker is known only as the Master of Taüll.",
"LM-18":"The sculpture greets visitors at the entrance to Saint-Lazare Cathedral. An inscription names Gislebertus, but scholars disagree about whether that person was the sculptor.",
"LM-13":"The Lamentation is one scene in Giotto’s much larger cycle of religious paintings in the Scrovegni Chapel.",
"LM-21":"After the fire of 1194, builders reconstructed much of Chartres Cathedral. Its nave and choir became influential examples of Gothic architecture.",
"LM-26":"Eleanor of Aquitaine was queen of France and later queen of England. Her effigy belongs to the royal tomb ensemble at Fontevraud Abbey.",
"RE-15":"Donatello’s David is generally dated to the late 1430s or 1440s. It was displayed in the Medici palace courtyard by 1469.",
"RE-08":"Masaccio painted the Holy Trinity in the church of Santa Maria Novella in Florence around 1427.",
"RE-11":"The sitter is generally identified as Lisa Gherardini. Leonardo worked on the portrait in the early sixteenth century, and it is now in the Louvre.",
"RE-28":"Andrea Palladio designed the Villa Rotonda near Vicenza as a country residence. He published its plan in his Four Books of Architecture, helping his ideas reach later architects.",
"BA-03":"Gian Lorenzo Bernini carved David in 1623–1624 for Cardinal Scipione Borghese. Contemporary accounts say Bernini used his own features for David’s face.",
"BA-11":"Caravaggio painted this work for the Contarelli Chapel in Rome in 1599–1600.",
"BA-08":"Velázquez painted this kitchen scene early in his career, in Seville.",
"BA-17":"After the Great Fire of London destroyed the old St. Paul’s in 1666, Sir Christopher Wren designed a new cathedral. Construction began in 1675.",
"BA-30":"Poussin shows shepherds in Arcadia, an imagined land of peaceful country life. The balanced arrangement reflects his interest in the art of ancient Greece and Rome."}
p=root+'/content/cards.js'; s=open(p,encoding='utf-8').read()
assert '"history"' not in s
n=0
for cid,txt in H.items():
    pat=re.compile(r'(example"?\s*:\s*\{\s*"?id"?\s*:\s*["\']'+re.escape(cid)+r'["\']\s*,)')
    m=list(pat.finditer(s)); assert len(m)==1,(cid,len(m))
    s=s[:m[0].end()]+' "history": '+json.dumps(txt,ensure_ascii=False)+','+s[m[0].end():]; n+=1
s=s.replace("For 3 bonus points, click each part on the plan. You earn a point for each one you find on your first try.","Click each part on the plan.")
open(p,'w',encoding='utf-8').write(s); print('history added',n)
a=root+'/app.js'; t=open(a,encoding='utf-8').read()
R=[("q=v.recognize,","q=null,"),
("v.example.points.map(function(t){return '<p>'+esc(t)+'</p>'}).join('')+'</div>':'')","v.example.points.map(function(t){return '<p>'+esc(t)+'</p>'}).join('')+(v.example.history?'<p class=\"vhist\"><strong>From the story:</strong> '+esc(v.example.history)+'</p>':'')+'</div>':'')"),
("'All '+tot+' found. Vasario awards you '+r.points+' of '+tot+' points.'","'All '+tot+' found.'"),
("'That is the right place. No point for this one.'","'That is the right place.'"),
("'<span class=\"tail pts\">'+rc.points+' points</span>'","'<span class=\"tail go\">Read</span>'"),
("FOR '+bonusPts+' BONUS POINTS","ONE MORE THOUGHT (OPTIONAL)")]
for o,nw in R:
    c=t.count(o); assert c==1,(o,c); t=t.replace(o,nw)
open(a,'w',encoding='utf-8').write(t); print('app.js patched')
d=root+'/docs/DESIGN_RULES.md'; r=open(d,encoding='utf-8').read().rstrip('\n')
r+="\n\n## No points anywhere (Rick, 2026-12-03)\nCase Files is an interactive curriculum, not a game: no points, scores or bonus-point wording appear anywhere a student can see. Vocabulary cards no longer ask the student to identify the example work (the recognize question is no longer shown, and any recognize data is ignored). Instead the example is shown with its title, and a 'From the story:' line gives one or two sentences of the work's history, taken from that card's Story (field example.history). The deck list shows 'Read' for vocabulary rows. The locate-style vocabulary card (VOC-05) keeps its clicking but ends with 'All 3 found.' The capstone's optional box is headed 'ONE MORE THOUGHT (OPTIONAL)'. This supersedes the earlier vocabulary bonus-question rules in this file.\n"
open(d,'w',encoding='utf-8').write(r); print('rules updated')
