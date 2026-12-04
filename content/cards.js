/* Art History Game: Middle School content.
   Five periods, 30 case slots each. A slot with playable:true is a finished card;
   every other slot is a placeholder until its card is built.
   Card IDs: EM, LM, RE, BA, MO + two digits. */
function placeholders(prefix){
  var a=[];
  for(var i=1;i<=30;i++){a.push({id:prefix+'-'+(i<10?'0':'')+i,title:'Title to come',playable:false})}
  return a;
}
var EM01={id:"EM-01",kind:"Sculpture",title:"Carved to Match",object:"The Four Tetrarchs",playable:true,
 crumb:"Early Medieval Period, circa 300 C.E. \u2013 900 C.E.",
 work:"The Four Tetrarchs",date:"circa 300 C.E.",location:"St. Mark’s Basilica, Venice",artist:"artist unknown",
 headline:"Look closely at the four figures",
 alt:"Four armed figures carved in purple-red stone stand in two embracing pairs at the corner of a building. They wear matching short tunics, cloaks and flat-topped caps, and each grips a sword with a bird-headed hilt.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/The-tetrarchs.jpg",
 imageNote:"",
 detail:{image:"public/images/artworks/The-tetrarchs-detail.jpg",alt:"Close view of two of the carved faces and their flat-topped caps. Each face has large, round, deeply cut eyes, and the stone surface is worn and pitted.",caption:"Detail: two of the faces, with large round eyes cut into hard purple-red stone",credit:{word:"Detail photo",url:"https://commons.wikimedia.org/wiki/File:Detail_of_the_Four_Tetrarchs,_ca._300;_Venice_(2).jpg",author:"Prof. Mortel",license:"CC BY 2.0",licenseUrl:"https://creativecommons.org/licenses/by/2.0/",changes:"Resized."}},
 size:"",
 intro:"These four figures are tetrarchs, co-rulers who shared power over the late Roman Empire around 300 C.E. They are carved from a rare purple-red stone so hard that fine detail is nearly impossible to cut. The sculptor gave all four the same simplified, blocky forms, so that no ruler stands out from the others.",
 context:[{term:"Porphyry",pron:"POR-fuh-ree",def:"A rare, extremely hard purple-red stone quarried in Egypt and prized for imperial use. Its hardness limits fine detail and favors simplified forms."},{term:"Tetrarch",pron:"TET-rark",def:"One of four co-rulers who shared power in the late Roman Empire, each governing a different region."},{term:"Incised",pron:"",def:"Cut into a surface with a sharp tool, leaving lines or shapes in the material."}],
 clues:[{id:"blocky",label:"Blocky forms",def:"Stiff, simplified bodies with oversized heads and broad shoulders, carved without naturalistic detail"},{id:"identical",label:"Identical figures",def:"All four tetrarchs carved at the same size, in the same pose, wearing the same clothing and armor"},{id:"incised",label:"Incised patterns",def:"Lines and geometric shapes cut into the surface of the clothing and armor"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.",{head:"Choose two.",body:"Write at least one sentence about the feature. Try to use a Word to Know."}],
 closing:"Do these four look like four different people, or like one shape repeated?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. Blocky forms, identical figures and incised patterns are features a detective can carry to the next case.",
 origin:{points:[{"label": "Constantinople", "sub": "today Istanbul, Türkiye", "lat": 41.0098, "lon": 28.9573}],map:"public/maps/EM-01.svg",text:"The four figures once stood in Constantinople (today Istanbul), where a missing piece of their base was found in the 1960s. Crusaders carried them to Venice in 1204."},
 sourceNums:[1],
 credit:{url:"https://commons.wikimedia.org/wiki/File:The-tetrarchs.jpg",author:"Wooofer",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/"}};
EM01.backward={
  course:"Foundations of Art History",
  unit:"Unit 1: Early Medieval (c. 300–900 C.E.)",
  setting:"The sculpture is installed on the outside corner of St. Mark’s Basilica in Venice. Its position makes the two embracing pairs wrap around the building corner, so viewers encounter the rulers as a solid, linked group.",
  material:"The purple-red stone is Egyptian porphyry, an exceptionally hard igneous rock associated with imperial power. Its resistance to carving favors bold planes, deep grooves, and simplified facial features instead of delicate undercut detail.",
  synthesis:{
    subhead:"Why Late Roman Sculptors Abandoned Realism",
    title:"Visual Solidarity in a Fractured Empire",
    text:["After decades of civil war in the third century C.E., Emperor Diocletian divided rule among four co-emperors: two senior Augusti and two junior Caesars. This arrangement, called the Tetrarchy, needed to persuade people across a vast and unstable empire that power could be shared without falling apart.","The sculptors deliberately moved away from classical naturalism. In rare imperial porphyry, the rulers have nearly identical blocky bodies, matching caps, and tightly embracing arms. Individual personality matters less than the message: the office of emperor is stable, unified, and larger than any one person."]
  }
};
var EM02={id:"EM-02",kind:"Mosaic",wide:true,title:"Floating in Gold",object:"Apse mosaic, San Vitale",playable:true,
 crumb:"Early Medieval Period, circa 300 C.E. \u2013 900 C.E.",
 work:"Christ with Angels, Saint Vitalis and Bishop Ecclesius (apse mosaic)",date:"circa 547 C.E.",location:"Basilica of San Vitale, Ravenna",artist:"artists unknown",
 headline:"Look closely at the figures",
 alt:"A curved wall covered in tiny glass tiles. Christ sits on a blue globe against a gold background, wearing dark purple and holding a book. Two angels stand beside him, and a saint and a bishop stand at the outer sides, all facing forward on a strip of green ground with flowers.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/San-Vitale-apse.jpg",
 imageNote:"",
 detail:{image:"public/images/artworks/San-Vitale-apse-detail.jpg",alt:"Close view of small cut pieces of stone in cream, green, black and red-orange, set in curving rows with thin gaps of mortar between them.",caption:"Detail: thousands of small cut pieces, called tesserae, set side by side to form the mosaic",credit:{word:"Detail photo",url:"https://commons.wikimedia.org/wiki/File:Ravenna,_San_Vitale_-_12536853624.jpg",author:"bradhostetler",license:"CC BY 2.0",licenseUrl:"https://creativecommons.org/licenses/by/2.0/",changes:"Resized."}},
 size:"",
 intro:"This mosaic covers the apse, the rounded wall at the end of the church, inside the Basilica of San Vitale in Ravenna. Thousands of tiny cut pieces of glass and stone form Christ seated among angels and saints. Every figure faces forward, holds a stiff pose, and floats against a glowing gold background with almost no shadow or solid ground.",
 context:[{term:"Tesserae",pron:"TESS-uh-ree",def:"The small, individually cut pieces of glass, stone or gold leaf that are set side by side to form a mosaic."},{term:"Hieratic",pron:"hy-uh-RAT-ik",def:"A formal, sacred style in which figures face the viewer directly, hold stiff poses, and are arranged by spiritual importance rather than naturalism."},{term:"Apse",pron:"",def:"A rounded recess at the end of a church, often covered by a half-dome and decorated with important images."}],
 clues:[{id:"gold",label:"Gold tesserae",def:"Thousands of tiny gold glass pieces set at slightly different angles, catching light to create a shimmering, otherworldly background"},{id:"hieratic",label:"Hieratic figures",def:"Every figure faces the viewer directly with wide, steady eyes and a stiff, upright pose, following a formal sacred style"},{id:"weightless",label:"Weightless arrangement",def:"The figures float against the gold background with almost no shadow, solid ground, or sense of physical weight"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.",{head:"Choose two.",body:"Write at least one sentence about the feature. Try to use a Word to Know."}],
 closing:"Does Christ seem to sit in a real place, or somewhere outside of time?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. Gold light, forward-facing figures and bodies that seem to float are features a detective can carry to the next case.",
 origin:{points:[{"label": "Ravenna", "sub": "Basilica of San Vitale", "lat": 44.4205, "lon": 12.1965}],map:"public/maps/EM-02.svg",text:"The mosaic was made for the apse of San Vitale in Ravenna, Italy, where it remains today."},
 sourceNums:[2,3],
 credit:{url:"https://commons.wikimedia.org/wiki/File:Apse_mosaic_-_Basilica_of_San_Vitale_(Ravenna).jpg",author:"Petar Milo\u0161evi\u0107",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/"}};
var EM03={id:"EM-03",kind:"Architecture",wide:true,title:"Old Stone, New Wall",object:"Arch of Constantine",playable:true,
 crumb:"Early Medieval Period, circa 300 C.E. \u2013 900 C.E.",
 work:"Arch of Constantine",date:"dedicated 315 C.E.",location:"Rome",artist:"artists unknown",
 headline:"Look closely at the carved figures",
 alt:"Part of a Roman stone arch. Two round carved panels sit at the top. Below them runs a long, narrow band of small standing figures gathered on both sides of a platform. Under the band, a round arched opening has a reclining figure carved in each upper corner.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Arch-of-Constantine.jpg",
 imageNote:"",
 detail:{image:"public/images/artworks/Arch-of-Constantine-frieze.jpg",alt:"A close view of the long narrow band of carved figures in the middle of the arch. Small figures stand in rows, all about the same size, with large heads and simple, blocky bodies. They face a central platform.",caption:"Detail: the frieze made for Constantine, with small matching figures carved in a stiff, blocky style",credit:{word:"Detail photo",url:"https://commons.wikimedia.org/wiki/File:Arch_of_Constantine_-_102.jpg",author:"bradhostetler",license:"CC BY 2.0",licenseUrl:"https://creativecommons.org/licenses/by/2.0/",changes:"Cropped from the main image."}},
 size:"",
 intro:"This arch was built for the emperor Constantine in 315 C.E. to celebrate a military victory in Rome. Many of its carvings are much older, taken from monuments of earlier emperors and reused here on the new structure. The reused panels show lifelike, naturalistic figures. The newer carvings made for Constantine show stiffer figures with large heads and simple shapes, carved in a very different style.",
 context:[{term:"Triumphal arch",pron:"",def:"A freestanding arch built to honor a ruler or celebrate a military victory, often decorated with carved scenes."},{term:"Spolia",pron:"SPOH-lee-uh",def:"Older carvings or building parts taken from earlier monuments and reused on a new one, often to link the new ruler to the prestige of the past."},{term:"Classical",pron:"",def:"Of or from ancient Greek or Roman art and culture, or imitating their forms."}],
 clues:[{id:"matching",label:"Matching figures",def:"A row of figures all the same size, in similar poses and clothing"},{id:"blocky",label:"Blocky bodies",def:"Stiff, boxy figures with large heads, carved in a different style"},{id:"two",label:"Two styles side by side",def:"Lifelike older panels placed next to stiffer newer ones"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.",{head:"Choose two.",body:"Write at least one sentence about the feature. Try to use a Word to Know."}],
 closing:"Why might builders reuse older carvings on a brand-new monument?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. Rows of matching figures, blocky bodies and two styles on one wall are features a detective can carry to the next case.",
 origin:{points:[{"label": "Rome", "sub": "beside the Colosseum", "lat": 41.8898, "lon": 12.4906}],map:"public/maps/EM-03.svg",text:"The arch was built in Rome in 315 C.E., beside the Colosseum, where it still stands."},
 sourceNums:[4,5],
 credit:{url:"https://commons.wikimedia.org/wiki/File:Arch_of_Constantine_-_102.jpg",author:"bradhostetler",license:"CC BY 2.0",licenseUrl:"https://creativecommons.org/licenses/by/2.0/"}};
var EM04={id:"EM-04",kind:"Architecture",wide:true,title:"Drawn From Evidence",object:"Old St. Peter's Basilica",playable:true,
 crumb:"Early Medieval Period, circa 300 C.E. \u2013 900 C.E.",
 work:"Old St. Peter\u2019s Basilica (reconstruction drawing)",date:"begun circa 330 C.E.",location:"Rome",artist:"architect unknown",
 headline:"Look closely at the front of the church",
 alt:"A bird\u2019s-eye line drawing of a very long church with a tall central hall and lower side parts. Small round-topped windows sit high on the tall walls. A walled courtyard with covered walkways lies in front of the doors, with a fountain in the middle. At the far end, a wide arm runs across the church, with a row of arched windows and a half-round wall beyond it. A tall bell tower stands at the right, and a wide flight of steps climbs to the entrance at the front. Round buildings stand at the far left.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Old-St-Peters-detail.jpg",
 imageNote:"A drawing of how scholars imagined the church. Old St. Peter\u2019s was torn down in the early 1500s.",
 detail:{image:"public/images/artworks/Old-St-Peters-atrium.jpg",alt:"A close view of an open courtyard surrounded by covered walkways resting on rows of columns. A small fountain stands in the middle. The front wall of the church rises behind it with tall arched windows.",caption:"Detail: the atrium, an open yard surrounded by covered walks, with a fountain in the middle",credit:{word:"Detail drawing",url:"https://commons.wikimedia.org/wiki/File:Monuments_of_the_early_church_(1901)_(14596792999).jpg",author:"Internet Archive Book Images, from Walter Lowrie, Monuments of the Early Church (1901)",license:"No known copyright restrictions",licenseUrl:"https://www.flickr.com/commons/usage/",changes:"Cropped from the main image."}},
 size:"",
 intro:"The original Saint Peter's Basilica in Rome was built around 330 C.E. and stood for more than a thousand years before it was torn down in the early 1500s. No photograph of it exists. This image is a scholar's reconstruction, drawn from old written descriptions, earlier drawings and the remains found beneath the new Saint Peter's that replaced it.",
 context:[{term:"Reconstruction",pron:"",def:"A drawing or model showing how a lost building probably looked, based on written descriptions, older images and remains found at the site."},{term:"Atrium",pron:"",def:"An open courtyard just in front of a church, usually surrounded by covered walks."},{term:"Transept",pron:"",def:"The arm that runs across the body of a church, so that the whole plan takes the shape of a cross."}],
 clues:[{id:"atrium",label:"Atrium",def:"A walled courtyard with covered walks just before the doors of the church"},{id:"transept",label:"Transept",def:"A wide arm crossing the body of the church near the far end, giving the whole plan a cross-shape"},{id:"steps",label:"Steps to the doors",def:"A wide flight of steps climbing from the street to the entrance"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.",{head:"Choose two.",body:"Write at least one sentence about the feature. Try to use a Word to Know."}],
 closing:"A reconstruction is an argument, not a photograph. Which part of this drawing would you most want to see evidence for?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. An open atrium, a transept arm and steps to the doors are features a detective can carry to the next case.",
 origin:{points:[{"label": "Rome", "sub": "Vatican Hill", "lat": 41.9022, "lon": 12.4539}],map:"public/maps/EM-04.svg",text:"Old Saint Peter’s stood on the Vatican Hill in Rome from about 330 C.E. until it was torn down in the 1500s to make way for the present church."},
 sourceNums:[6,7],
 credit:{word:"Drawing",url:"https://commons.wikimedia.org/wiki/File:Monuments_of_the_early_church_(1901)_(14596792999).jpg",author:"Internet Archive Book Images (from Walter Lowrie, Monuments of the Early Church, 1901)",license:"No known copyright restrictions",licenseUrl:"https://www.flickr.com/commons/usage/"}};
var EM07={id:"EM-07",kind:"Memorial marker",title:"Vines Carved in Stone",object:"Bewcastle Cross",playable:true,
 crumb:"Early Medieval Period, circa 300 C.E. \u2013 900 C.E.",
 work:"The Bewcastle Cross",date:"late 7th or early 8th century C.E.",location:"Bewcastle, Cumbria, England",artist:"artist unknown",
 headline:"Look closely at the carved panels",
 alt:"A tall, narrow stone pillar seen from below, standing beside a stone church tower under a blue sky. The top is broken off. The pillar is carved from top to bottom in separate boxes: curling vines with bunches of grapes and a bird, a round dial-like shape, a square of woven bands, more vines curling around grapes, and a large block of tangled knots near the bottom.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Bewcastle-Cross.jpg",
 imageNote:"This is one of the four sides of the shaft, photographed from below. The cross arms at the top are lost.",
 detail:{image:"public/images/artworks/Bewcastle-detail.jpg",alt:"Close view of the lower part of one side of the stone. A standing figure in a rounded niche holds a bird on one wrist. The reddish sandstone is worn smooth and spotted with pale lichen.",caption:"Detail: a different face of the cross, with a standing figure holding a bird in a rounded niche",credit:{word:"Detail photo",url:"https://commons.wikimedia.org/wiki/File:The_7th_C_Bewcastle_Cross_-_St._John_the_Evangelist_-_geograph.org.uk_-_1833425.jpg",author:"Mike Quinn",license:"CC BY-SA 2.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/2.0/"}},
 size:"",
 intro:"This stone cross shaft has stood in a churchyard at Bewcastle, in northern England, for about 1,300 years. Each of its four faces is carved with panels of vine scroll, interlace and figures, all in shallow relief. Only the shaft survives; the cross arms at the top are lost, so the carvings now run in tall stacked bands.",
 context:[{term:"Shaft",pron:"",def:"The tall, upright stone of a freestanding cross. On the Bewcastle Cross, only the shaft survives."},{term:"Vine scroll",pron:"",def:"A decorative pattern of spiraling vines, often with leaves, grapes, birds or animals woven into the curves."},{term:"Interlace",pron:"",def:"A pattern of bands that weave over and under one another in an unbroken line."}],
 clues:[{id:"knotwork",label:"Interlace knotwork",def:"Bands that weave over and under one another in a continuous pattern"},{id:"vines",label:"Vine scroll",def:"Spiraling vines with grapes, birds, and animals carved in shallow relief"},{id:"stacked",label:"Stacked panels",def:"Distinct carved panels arranged one above another, each with its own pattern or figure"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.",{head:"Choose two.",body:"Write at least one sentence about the feature. Try to use a Word to Know."}],
 closing:"What might vines and endless knots have said to people who visited this memorial?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. Knotwork, vines with creatures and stacked panels are features a detective can carry to the next case.",
 origin:{points:[{"label": "Bewcastle", "sub": "Cumbria, England", "lat": 55.0634, "lon": -2.683}],map:"public/maps/EM-07.svg",text:"The cross was carved for the churchyard at Bewcastle, in northern England, where it still stands."},
 sourceNums:[8,9],
 credit:{word:"Photo",url:"https://commons.wikimedia.org/wiki/File:Bewcastle_cross_south_perspective_view.jpg",author:"Doug Sim",license:"CC BY-SA 3.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/3.0/"}};
var EM08={id:"EM-08",kind:"Stained glass",title:"Pieces of a Face",object:"The Lorscher Kopf",playable:true,
 crumb:"Early Medieval Period, circa 300 C.E. \u2013 900 C.E.",
 work:"Head of a Bearded Saint (the \u201cLorscher Kopf\u201d)",date:"9th\u201311th century C.E. (scholars disagree)",location:"Hessisches Landesmuseum Darmstadt, Germany (found at Lorsch Abbey)",artist:"artist unknown",
 headline:"Look closely at the face",
 alt:"A round arrangement of glass pieces held in thin dark strips of lead. Light-blue shards form a ring behind the head. Inside it, orange-brown fragments make up part of a bearded face with large, round eyes. Black gaps show where pieces are missing.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Lorscher-Kopf.jpg",
 imageNote:"Broken pieces of glass, put back together in modern times. Dark gaps show where pieces are missing.",
 detail:{image:"public/images/artworks/Lorscher-Kopf-detail.jpg",alt:"A bearded man's face with huge round eyes, a long straight nose and a beard drawn in many fine lines. A rounded shape rises behind his head.",caption:"Detail: a modern reconstruction of the complete face, showing what the broken fragment originally looked like",credit:{word:"Detail image",url:"https://commons.wikimedia.org/wiki/File:GN-F2632a-Kg-35-28a.jpg",author:"Fotoabteilung-HLMD (Hessisches Landesmuseum Darmstadt)",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/",changes:"Resized."}},
 size:"",
 intro:"This fragment is one of the oldest known pieces of figural stained glass in Europe. Scholars disagree on its date, placing it somewhere between the 9th and 11th centuries. The artist built a face from shaped pieces of colored glass, held together by strips of lead called came, with finer details painted on in a dark glass paint. The glass broke apart centuries ago and was reassembled in modern times, leaving dark gaps where pieces are missing.",
 context:[{term:"Stained glass",pron:"",def:"Colored glass cut into shaped pieces and joined by strips of lead called came. Light passes through the glass, making the colors glow."},{term:"Grisaille",pron:"grih-ZY",def:"A dark paint applied to the surface of stained glass to add fine details such as facial features, hair and folds of clothing."},{term:"Figural",pron:"",def:"Containing recognizable human or animal figures, rather than only patterns or decoration."}],
 clues:[{id:"frontal",label:"Frontal gaze",def:"The face looks directly at the viewer with wide, steady eyes, following the same formal pose seen in mosaics and icons of this era"},{id:"lines",label:"Grisaille lines",def:"Thin, dark painted lines applied to the glass surface to define the hair, beard, eyebrows, and facial features"},{id:"lead",label:"Lead came",def:"Strips of lead that hold each shaped piece of glass in place, forming the structural skeleton of the panel"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.",{head:"Choose two.",body:"Write at least one sentence about the feature. Try to use a Word to Know."}],
 closing:"Why might an artist give a holy figure eyes this large and steady?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. A steady stare, hair drawn in lines and strips of lead are features a detective can carry to the next case.",
 origin:{points:[{"label": "Lorsch", "sub": "Lorsch Abbey, Germany", "lat": 49.6539, "lon": 8.5683}],map:"public/maps/EM-08.svg",text:"This fragment of glass was found at Lorsch Abbey, in western Germany, and was probably made for a window there. It is now in Darmstadt."},
 sourceNums:[10],
 credit:{word:"Photo",url:"https://commons.wikimedia.org/wiki/File:Lorscher_Kopf.JPG",author:"Fotoabteilung-HLMD (Hessisches Landesmuseum Darmstadt)",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/"}};
var EM10={id:"EM-10",kind:"Stone coffin",wide:true,title:"Ten Stories, Two Rows",object:"Sarcophagus of Junius Bassus",playable:true,
 crumb:"Early Medieval Period, circa 300 C.E. \u2013 900 C.E.",
 work:"Sarcophagus of Junius Bassus",date:"359 C.E.",location:"Museum of the Treasury of St. Peter\u2019s Basilica, Vatican City",artist:"artist unknown",
 headline:"Look closely at the two rows",
 alt:"The front of a long white marble coffin against a black background, carved in two rows of framed scenes. Slim columns with leafy tops divide each row into five boxes. In the top row, standing men in long robes gather around a seated young man in the middle, whose feet rest on a small figure. The bottom row has arched or pointed tops over a bare man and woman beside a tree, a rider on a donkey, and a bearded man between two lions. Broken pieces of the lid sit on top, and a red rope hangs in front.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Junius-Bassus.jpg",
 imageNote:"This is the front of the marble coffin. Broken pieces of the lid sit on top.",
 detail:{image:"public/images/artworks/Junius-Bassus-detail-top.jpg",alt:"Close view of the middle of the top row. A young man in a long robe sits on a seat between two bearded men, with a small reclining figure under his feet. Three more men in draped robes stand to the right. The white marble is carved so deeply that the figures stand out from the background.",caption:"Detail: part of the top row, where the figures are carved deeply enough to stand out from the stone",credit:{word:"Detail photo",url:"https://commons.wikimedia.org/wiki/File:Tesoro_di_san_pietro,_sarcofago_di_giunio_basso.JPG",author:"Sailko",license:"CC BY-SA 3.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/3.0/",changes:"Cropped."}},
 size:"",
 intro:"This marble coffin was carved in 359 C.E. for Junius Bassus, a Roman official who became a Christian shortly before he died. Its front is divided into ten boxes in two rows, each framed by columns and each showing a different scene from the Bible or from early Christian tradition. The figures are carved so deeply that they stand out from the stone.",
 context:[{term:"Sarcophagus",pron:"sar-KOF-uh-gus",def:"A stone coffin, usually decorated with carved scenes or patterns on its outer sides."},{term:"High relief",pron:"",def:"Sculpture carved so deeply that the figures stand far out from the background, almost like freestanding statues."},{term:"Register",pron:"",def:"A horizontal row or band of images, stacked above or below other rows."}],
 clues:[{id:"scenes",label:"Columned panels",def:"Ten separate scenes arranged in two rows of five, each framed by carved columns"},{id:"deep",label:"High relief figures",def:"Figures carved so deeply that they project from the background, appearing nearly three-dimensional"},{id:"robes",label:"Draped robes",def:"Figures dressed in long garments with deeply carved folds that suggest weight and movement"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.",{head:"Choose two.",body:"Write at least one sentence about the feature. Try to use a Word to Know."}],
 closing:"Why might a family carve stories, and not only a name, on a coffin?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. Scenes in boxes, deep carving and robes in folds are features a detective can carry to the next case.",
 origin:{points:[{"label": "Rome", "sub": "Vatican Hill", "lat": 41.9022, "lon": 12.4539}],map:"public/maps/EM-10.svg",text:"The coffin was carved in Rome in 359 C.E. It was found in 1597 beneath Old Saint Peter’s Basilica, where it had been buried."},
 sourceNums:[13,14,15],
 credit:{word:"Photo",url:"https://commons.wikimedia.org/wiki/File:Tesoro_di_san_pietro,_sarcofago_di_giunio_basso.JPG",author:"Sailko",license:"CC BY-SA 3.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/3.0/"}};
var EM11={id:"EM-11",kind:"Architecture",wide:true,title:"Plain Outside, Bright Inside",object:"Santa Sabina",playable:true,
 crumb:"Early Medieval Period, circa 300 C.E. \u2013 900 C.E.",
 work:"Santa Sabina",date:"422\u2013432 C.E.",location:"Aventine Hill, Rome, Italy",artist:"architect unknown",
 headline:"Look closely at the outside of the church",
 alt:"A long church built of reddish-brown brick, seen from a garden corner under a blue sky. A tall central wall has a row of arched windows filled with pale lattice near the top. A lower sloping roof runs along its side. At the right end, a round curved wall holds one large arched window. In front are a green lawn, a low wall with climbing roses and a palm tree.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Santa-Sabina.jpg",
 imageNote:"This is the right side of the church and its curved end, seen from a garden.",
 detail2:{image:"public/images/artworks/Santa-Sabina-nave.jpg",alt:"Looking down the long central space inside the church. Two rows of tall gray columns with leafy tops hold up rows of round arches. Tall arched windows line the walls high above. A flat, patterned ceiling stretches ahead toward a half-round end with a painted dome and a few windows. The floor is patterned gray and white marble.",caption:"Detail: rows of columns and arches line the long, bright nave inside the church",credit:{word:"Detail photo",url:"https://commons.wikimedia.org/wiki/File:Basilica_di_Santa_Sabina_Nave.jpg",author:"NateBergin",license:"CC BY 4.0",licenseUrl:"https://creativecommons.org/licenses/by/4.0/",changes:"Resized from the Commons file."}},
 detail3:{image:"public/images/artworks/Santa-Sabina-interior-arches.jpg",alt:"A close view of the round arches and carved column capitals inside Santa Sabina.",credit:{word:"Additional detail photo",url:"https://commons.wikimedia.org/wiki/File:Basilica_di_Santa_Sabina_Nave.jpg",author:"NateBergin",license:"CC BY 4.0",licenseUrl:"https://creativecommons.org/licenses/by/4.0/",changes:"Cropped from the interior photo."}},
 size:"",
 intro:"Santa Sabina, built between 422 and 432 C.E. on the Aventine Hill in Rome, is one of the best-preserved early Christian basilicas. Its basilica form \u2014 a rectangular plan borrowed from Roman civic buildings \u2014 has a tall central space flanked by lower side spaces, separated by rows of columns. Large arched windows set high in the upper walls flood the interior with light, while the plain brick outside has almost no windows at ground level.",
 context:[{term:"Basilica",pron:"",def:"A rectangular building with a tall central space flanked by lower side spaces, separated by columns. A Roman civic design adopted for early Christian churches."},{term:"Clerestory",pron:"KLEER-stor-ee",def:"The upper wall of a building, raised above a lower adjoining space and pierced with windows to let light pour down into the central space."},{term:"Nave",pron:"",def:"The long central space of a church, where the congregation gathers \u2014 like a ship. It is related to our English word navy."}],
 clues:[{id:"tall",label:"Basilica form",def:"A tall central space flanked by lower side spaces, following the rectangular plan of a Roman civic building"},{id:"windows",label:"Clerestory windows",def:"A band of windows set high in the upper walls, flooding the interior with natural light"},{id:"curved",label:"Rounded east end",def:"The far end of the building curves into a rounded, half-dome shape where the altar stands"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.",{head:"Choose two.",body:"Write at least one sentence about the feature. Try to use a Word to Know."}],
 closing:"Why might builders place windows high up, where light can pour down into the room?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. A tall middle with low sides, windows up high and a curved end are features a detective can carry to the next case.",
 origin:{points:[{"label": "Rome", "sub": "Aventine Hill", "lat": 41.8845, "lon": 12.4797}],map:"public/maps/EM-11.svg",text:"Santa Sabina was built between 422 and 432 C.E. on the Aventine Hill in Rome, where it still stands."},
 sourceNums:[16,17],
 credit:{word:"Photo",url:"https://commons.wikimedia.org/wiki/File:Rom,_Basilika_Santa_Sabina,_Au%C3%9Fenansicht.jpg",author:"Dnalor 01",license:"CC BY-SA 3.0 Austria",licenseUrl:"https://creativecommons.org/licenses/by-sa/3.0/at/"}};
var EM12={id:"EM-12",kind:"Architecture",wide:true,title:"A Dome That Floats",object:"Hagia Sophia",playable:true,
 crumb:"Early Medieval Period, circa 300 C.E. \u2013 900 C.E.",
 work:"Hagia Sophia",date:"532\u2013537 C.E. (dome rebuilt in 562 C.E.)",location:"Istanbul, T\u00fcrkiye",artist:"architects Anthemius of Tralles and Isidore of Miletus",
 headline:"Look closely at the building",
 alt:"A huge church seen across a crowded park under a blue sky. A wide gray dome sits in the middle, with a ring of small windows around its base. Smaller domes and curved walls step down on either side, and a large red arch with rows of windows faces the viewer. Scaffolding covers part of the left side. Four tall, thin towers with pointed tops stand at the left and right edges. Palm trees and crowds of people fill the foreground.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Hagia-Sophia.jpg",
 imageNote:"The thin towers, called minarets, were added after 1453, when the building became a mosque.",
 detail:{image:"public/images/artworks/Hagia-Sophia-section.jpg",alt:"A black-and-white drawing of the church sliced down the middle, so the inside shows. A big dome with a ring of small windows at its base rises over the center. Smaller domes and half-domes step down on both sides above rows of arches and columns. At the right, a porch and a statue of a rider on a horse stand beside the building.",caption:"Detail: a 1908 drawing that slices the church open to show the dome, pendentives and arches",credit:{word:"Detail image",url:"https://commons.wikimedia.org/wiki/File:Hagia-Sophia-Laengsschnitt.jpg",author:"Wilhelm L\u00fcbke and Max Semrau, Grundri\u00df der Kunstgeschichte (1908)",license:"Public domain",licenseUrl:"https://creativecommons.org/publicdomain/mark/1.0/"}},
 detail2:{image:"public/images/artworks/Hagia-Sophia-Interior-Julien-Maury.jpg",alt:"Inside Hagia Sophia, a decorated half-dome rises above arches and columns, with two large round calligraphic medallions hanging in front.",credit:{word:"Interior photo",url:"https://commons.wikimedia.org/wiki/File:Hagia_Sophia_(48985978757).jpg",author:"Julien Maury",license:"Public Domain Mark",licenseUrl:"https://creativecommons.org/publicdomain/mark/1.0/",changes:"Resized from the original."}},
 size:"",
 intro:"This church in Constantinople (now Istanbul) was built from 532 to 537 C.E. for the Byzantine emperor Justinian, by the architects Anthemius of Tralles and Isidore of Miletus. Its great innovation was a huge dome carried on pendentives, with a ring of windows around its base, so that the roof seems to float on light instead of resting on heavy walls.",
 context:[{term:"Dome",pron:"",def:"A rounded vault forming a roof, rising from a circular or square base."},{term:"Byzantine",pron:"",def:"Of or relating to the Eastern Roman Empire, whose capital was Constantinople. Byzantine art is known for gold backgrounds, formal poses and holy subjects such as Christ and the saints."},{term:"Pendentive",pron:"PEN-den-tiv",def:"A curved triangle of masonry that lets a round dome rest on a square space. Look for them in the cross-section drawing."}],
 clues:[{id:"dome",label:"Central dome",def:"The wide, rounded roof at the center, resting on very little solid wall"},{id:"windows",label:"Ring of windows",def:"A band of small windows circling the base of the dome"},{id:"domes",label:"Half-domes",def:"Smaller curved roofs stepping down beside the central dome"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.",{head:"Choose two.",body:"Write at least one sentence about the feature. Try to use a Word to Know."}],
 closing:"Why might a builder want a huge roof to look as if it floats?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. A dome, a ring of windows and half-domes are features a detective can carry to the next case.",
 origin:{points:[{"label": "Constantinople", "sub": "today Istanbul, Türkiye", "lat": 41.0086, "lon": 28.9802}],map:"public/maps/EM-12.svg",text:"Hagia Sophia was built from 532 to 537 C.E. in Constantinople, today Istanbul, where it still stands."},
 sourceNums:[18,19,20,173,192],
 credit:{word:"Photo",url:"https://commons.wikimedia.org/wiki/File:Istanbul_Hagia_Sophia_IMG_7406_1800.jpg",author:"Alexxx1979",license:"CC BY-SA 3.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/3.0/"}};
var EM13={id:"EM-13",kind:"Manuscript painting",wide:true,title:"Words Above, Story Below",object:"Vienna Genesis",playable:true,
 crumb:"Early Medieval Period, circa 300 C.E. \u2013 900 C.E.",
 work:"Vienna Genesis (a painted page from the story of Joseph, folio 15v)",date:"first half of the 6th century C.E.",location:"Austrian National Library, Vienna, Austria (made in the eastern Mediterranean)",artist:"artist unknown",
 headline:"Look closely at the painted page",
 alt:"A page of brownish purple parchment. Three lines of Greek writing run across the top. Below them, two bands of painted figures stand on thin ground lines. In the top band, an old man sits in a chair and holds a small child, a bending man and a woman in a yellow robe stand beside him, a boy in a white tunic stands alone, and a walking man stands beside a winged angel and a blue column. In the bottom band, men in tunics point and stride toward a brown mound, sheep graze, and a group of figures tumble and wrestle at the right near a small building.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Vienna-Genesis-Joseph.jpg",
 imageNote:"This is one page (folio 15v) of the book. The Greek writing above the picture was done in silver ink.",
 detail:{image:"public/images/artworks/Vienna-Genesis-Joseph-detail.jpg",alt:"An old man with gray hair and a beard sits in a yellow-backed chair. Another figure leans toward him, bringing two small children forward. A woman in a yellow robe stands at the right. The paint uses soft shading and thin outlines.",caption:"Detail: an old man seated in a chair receives two small children brought to him, painted in soft shading and thin outlines",credit:{word:"Detail image",url:"https://commons.wikimedia.org/wiki/File:Miniatuur_van_Jozef_en_zijn_broers.jpg",author:"Emmelinebq",license:"CC0 1.0 (public domain dedication)",licenseUrl:"https://creativecommons.org/publicdomain/zero/1.0/",changes:"Cropped from the main image."}},
 detail2:{image:"public/images/artworks/Vienna-Genesis-Joseph-building-detail.png",alt:"A close view of a small building and figures in the lower part of the Vienna Genesis page.",credit:{word:"Additional detail image",url:"https://commons.wikimedia.org/wiki/File:Miniatuur_van_Jozef_en_zijn_broers.jpg",author:"Emmelinebq",license:"CC0 1.0 (public domain dedication)",licenseUrl:"https://creativecommons.org/publicdomain/zero/1.0/",changes:"Cropped from the main image."}},
 size:"",
 intro:"This painted page is from a book made in the first half of the 6th century C.E., somewhere in the eastern Mediterranean. The painter scraped and dyed the animal skin a rich purple before writing on it in silver Greek letters. Below the writing, figures from the story of Joseph move through two horizontal bands, and the same person appears more than once to show different moments in the story. The book now sits in the Austrian National Library in Vienna.",
 context:[{term:"Parchment",pron:"",def:"Animal skin \u2014 sheep, goat or calf \u2014 scraped, stretched and dried for use as a writing surface. This book's parchment was dyed purple, a rare and costly treatment."},{term:"Continuous narrative",pron:"",def:"A storytelling technique in which the same figure appears more than once in a single picture, shown at different moments in the story."},{term:"Manuscript",pron:"",def:"A book or document written and decorated by hand, before the invention of printing."}],
 clues:[{id:"registers",label:"Narrative registers",def:"Horizontal bands, each showing a different episode of the story"},{id:"continuous",label:"Continuous narrative",def:"The same character appearing at different moments without separate frames"},{id:"script",label:"Silver script on purple",def:"Greek text in silver ink on purple-dyed parchment, a luxury combination"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.",{head:"Choose two.",body:"Write at least one sentence about the feature. Try to use a Word to Know."}],
 closing:"Why might a painter show the same person more than once on a single page?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. Rows of figures, one person shown twice and words above the picture are features a detective can carry to the next case.",
 origin:{points:[{"label": "Eastern Mediterranean", "sub": "exact place unknown", "lat": 35.6, "lon": 33.6}],region:true,map:"public/maps/EM-13.svg",text:"The book was made somewhere in the eastern Mediterranean in the first half of the 6th century; the exact place is unknown. It is now in Vienna, Austria."},
 sourceNums:[21,22,23],
 credit:{word:"Image",url:"https://commons.wikimedia.org/wiki/File:Miniatuur_van_Jozef_en_zijn_broers.jpg",author:"Emmelinebq",license:"CC0 1.0 (public domain dedication)",licenseUrl:"https://creativecommons.org/publicdomain/zero/1.0/"}};
var EM09={id:"EM-09",kind:"Wall painting",wide:true,title:"Facing Forward",object:"Niche from the Monastery of Apa Apollo at Bawit",playable:true,
 crumb:"Early Medieval Period, circa 300 C.E. – 900 C.E.",
 work:"Niche from the Monastery of Apa Apollo at Bawit (Christ, Mary and the Christ child, and apostles)",date:"6th–7th century C.E.",location:"Coptic Museum, Cairo, Egypt",artist:"artist unknown",
 headline:"Look closely at the figures",
 alt:"A half-dome wall painting in a museum. Christ sits inside a large oval of light, holding a book, with angels and winged creatures around him. Below, Mary and the Christ child sit on a throne in the center of a row of standing apostles, each with a nimbus.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Bawit-niche.jpg",
 imageNote:"Painted on a monastery wall in Egypt and now shown in a museum.",
 detail:{image:"public/images/artworks/Bawit-apostles-detail.jpg",alt:"Mary and the Christ child sit on a throne at the left, beside a row of standing men with nimbuses who hold books. Each figure faces forward and is drawn with dark outlines.",caption:"Detail: Mary and the Christ child beside a row of apostles, each facing forward and drawn with dark outlines",credit:{word:"Detail photo",url:"https://commons.wikimedia.org/wiki/File:Mural_from_Apa_Apollo_in_Bawit_-_Detail.jpg",author:"Votpuske",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/",changes:"Cropped."}},
 size:"",
 intro:"This painted niche comes from the Monastery of Apa Apollo at Bawit in Egypt and dates to the 6th or 7th century C.E. Above, Christ sits enthroned inside a glowing oval, surrounded by angels and winged creatures. Below, Mary and the Christ child sit among standing apostles who stare straight out at the viewer. Every figure is drawn with bold, dark outlines.",
 context:[{term:"Niche",pron:"NEESH",def:"A hollow, arched space set into a wall or building, designed to hold a statue."},{term:"Frontal",pron:"",def:"Describing a figure shown facing directly toward the viewer, with the head, shoulders and body aligned straight ahead."},{term:"Nimbus",pron:"",def:"A round disk of gold or yellow light placed behind the head of a figure, to signify holiness. A square nimbus often signifies the holy person is still living at the time the work was created."}],
 clues:[{id:"matching",label:"Matching figures",def:"A row of apostles of similar size, standing in nearly identical poses and holding books"},{id:"frontal",label:"Frontal poses",def:"Each figure faces directly toward the viewer with a steady, wide-eyed gaze"},{id:"outlines",label:"Bold outlines",def:"Strong, dark lines defining each figure and separating areas of color"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.",{head:"Choose two.",body:"Write at least one sentence about the feature. Try to use a Word to Know."}],
 closing:"Do the apostles look like portraits of different people, or like one figure painted many times?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. Matching figures, steady stares and dark outlines are features a detective can carry to the next case.",
 origin:{points:[{"label": "Bawit", "sub": "Monastery of Apa Apollo, Egypt", "lat": 27.433, "lon": 30.79}],map:"public/maps/EM-09.svg",text:"The niche was painted for the Monastery of Apa Apollo at Bawit, in Egypt’s Nile Valley. It is now in the Coptic Museum in Cairo."},
 sourceNums:[11,12],
 credit:{word:"Photo",url:"https://commons.wikimedia.org/wiki/File:Mural_from_Apa_Apollo_in_Bawit_-_Detail.jpg",author:"Votpuske",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/"}};
window.DECKS=[
{id:"early-medieval",intro:"public/intro/early-medieval.html",title:"Early Medieval",span:"circa 300 C.E. \u2013 900 C.E.",cards:placeholders('EM')},
{id:"late-medieval",intro:"public/intro/late-medieval.html",title:"Late Medieval",span:"circa 900 C.E. \u2013 1400 C.E.",cards:placeholders('LM')},
{id:"renaissance",intro:"public/intro/renaissance.html",title:"Renaissance",span:"",cards:placeholders('RE')},
{id:"baroque",intro:"public/intro/baroque.html",title:"Baroque",span:"",cards:placeholders('BA')},
{id:"neoclassical-romantic",intro:"public/intro/neoclassical-romantic.html",title:"Neoclassical/Romantic",span:"circa 1750 C.E. \u2013 1870 C.E.",cards:placeholders('NR')},
{id:"modern",title:"Modern",span:"circa 1870 C.E. \u2013 1970 C.E.",cards:placeholders('MO')}
];
var BA01={id:'BA-01',kind:'Oil painting',title:'A Quiet Moment in a Dutch Kitchen',object:'The Milkmaid',playable:true,
 crumb:'Baroque Period, circa 1600 C.E. – 1750 C.E.',work:'The Milkmaid',date:'about 1660 C.E.',location:'Rijksmuseum, Amsterdam',artist:'Johannes Vermeer',headline:'Look closely at the painting',
 alt:'A woman in a yellow bodice and blue apron pours milk from a jug into a bowl. Bread and vessels sit on a table beside her, and light enters through a window at the left.',image:'public/images/artworks/Vermeer-Milkmaid.jpg',
 detail:{image:'public/images/artworks/Vermeer-Milkmaid-Detail1.jpg',alt:'A close view of the stream of milk, bread, basket and vessels. Fine cracks cross the painted surface.',caption:'Technique detail: bread, vessels and the fine stream of milk.',credit:{word:'Detail photo',url:'https://commons.wikimedia.org/wiki/File:Johannes_Vermeer_-_The_Milkmaid_(detail)_-_WGA24629.jpg',author:'Johannes Vermeer, via Web Gallery of Art',license:'public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/'}},
 detail2:{image:'public/images/artworks/Vermeer-Milkmaid-Detail2.jpg',alt:'A close view of the hanging bread bin and bucket beside the window.',caption:'Technique detail: the bread bin and bucket.',credit:{word:'Detail photo',url:'https://commons.wikimedia.org/wiki/File:Vermeer_La_Laitere_detail_huche_et_seau.JPG',author:'Johannes Vermeer',license:'public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/'}},
 size:'Height: 45.5 cm / 17.9 in. Width: 41 cm / 16.1 in.',intro:'Around 1660, Johannes Vermeer painted a working woman pouring milk in a bright room.',
 context:[{term:'Genre painting',def:'A picture of ordinary people and activities from everyday life.'},{term:'Still life',def:'An arrangement of objects such as food, vessels, or flowers in a work of art.'},{term:'Craquelure',pron:'krak-uh-LOOR',def:'A network of fine cracks in a painting’s surface that can develop as its layers age.'}],
 clues:[{id:"milk",label:"The stream of milk",def:"The thin white stream falling from the jug into the bowl at the center."},{id:"bread",label:"Bread on the table",def:"The loaves and broken crusts in and beside the basket, part of the table’s still life."},{id:"window",label:"Light from the window",def:"The window at the upper left, where daylight enters and falls across the woman and wall."}],
 zones:{milk:[{x0:31,y0:56,x1:37,y1:64}],bread:[{x0:10,y0:64,x1:51,y1:75}],window:[{x0:0,y0:0,x1:10,y1:39}]},
 backward:{scale:{measurement:'Height: 45.5 cm / 17.9 in. Width: 41 cm / 16.1 in.',setting:'The painting is in the Rijksmuseum in Amsterdam.'},material:{text:'Vermeer painted the scene in oil on canvas.'},detailCaption:'Technique detail: bread, vessels and the fine stream of milk.',detail2Caption:'Technique detail: the bread bin and bucket.',synthesis:{subhead:'A quiet moment',title:'Everyday Life, Carefully Seen',text:['Around 1660, Johannes Vermeer painted a working woman pouring milk in a bright room. He made an ordinary task the center of the picture, inviting us to notice the thin stream, the rough bread, and the light falling across the room.','Look closely at the detail images. The fine network of cracks is called craquelure. These cracks are part of the painting’s surface and can develop as paint layers age; they are not a pattern Vermeer painted on the bread.']}},
 imageNote:"A kitchen maid stands at a table by a window, carefully pouring milk from a jug into a bowl.",
 closing:"Think back to the holy figures in earlier decks. Why might Vermeer give a whole painting to a kitchen maid pouring milk?",
 origin:{points:[{"label": "Delft", "sub": "Dutch Republic", "lat": 52.0116, "lon": 4.3571}],map:"public/maps/BA-01.svg",text:"Vermeer painted The Milkmaid in his home city of Delft, in the Dutch Republic. It is now in Amsterdam."},
 sourceNums:[257,258],credit:{word:'Photo',url:'https://commons.wikimedia.org/wiki/File:Vermeer_The_Milkmaid_1660_ca.jpg',author:'Johannes Vermeer',license:'public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/',changes:'Resized to 1600 pixels high.'}};
window.DECKS[3].span='circa 1600 C.E. – 1750 C.E.';
window.DECKS[3].cards[0]=BA01;
var BA02={id:'BA-02',kind:'Oil painting',title:'A Portrait Full of Confidence',object:'The Laughing Cavalier',playable:true,
 crumb:'Baroque Period, circa 1600 C.E. – 1750 C.E.',work:'The Laughing Cavalier',date:'1624 C.E.',location:'The Wallace Collection, London',artist:'Frans Hals',headline:'Look closely at the portrait',
 alt:'A man in a broad black hat, white lace collar and richly embroidered clothes looks outward with one arm bent at his hip.',image:'public/images/artworks/Hals-Laughing-Cavalier.jpg',
 detail:{image:'public/images/artworks/Hals-Laughing-Cavalier-Detail1.jpg',alt:'Close view of a black sleeve covered in colorful embroidered shapes.',caption:'Technique detail: the painted embroidery and lace.',credit:{word:'Detail photo',url:'https://commons.wikimedia.org/wiki/File:Der_lachende_Kavalier_(Frans_Hals)-WUS03390.jpg',author:'Wuselig',license:'CC0 1.0',licenseUrl:'https://creativecommons.org/publicdomain/zero/1.0/'}},
 detail2:{image:'public/images/artworks/Hals-Laughing-Cavalier-Detail2.jpg',alt:'Close view of the sitter’s face, hat and white lace collar.',caption:'Technique detail: the sitter’s expression and lace collar.',credit:{word:'Detail photo',url:'https://commons.wikimedia.org/wiki/File:Frans_hals,_il_cavaliere_sorridente,_02.JPG',author:'Sailko',license:'CC BY-SA 3.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/'}},
 size:'Height: 83 cm / 32.7 in. Width: 67.3 cm / 26.5 in.',intro:'Frans Hals painted this portrait in 1624.',
 context:[{term:'Portrait',def:'A work of art representing a particular person.'},{term:'Sitter',def:'The person represented in a portrait.'},{term:'Brushwork',def:'The visible marks and textures made by an artist’s brush.'}],
 clues:[{id:"expression",label:"The sitter’s expression",def:"The eyes, the curled mustache and the corners of the mouth, which seem almost to smile."},{id:"sleeve",label:"The embroidered sleeve",def:"The sleeve at the right, covered in colorful stitched patterns painted with quick, visible brushwork."},{id:"collar",label:"The white lace collar",def:"The broad lace collar spreading around the neck, bright white against the dark clothing."}],
 zones:{expression:[{x0:32,y0:19,x1:61,y1:42}],sleeve:[{x0:61,y0:51,x1:94,y1:91}],collar:[{x0:21,y0:36,x1:78,y1:59}]},
 backward:{scale:{measurement:'Height: 83 cm / 32.7 in. Width: 67.3 cm / 26.5 in.',setting:'The portrait is in the Wallace Collection in London.'},material:{text:'Hals painted the portrait in oil on canvas.'},detailCaption:'Technique detail: the painted embroidery and lace.',detail2Caption:'Technique detail: the sitter’s expression and lace collar.',synthesis:{subhead:'A lively likeness',title:'Who Was the Laughing Cavalier?',text:['Frans Hals painted this portrait in 1624. An inscription tells us that the sitter was 26, but his name is unknown. The familiar title came later: despite it, the man is not actually laughing.','His tilted head, direct gaze and hand set at his hip give the portrait a lively, confident presence. Look closely at the sleeve and collar: Hals used varied brushwork to suggest intricate embroidery, delicate lace and the sheen of fabric. His clothing tells us that the sitter wanted to be seen in splendid dress.']}},
 imageNote:"A well-dressed young man in a wide black hat poses with one hand on his hip and looks straight out at us.",
 closing:"Review the calm, still faces of Renaissance portraits such as the Mona Lisa. What makes this sitter seem livelier and more confident?",
 closingRefs:[{link:"Mona Lisa",id:"RE-11"}],
 origin:{points:[{"label": "Haarlem", "sub": "Dutch Republic", "lat": 52.3874, "lon": 4.6462}],map:"public/maps/BA-02.svg",text:"Frans Hals painted this portrait in Haarlem, in the Dutch Republic, where he worked all his life. It is now in London."},
 sourceNums:[259],credit:{word:'Photo',url:'https://commons.wikimedia.org/wiki/File:Cavalier_soldier_Hals-1624x.jpg',author:'Frans Hals',license:'public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/',changes:'Resized to 1600 pixels high.'}};
window.DECKS[3].cards[1]=BA02;
var BA03={id:'BA-03',kind:'Marble sculpture',title:'A Figure Caught in Action',object:'David',playable:true,
 crumb:'Baroque Period, circa 1600 C.E. – 1750 C.E.',work:'David',date:'1623–1624 C.E.',location:'Galleria Borghese, Rome',artist:'Gian Lorenzo Bernini',headline:'Look closely at the sculpture',
 alt:'A marble David twists his body as he prepares to use his sling. Armor lies at his feet.',image:'public/images/artworks/Bernini-David-BA00.jpg',
 detail:{image:'public/images/artworks/Bernini-David-BA01.jpg',alt:'Close view of David’s concentrated face.',caption:'Technique detail: David’s concentrated expression.',credit:{word:'Detail photo',url:'https://commons.wikimedia.org/wiki/File:Museo_borghese,_sala_del_sole,_g.l._bernini,_david,_1623-24,_18_autoritratto.JPG',author:'Sailko',license:'CC BY 3.0',licenseUrl:'https://creativecommons.org/licenses/by/3.0/'}},
 detail2:{image:'public/images/artworks/Bernini-David-BA02.jpg',alt:'Close view of David’s leg and the armor at his feet.',caption:'Technique detail: the carved armor and David’s leg.',credit:{word:'Detail photo',url:'https://commons.wikimedia.org/wiki/File:Museo_borghese,_sala_del_sole,_g.l._bernini,_david,_1623-24,_15.jpg',author:'Francesco Bini',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'}},
 intro:'Gian Lorenzo Bernini carved David in 1623–1624 for Cardinal Scipione Borghese.',context:[{term:'Torsion',def:'A twisting of the body that can suggest movement and tension.'},{term:'Sling',def:'A strap used to hurl a stone.'},{term:'Baroque',def:'A period of art often associated with movement, drama and emotion.'}],
 clues:[{id:"expression",label:"David’s expression",def:"His face: tight lips, a furrowed brow and eyes fixed on a target we cannot see."},{id:"body",label:"David’s torso",def:"Which way does David’s upper body turn, and which way do his hips face?"},{id:"armor",label:"The armor at his feet",def:"The armor lying on the ground at the base, set aside before the fight begins."}],zones:{expression:[{x0:26,y0:3,x1:45,y1:18}],body:[{x0:29,y0:18,x1:65,y1:43}],armor:[{x0:22,y0:61,x1:58,y1:85}]},
 backward:{scale:{measurement:'A nearly life-size marble figure.',setting:'The sculpture is in the Galleria Borghese in Rome.'},material:{text:'Bernini carved the sculpture in white marble.'},detailCaption:'Technique detail: David’s concentrated expression.',detail2Caption:'Technique detail: the carved armor and David’s leg.',synthesis:{subhead:'A moment of action',title:'David Takes Aim',text:['Gian Lorenzo Bernini carved David in 1623–1624 for Cardinal Scipione Borghese. The biblical hero twists his body and prepares to hurl a stone at the giant Goliath, who stands outside the sculpture’s space.','David’s tense face and coiled pose make the moment feel charged with action. At his feet lies armor he set aside. Contemporary accounts say Bernini used his own features for David’s face.']}},
 imageNote:"The young hero David twists back with his sling, about to hurl a stone at the giant Goliath, who is not shown.",
 closing:"Review Michelangelo’s David, who waits calmly before the fight. Why might Bernini choose the moment of action instead?",
 closingRefs:[{link:"Michelangelo’s David",id:"RE-23"}],
 origin:{points:[{"label": "Rome", "sub": "for Cardinal Borghese", "lat": 41.9142, "lon": 12.4922}],map:"public/maps/BA-03.svg",text:"Bernini carved David in Rome for Cardinal Scipione Borghese, for the villa where it still stands, now the Galleria Borghese."},
 sourceNums:[260,261],credit:{word:'Photo',url:'https://commons.wikimedia.org/wiki/File:Bernini%27s_David.jpg',author:'photographer not identified; source: galleriaborghese.it',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'}};
window.DECKS[3].cards[2]=BA03;
var BA04={id:'BA-04',kind:'Oil painting',title:'The Artist at Work',object:'Self-Portrait',playable:true,
 crumb:'Baroque Period, circa 1600 C.E. – 1750 C.E.',work:'Self-Portrait',date:'about 1630 C.E.',location:'National Gallery of Art, Washington, D.C.',artist:'Judith Leyster',headline:'Look closely at the painting',
 alt:'Judith Leyster turns toward the viewer with a brush in her hand, beside a painting of a violin player.',image:'public/images/artworks/Leyster-Self-Portrait.jpg',
 detail:{image:'public/images/artworks/Leyster-Self-Portrait-Detail.jpg',alt:'Close view of the laughing violin player’s face.',caption:'Technique detail: the laughing musician.',credit:{word:'Detail photo',url:'https://commons.wikimedia.org/wiki/File:Self-portrait_by_Judith_Leyster_(detail).jpg',author:'Judith Leyster',license:'public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/',changes:'Resized to 1600 pixels wide.'}},
 size:'Height: 74.6 cm / 29.4 in. Width: 65 cm / 25.6 in.',intro:'Around 1630, Judith Leyster painted herself turning toward us with a brush in her hand.',context:[{term:'Self-portrait',def:'A portrait an artist makes of themselves.'},{term:'Palette',def:'A surface on which a painter arranges and mixes colors.'},{term:'Genre painting',def:'A picture of ordinary people and activities from everyday life.'}],
 clues:[{id:"gaze",label:"The artist’s gaze",def:"Leyster turns her head and shoulders away from her work to look straight out at us."},{id:"tools",label:"The painter’s tools",def:"The palette and the bundle of brushes held in her hand at the lower right."},{id:"musician",label:"The musician on the easel",def:"The laughing violin player in the painting on the easel beside her."}],zones:{gaze:[{x0:20,y0:19,x1:48,y1:45}],tools:[{x0:63,y0:78,x1:99,y1:99}],musician:[{x0:74,y0:25,x1:99,y1:75}]},
 backward:{scale:{measurement:'Height: 74.6 cm / 29.4 in. Width: 65 cm / 25.6 in.',setting:'The painting is in the National Gallery of Art in Washington, D.C.'},material:{text:'Leyster painted the self-portrait in oil on canvas.'},detailCaption:'Technique detail: the laughing musician.',synthesis:{subhead:'The artist at work',title:'A Painter Introduces Herself',text:['Around 1630, Judith Leyster painted herself turning toward us with a brush in her hand. She presents herself at work, smiling beside a painting of a violin player.','Leyster was a professional artist in the Dutch Republic, where relatively few women worked as professional painters. The musician displays her skill at depicting lively expression, while the palette and brushes show the tools of her trade.']}},
 imageNote:"A woman painter turns from her easel to look at us, brush in hand, beside her painting of a laughing violinist.",
 closing:"Why might a painter show herself turned away from her work to meet our eyes, instead of bent quietly over the easel?",
 origin:{points:[{"label": "Haarlem", "sub": "Dutch Republic", "lat": 52.3874, "lon": 4.6462}],map:"public/maps/BA-04.svg",text:"Judith Leyster painted this self-portrait in Haarlem, in the Dutch Republic, where she worked. It is now in Washington, D.C."},
 sourceNums:[262],credit:{word:'Photo',url:'https://commons.wikimedia.org/wiki/File:Self-portrait_by_Judith_Leyster.jpg',author:'Judith Leyster',license:'public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/',changes:'Resized to 1600 pixels wide.'}};
window.DECKS[3].cards[3]=BA04;
var BA05={id:'BA-05',kind:'Oil painting',title:'A Windmill Under a Vast Sky',object:'The Windmill at Wijk bij Duurstede',playable:true,
 crumb:'Baroque Period, circa 1600 C.E. – 1750 C.E.',work:'The Windmill at Wijk bij Duurstede',date:'about 1668–1670 C.E.',location:'Rijksmuseum, Amsterdam',artist:'Jacob van Ruisdael',headline:'Look closely at the landscape',
 alt:'A windmill rises over a shoreline and sailboat beneath a cloud-filled sky.',image:'public/images/artworks/Ruisdael-Windmill.jpg',
 detail:{image:'public/images/artworks/Ruisdael-Windmill.jpg',alt:'A sailboat and shoreline along the river, with distant buildings.',caption:'Detail: the sailboat and shoreline along the river.',credit:{word:'Detail photo',url:'https://commons.wikimedia.org/wiki/File:The_Windmill_at_Wijk_bij_Duurstede_1670_Ruisdael.jpg',author:'Jacob van Ruisdael',license:'public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/',changes:'Cropped from the resized main image.'}},
 detail2:{image:'public/images/artworks/Ruisdael-Windmill.jpg',alt:'Buildings of Wijk bij Duurstede along the distant shoreline.',caption:'Detail: the town in the background.',credit:{word:'Additional detail photo',url:'https://commons.wikimedia.org/wiki/File:The_Windmill_at_Wijk_bij_Duurstede_1670_Ruisdael.jpg',author:'Jacob van Ruisdael',license:'public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/',changes:'Cropped from the resized main image.'}},
 size:'Height: 83 cm / 32.7 in. Width: 101 cm / 39.8 in.',intro:'Jacob van Ruisdael painted this view of Wijk bij Duurstede around 1668–1670.',context:[{term:'Landscape',def:'A work of art in which a view of land, water and sky is the main subject.'},{term:'Horizon',def:'The apparent line where land or water meets the sky.'},{term:'Scale',def:'The size of an object or figure in relation to another object or figure.'}],
 clues:[{id:"windmill",label:"The windmill",def:"The tall, dark mill rising above the low shoreline, near the center of the picture."},{id:"sailboat",label:"The sailboat",def:"The white-sailed boat on the river at the left, small beside the land and sky."},{id:"sky",label:"The cloud-filled sky",def:"The broad sky of heaped clouds, which takes up more of the canvas than the land."}],zones:{windmill:[{x0:60,y0:27,x1:80,y1:66}],sailboat:[{x0:6,y0:60,x1:19,y1:77}],sky:[{x0:1,y0:1,x1:58,y1:53}]},
 backward:{scale:{measurement:'Height: 83 cm / 32.7 in. Width: 101 cm / 39.8 in.',setting:'The painting is in the Rijksmuseum in Amsterdam.'},material:{text:'Ruisdael painted the landscape in oil on canvas.'},detailCaption:'Detail 1: the sailboat and shoreline.',detail2Caption:'Detail 2: the town in the background.',synthesis:{subhead:'A Dutch landscape',title:'A Windmill, Water and Sky',text:['Jacob van Ruisdael painted this view of Wijk bij Duurstede around 1668–1670. The windmill rises above the low shoreline as clouds sweep across the sky and a sailboat moves on the River Lek.','Art historians often study buildings and cityscapes in the background as clues to the place a painting depicts. Here, the distant buildings help identify Wijk bij Duurstede. Ruisdael arranged land, water and sky around the windmill. Compare the small figures and boat with the mill and the expanse of clouds: how does their scale shape your sense of the scene?']}},
 imageNote:"A tall windmill stands at the edge of a wide river under a huge, cloudy sky, with a sailboat nearby.",
 closing:"Ruisdael gives most of the canvas to sky. How does placing the horizon so low change the way the windmill looks to you?",
 origin:{points:[{"label": "Amsterdam", "sub": "where Ruisdael painted", "lat": 52.3676, "lon": 4.9041, "side": "left"}, {"label": "Wijk bij Duurstede", "sub": "the view shown", "lat": 51.9747, "lon": 5.341, "side": "right"}],map:"public/maps/BA-05.svg",text:"Ruisdael painted this view in Amsterdam, where he lived. It shows the town of Wijk bij Duurstede, on a river about 60 km to the southeast."},
 sourceNums:[263],credit:{word:'Photo',url:'https://commons.wikimedia.org/wiki/File:The_Windmill_at_Wijk_bij_Duurstede_1670_Ruisdael.jpg',author:'Jacob van Ruisdael',license:'public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/',changes:'Resized to 1600 pixels wide.'}};
window.DECKS[3].cards[4]=BA05;
var BA06={id:'BA-06',kind:'Architecture',title:'A Monumental Entrance',object:'Façade of St. Peter’s Basilica',playable:true,crumb:'Baroque Period, circa 1600 C.E. – 1750 C.E.',work:'Façade of St. Peter’s Basilica',date:'1607–1614 C.E.',location:'Vatican City',artist:'Carlo Maderno',headline:'Look closely at the façade',
 alt:'The broad stone façade of St. Peter’s Basilica, with columns, a central pediment and statues along the roof.',image:'public/images/artworks/Maderno-St-Peters-BA00.jpg',
 detail:{image:'public/images/artworks/Maderno-St-Peters-BA01.jpg',alt:'Clock, statues and upper façade of St. Peter’s.',caption:'Detail: the upper façade, clock and statues.',credit:{word:'Detail photo',url:'https://commons.wikimedia.org/wiki/File:Vatican_City_(VA),_Petersplatz_--_2013_--_3850.jpg',author:'Dietmar Rabich',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/',changes:'Resized to 1600 pixels wide.'}},
 detail2:{image:'public/images/artworks/Maderno-St-Peters-BA02.jpg',alt:'A decorative blind window at Palazzo Pallavicini Rospigliosi.',caption:'Comparison: a blind window at Palazzo Pallavicini Rospigliosi, a separate building associated with Maderno.',credit:{word:'Comparison photo',url:'https://commons.wikimedia.org/wiki/File:Palazzo_pallavicini_rospigliosi,_wall_decoration_(54072172).jpg',author:'Anthony Majanlahti',license:'CC BY 2.0',licenseUrl:'https://creativecommons.org/licenses/by/2.0/',changes:'Resized to 1600 pixels wide.'}},
 intro:'Carlo Maderno designed the façade of St. Peter’s Basilica, working on it from 1607 to 1614 under Pope Paul V.',context:[{term:'Façade',def:'The exterior face of a building, especially its principal front.'},{term:'Pediment',def:'A triangular architectural form above an entrance or columns.'},{term:'Giant order',def:'Columns or pilasters that extend through more than one story of a building.'}],
 clues:[{id:"pediment",label:"The central pediment",def:"The triangular form above the middle of the façade, marking the main entrance below."},{id:"columns",label:"The giant columns",def:"The tall columns that rise through more than one story across the whole front."},{id:"statues",label:"The rooftop statues",def:"The row of standing figures lining the top edge of the façade against the sky."}],zones:{pediment:[{x0:43,y0:29,x1:71,y1:44}],columns:[{x0:23,y0:44,x1:79,y1:79}],statues:[{x0:8,y0:9,x1:89,y1:31}]},
 backward:{scale:{measurement:'A monumental façade facing St. Peter’s Square.',setting:'The façade is at St. Peter’s Basilica in Vatican City.'},material:{text:'Maderno’s façade uses stone columns, pilasters and architectural ornament.'},detailCaption:'Detail: the upper façade, clock and statues.',detail2Caption:'Comparison: a blind window at Palazzo Pallavicini Rospigliosi, a separate building associated with Maderno.',synthesis:{subhead:'A monumental entrance',title:'A Grand Front for St. Peter’s',text:['Carlo Maderno designed the façade of St. Peter’s Basilica, working on it from 1607 to 1614 under Pope Paul V. Its broad front gives the great church a monumental entrance facing St. Peter’s Square.','Tall columns and pilasters rise across the façade, while a triangular pediment marks its center. Statues line the top. The second image shows a wall decoration at Palazzo Pallavicini Rospigliosi, a separate building associated with Maderno; compare its framed form with the details of the basilica.']}},
 imageNote:"The wide stone front of St. Peter’s Basilica, which faces St. Peter’s Square in Vatican City.",
 closing:"Review the calm, even arches of Brunelleschi’s hospital in Florence. How does Maderno’s façade make a different first impression on someone arriving?",
 closingRefs:[{link:"Brunelleschi’s hospital",id:"RE-03"}],
 origin:{points:[{"label": "Rome", "sub": "Saint Peter’s Basilica, Vatican", "lat": 41.9022, "lon": 12.4539}],map:"public/maps/BA-06.svg",text:"Carlo Maderno built this façade for Saint Peter’s Basilica in the Vatican, in Rome, where it still stands."},
 sourceNums:[264],credit:{word:'Photo',url:'https://commons.wikimedia.org/wiki/File:Vatican_City_(VA),_Petersdom_--_2013_--_4352.jpg',author:'Dietmar Rabich',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/',changes:'Resized to 1600 pixels wide.'}};
window.DECKS[3].cards[5]=BA06;
var BA07={id:'BA-07',kind:'Oil painting',title:'Flowers in the Light',object:'Still-Life with Flowers',playable:true,crumb:'Baroque Period, circa 1600 C.E. – 1750 C.E.',work:'Still-Life with Flowers',date:'date unknown',location:'Hallwyl Museum, Stockholm',artist:'Rachel Ruysch',headline:'Look closely at the flowers',
 alt:'A colorful arrangement of flowers and leaves against a dark background.',image:'public/images/artworks/Ruysch-Flowers.jpg',detail:{image:'public/images/artworks/Ruysch-Flowers-Detail.png',alt:'Close view of pale and orange flowers, leaves and blue blossoms.',caption:'Detail: flowers and leaves against the dark background.',credit:{word:'Detail photo',url:'https://commons.wikimedia.org/wiki/File:Rachel_Ruysch_-_Still-Life_with_Flowers_-_Google_Art_Project.jpg',author:'Rachel Ruysch',license:'public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/',changes:'User-provided cropped detail.'}},
 size:'Height: 75 cm / 29.5 in. Width: 58.5 cm / 23 in.',intro:'Rachel Ruysch painted a lively still life of flowers and leaves against a dark background.',context:[{term:'Still life',def:'A work of art showing arranged objects, such as flowers, food or vessels.'},{term:'Asymmetrical composition',def:'An arrangement whose two sides do not mirror each other.'},{term:'Directional light',def:'Light that appears to come from one direction, creating highlights and shadows.'}],
 clues:[{id:"flower",label:"The large white flower near the lower center",def:"The large white flower near the lower center of the bouquet."},{id:"tulip",label:"The striped tulip",def:"The red-and-white striped flower at the upper left of the bouquet."},{id:"background",label:"The large green leaf above the yellow flower",def:"The large green leaf above the yellow flower."}],zones:{flower:[{x0:36,y0:50,x1:52,y1:63}],tulip:[{x0:15,y0:14,x1:39,y1:30}],background:[{x0:44,y0:32,x1:69,y1:44}]},
 backward:{scale:{measurement:'Height: 75 cm / 29.5 in. Width: 58.5 cm / 23 in.',setting:'The painting is in the Hallwyl Museum, Stockholm.'},material:{text:'Ruysch painted the still life in oil on canvas.'},detailCaption:'Detail: flowers and leaves against the dark background.',synthesis:{subhead:'Flowers in the light',title:'A Bouquet Emerging from Darkness',text:['Rachel Ruysch built a lively still life from flowers, leaves and stems against a dark background. Her close attention to shape and texture invites us to look at each bloom as well as the arrangement as a whole.','The light appears to come from one direction, catching petals and leaves while their other sides fall into shadow. This contrast gives the flowers a sense of volume and helps them stand out from the darkness.']}},
 imageNote:"A crowded bouquet of garden flowers, leaves and curling stems, painted close up.",
 closing:"Why might a painter set bright flowers against darkness instead of a room or a garden? Think about where your eye goes first.",
 origin:{points:[{"label": "Amsterdam", "sub": "where Ruysch worked", "lat": 52.3676, "lon": 4.9041}],map:"public/maps/BA-07.svg",text:"Rachel Ruysch worked in Amsterdam for most of her long career. Because this painting is undated, where she painted it is not certain. It is now in Stockholm."},
 sourceNums:[265],credit:{word:'Photo',url:'https://commons.wikimedia.org/wiki/File:Rachel_Ruysch_-_Still-Life_with_Flowers_-_Google_Art_Project.jpg',author:'Rachel Ruysch',license:'public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/',changes:'Resized to 1600 pixels high.'}};
window.DECKS[3].cards[6]=BA07;
var BA08={id:'BA-08',kind:'Oil painting',title:'A Story Beyond the Kitchen',object:'Christ in the House of Martha and Mary',playable:true,crumb:'Baroque Period, circa 1600 C.E. – 1750 C.E.',work:'Christ in the House of Martha and Mary',date:'probably 1618 C.E.',location:'National Gallery, London',artist:'Diego Velázquez',headline:'Look closely at the painting',
 alt:'Two women work in a kitchen beside fish and utensils, with a smaller biblical scene behind them.',image:'public/images/artworks/Velazquez-Martha-Mary-BA0.jpg',detail:{image:'public/images/artworks/Velazquez-Martha-Mary-BA1.jpg',alt:'A closer view of the two women’s faces.',credit:{word:'Detail photo',url:'https://commons.wikimedia.org/wiki/File:Diego_velazquez,_scena_di_cucina_con_cristo_in_casa_di_marta_e_maria,_1618_ca._02.jpg',author:'Sailko',license:'CC BY 3.0',licenseUrl:'https://creativecommons.org/licenses/by/3.0/',changes:'Resized.'}},detail2:{image:'public/images/artworks/Velazquez-Martha-Mary-BA2.jpg',alt:'A close view of silvery fish on a dark dish.',credit:{word:'Detail photo',url:'https://commons.wikimedia.org/wiki/File:Martha_and_Mary_detail_of_fish.jpg',author:'Diego Velázquez',license:'public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/'}},
 size:'Height: 60 cm / 23.6 in. Width: 103.5 cm / 40.7 in.',intro:'Diego Velázquez painted a kitchen scene with a biblical story in the background.',context:[{term:'Bodegón',pron:'boh-deh-GOHN',def:'A Spanish painting of a kitchen, tavern, or other everyday setting.'},{term:'Anachronism',pron:'uh-NAK-ruh-niz-um',def:'Something shown in a time period where it does not historically belong.'},{term:'Narrative painting',def:'A painting that represents a story or an event.'}],
 clues:[{id:"women",label:"The two women",def:"The two women in the kitchen in the foreground, one busy at the table and one beside her."},{id:"scene",label:"The scene in the background",def:"The smaller scene at the back, set apart from the kitchen in the foreground."},{id:"fish",label:"The fish on the table",def:"The fish on the dish, painted with the same care as the women’s faces."}],zones:{women:[{x0:0,y0:0,x1:43,y1:85}],scene:[{x0:69,y0:0,x1:98,y1:56}],fish:[{x0:62,y0:69,x1:86,y1:90}]},
 backward:{scale:{measurement:'Height: 60 cm / 23.6 in. Width: 103.5 cm / 40.7 in.',setting:'The painting is in the National Gallery, London.'},material:{text:'Velázquez painted the work in oil on canvas.'},detailCaption:'Detail: the two women in the kitchen.',detail2Caption:'Detail: fish on the kitchen table.',synthesis:{subhead:'A kitchen and a biblical story',title:'Two Scenes, One Painting',text:['Velázquez painted this kitchen scene early in his career in Seville. The women and the carefully observed food and utensils belong to a type of Spanish painting called a bodegón.','In the smaller scene at the back, Jesus visits the sisters Martha and Mary. Velázquez brings the ancient biblical story together with a kitchen familiar to people of his own time. This mixing of different times can be called anachronism. The background scene has been interpreted as a view through an opening, a mirror, or a painting on the wall. How it relates to the women in the kitchen remains open to interpretation.']}},
 imageNote:"Two women prepare food in a kitchen. In a smaller scene behind them, Jesus visits the sisters Martha and Mary.",
 closing:"Velázquez puts a Bible story in the background and an everyday kitchen in front. Why might a painter turn the usual order around?",
 origin:{points:[{"label": "Seville", "sub": "southern Spain", "lat": 37.3891, "lon": -5.9845}],map:"public/maps/BA-08.svg",text:"Velázquez painted this kitchen scene early in his career in Seville, in southern Spain. It is now in London."},
 sourceNums:[301],credit:{word:'Photo',url:'https://commons.wikimedia.org/wiki/File:Diego_Vel%C3%A1zquez_008.jpg',author:'Diego Velázquez',license:'public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/',changes:'Resized.'}};
window.DECKS[3].cards[7]=BA08;
var BA09={id:'BA-09',kind:'Marble sculpture',title:'A Quiet Image of a Martyr',object:'Saint Cecilia',playable:true,crumb:'Baroque Period, circa 1600 C.E. – 1750 C.E.',work:'Saint Cecilia',date:'1600 C.E.',location:'Santa Cecilia in Trastevere, Rome',artist:'Stefano Maderno',headline:'Look closely at the sculpture',
 alt:'A marble figure lies on her side, her face turned away and her hands extended.',image:'public/images/artworks/Maderno-Saint-Cecilia.jpg',detail:{image:'public/images/artworks/Maderno-Saint-Cecilia-Detail.jpg',alt:'Close view of the figure’s hands and carved folds.',caption:'Detail: the hands and folds of marble drapery.',credit:{word:'Detail photo',url:'https://commons.wikimedia.org/wiki/File:Santa_Cecilia_in_Trastevere_dettaglio.jpg',author:'Maderno (Commons user Mari27454)',license:'CC BY-SA 3.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/',changes:'Resized to 1600 pixels wide.'}},
 intro:'Stefano Maderno carved Saint Cecilia for the church of Santa Cecilia in Trastevere.',context:[{term:'Martyr',def:'A person who dies because of their beliefs.'},{term:'Drapery',def:'Cloth and the folds it forms, as represented in art.'},{term:'Naturalism',def:'The representation of subjects with close attention to their appearance in the natural world.'}],
 clues:[{id:"drapery",label:"The folded drapery",def:"The folds of cloth that wrap the body from shoulders to feet, carved in marble."},{id:"hands",label:"The outstretched hands",def:"The hands extended in front of the figure, carved as gently as the cloth around them."},{id:"head",label:"The head",def:"Where is Cecilia’s face, and how much of it does the sculptor let us see?"}],zones:{drapery:[{x0:42,y0:45,x1:80,y1:64}],hands:[{x0:48,y0:64,x1:68,y1:78}],head:[{x0:10,y0:54,x1:27,y1:76}]},
 backward:{scale:{measurement:'A marble figure at the high altar.',setting:'The sculpture is in Santa Cecilia in Trastevere, Rome.'},material:{text:'Maderno carved the figure in marble.'},detailCaption:'Detail: the hands and folds of marble drapery.',synthesis:{subhead:'A martyr remembered',title:'A Figure Remembered in Stone',text:['Stefano Maderno carved Saint Cecilia for the church of Santa Cecilia in Trastevere, where the early Christian martyr was honored. In 1599, people opened a tomb beneath the church and reported finding a remarkably preserved body believed to be Cecilia’s. Cardinal Paolo Emilio Sfondrato commissioned the sculpture soon afterward.','Maderno shows the saint lying on her side, her face turned away and her hands extended. The folds of her clothing and the quiet pose give the marble figure a natural presence, inviting close attention rather than showing a dramatic struggle.']}},
 imageNote:"The body of an early Christian martyr, Saint Cecilia, lies on her side in white marble, as if at rest.",
 closing:"Think back to the stiff, front-facing saints of the Early Medieval deck. Why might Maderno show this martyr lying still, as if found just as she was?",
 origin:{points:[{"label": "Rome", "sub": "Santa Cecilia in Trastevere", "lat": 41.8875, "lon": 12.4757}],map:"public/maps/BA-09.svg",text:"Stefano Maderno carved this statue for the church of Santa Cecilia in Trastevere, in Rome, where it remains."},
 sourceNums:[267,268],credit:{word:'Photo',url:'https://commons.wikimedia.org/wiki/File:Stefano_Maderno_-_Martyrdom_of_Saint_Cecilia_-_Church_of_St._Cecilia_-_Rome.jpg',author:'Jacek Durski',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/',changes:'Resized to 1600 pixels wide.'}};
window.DECKS[3].cards[8]=BA09;
var BA10={id:'BA-10',kind:'Oil painting',title:'A King in the Countryside',object:'Charles I at the Hunt',playable:true,crumb:'Baroque Period, circa 1600 C.E. – 1750 C.E.',work:'Charles I at the Hunt',date:'about 1635 C.E.',location:'Musée du Louvre, Paris',artist:'Anthony van Dyck',headline:'Look closely at the portrait',
 alt:'King Charles I stands outdoors beside a horse and two attendants, with a distant landscape behind him.',image:'public/images/artworks/VanDyck-Charles-BA0.jpg',detail:{image:'public/images/artworks/VanDyck-Charles-BA1.jpg',alt:'Two attendants beside the horse.',caption:'Detail: the attendants, whose identities are not securely known.',credit:{word:'Detail photo',url:'https://commons.wikimedia.org/wiki/File:Charles_I_at_the_hunt_-_detail_02.jpg',author:'Anthony van Dyck',license:'public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/'}},detail2:{image:'public/images/artworks/VanDyck-Charles-BA2.jpg',alt:'A distant pale landscape beyond darker trees.',caption:'Detail: the softly rendered distant landscape.',credit:{word:'Detail photo',url:'https://commons.wikimedia.org/wiki/File:Charles_I_at_the_hunt_-_detail_03.jpg',author:'Anthony van Dyck',license:'public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/'}},
 size:'Height: 266 cm / 104.7 in. Width: 207 cm / 81.5 in.',intro:'Anthony van Dyck painted King Charles I outdoors in riding clothes, accompanied by a horse and two attendants.',context:[{term:'Portrait',def:'A work of art representing a particular person.'},{term:'Atmospheric perspective',def:'A way to suggest distance by making faraway forms lighter, softer and less distinct.'},{term:'Repoussoir',pron:'ruh-poo-SWAHR',def:'A foreground element placed near the edge of a composition to frame the scene and draw the eye into it.'}],
 clues:[{id:"pose",label:"The king’s pose",def:"Charles standing in the foreground, one hand on his hip and the other on a cane."},{id:"horse",label:"The horse and attendants",def:"The horse with its lowered head and the two attendants standing behind the king."},{id:"landscape",label:"The view beyond the king",def:"How do the far hills and sky change in color and sharpness compared with the foreground?"}],zones:{pose:[{x0:12,y0:19,x1:51,y1:91}],horse:[{x0:52,y0:28,x1:99,y1:87}],landscape:[{x0:0,y0:41,x1:12,y1:70}]},
 backward:{scale:{measurement:'Height: 266 cm / 104.7 in. Width: 207 cm / 81.5 in.',setting:'The portrait is in the Musée du Louvre, Paris.'},material:{text:'Van Dyck painted this portrait in oil on canvas.'},detailCaption:'Detail: the attendants, whose identities are not securely known.',detail2Caption:'Detail: the softly rendered distant landscape.',synthesis:{subhead:'A royal portrait',title:'A King at Ease?',text:['Anthony van Dyck painted King Charles I outdoors in riding clothes, accompanied by a horse and two attendants. The dark tree and foliage frame the scene as a repoussoir. Although he wears no crown, the king’s confident stance and fine clothing present him as a person of rank. The attendants have not been securely identified.','The distant landscape becomes paler and softer than the foreground. This effect, called atmospheric perspective, suggests distance and recalls the hazy landscapes Leonardo da Vinci painted.']}},
 imageNote:"King Charles I of England stands outdoors in riding clothes, with his horse and two attendants behind him.",
 closing:"Charles wears no crown. How does Van Dyck still show that this man is a king? Point to the choices in his pose and setting.",
 origin:{points:[{"label": "London", "sub": "court of Charles I", "lat": 51.5072, "lon": -0.1276}],map:"public/maps/BA-10.svg",text:"Van Dyck painted this portrait in England, where he was court painter to King Charles I. It is now in the Louvre in Paris."},
 sourceNums:[269,270,271],credit:{word:'Photo',url:'https://commons.wikimedia.org/wiki/File:Van_Dyck_Charles_I_1635.jpg',author:'Anthony van Dyck',license:'public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/'}};
window.DECKS[3].cards[9]=BA10;
var BA11={id:'BA-11',kind:'Oil painting',title:'A Hand Reaches into the Darkness',object:'The Calling of Saint Matthew',playable:true,crumb:'Baroque Period, circa 1600 C.E. – 1750 C.E.',work:'The Calling of Saint Matthew',date:'1599–1600 C.E.',location:'San Luigi dei Francesi, Rome',artist:'Caravaggio',headline:'Look closely at the painting',
 alt:'Men sit at a table in a dark room as two figures enter from the right, one extending a hand.',image:'public/images/artworks/Caravaggio-Calling-Matthew.jpg',detail:{image:'public/images/artworks/Caravaggio-Calling-Matthew-Detail1.jpg',alt:'A bearded man at the table turns and points.',caption:'Detail: a bearded man at the table.',credit:{word:'Detail image',url:'https://commons.wikimedia.org/wiki/File:Michelangelo_Merisi_da_Caravaggio_-_The_Calling_of_Saint_Matthew_(detail)_-_WGA04117.jpg',author:'Caravaggio',license:'public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/'}},detail2:{image:'public/images/artworks/Caravaggio-Calling-Matthew-Detail2.jpg',alt:'Two men look down at coins on the table.',caption:'Detail: two men and coins on the table.',credit:{word:'Detail image',url:'https://commons.wikimedia.org/wiki/File:Michelangelo_Merisi_da_Caravaggio_-_The_Calling_of_Saint_Matthew_(detail)_-_WGA04114.jpg',author:'Caravaggio',license:'public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/'}},
 size:'Height: 322 cm / 126.8 in. Width: 340 cm / 133.9 in.',intro:'Caravaggio painted this scene for the Contarelli Chapel in Rome.',context:[{term:'Tenebrism',def:'A painting approach using deep darkness and strong light to create dramatic contrast.'},{term:'Gesture',def:'A movement or position of the body, especially the hands, that can communicate an idea or feeling.'},{term:'Patron',def:'A person or group that pays for or supports a work of art.'}],
 clues:[{id:'christHand',label:'The outstretched hand at the right',def:'The hand reaching from the figures at the right toward the table.'},{id:'beardedHand',label:'The bearded man’s pointing hand',def:'The hand of the bearded man seated at the table.'},{id:'coins',label:'The coins on the table',def:'The coins in front of the figures at the left.'}],zones:{christHand:[{x0:62,y0:37,x1:74,y1:45}],beardedHand:[{x0:29,y0:50,x1:42,y1:59}],coins:[{x0:18,y0:61,x1:32,y1:69}]},
 backward:{scale:{measurement:'Height: 322 cm / 126.8 in. Width: 340 cm / 133.9 in.',setting:'The painting remains in the Contarelli Chapel, San Luigi dei Francesi, Rome.'},material:{text:'Caravaggio painted the scene in oil on canvas.'},detailCaption:'Detail: a bearded man at the table.',detail2Caption:'Detail: two men and coins on the table.',synthesis:{subhead:'A moment of decision',title:'A Calling Across the Table',text:['Caravaggio painted this work for the Contarelli Chapel in Rome in 1599–1600. It shows the biblical story in which Jesus calls Matthew, a tax collector, to follow him. Christ enters from the right and reaches toward the men at the table.','Some men react, while others remain absorbed in the coins. The men at the table wear clothes familiar in Caravaggio’s own time, bringing the ancient story into a setting his viewers could recognize. The bearded man is often identified as Matthew, though some scholars have proposed another figure at the table.']}},
 imageNote:'Several men sit at a table with coins as two figures approach from the right.',
 closing:'Review Raphael’s School of Athens. How do Caravaggio’s light and gestures direct your attention through this scene?',
 closingRefs:[{link:'Raphael’s School of Athens',id:'RE-10'}],
 origin:{points:[{label:'Rome',sub:'San Luigi dei Francesi',lat:41.8986,lon:12.4731}],map:'public/maps/BA-11-calling.svg',text:'Caravaggio painted this canvas for the Contarelli Chapel in San Luigi dei Francesi in Rome, where it remains.'},
 sourceNums:[272,273],credit:{word:'Image',url:'https://commons.wikimedia.org/wiki/File:The_Calling_of_Saint_Matthew_by_Carvaggio.jpg',author:'Caravaggio',license:'public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/'}};
window.DECKS[3].cards[10]=BA11;
var BA12={id:'BA-12',kind:'Oil painting',title:'The King in Full Splendor',object:'Portrait of Louis XIV',playable:true,crumb:'Baroque Period, circa 1600 C.E. – 1750 C.E.',work:'Portrait of Louis XIV',date:'1701 C.E.',location:'Musée du Louvre, Paris',artist:'Hyacinthe Rigaud',headline:'Look closely at the portrait',
 alt:'Louis XIV stands in a blue fleur-de-lis mantle and white fur, with crown, scepter and sword.',image:'public/images/artworks/Rigaud-Louis-XIV-BA0.jpg',detail:{image:'public/images/artworks/Rigaud-Louis-XIV-BA1.jpg',alt:'Close view of Louis XIV’s face, wig and lace collar.',caption:'Detail: Louis XIV’s face and lace collar.',credit:{word:'Detail photo',url:'https://commons.wikimedia.org/wiki/File:Louis_XIV_of_France_(3x4_cropped).jpg',author:'Hyacinthe Rigaud',license:'public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/'}},detail2:{image:'public/images/artworks/Rigaud-Louis-XIV-BA2.jpg',alt:'The lower portion of a smaller related modello.',caption:'Comparison: detail of a related smaller modello.',credit:{word:'Comparison photo',url:'https://commons.wikimedia.org/wiki/File:Hyacinthe_Rigaud,_Modello_for_the_Portrait_of_Louis_XIV_in_Royal_Ceremonial_Robes_02.jpg',author:'Thomas1313',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/',changes:'Resized to 1600 pixels wide.'}},
 size:'Height: 277 cm / 109 in. Width: 194 cm / 76.4 in.',intro:'Hyacinthe Rigaud painted Louis XIV in 1701.',context:[{term:'State portrait',def:'A formal portrait designed to express the status and authority of a ruler or official.'},{term:'Regalia',def:'Objects and clothing associated with royal authority, such as a crown or scepter.'},{term:'Fleur-de-lis',def:'A stylized flower used as an emblem of French royalty.'}],
 clues:[{id:"mantle",label:"The royal mantle",def:"The blue mantle sprinkled with gold fleur-de-lis and lined with white fur."},{id:"regalia",label:"The crown and scepter",def:"The crown set on a cushion beside him and the scepter he leans on."},{id:"pose",label:"The king’s pose",def:"Louis XIV standing upright, one hand on his hip and one leg stepped forward."}],zones:{mantle:[{x0:61,y0:34,x1:84,y1:62}],regalia:[{x0:10,y0:55,x1:29,y1:68}],pose:[{x0:41,y0:68,x1:59,y1:90}]},
 backward:{scale:{measurement:'Height: 277 cm / 109 in. Width: 194 cm / 76.4 in.',setting:'The portrait is in the Musée du Louvre, Paris.'},material:{text:'Rigaud painted the portrait in oil on canvas.'},detailCaption:'Detail: Louis XIV’s face and lace collar.',detail2Caption:'Comparison: detail of a related smaller modello.',synthesis:{subhead:'A royal image',title:'Dressed to Rule',text:['Hyacinthe Rigaud painted Louis XIV in 1701 in a portrait that presents the French king with the symbols and splendor of royal power. The fleur-de-lis on the blue mantle, the crown, the scepter and the sword all contribute to the image of a ruler.','Rich fabrics, a grand setting and Louis’s poised stance make the portrait both a likeness and a statement of authority. The first detail brings us closer to the king’s face and lace collar. The second image shows a detail of a separate smaller modello related to the full-length composition.']}},
 imageNote:"King Louis XIV of France stands in his coronation robes, surrounded by the signs of royal power.",
 closing:"Review Van Dyck’s Charles I, painted outdoors with no crown. Why might Louis XIV want such a different kind of portrait?",
 closingRefs:[{link:"Van Dyck’s Charles I",id:"BA-10"}],
 origin:{points:[{"label": "Paris", "sub": "French royal court", "lat": 48.8566, "lon": 2.3522}],map:"public/maps/BA-12.svg",text:"Hyacinthe Rigaud, who worked in Paris, painted this portrait of Louis XIV for the French royal court. It is now in the Louvre."},
 sourceNums:[274],credit:{word:'Photo',url:'https://commons.wikimedia.org/wiki/File:Portrait_of_Louis_XIV_of_France_in_Coronation_Robes_(by_Hyacinthe_Rigaud)_-_Louvre_Museum.jpg',author:'Hyacinthe Rigaud',license:'public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/',changes:'Resized to 1600 pixels high.'}};
window.DECKS[3].cards[11]=BA12;
var BA13={id:'BA-13',kind:'Oil painting',title:'Raising the Cross',object:'The Elevation of the Cross',playable:true,crumb:'Baroque Period, circa 1600 C.E. – 1750 C.E.',work:'The Elevation of the Cross',date:'1610–1611 C.E.',location:'Cathedral of Our Lady, Antwerp',artist:'Peter Paul Rubens',headline:'Look closely at the altarpiece',
 alt:'A three-panel altarpiece showing figures lifting Christ on the cross, with mourners at left and soldiers at right.',image:'public/images/artworks/Rubens-Elevation-Cross.jpg',detail:{image:'public/images/artworks/Rubens-Elevation-Cross-Detail1.jpg',alt:'A woman holds a child in the left panel.',caption:'Detail: a woman and child in the left panel.',credit:{word:'Detail photo',url:'https://commons.wikimedia.org/wiki/File:Peter_Paul_Rubens_-_De_kruisoprichting4.JPG',author:'Ophelia2',license:'public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/'}},detail2:{image:'public/images/artworks/Rubens-Elevation-Cross-Detail2.png',alt:'Christ and figures lifting the cross in the center panel.',caption:'Detail: Christ and the figures raising the cross.',credit:{word:'Detail photo',url:'https://commons.wikimedia.org/wiki/File:Rubens_-_The_Raising_of_the_Cross.jpg',author:'Peter Paul Rubens',license:'public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/',changes:'User-provided cropped detail.'}},
 intro:'Peter Paul Rubens painted this large altarpiece around 1610–1611 for Antwerp’s church of St. Walburga.',context:[{term:'Triptych',def:'A work of art made of three panels, often with hinged wings.'},{term:'Closed composition',def:'The figures around the edges of the composition face inward, drawing attention toward the central major theme.'},{term:'Receding diagonal',def:'A slanting line or composition of figures that appears to move away from the viewer, creating depth in the scene.'}],
 clues:[{id:"cross",label:"The cross",def:"Which way does the cross lean, and how does that line move your eye?"},{id:"figures",label:"The figures lifting the cross",def:"The muscular men pushing and pulling together to raise the heavy cross upright."},{id:"mourners",label:"The mourners",def:"The grieving figures gathered in the left panel, turned toward the center scene."}],zones:{cross:[{x0:34,y0:12,x1:45,y1:38}],figures:[{x0:50,y0:60,x1:73,y1:91}],mourners:[{x0:1,y0:42,x1:24,y1:93}]},
 backward:{scale:{measurement:'A large three-panel altarpiece.',setting:'The work is now in the Cathedral of Our Lady, Antwerp.'},material:{text:'Rubens painted the triptych in oil on wood panels.'},detailCaption:'Detail: a woman and child in the left panel.',detail2Caption:'Detail: Christ and the figures raising the cross.',synthesis:{subhead:'A scene in motion',title:'A Dramatic Altarpiece',text:['Peter Paul Rubens painted this large altarpiece around 1610–1611 for Antwerp’s church of St. Walburga. It is now in the Cathedral of Our Lady. The work is a triptych: three panels unfold one scene across a broad surface.','In the center, men strain together to raise the cross bearing Christ. The cross forms a receding diagonal, appearing to reach from the foreground into the depth of the scene. This slant and the men’s twisting bodies create a sense of movement and effort. In the side panels, mourners and soldiers respond to the event, drawing the viewer into its physical and emotional drama.']}},
 imageNote:"Men strain to lift the cross with Christ’s body on it, while mourners watch from the left panel and soldiers from the right.",
 closing:"Why might Rubens catch the cross halfway up, at its hardest moment, instead of standing upright and still?",
 origin:{points:[{"label": "Antwerp", "sub": "Saint Walburga’s church", "lat": 51.2226, "lon": 4.3997}],map:"public/maps/BA-13.svg",text:"Rubens painted this altarpiece in Antwerp for the church of Saint Walburga. It is now in Antwerp’s Cathedral of Our Lady."},
 sourceNums:[275],credit:{word:'Photo',url:'https://commons.wikimedia.org/wiki/File:Rubens_-_The_Raising_of_the_Cross.jpg',author:'Peter Paul Rubens',license:'public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/'}};
window.DECKS[3].cards[12]=BA13;
var BA14={id:'BA-14',kind:'Fountain',title:'Four Rivers in Stone and Water',object:'Fountain of the Four Rivers',playable:true,crumb:'Baroque Period, circa 1600 C.E. – 1750 C.E.',work:'Fountain of the Four Rivers',date:'completed 1651 C.E.',location:'Piazza Navona, Rome',artist:'Gian Lorenzo Bernini and collaborators',headline:'Look closely at the fountain',
 alt:'A fountain with carved river figures and a rocky arch beneath an obelisk in a Roman square.',image:'public/images/artworks/Bernini-Four-Rivers-BA0.jpg',detail:{image:'public/images/artworks/Bernini-Four-Rivers-BA1.jpg',alt:'Close view of the Ganges figure.',caption:'Detail: the Ganges, carved by Claude Poussin.',credit:{word:'Detail photo',url:'https://commons.wikimedia.org/wiki/File:Fontana_dei_Quattro_Fiumi_2019_04.jpg',author:'Nicholas Gemini',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/',changes:'Resized to 1600 pixels high.'}},detail2:{image:'public/images/artworks/Bernini-Four-Rivers-BA2.jpg',alt:'The Río de la Plata figure raises an arm.',caption:'Detail: the Río de la Plata, carved by Francesco Baratta.',credit:{word:'Detail photo',url:'https://commons.wikimedia.org/wiki/File:Fontana_dei_Quattro_Fiumi_2019_06.jpg',author:'Nicholas Gemini',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/',changes:'Resized to 1600 pixels high.'}},
 intro:'Gian Lorenzo Bernini designed this fountain for Piazza Navona under Pope Innocent X; it was completed in 1651.',context:[{term:'River god',def:'A figure, often a powerful reclining man, that stands for a river.'},{term:'Obelisk',def:'A tall, tapering stone monument with a pyramidal top.'},{term:'Allegory',def:'A representation in which figures or objects convey ideas beyond their literal appearance.'}],
 clues:[{id:"figures",label:"The river figures",def:"The huge stone figures seated on the rocks, each one standing for a great river."},{id:"arch",label:"The rocky arch",def:"The opening carved through the rock base, where you can see straight through."},{id:"water",label:"The flowing water",def:"The water pouring over the rocks into the wide basin below the figures."}],zones:{figures:[{x0:29,y0:49,x1:43,y1:80},{x0:55,y0:48,x1:77,y1:75}],arch:[{x0:43,y0:55,x1:54,y1:84}],water:[{x0:0,y0:88,x1:99,y1:99}]},
 backward:{scale:{measurement:'A monumental public fountain in a city square.',setting:'The fountain stands in Piazza Navona, Rome.'},material:{text:'The fountain combines marble figures, travertine, a granite obelisk and flowing water.'},detailCaption:'Detail: the Ganges, carved by Claude Poussin.',detail2Caption:'Detail: the Río de la Plata, carved by Francesco Baratta.',synthesis:{subhead:'A fountain in the city',title:'Four Rivers in Piazza Navona',text:['Gian Lorenzo Bernini designed this fountain for Piazza Navona under Pope Innocent X; it was completed in 1651. A rocky structure supports an ancient obelisk while water flows around sculpted figures and animals.','Four monumental river gods stand for the Danube, Ganges, Nile and Río de la Plata, an allegory of the four continents: Europe, Asia, Africa and the Americas. Collaborating sculptors carved the river figures. The details show the Ganges and the Río de la Plata from closer viewpoints.']}},
 imageNote:"A large fountain in a Roman square, with stone figures on a rocky base that holds up a tall ancient obelisk.",
 closing:"Bernini combined carved figures, rough rock and real moving water in one work. Why might a sculptor want real water to be part of the sculpture?",
 origin:{points:[{"label": "Rome", "sub": "Piazza Navona", "lat": 41.8992, "lon": 12.4731}],map:"public/maps/BA-14.svg",text:"Bernini designed the fountain for Piazza Navona in Rome, where it still stands."},
 sourceNums:[276,409],credit:{word:'Photo',url:'https://commons.wikimedia.org/wiki/File:Fontana_dei_Quattro_Fiumi_2019_02.jpg',author:'Nicholas Gemini',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/',changes:'Resized to 1600 pixels wide.'}};
window.DECKS[3].cards[13]=BA14;
var BA15={id:'BA-15',kind:'Oil painting',title:'A Moment by Lamplight',object:'The Magdalen with the Smoking Flame',playable:true,crumb:'Baroque Period, circa 1600 C.E. – 1750 C.E.',work:'The Magdalen with the Smoking Flame',date:'about 1635–1637 C.E.',location:'Los Angeles County Museum of Art',artist:'Georges de La Tour',headline:'Look closely at the painting',
 alt:'Mary Magdalene sits in a dark room holding a skull, beside a lamp and books.',image:'public/images/artworks/LaTour-Magdalen-BA0.jpg',detail:{image:'public/images/artworks/LaTour-Magdalen-BA1.jpg',alt:'A close view of the smoking lamp, books and cord.',caption:'Detail: the smoking flame and books.',credit:{word:'Detail photo',url:'https://commons.wikimedia.org/wiki/File:Georges_de_La_Tour_008.jpg',author:'Georges de La Tour',license:'public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/',changes:'Resized to 1600 pixels high.'}},detail2:{image:'public/images/artworks/LaTour-Magdalen-Detail2.png',alt:'The skull resting in Magdalene’s lap.',caption:'Detail: the skull in Magdalene’s lap.',credit:{word:'Detail photo',url:'https://commons.wikimedia.org/wiki/File:Georges_de_La_Tour_-_The_Magdalen_with_the_Smoking_Flame_-_Google_Art_Project.jpg',author:'Georges de La Tour',license:'public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/',changes:'User-provided cropped detail.'}},
 intro:'Georges de La Tour painted Mary Magdalene in a quiet moment of reflection.',context:[{term:'Vanitas',def:'An image or group of objects that calls attention to the passing of life and earthly things.'},{term:'Memento mori',def:'A reminder that human life is temporary.'},{term:'Chiaroscuro',pron:'kee-AH-ruh-SKYOOR-oh',def:'The use of contrasts between light and shadow to suggest form and create visual effect.'}],
 clues:[{id:"flame",label:"The flame",def:"The small flame rising above the oil lamp, the only light in the room."},{id:"skull",label:"The skull",def:"The skull resting in Magdalene’s lap, lit by the lamp beside it."},{id:"books",label:"The books",def:"The stacked books on the table beside the lamp, partly in shadow."}],zones:{flame:[{x0:61,y0:17,x1:70,y1:34}],skull:[{x0:44,y0:47,x1:62,y1:60}],books:[{x0:72,y0:30,x1:96,y1:47}]},
 backward:{scale:{measurement:'An oil painting in the Los Angeles County Museum of Art.',setting:'The painting is in Los Angeles.'},material:{text:'La Tour painted the scene in oil on canvas.'},detailCaption:'Detail: the smoking flame and books.',detail2Caption:'Detail: the skull in Magdalene’s lap.',synthesis:{subhead:'A quiet moment',title:'A Light for Reflection',text:['Georges de La Tour painted Mary Magdalene in a quiet moment of reflection. She rests her head on one hand and holds a skull, while a small flame lights her face, sleeve and the objects beside her.','The skull can serve as a memento mori—a reminder of life’s passing. The books and the stillness of her pose invite contemplation. The concentrated light and deep shadows give the scene a hushed intensity.']}},
 imageNote:"Mary Magdalene, a follower of Jesus in the Bible, sits alone by a small lamp at night, her chin resting on her hand.",
 closing:"Review Caravaggio’s Calling of Saint Matthew. How does La Tour’s small, steady flame shape the mood of this quiet scene?",
 closingRefs:[{link:"Caravaggio’s Calling of Saint Matthew",id:"BA-11"}],
 origin:{points:[{"label": "Lunéville", "sub": "Duchy of Lorraine", "lat": 48.5894, "lon": 6.4964}],map:"public/maps/BA-15.svg",text:"Georges de La Tour worked in Lunéville, in the Duchy of Lorraine, in today’s eastern France. This painting is now in Los Angeles."},
 sourceNums:[277,278],credit:{word:'Photo',url:'https://commons.wikimedia.org/wiki/File:Georges_de_La_Tour_-_The_Magdalen_with_the_Smoking_Flame_-_Google_Art_Project.jpg',author:'Georges de La Tour',license:'public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/',changes:'Resized to 1600 pixels high.'}};
window.DECKS[3].cards[14]=BA15;
var BA16={id:'BA-16',kind:'Oil painting',title:'Mary in a Heavenly Light',object:'The Immaculate Conception, La Niña',playable:true,crumb:'Baroque Period, circa 1600 C.E. – 1750 C.E.',work:'The Immaculate Conception, La Niña',date:'about 1668–1669 C.E.',location:'Museum of Fine Arts of Seville',artist:'Bartolomé Esteban Murillo',headline:'Look closely at the painting',
 alt:'Mary looks upward, her hands crossed on her chest, surrounded by clouds and small angels.',image:'public/images/artworks/Murillo-La-Nina-BA0.jpg',detail:{image:'public/images/artworks/Murillo-La-Nina-BA1.jpg',alt:'Small angels among clouds beneath Mary.',caption:'Detail: angels gathered beneath Mary.',credit:{word:'Detail photo',url:'https://commons.wikimedia.org/wiki/File:Angelitos,_Inmaculada_Concepci%C3%B3n_(Bartolom%C3%A9_Esteban_Murillo).jpg',author:'José Luis Filpo Cabana',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/',changes:'Resized to 1600 pixels wide.'}},
 intro:'Bartolomé Esteban Murillo painted many images of the Immaculate Conception, a subject especially important in seventeenth-century Spain.',context:[{term:'Immaculate Conception',def:'The Catholic belief that Mary was conceived free from original sin.'},{term:'Putti',def:'Small childlike figures, often shown with wings in religious art.'},{term:'Symbol',def:'An image or object that can stand for an idea beyond itself.'}],
 clues:[{id:"hands",label:"Mary’s crossed hands",def:"Mary’s hands crossed over her chest as she looks up toward the light."},{id:"moon",label:"The crescent moon",def:"The pale crescent curving beneath Mary’s feet among the clouds."},{id:"angels",label:"The small angels",def:"The small winged children gathered around and below Mary in the clouds."}],zones:{hands:[{x0:43,y0:18,x1:61,y1:28}],moon:[{x0:36,y0:59,x1:65,y1:76}],angels:[{x0:7,y0:47,x1:34,y1:88},{x0:64,y0:3,x1:99,y1:31}]},
 backward:{scale:{measurement:'A large oil painting.',setting:'The painting is in the Museum of Fine Arts of Seville.'},material:{text:'Murillo painted the image in oil on canvas.'},detailCaption:'Detail: angels gathered beneath Mary.',synthesis:{subhead:'A heavenly vision',title:'Mary Surrounded by Light',text:['Bartolomé Esteban Murillo painted many images of the Immaculate Conception, a subject especially important in seventeenth-century Spain. The Catholic belief concerns Mary’s own conception, holding that she was free from original sin.','Here Mary looks upward with her hands crossed over her chest, surrounded by warm light, clouds and small angels. A crescent moon curves beneath her. The detail shows the angels gathered below her.']}},
 imageNote:"Mary, shown as a young girl, floats among clouds with her hands crossed, looking upward, as small angels gather below.",
 closing:"Murillo shows Mary floating with no ground, building or landscape around her. Why might a painter leave out every sign of the earthly world here?",
 origin:{points:[{"label": "Seville", "sub": "southern Spain", "lat": 37.3891, "lon": -5.9845}],map:"public/maps/BA-16.svg",text:"Murillo painted this Immaculate Conception in Seville, in southern Spain, where it remains, in the city’s Museum of Fine Arts."},
 sourceNums:[279],credit:{word:'Photo',url:'https://commons.wikimedia.org/wiki/File:Inmaculada_Concepci%C3%B3n,_la_Ni%C3%B1a_(Bartolom%C3%A9_Esteban_Murillo).jpg',author:'José Luis Filpo Cabana',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/',changes:'Resized to 1600 pixels high.'}};
window.DECKS[3].cards[15]=BA16;
var BA17={id:'BA-17',kind:'Architecture',title:'A Cathedral Rebuilt',object:'St. Paul’s Cathedral',playable:true,crumb:'Baroque Period, circa 1600 C.E. – 1750 C.E.',work:'St. Paul’s Cathedral',date:'1675–1711 C.E.',location:'London, England',artist:'Sir Christopher Wren',headline:'Look closely at the cathedral',
 alt:'The curved south portico of St. Paul’s Cathedral viewed across a London street.',image:'public/images/artworks/Wren-St-Pauls-BA0.jpg',detail:{image:'public/images/artworks/Wren-St-Pauls-BA1.jpg',alt:'An upward view of the cathedral’s columns and curved portico.',caption:'Detail: the south portico seen from below.',credit:{word:'Detail photo',url:'https://commons.wikimedia.org/wiki/File:London_-_Cannon_Street_-_St_Paul%27s_Cathedral_1697_by_Sir_Christopher_Wren_-_View_North_%26_Up.jpg',author:'Txllxt TxllxT',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/',changes:'Resized to 1600 pixels wide.'}},detail2:{image:'public/images/artworks/Wren-St-Pauls-BA2.jpg',alt:'A view upward through a spiraling stone staircase.',caption:'Detail: the spiral staircase inside the south-west tower.',credit:{word:'Detail photo',url:'https://commons.wikimedia.org/wiki/File:London_-_St_Paul%27s_Cathedral_1697_by_Sir_Christopher_Wren_-_View_Up_along_the_Spiral_Staircase_in_the_South_Tower.jpg',author:'Txllxt TxllxT',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/',changes:'Resized to 1600 pixels wide.'}},
 intro:'After the Great Fire of London destroyed the old St. Paul’s in 1666, Sir Christopher Wren designed a new cathedral.',context:[{term:'Portico',def:'A roofed entrance porch supported by columns.'},{term:'Colonnade',def:'A row of columns supporting an architectural structure.'},{term:'Entablature',pron:'en-TAB-luh-chur',def:'The horizontal structure supported by columns or pilasters.'}],
 clues:[{id:"portico",label:"The curved portico",def:"The rounded entrance porch that bends outward from the wall of the building."},{id:"columns",label:"The columns",def:"The tall columns standing in a curve to hold up the porch’s roof."},{id:"entablature",label:"The horizontal entablature",def:"The flat horizontal band resting on top of the columns, below the roofline."}],zones:{portico:[{x0:39,y0:35,x1:63,y1:45}],columns:[{x0:45,y0:45,x1:61,y1:68}],entablature:[{x0:26,y0:39,x1:40,y1:48},{x0:41,y0:36,x1:62,y1:46}]},
 backward:{scale:{measurement:'A monumental cathedral in London.',setting:'St. Paul’s Cathedral stands in London, England.'},material:{text:'Wren’s cathedral is built in stone.'},detailCaption:'Detail: the south portico seen from below.',detail2Caption:'Detail: the spiral staircase inside the south-west tower.',synthesis:{subhead:'A city rebuilt',title:'A New St. Paul’s',text:['After the Great Fire of London destroyed the old St. Paul’s in 1666, Sir Christopher Wren designed a new cathedral. Construction began in 1675 and continued into the early eighteenth century.','The south transept entrance in this view has a curved portico with tall columns; the dome rises behind it. The staircase detail shows another side of the building: a stone stair curving upward inside the south-west tower.']}},
 imageNote:"The curved south porch of St. Paul’s Cathedral in London, with the great dome rising behind it.",
 closing:"Review Bramante’s round Tempietto in Rome. What does Wren’s curved porch borrow from it, and what does it add?",
 closingRefs:[{link:"Bramante’s round Tempietto",id:"RE-07"}],
 origin:{points:[{"label": "London", "sub": "City of London", "lat": 51.5138, "lon": -0.0984}],map:"public/maps/BA-17.svg",text:"Wren’s cathedral was built in the City of London between 1675 and 1711, where it still stands."},
 sourceNums:[280],credit:{word:'Photo',url:'https://commons.wikimedia.org/wiki/File:London_-_Cannon_Street_-_St_Paul%27s_Cathedral_1697_by_Sir_Christopher_Wren_-_Panorama_View_02.jpg',author:'Txllxt TxllxT',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/',changes:'Resized to 1600 pixels wide.'}};
window.DECKS[3].cards[16]=BA17;
var BA18={id:'BA-18',kind:'Oil painting',title:'Painting Takes a Human Form',object:'Self-Portrait as the Allegory of Painting (La Pittura)',playable:true,crumb:'Baroque Period, circa 1600 C.E. – 1750 C.E.',work:'Self-Portrait as the Allegory of Painting (La Pittura)',date:'about 1638–1639 C.E.',location:'Royal Collection',artist:'Artemisia Gentileschi',headline:'Look closely at the painting',
 alt:'Artemisia Gentileschi reaches upward with a brush, wearing a green dress and gold chain.',image:'public/images/artworks/Gentileschi-La-Pittura.jpg',detail:{image:'public/images/artworks/Gentileschi-La-Pittura-Detail.png',alt:'Close view of the angular folds of the green sleeve.',caption:'Detail: the green sleeve and its sharply defined folds.',credit:{word:'Detail photo',url:'https://commons.wikimedia.org/wiki/File:Artemisia_Gentileschi_(Rome_1593-Naples_1652)_-_Self-Portrait_as_the_Allegory_of_Painting_(La_Pittura)_-_RCIN_405551_-_Royal_Collection.jpg',author:'Artemisia Gentileschi',license:'public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/',changes:'User-provided cropped detail.'}},
 intro:'Artemisia Gentileschi painted herself at work as La Pittura, the personification of Painting.',context:[{term:'Iconography',def:'The symbols and objects an artist uses to show who or what a figure is, and the study of them.'},{term:'Personification',def:'The representation of an idea as a person.'},{term:'Palette',def:'A surface on which a painter arranges and mixes colors; also, the range of colors an artist uses or favors.'}],
 clues:[{id:"brush",label:"The raised brush",def:"The brush held up in her right hand, ready to touch the canvas."},{id:"sleeve",label:"The green sleeve",def:"What do the folds of the green sleeve look like where the light catches them?"},{id:"chain",label:"The gold chain and pendant",def:"The gold chain hanging at her chest, with a pendant at its end."}],zones:{brush:[{x0:3,y0:8,x1:34,y1:19}],sleeve:[{x0:56,y0:49,x1:88,y1:75}],chain:[{x0:42,y0:50,x1:56,y1:72}]},
 backward:{scale:{measurement:'An oil painting in the Royal Collection.',setting:'The painting belongs to the Royal Collection.'},material:{text:'Gentileschi painted the self-portrait in oil on canvas.'},detailCaption:'Detail: the green sleeve and its sharply defined folds.',synthesis:{subhead:'The artist at work',title:'An Artist Becomes Painting',text:['Artemisia Gentileschi painted herself at work as La Pittura, the personification of Painting. Her brush, palette and gold chain connect the living artist with an idea often represented as a woman. Artemisia followed the iconography of a famous handbook for artists, which described Painting as a woman with untidy black hair and a gold chain from which hangs a mask, the symbol of imitation.','In the detail, the green sleeve catches light along sharp, angular folds, giving the fabric a crisp, almost stiff appearance. Compare it with the softer, flowing drapery in some Renaissance works you have studied: artists in both periods made varied choices about how cloth could shape a figure.']}},
 imageNote:"The artist Artemisia Gentileschi leans toward her canvas, brush raised, painting herself as the figure of Painting.",
 closing:"Most allegories of Painting show an imagined woman. Why might Gentileschi put her own working body in that role?",
 origin:{points:[{"label": "London", "sub": "court of Charles I", "lat": 51.5072, "lon": -0.1276}],map:"public/maps/BA-18.svg",text:"Artemisia Gentileschi painted this self-portrait during her stay in London, at the court of King Charles I. It is still in the British Royal Collection."},
 sourceNums:[281,410,411],credit:{word:'Photo',url:'https://commons.wikimedia.org/wiki/File:Artemisia_Gentileschi_(Rome_1593-Naples_1652)_-_Self-Portrait_as_the_Allegory_of_Painting_(La_Pittura)_-_RCIN_405551_-_Royal_Collection.jpg',author:'Artemisia Gentileschi',license:'public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/',changes:'Resized to 1600 pixels high.'}};
window.DECKS[3].cards[17]=BA18;
var BA19={id:'BA-19',kind:'Gilded bronze',title:'A Canopy Above the Altar',object:'Baldacchino',playable:true,crumb:'Baroque Period, circa 1600 C.E. – 1750 C.E.',work:'Baldacchino',date:'1624–1635 C.E.',location:'St. Peter’s Basilica, Vatican City',artist:'Gian Lorenzo Bernini and collaborators',headline:'Look closely at the baldacchino',
alt:'A monumental bronze canopy with twisted columns stands above the altar of St. Peter’s Basilica.',image:'public/images/artworks/Bernini-Baldacchino-BA0.jpg',detail:{image:'public/images/artworks/Bernini-Baldacchino-BA1.jpg',alt:'A gilded winged figure on the canopy.',caption:'Detail: a winged figure on the canopy.',credit:{word:'Detail photo',url:'https://commons.wikimedia.org/wiki/File:Saint_Peter%27s_Baldachin.jpg',author:'Wilfredor',license:'CC0 1.0',licenseUrl:'https://creativecommons.org/publicdomain/zero/1.0/',changes:'Resized.'}},detail2:{image:'public/images/artworks/Bernini-Baldacchino-BA2.jpg',alt:'An upward view of the decorated underside and columns.',caption:'Detail: the decorated underside of the canopy.',credit:{word:'Detail photo',url:'https://commons.wikimedia.org/wiki/File:St._Peter%27s_Basilica,_St._Peter%27s_Baldachin_(Bronze_Canopy_over_the_High_Altar),_1623-1634_(48466613112).jpg',author:'Gary Todd',license:'Public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/',changes:'Resized.'}},
intro:'Gian Lorenzo Bernini designed this monumental baldacchino to mark the high altar of St. Peter’s Basilica.',context:[{term:'Baldacchino',pron:'bal-dah-KEE-noh',def:'A canopy placed over an altar or other important place.'},{term:'Solomonic column',def:'A column with a spiraling shaft.'},{term:'Orb',def:'A sphere representing the world. In Christian art, an orb topped by a cross can symbolize the reach of Christianity throughout the world.'}],
clues:[{id:"columns",label:"The four columns",def:"Think back to the straight columns in earlier cases. How do these four differ?"},{id:"canopy",label:"The canopy",def:"The canopy on top, with edges that hang like cloth though cast in bronze."},{id:"cross",label:"The cross at the top",def:"The cross standing on the orb at the very top of the canopy."}],zones:{columns:[{x0:21,y0:42,x1:40,y1:85},{x0:56,y0:42,x1:80,y1:85}],canopy:[{x0:20,y0:29,x1:80,y1:52}],cross:[{x0:43,y0:3,x1:52,y1:13}]},
backward:{scale:{measurement:'Almost 29 meters (about 95 feet) tall.',setting:'St. Peter’s Basilica, Vatican City.'},material:{text:'The baldacchino is made of gilded bronze.'},detailCaption:'Detail: a winged figure on the canopy.',detail2Caption:'Detail: the decorated underside of the canopy.',synthesis:{subhead:'A monumental canopy',title:'A Canopy in Bronze',text:['Gian Lorenzo Bernini designed this monumental baldacchino for Pope Urban VIII to mark the high altar of St. Peter’s Basilica, above the traditional site of Saint Peter’s tomb. Made with collaborators between 1624 and 1635, it rises almost 29 meters—about 95 feet.','Four spiraling bronze columns support a canopy whose hanging edges resemble fabric, even though they are cast in metal. The twisted columns recall earlier marble columns once placed around Peter’s tomb. Gilded details and figures catch the light within the immense church. At the top, a cross crowns an orb representing the world, a symbol of the reach of Christianity throughout the world.']}},
imageNote:"A giant bronze canopy stands over the main altar inside St. Peter’s Basilica, held up by four columns.",
 closing:"Why might Bernini make a bronze canopy so tall and twisting, inside an already vast church, to mark one altar?",
 origin:{points:[{"label": "Rome", "sub": "Saint Peter’s Basilica, Vatican", "lat": 41.9022, "lon": 12.4539}],map:"public/maps/BA-19.svg",text:"Bernini made the bronze canopy for the high altar of Saint Peter’s Basilica, in Rome, where it stands."},
 sourceNums:[282],credit:{word:'Photo',url:'https://commons.wikimedia.org/wiki/File:Baldaquin_Bernin_Saint-Pierre_Vatican.jpg',author:'Jebulon',license:'CC0 1.0',licenseUrl:'https://creativecommons.org/publicdomain/zero/1.0/',changes:'Resized.'}};
window.DECKS[3].cards[18]=BA19;
var BA20={id:'BA-20',kind:'Oil painting',title:'A Company on the Move',object:'The Night Watch',playable:true,crumb:'Baroque Period, circa 1600 C.E. – 1750 C.E.',work:'The Night Watch',date:'1642 C.E.',location:'Rijksmuseum, Amsterdam',artist:'Rembrandt van Rijn',headline:'Look closely at the painting',
alt:'A company of civic guards gathers around two officers, with a young girl illuminated behind them.',image:'public/images/artworks/Rembrandt-Night-Watch-BA0.jpg',detail:{image:'public/images/artworks/Rembrandt-Night-Watch-BA1.jpg',alt:'The lieutenant’s pale costume and the captain’s outstretched hand.',caption:'Detail: the lieutenant’s costume and the captain’s gesture.',credit:{word:'Detail image',url:'https://commons.wikimedia.org/wiki/File:Night_Watch_detail_5.jpg',author:'Rembrandt van Rijn; Rijksmuseum',license:'Public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/',changes:'Resized.'}},detail2:{image:'public/images/artworks/Rembrandt-Night-Watch-BA2.jpg',alt:'The illuminated young girl, with a chicken’s claws visible at her waist.',caption:'Detail: the illuminated girl and the chicken at her waist.',credit:{word:'Detail image',url:'https://commons.wikimedia.org/wiki/File:Night_Watch_detail_4.jpg',author:'Rembrandt van Rijn; Rijksmuseum',license:'Public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/',changes:'Resized.'}},
intro:'Rembrandt painted this group portrait for an Amsterdam civic guard hall.',context:[{term:'Group portrait',def:'A work of art showing several people together.'},{term:'Open composition',def:'Figures in the scene are positioned to turn or face away from the central theme.'},{term:'Impasto',pron:'im-PAH-stoh',def:'Paint applied thickly enough to create a textured surface.'}],
clues:[{id:"hand",label:"The captain’s outstretched hand",def:"The hand of the captain in black, stretched forward as he gives an order."},{id:"lieutenant",label:"The lieutenant in pale clothing",def:"The officer in light-colored clothing walking beside the captain and listening to him."},{id:"girl",label:"A figure behind the guards",def:"Who catches the light among the men behind the officers, and why might she stand out?"}],zones:{hand:[{x0:46,y0:59,x1:52,y1:65}],lieutenant:[{x0:55,y0:47,x1:71,y1:98}],girl:[{x0:24,y0:58,x1:36,y1:87}]},
backward:{scale:{measurement:'A monumental group portrait.',setting:'Rijksmuseum, Amsterdam.'},material:{text:'Rembrandt painted the work in oil on canvas.'},detailCaption:'Detail: the lieutenant’s costume and the captain’s gesture.',detail2Caption:'Detail: the illuminated girl and the chicken at her waist.',synthesis:{subhead:'A civic guard in action',title:'A Group Portrait in Motion',text:['Rembrandt painted this group portrait for an Amsterdam civic guard hall. Captain Frans Banninck Cocq, dressed in black with a red sash, gestures as he directs Lieutenant Willem van Ruytenburch to lead the company forward.','Rather than arranging the guardsmen in a still row, Rembrandt shows them gathering and moving. Light picks out the captain’s hand, the lieutenant’s pale costume, and a young girl in the background. The girl served as the company’s symbolic mascot; the chicken’s claws at her waist refer to the guardsmen’s emblem. Throughout the painting, Rembrandt employed a painting technique called impasto, building up paint to create texture and catch light.']}},
imageNote:"A company of Amsterdam city guards gathers to march out, led by their captain in black and his lieutenant in pale clothing.",
 closing:"Think back to the calm, balanced groups in Renaissance paintings. Why might Rembrandt show a group portrait as a crowd in motion instead of a neat row?",
 origin:{points:[{"label": "Amsterdam", "sub": "civic guard hall", "lat": 52.368, "lon": 4.8975}],map:"public/maps/BA-20.svg",text:"Rembrandt painted this group portrait for the hall of a civic guard company in Amsterdam. It is still in Amsterdam, in the Rijksmuseum."},
 sourceNums:[283,284],credit:{word:'Image',url:'https://commons.wikimedia.org/wiki/File:The_Nightwatch_by_Rembrandt_-_Rijksmuseum.jpg',author:'Rembrandt van Rijn; Rijksmuseum',license:'Public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/',changes:'Resized.'}};
window.DECKS[3].cards[19]=BA20;
var BA21={id:'BA-21',kind:'Architecture',title:'A Baroque Abbey',object:'Melk Abbey',playable:true,crumb:'Baroque Period, circa 1600 C.E. – 1750 C.E.',work:'Melk Abbey',date:'begun 1702 C.E.',location:'Melk, Austria',artist:'Jakob Prandtauer and collaborators',headline:'Look closely at the abbey',
alt:'A yellow and white courtyard façade at Melk Abbey, with a central entrance, pilasters and rooftop balustrades.',image:'public/images/artworks/Prandtauer-Melk-Abbey.jpg',detail:{image:'public/images/artworks/Prandtauer-Melk-Abbey.jpg',alt:'The Melk Abbey courtyard façade.',caption:'Detail 1: the supplied photograph of the abbey façade.',credit:{word:'Photo',url:'https://commons.wikimedia.org/wiki/File:20231227.Stift_Melk.-027.jpg',author:'Bybbisch94',license:'CC BY 4.0',licenseUrl:'https://creativecommons.org/licenses/by/4.0/',changes:'Resized.'}},detail2:{image:'public/images/artworks/Prandtauer-Melk-Abbey.jpg',alt:'The Melk Abbey courtyard façade.',caption:'Detail 2: the supplied photograph of the abbey façade.',credit:{word:'Photo',url:'https://commons.wikimedia.org/wiki/File:20231227.Stift_Melk.-027.jpg',author:'Bybbisch94',license:'CC BY 4.0',licenseUrl:'https://creativecommons.org/licenses/by/4.0/',changes:'Resized.'}},
intro:'Melk Abbey is a Benedictine monastery overlooking the Danube in Austria.',context:[{term:'Façade',pron:'fuh-SAHD',def:'The exterior face of a building, especially its principal front.'},{term:'Pilaster',pron:'pih-LAS-ter',def:'A shallow, column-like feature projecting from a wall.'},{term:'Balustrade',pron:'BAL-uh-strayd',def:'A railing made of a row of small supports topped by a horizontal rail.'}],
clues:[{id:"entrance",label:"The central entrance",def:"The arched doorway at the center of the façade, larger and richer than the windows around it."},{id:"pilasters",label:"The pilasters",def:"The flat column shapes on the wall that divide the façade into tall sections."},{id:"balustrade",label:"The rooftop balustrade",def:"The row of short posts and railing running along the top of the façade."}],zones:{entrance:[{x0:36,y0:68,x1:46,y1:87}],pilasters:[{x0:31,y0:42,x1:38,y1:68},{x0:44,y0:42,x1:52,y1:68}],balustrade:[{x0:0,y0:38,x1:30,y1:46},{x0:54,y0:38,x1:99,y1:46}]},
backward:{scale:{measurement:'A monumental monastery complex.',setting:'Melk, Austria.'},material:{text:'A Baroque monastery complex.'},detailCaption:'Detail 1: the supplied photograph of the abbey façade.',detail2Caption:'Detail 2: the supplied photograph of the abbey façade.',synthesis:{subhead:'A monastery rebuilt',title:'A Grand Baroque Abbey',text:['Melk Abbey is a Benedictine monastery overlooking the Danube in Austria. In 1702 Abbot Berthold Dietmayr began a major rebuilding of the abbey and its church to plans by architect Jakob Prandtauer. Other artists and builders contributed to the grand Baroque complex.','In this courtyard façade, the central entrance is framed by tall pilasters and crowned by a triangular pediment. Repeated windows and a balustrade organize the long exterior, while sculpture and decorative details enrich its appearance.']}},
imageNote:"A courtyard front of Melk Abbey, a monastery high above the Danube River in Austria.",
 closing:"Review the plain, even front of Brunelleschi’s hospital. How does Melk’s façade use repeated parts to feel grander?",
 closingRefs:[{link:"Brunelleschi’s hospital",id:"RE-03"}],
 origin:{points:[{"label": "Melk", "sub": "on the Danube, Austria", "lat": 48.2276, "lon": 15.3304}],map:"public/maps/BA-21.svg",text:"The abbey was rebuilt from 1702 on a rock above the Danube at Melk, in Austria, where it still stands."},
 sourceNums:[285],credit:{word:'Photo',url:'https://commons.wikimedia.org/wiki/File:20231227.Stift_Melk.-027.jpg',author:'Bybbisch94',license:'CC BY 4.0',licenseUrl:'https://creativecommons.org/licenses/by/4.0/',changes:'Resized.'}};
window.DECKS[3].cards[20]=BA21;
var BA22={id:'BA-22',kind:'Ceiling fresco',title:'A Ceiling Opens to the Heavens',object:'The Triumph of Divine Providence',playable:true,crumb:'Baroque Period, circa 1600 C.E. – 1750 C.E.',work:'The Triumph of Divine Providence',date:'1632–1639 C.E.',location:'Palazzo Barberini, Rome',artist:'Pietro da Cortona',headline:'Look closely at the ceiling',
alt:'The Palazzo Barberini ceiling seen from below, with figures, clouds, a leafy wreath and octagonal medallions.',image:'public/images/artworks/Cortona-Barberini-Ceiling-Vertical.jpg',detail:{image:'public/images/artworks/Cortona-Barberini-Mucius-Detail.jpg',alt:'An octagonal medallion showing figures, surrounded by painted sculptural decoration.',caption:'Detail: an octagonal medallion.',credit:{word:'Detail photo',url:'https://commons.wikimedia.org/wiki/File:Pietro_da_cortona,_Trionfo_della_Divina_Provvidenza,_1632-39,_Storia_di_Muzio_scevola_e_il_leone_02.JPG',author:'Sailko',license:'CC BY 3.0',licenseUrl:'https://creativecommons.org/licenses/by/3.0/',changes:'Resized.'}},detail2:{image:'public/images/artworks/Cortona-Barberini-Bees-Detail.jpg',alt:'Three golden bees inside a leafy wreath held by figures.',caption:'Detail: the three bees and the wreath.',credit:{word:'Detail photo',url:'https://commons.wikimedia.org/wiki/File:Pietro_da_cortona,_Trionfo_della_Divina_Provvidenza,_1632-39,_trionfo_09.JPG',author:'Sailko',license:'CC BY 3.0',licenseUrl:'https://creativecommons.org/licenses/by/3.0/'}},
intro:'Pietro da Cortona painted this vast ceiling for the great hall of Palazzo Barberini in Rome.',context:[{term:'Illusionism',def:'The use of artistic techniques to create the appearance of real space, depth, or objects.'},{term:'Medallion',def:'A decorative panel or ornament, often round or oval, containing an image or design.'},{term:'Di sotto in sù',pron:'dee SOHT-toh in soo',def:'A way of painting figures and objects as if seen from below, often making a ceiling appear to open into the sky.'}],
clues:[{id:"bees",label:"The wreath of green leaves",def:"The wreath of green leaves above the central figure."},{id:"frame",label:"The octagonal medallions",def:"The eight-sided medallions around the painted ceiling."},{id:"clouds",label:"The yellow-robed figure in the bright sky",def:"The figure in yellow among the clouds below the wreath."}],zones:{bees:[{x0:40,y0:31,x1:48,y1:44},{x0:53,y0:31,x1:63,y1:44},{x0:46,y0:42,x1:60,y1:47}],frame:[{x0:20,y0:15,x1:36,y1:25},{x0:65,y0:15,x1:81,y1:25},{x0:19,y0:77,x1:36,y1:88},{x0:65,y0:77,x1:82,y1:88}],clouds:[{x0:43,y0:54,x1:61,y1:66}]},
backward:{scale:{measurement:'A monumental ceiling fresco.',setting:'Palazzo Barberini, Rome.'},material:{text:'Painted as a fresco on the ceiling.'},detailCaption:'Detail: an octagonal medallion.',detail2Caption:'Detail: the three bees and the wreath.',synthesis:{subhead:'Power on the ceiling',title:'An Open Sky Above the Palace',text:['Pietro da Cortona painted this vast ceiling for the great hall of Palazzo Barberini in Rome. Completed in 1639, it celebrates Divine Providence and the power of the Barberini family, whose members included Pope Urban VIII.','The three bees are the Barberini family emblem. Figures, clouds and painted architecture appear to extend beyond the ceiling, creating an illusion of open space. The details bring a medallion and the three bees closer to view.']}},
imageNote:"Looking straight up at a palace ceiling in Rome, where figures and clouds seem to float in an open sky above the room.",
 closing:"Why might a powerful family want visitors to look up and feel that the ceiling had opened to the sky?",
 origin:{points:[{"label": "Rome", "sub": "Palazzo Barberini", "lat": 41.9035, "lon": 12.4904}],map:"public/maps/BA-22.svg",text:"Pietro da Cortona painted this ceiling in the great hall of the Palazzo Barberini in Rome, where it remains."},
 sourceNums:[286,287],credit:{word:'Photo',url:'https://commons.wikimedia.org/wiki/File:Ceiling_of_Palazzo_Barberini.jpg',author:'Livioandronico2013',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/',changes:'Resized.'}};
window.DECKS[3].cards[21]=BA22;
var BA23={id:'BA-23',kind:'Architecture',title:'A Hall of Reflections',object:'Hall of Mirrors',playable:true,crumb:'Baroque Period, circa 1600 C.E. – 1750 C.E.',work:'Hall of Mirrors',date:'1678–1684 C.E.',location:'Palace of Versailles, France',artist:'Jules Hardouin-Mansart, architect; Charles Le Brun, ceiling decoration',headline:'Look closely at the hall',
alt:'The Hall of Mirrors, with arched mirrors, chandeliers and a painted vaulted ceiling.',image:'public/images/artworks/Versailles-Hall-Mirrors.jpg',detail:{image:'public/images/artworks/Versailles-Hall-Chandelier.jpg',alt:'A crystal chandelier below the decorated ceiling of the Hall of Mirrors.',caption:'Detail: a chandelier and the decorated ceiling.',credit:{word:'Photo',url:'https://commons.wikimedia.org/wiki/File:Hall_of_Mirrors,_Palace_of_Versailles_chandelier.JPG',author:'© BrokenSphere / Wikimedia Commons',license:'CC BY-SA 3.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/',changes:'Resized.'}},detail2:{image:'public/images/artworks/Versailles-Hall-Ceiling.jpg',alt:'Chandeliers and mirrored arches beneath the hall’s painted ceiling.',caption:'Detail: chandeliers, mirrored arches and ceiling paintings.',credit:{word:'Photo',url:'https://commons.wikimedia.org/wiki/File:Palace_of_Versailles_Hall_of_Mirrors_(27739948843).jpg',author:'Gary Todd',license:'CC0 1.0',licenseUrl:'https://creativecommons.org/publicdomain/zero/1.0/',changes:'Resized.'}},
intro:'Built for Louis XIV, the Hall of Mirrors was designed by architect Jules Hardouin-Mansart.',context:[{term:'Gallery',def:'A long room or passage, often used for display or ceremonial gatherings.'},{term:'Barrel vault',def:'A ceiling or roof formed by a continuous curved arch.'},{term:'Arcade',def:'A series of arches supported by columns or piers.'}],
clues:[{id:"mirrors",label:"The arched mirrors",def:"The tall arched panels of mirror glass lining the wall opposite the windows."},{id:"ceiling",label:"The painted ceiling",def:"The curved ceiling above the hall, covered with paintings in gilded frames."},{id:"chandeliers",label:"The chandeliers",def:"The crystal light fixtures hanging in a line down the length of the hall."}],zones:{mirrors:[{x0:5,y0:4,x1:28,y1:68},{x0:34,y0:22,x1:67,y1:64}],ceiling:[{x0:29,y0:0,x1:86,y1:38}],chandeliers:[{x0:29,y0:0,x1:43,y1:38},{x0:69,y0:30,x1:76,y1:56}]},
backward:{scale:{measurement:'A gallery approximately 73 meters long.',setting:'Palace of Versailles, France.'},material:{text:'A richly decorated architectural interior.'},detailCaption:'Detail: a chandelier and the decorated ceiling.',detail2Caption:'Detail: chandeliers, mirrored arches and ceiling paintings.',synthesis:{subhead:'A royal gallery',title:'Reflections of Royal Power',text:['Built for Louis XIV between 1678 and 1684, the Hall of Mirrors was designed by architect Jules Hardouin-Mansart. Charles Le Brun’s ceiling paintings celebrate the king and his reign.','Seventeen mirrored arches face the windows overlooking the gardens. Their 357 mirror panels reflected light and displayed the achievements of French mirror makers. Crystal chandeliers hang beneath the painted ceiling, adding to the glittering effect of the gallery.']}},
imageNote:"A long, glittering hall in the Palace of Versailles, with mirrors on one wall facing tall windows on the other.",
 closing:"Review Sainte-Chapelle, where walls turned into colored glass. What does this hall use mirrors and light to celebrate instead?",
 closingRefs:[{link:"Sainte-Chapelle",id:"LM-09"}],
 origin:{points:[{"label": "Versailles", "sub": "near Paris", "lat": 48.8049, "lon": 2.1204}],map:"public/maps/BA-23.svg",text:"The Hall of Mirrors was built for Louis XIV in the palace at Versailles, near Paris, where it still stands."},
 sourceNums:[288],credit:{word:'Photo',url:'https://commons.wikimedia.org/wiki/File:Chateau_Versailles_Galerie_des_Glaces.jpg',author:'Myrabella / Wikimedia Commons',license:'CC BY-SA 3.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/',changes:'Resized; original retouched for lens distortion and removal of two people.'}};
window.DECKS[3].cards[22]=BA23;
var BA24={id:'BA-24',kind:'Oil painting',title:'A Journey to the Island of Love',object:'Pilgrimage to the Isle of Cythera',playable:true,crumb:'Baroque Period, circa 1600 C.E. – 1750 C.E.',work:'Pilgrimage to the Isle of Cythera',date:'1717 C.E.',location:'Musée du Louvre, Paris',artist:'Jean-Antoine Watteau',headline:'Look closely at the painting',
alt:'Elegantly dressed couples gather on a wooded hillside beside water, with winged figures and a statue among the trees.',image:'public/images/artworks/Watteau-Cythera.jpg',detail:{image:'public/images/artworks/Watteau-Cythera-Detail1.jpg',alt:'Two couples on a hillside; one man helps a seated woman rise.',caption:'Detail: couples on the hillside.',credit:{word:'Detail image',url:'https://commons.wikimedia.org/wiki/File:Antoine_Watteau_040.jpg',author:'Jean-Antoine Watteau',license:'Public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/',changes:'Resized.'}},detail2:{image:'public/images/artworks/Watteau-Cythera-Detail2.jpg',alt:'A couple with walking staffs and small winged figures.',caption:'Detail: a couple and winged figures.',credit:{word:'Detail image',url:'https://commons.wikimedia.org/wiki/File:Antoine_Watteau_041.jpg',author:'Jean-Antoine Watteau',license:'Public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/',changes:'Resized.'}},
intro:'Watteau presented this painting to the French Royal Academy in 1717.',context:[{term:'Fête galante',pron:'fet gah-LAHNT',def:'A type of painting showing elegantly dressed people enjoying leisure in a park or garden.'},{term:'Pastoral',def:'In art, an idealized image of country life or a peaceful landscape.'},{term:'Rococo',pron:'roh-KOH-koh',def:'An eighteenth-century style often associated with light colors, graceful forms, and themes of pleasure.'}],
clues:[{id:"couples",label:"The couples",def:"Pairs of elegantly dressed men and women, some still seated and some moving away."},{id:"winged",label:"The winged figures",def:"The small winged children flying and walking among the travelers."},{id:"statue",label:"The statue at the right",def:"The flower-covered statue of the goddess of love among the trees at the right."}],zones:{couples:[{x0:43,y0:48,x1:79,y1:85}],winged:[{x0:10,y0:31,x1:25,y1:66},{x0:25,y0:65,x1:32,y1:87}],statue:[{x0:84,y0:31,x1:90,y1:71}]},
backward:{scale:{measurement:'An oil painting in the Louvre.',setting:'Musée du Louvre, Paris.'},material:{text:'Watteau painted the work in oil on canvas.'},detailCaption:'Detail: couples on the hillside.',detail2Caption:'Detail: a couple and winged figures.',synthesis:{subhead:'An island of love',title:'A Journey to Cythera',text:['Watteau presented this painting to the French Royal Academy in 1717. The Academy recognized the subject with a new category, fête galante, for scenes of elegantly dressed people at leisure. Watteau became an important early artist of the Rococo style.','Cythera was associated with Venus, the goddess of love, whose flower-covered statue appears at the right. Winged figures accompany the couples in the landscape. The painting leaves room for interpretation: are the travelers arriving on the island or preparing to leave?']}},
imageNote:"Elegantly dressed couples gather on a hillside by the water, on a journey to Cythera, an island of love.",
 closing:"Review Rubens’s straining men raising the cross. Why might Watteau’s scene feel so different in mood, weight and color?",
 closingRefs:[{link:"Rubens’s straining men raising the cross",id:"BA-13"}],
 origin:{points:[{"label": "Paris", "sub": "French Royal Academy", "lat": 48.8566, "lon": 2.3522}],map:"public/maps/BA-24.svg",text:"Watteau painted this picture in Paris for the French Royal Academy. It is now in the Louvre, also in Paris."},
 sourceNums:[289,290],credit:{word:'Image',url:'https://commons.wikimedia.org/wiki/File:L%27Embarquement_pour_Cyth%C3%A8re,_by_Antoine_Watteau,_from_C2RMF_retouched.jpg',author:'Jean-Antoine Watteau; C2RMF',license:'Public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/',changes:'Resized; source image retouched.'}};
window.DECKS[3].cards[23]=BA24;
var BA25={id:'BA-25',kind:'Oil painting',title:'A Moment at Breakfast',object:'The Breakfast (Le Déjeuner)',playable:true,crumb:'Baroque Period, circa 1600 C.E. – 1750 C.E.',work:'The Breakfast (Le Déjeuner)',date:'1739 C.E.',location:'Musée du Louvre, Paris',artist:'François Boucher',headline:'Look closely at the painting',
alt:'A cropped view of a household at breakfast, with a coffee pot and a child holding a doll.',image:'public/images/artworks/Boucher-Breakfast.jpg',detail:{image:'public/images/artworks/Boucher-Breakfast-Detail.jpg',alt:'A close view of figures gathered around the breakfast table and coffee pot.',caption:'Detail: the breakfast table and figures.',credit:{word:'Detail image',url:'https://commons.wikimedia.org/wiki/File:Boucher_-_Das_Fr%C3%BChst%C3%BCck_-_1739.jpeg',author:'François Boucher',license:'Public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/',changes:'Resized.'}},
intro:'François Boucher painted this scene of a household taking breakfast in 1739.',context:[{term:'Genre painting',def:'A painting that depicts scenes from everyday life.'},{term:'Decorative arts',def:'Objects designed for use and beauty, such as furniture, ceramics, and textiles.'},{term:'Chinoiserie',pron:'sheen-wah-zuh-REE',def:'A European decorative style inspired by interpretations of Chinese art and design.'}],
clues:[{id:"pot",label:"The coffee pot",def:"The shiny metal pot held up by the standing figure as the drink is served."},{id:"doll",label:"The child and doll",def:"The small child holding a doll, part of the family scene but busy playing."},{id:"furniture",label:"The curved furniture",def:"Chairs, shelves and objects shaped with curving lines rather than straight edges."}],zones:{pot:[{x0:49,y0:23,x1:56,y1:41}],doll:[{x0:76,y0:60,x1:94,y1:99}],furniture:[{x0:0,y0:65,x1:16,y1:99}]},
backward:{scale:{measurement:'An oil painting in the Louvre.',setting:'Musée du Louvre, Paris.'},material:{text:'Boucher painted the work in oil on canvas.'},detailCaption:'Detail: the breakfast table and figures.',synthesis:{subhead:'A private moment',title:'Breakfast in a Rococo Interior',text:['François Boucher painted this scene of a household taking breakfast in 1739. The people gather in a richly furnished room, while a child plays nearby. Art historians have interpreted the painting as a genre scene rather than a certain portrait of Boucher’s own family.','The curved furniture and delicate details evoke the fashionable Rococo interior. Small decorative objects also reflect the period’s interest in Asian art and design. Coffee, served from the pot, was a fashionable imported drink in eighteenth-century France.']}},
imageNote:"A household shares breakfast in a fashionable room, where a standing figure serves coffee and a child plays with a doll.",
 closing:"Review Vermeer’s milkmaid in her plain kitchen. What does Boucher’s breakfast room tell you about who these people are and how they wanted to live?",
 closingRefs:[{link:"Vermeer’s milkmaid",id:"BA-01"}],
 origin:{points:[{"label": "Paris", "sub": "", "lat": 48.8566, "lon": 2.3522}],map:"public/maps/BA-25.svg",text:"Boucher painted this scene in Paris in 1739. It is now in the Louvre, also in Paris."},
 sourceNums:[291,292],credit:{word:'Image',url:'https://commons.wikimedia.org/wiki/File:Painting_of_a_family_at_breakfast_by_Fran%C3%A7ois_Boucher.jpg',author:'François Boucher',license:'Public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/',changes:'Cropped source image, resized.'}};
window.DECKS[3].cards[24]=BA25;
var BA26={id:'BA-26',kind:'Architecture and interior decoration',title:'A Room of Silver and Light',object:'Hall of Mirrors, Amalienburg',playable:true,crumb:'Baroque Period, circa 1600 C.E. – 1750 C.E.',work:'Hall of Mirrors, Amalienburg',date:'1734–1739 C.E.',location:'Nymphenburg Park, Munich, Germany',artist:'François de Cuvilliés the Elder and collaborators',headline:'Look closely at the room',
alt:'Amalienburg’s Hall of Mirrors, with tall mirrors, pale blue walls, silver-colored ornament, and a chandelier.',image:'public/images/artworks/Cuvillies-Amalienburg-Mirrors.jpg',detail:{image:'public/images/artworks/Cuvillies-Amalienburg-Detail1.jpg',alt:'Silver-colored figures, foliage and fish decorating the ceiling edge.',caption:'Detail: figures and natural forms in the ceiling decoration.',credit:{word:'Photo',url:'https://commons.wikimedia.org/wiki/File:M%C3%BCnchen_-_Schlosspark_Nymphenburg_Amalienburg_(37911220046).jpg',author:'Fred Romero',license:'CC BY 2.0',licenseUrl:'https://creativecommons.org/licenses/by/2.0/',changes:'Resized.'}},detail2:{image:'public/images/artworks/Cuvillies-Amalienburg-Detail2.jpg',alt:'A glass chandelier and ornamental ceiling in another room at Amalienburg.',caption:'Another interior at Amalienburg: chandelier and ceiling ornament.',credit:{word:'Photo',url:'https://commons.wikimedia.org/wiki/File:M%C3%BCnchen_-_Schlosspark_Nymphenburg_Amalienburg_(37254954804).jpg',author:'Fred Romero',license:'CC BY 2.0',licenseUrl:'https://creativecommons.org/licenses/by/2.0/',changes:'Resized.'}},
intro:'Amalienburg was built as a hunting lodge in Nymphenburg Park for Maria Amalia and Charles Albert of Bavaria.',context:[{term:'Rocaille',pron:'roh-KYE',def:'Curving, often asymmetrical ornament inspired by shells and other natural forms.'},{term:'Stucco',def:'A plaster-like material that can be shaped into architectural decoration.'},{term:'Window reveal',def:'The visible side of a wall between its surface and a recessed window frame.'}],
clues:[{id:"mirrors",label:"The tall mirrors",def:"The tall mirrors set between the windows, reflecting light and the garden outside."},{id:"decoration",label:"The silvered decoration",def:"The silver-colored ornament of branches, figures and curls spreading over walls and ceiling."},{id:"chandelier",label:"The chandelier",def:"The glass chandelier hanging at the center of the round room."}],zones:{mirrors:[{x0:2,y0:16,x1:17,y1:76},{x0:30,y0:26,x1:47,y1:76},{x0:64,y0:22,x1:80,y1:77}],decoration:[{x0:1,y0:0,x1:95,y1:26}],chandelier:[{x0:43,y0:0,x1:68,y1:45}]},
backward:{scale:{measurement:'A circular room in a hunting lodge.',setting:'Nymphenburg Park, Munich.'},material:{text:'The room includes stucco and carved decorative work.'},detailCaption:'Detail: figures and natural forms in the ceiling decoration.',detail2Caption:'Another interior at Amalienburg: chandelier and ceiling ornament.',synthesis:{subhead:'A Rococo pavilion',title:'A Room That Reflects the Garden',text:['Amalienburg was built as a hunting lodge in Nymphenburg Park for Maria Amalia and Charles Albert of Bavaria. François de Cuvilliés designed its architecture and decoration, working with craftspeople including stucco artist Johann Baptist Zimmermann.','In the circular Hall of Mirrors, tall mirrors reflect the windows, garden, and delicate silver-colored ornament. Branches, figures, and curling forms spread across pale blue walls and the ceiling. Together they create the light, playful effect associated with Rococo interiors. The second detail shows another interior in the pavilion.']}},
imageNote:"A round room in a small hunting lodge near Munich, lined with mirrors and covered in silver ornament on pale blue walls.",
 closing:"Review the Hall of Mirrors at Versailles. How does this small, round room create a lighter, more playful effect?",
 closingRefs:[{link:"Hall of Mirrors at Versailles",id:"BA-23"}],
 origin:{points:[{"label": "Munich", "sub": "Nymphenburg Park", "lat": 48.1563, "lon": 11.4983}],map:"public/maps/BA-26.svg",text:"The lodge was built in Nymphenburg Park, at Munich in Bavaria, where it still stands."},
 sourceNums:[293,294],credit:{word:'Photo',url:'https://commons.wikimedia.org/wiki/File:M%C3%BCnchen_-_Schlosspark_Nymphenburg_Amalienburg_(37254951744).jpg',author:'Fred Romero',license:'CC BY 2.0',licenseUrl:'https://creativecommons.org/licenses/by/2.0/',changes:'Resized.'}};
window.DECKS[3].cards[25]=BA26;
var BA27={id:'BA-27',kind:'Architecture',title:'A Church Built from a Vow',object:'Karlskirche (Church of St. Charles Borromeo)',playable:true,crumb:'Baroque Period, circa 1600 C.E. – 1750 C.E.',work:'Karlskirche (Church of St. Charles Borromeo)',date:'1716–1737 C.E.',location:'Vienna, Austria',artist:'Johann Bernhard Fischer von Erlach and Joseph Emanuel Fischer von Erlach',headline:'Look closely at the church',
alt:'Karlskirche in Vienna, with a green dome, a columned porch, and two tall freestanding columns.',image:'public/images/artworks/Fischer-Karlskirche.jpg',detail:{image:'public/images/artworks/Fischer-Karlskirche-Detail.jpg',alt:'One column of Karlskirche with a spiraling band of carved figures and a small structure at its top.',caption:'Detail: a column with carved scenes and its lantern.',credit:{word:'Photo',url:'https://commons.wikimedia.org/wiki/File:Wien_-_Argentinierstra%C3%9Fe_-_View_North_on_Karlskirche_1716-37_by_Johann_Bernhard_Fischer_von_Erlach_II.jpg',author:'Txllxt TxllxT',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/',changes:'Resized.'}},detail2:{image:'public/images/artworks/Fischer-Karlskirche-Detail.jpg',alt:'One column of Karlskirche with a spiraling band of carved figures and a small structure at its top.',caption:'Detail 2: the same supplied view of the column.',credit:{word:'Photo',url:'https://commons.wikimedia.org/wiki/File:Wien_-_Argentinierstra%C3%9Fe_-_View_North_on_Karlskirche_1716-37_by_Johann_Bernhard_Fischer_von_Erlach_II.jpg',author:'Txllxt TxllxT',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/',changes:'Resized.'}},
intro:'During a plague in Vienna in 1713, Emperor Charles VI vowed to build a church dedicated to Saint Charles Borromeo if the epidemic ended.',context:[{term:'Votive',pron:'VOH-tiv',def:'Made or offered in fulfillment of a religious vow.'},{term:'Triumphal column',def:'A tall freestanding monument that commemorates a person, event, or achievement.'},{term:'Lantern',def:'A small structure at the top of a dome or tower, often with openings that admit light.'}],
clues:[{id:"columns",label:"The twin columns",def:"The two freestanding columns flanking the entrance, wrapped in spiraling bands of carved scenes."},{id:"porch",label:"The entrance porch",def:"The columned porch with a triangular top at the center of the front."},{id:"dome",label:"The dome and lantern",def:"The green dome and the small structure with windows standing on top of it."}],zones:{columns:[{x0:25,y0:15,x1:35,y1:80},{x0:62,y0:15,x1:72,y1:80}],porch:[{x0:35,y0:50,x1:61,y1:80}],dome:[{x0:38,y0:10,x1:59,y1:50}]},
backward:{scale:{measurement:'A monumental church in Vienna.',setting:'Vienna, Austria.'},material:{text:'A Baroque church with carved stone decoration.'},detailCaption:'Detail: a column with carved scenes and its lantern.',detail2Caption:'Detail 2: the same supplied view of the column.',synthesis:{subhead:'A vow after the plague',title:'A Church for Saint Charles',text:['During a plague in Vienna in 1713, Emperor Charles VI vowed to build a church dedicated to Saint Charles Borromeo if the epidemic ended. Johann Bernhard Fischer von Erlach designed Karlskirche; after his death, his son Joseph Emanuel continued the work. The church was consecrated in 1737.','The entrance combines a classical temple-like porch with a dome and two monumental columns. Spiraling bands of carved scenes on the columns tell stories from the life of Saint Charles Borromeo. The columns recall ancient Roman monuments such as Trajan’s Column.']}},
imageNote:"A domed church in Vienna, with a temple-like porch at the center and two tall columns standing on either side.",
 closing:"Fischer von Erlach joined a temple porch, a dome and two giant columns in one front. Why might a church built from a vow combine so many different forms?",
 origin:{points:[{"label": "Vienna", "sub": "Austria", "lat": 48.1982, "lon": 16.3718}],map:"public/maps/BA-27.svg",text:"The Karlskirche was built in Vienna between 1716 and 1737, where it still stands."},
 sourceNums:[295],credit:{word:'Photo',url:'https://commons.wikimedia.org/wiki/File:Karlskirche_(Vienna,_Austria).jpg',author:'Rizka',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/',changes:'Resized.'}};
window.DECKS[3].cards[26]=BA27;
var BA28={id:'BA-28',kind:'Sculpture',title:'A Vision in Marble',object:'Ecstasy of Saint Teresa',playable:true,crumb:'Baroque Period, circa 1600 C.E. – 1750 C.E.',work:'Ecstasy of Saint Teresa',date:'1647–1652 C.E.',location:'Cornaro Chapel, Santa Maria della Vittoria, Rome',artist:'Gian Lorenzo Bernini',headline:'Look closely at the sculpture',
alt:'A marble angel stands beside Saint Teresa, who reclines in deeply folded robes before golden rays.',image:'public/images/artworks/Bernini-Teresa-Ecstasy.jpg',detail:{image:'public/images/artworks/Bernini-Teresa-Detail1.jpg',alt:'Close view of Saint Teresa’s face and the folds of her carved robe.',caption:'Detail: Teresa’s expression and carved drapery.',credit:{word:'Photo',url:'https://commons.wikimedia.org/wiki/File:%C3%89xtasis_de_Santa_Teresa,_Gian_Lorenzo_Bernini,_Roma,_Italia,_2019_02.jpg',author:'Benjamín Núñez González',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/',changes:'Resized.'}},detail2:{image:'public/images/artworks/Bernini-Teresa-Detail2.jpg',alt:'The angel’s hand holding an arrow.',caption:'Detail: the angel’s hand and arrow.',credit:{word:'Photo',url:'https://commons.wikimedia.org/wiki/File:%C3%89xtasis_de_Santa_Teresa,_Gian_Lorenzo_Bernini,_Roma,_Italia,_2019_16.jpg',author:'Benjamín Núñez González',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/',changes:'Resized.'}},
intro:'Bernini created this sculpture for the Cornaro Chapel in Rome.',context:[{term:'Sculpture in the round',def:'A three-dimensional sculpture that is freestanding rather than attached to a flat background.'},{term:'Undercutting',def:'A carving technique that removes material beneath projecting forms, creating depth and shadow.'},{term:'Theatricality',def:'The use of dramatic effects, like those of a stage, to engage a viewer.'}],
clues:[{id:"expression",label:"Teresa’s expression",def:"Teresa’s upturned face, with half-closed eyes and parted lips."},{id:"folds",label:"Teresa’s robe",def:"How deep do the folds of her robe go, and how do the shadows inside them look?"},{id:"angel",label:"The angel",def:"The smiling angel standing beside Teresa, holding an arrow pointed toward her."}],zones:{expression:[{x0:61,y0:39,x1:77,y1:53}],folds:[{x0:20,y0:44,x1:89,y1:77}],angel:[{x0:5,y0:18,x1:59,y1:62}]},
backward:{scale:{measurement:'A marble sculpture group in the Cornaro Chapel.',setting:'Santa Maria della Vittoria, Rome.'},material:{text:'Bernini carved the figures in marble; golden rays stand behind them.'},detailCaption:'Detail: Teresa’s expression and carved drapery.',detail2Caption:'Detail: the angel’s hand and arrow.',synthesis:{subhead:'A vision staged in stone',title:'A Spiritual Experience in Marble',text:['Bernini created this sculpture for the Cornaro Chapel in Rome. It represents a spiritual experience described by Saint Teresa of Ávila, in which an angel pierced her heart with a fiery arrow of divine love.','Teresa’s expression and the deeply carved folds of her robe convey the intensity of the moment. Bernini used undercutting to make the folds project and cast deep shadows. Behind the figures, golden rays and light from a concealed window help turn the chapel into a dramatic setting that brings sculpture and architecture together.']}},
imageNote:"Saint Teresa lies back on a cloud, eyes half-closed, as an angel stands over her holding an arrow, with golden rays above.",
 closing:"Review Maderno’s Saint Cecilia, lying perfectly still. Why might Bernini use light, rays and churning drapery to make this saint’s experience feel like a scene on a stage?",
 closingRefs:[{link:"Maderno’s Saint Cecilia",id:"BA-09"}],
 origin:{points:[{"label": "Rome", "sub": "Santa Maria della Vittoria", "lat": 41.9047, "lon": 12.4945}],map:"public/maps/BA-28.svg",text:"Bernini made this sculpture for the Cornaro Chapel in the church of Santa Maria della Vittoria in Rome, where it remains."},
 sourceNums:[296,297],credit:{word:'Photo',url:'https://commons.wikimedia.org/wiki/File:Bernini_-_Santa_Teresa_em_extase.jpg',author:'Sailko',license:'CC BY 2.5',licenseUrl:'https://creativecommons.org/licenses/by/2.5/',changes:'Resized.'}};
window.DECKS[3].cards[27]=BA28;
var BA29={id:'BA-29',kind:'Architecture',title:'A Church That Curves',object:'San Carlo alle Quattro Fontane',playable:true,crumb:'Baroque Period, circa 1600 C.E. – 1750 C.E.',work:'San Carlo alle Quattro Fontane',date:'begun 1638 C.E.',location:'Rome, Italy',artist:'Francesco Borromini',headline:'Look closely at the church',
alt:'The undulating front of San Carlo alle Quattro Fontane, with columns and statues.',image:'public/images/artworks/Borromini-San-Carlo.jpg',detail:{image:'public/images/artworks/Borromini-San-Carlo-Detail1.jpg',alt:'A closer view of the church front with statues between columns.',caption:'Detail: statues and columns on the church front.',credit:{word:'Photo',url:'https://commons.wikimedia.org/wiki/File:Borromini,_Francesco_-_San_Carlo_alle_Quatro_Fontane_Rome.JPG',author:'Oursana',license:'CC0 1.0',licenseUrl:'https://creativecommons.org/publicdomain/zero/1.0/',changes:'Resized.'}},detail2:{image:'public/images/artworks/Borromini-San-Carlo-Detail2.jpg',alt:'A black-and-white view through an arch into the cloister courtyard.',caption:'Detail: the cloister courtyard and covered walkways.',credit:{word:'Photo',url:'https://commons.wikimedia.org/wiki/File:Borromini_San_Carlo_alle_Quatro_Fontane_Courtyard.jpg',author:'NateBergin',license:'CC BY 4.0',licenseUrl:'https://creativecommons.org/licenses/by/4.0/',changes:'Resized.'}},
intro:'Francesco Borromini designed this small church and adjoining convent for the Trinitarian religious order in Rome.',context:[{term:'Concave',def:'Curving inward, like the inside of a bowl.'},{term:'Convex',def:'Curving outward, like the outside of a bowl.'},{term:'Cloister',def:'A covered walkway around a courtyard, often part of a monastery or convent.'}],
clues:[{id:"concave",label:"The side sections",def:"Do the sections on either side of the door bend toward you or away from you?"},{id:"convex",label:"The center section",def:"The middle section of the façade, above and around the main door."},{id:"statue",label:"The central statue",def:"The statue set into the wall above the main entrance."}],zones:{concave:[{x0:18,y0:20,x1:40,y1:47},{x0:68,y0:20,x1:90,y1:47}],convex:[{x0:40,y0:40,x1:67,y1:66}],statue:[{x0:46,y0:52,x1:58,y1:62}]},
backward:{scale:{measurement:'A small church and adjoining convent.',setting:'Rome, Italy.'},material:{text:'The church front has sculpted stone architectural decoration.'},detailCaption:'Detail: statues and columns on the church front.',detail2Caption:'Detail: the cloister courtyard and covered walkways.',synthesis:{subhead:'Architecture in motion',title:'Curves in Stone',text:['Francesco Borromini designed this small church and adjoining convent for the Trinitarian religious order in Rome. Work on the church began in 1638, and it was consecrated in 1646. The front was built later and remained unfinished when Borromini died in 1667.','Its front moves inward and outward in a sequence of concave and convex curves, creating a sense of motion in stone. The detail of the cloister shows another part of the complex: a small courtyard surrounded by covered walkways.']}},
imageNote:"The front of a small church on a street corner in Rome, with columns and statues.",
 closing:"Review the flat, calm front of Brunelleschi’s hospital. Why might Borromini want a stone wall to look as if it moves?",
 closingRefs:[{link:"Brunelleschi’s hospital",id:"RE-03"}],
 origin:{points:[{"label": "Rome", "sub": "near the Quirinal", "lat": 41.9015, "lon": 12.4901}],map:"public/maps/BA-29.svg",text:"Borromini designed this church for the Trinitarian order in Rome, where it still stands."},
 sourceNums:[298],credit:{word:'Photo',url:'https://commons.wikimedia.org/wiki/File:San_Carlo_alle_Quattro_Fontane_-_Front.jpg',author:'Architas',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/',changes:'Resized.'}};
window.DECKS[3].cards[28]=BA29;
var BA30={id:'BA-30',kind:'Oil painting',title:'A Mystery in Arcadia',object:'Et in Arcadia Ego (The Arcadian Shepherds)',playable:true,crumb:'Baroque Period, circa 1600 C.E. – 1750 C.E.',work:'Et in Arcadia Ego (The Arcadian Shepherds)',date:'about 1638 C.E.',location:'Musée du Louvre, Paris',artist:'Nicolas Poussin',headline:'Look closely at the painting',
alt:'Three shepherds and a woman gather around an inscribed tomb in an idealized landscape.',image:'public/images/artworks/Poussin-Arcadia.jpg',detail:{image:'public/images/artworks/Poussin-Arcadia-Detail1.jpg',alt:'Shepherds point toward the inscription on the tomb.',caption:'Detail: the shepherds and the inscription.',credit:{word:'Photo',url:'https://commons.wikimedia.org/wiki/File:Nicolas_poussin,_i_pastori_in_arcadia_(et_in_arcadia_ego),_1638-40_ca._03.jpg',author:'Sailko',license:'CC BY 3.0',licenseUrl:'https://creativecommons.org/licenses/by/3.0/',changes:'Resized.'}},detail2:{image:'public/images/artworks/Poussin-Arcadia-Detail2.png',alt:'Circular crop of the standing woman’s face.',caption:'Detail: the standing woman’s face.',credit:{word:'Detail image',url:'https://commons.wikimedia.org/wiki/File:Et_in_arcadia_ego_icon_for_wikiportal.png',author:'Witcher of Izalith',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/',changes:'Circular crop in source image.'}},
intro:'Poussin shows shepherds gathered around a tomb in Arcadia, an imagined land of peaceful country life.',context:[{term:'Linear',def:'An approach to art that emphasizes clear outlines and defined forms.'},{term:'Painterly',def:'An approach to painting that emphasizes the effects of brushwork, color, and changing edges.'},{term:'Arcadian landscape',def:'An idealized scene of peaceful country life, inspired by the ancient literary idea of Arcadia.'}],
clues:[{id:"inscription",label:"The inscription on the tomb",def:"The Latin words carved on the side of the tomb, which one shepherd traces with his finger."},{id:"gestures",label:"The shepherds’ gestures",def:"The pointing and leaning of the shepherds as they gather around the tomb."},{id:"woman",label:"The standing woman",def:"The calm woman standing at the right, one hand resting on a shepherd’s shoulder."}],zones:{inscription:[{x0:37,y0:47,x1:59,y1:63}],gestures:[{x0:37,y0:49,x1:63,y1:73}],woman:[{x0:60,y0:22,x1:77,y1:92}]},
backward:{scale:{measurement:'An oil painting in the Louvre.',setting:'Musée du Louvre, Paris.'},material:{text:'Poussin painted the work in oil on canvas.'},detailCaption:'Detail: the shepherds and the inscription.',detail2Caption:'Detail: the standing woman’s face.',synthesis:{subhead:'A landscape and a riddle',title:'Even in Arcadia',text:['Poussin shows shepherds gathered around a tomb in Arcadia, an imagined land of peaceful country life. Their gestures draw attention to the Latin inscription: “Et in Arcadia ego,” literally “And in Arcadia I.”','The incomplete phrase invites interpretation. One common reading imagines Death speaking: even in an idyllic place, life ends. The balanced arrangement and clearly defined figures reflect Poussin’s interest in the art of ancient Greece and Rome. Poussin’s linear approach gives the figures clear outlines and defined forms. Compare it with the more painterly brushwork in Hals’s The Laughing Cavalier, where visible strokes help suggest fabric and texture.']}},
imageNote:"Three shepherds and a woman gather around a stone tomb in a peaceful countryside, studying the words carved on it.",
 closing:"Review Watteau’s carefree travelers to the island of love. Why might Poussin set a tomb in the middle of a peaceful, happy land?",
 closingRefs:[{link:"Watteau’s carefree travelers",id:"BA-24"}],
 origin:{points:[{"label": "Rome", "sub": "where Poussin worked", "lat": 41.9028, "lon": 12.4964}],map:"public/maps/BA-30.svg",text:"Nicolas Poussin, a French painter who spent most of his career in Rome, painted this picture there. It is now in the Louvre in Paris."},
 sourceNums:[299,300],credit:{word:'Image',url:'https://commons.wikimedia.org/wiki/File:Nicolas_Poussin_-_Et_in_Arcadia_ego_(deuxi%C3%A8me_version).jpg',author:'Nicolas Poussin',license:'Public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/',changes:'Resized.'}};
window.DECKS[3].cards[29]=BA30;
var EM14={id:"EM-14",kind:"Ivory carving",title:"Looking Back to Rome",object:"Back cover of the Lorsch Gospels",playable:true,
 crumb:"Early Medieval Period, circa 300 C.E. \u2013 900 C.E.",
 work:"Back cover of the Lorsch Gospels (Christ between two angels)",date:"about 810 C.E.",location:"Museo Sacro, Vatican City (made at Charlemagne\u2019s court, probably Aachen)",artist:"artist unknown (Charlemagne\u2019s court school)",
 headline:"Look closely at the carved panels",
 alt:"Five carved ivory plaques fitted together on a dark background. Across the top, two flying angels hold a round medallion with a cross between them. Below, three tall panels stand side by side: a winged angel with a staff at the left, Christ in the center standing on animals and holding a book, and a winged angel with a staff at the right. A long strip across the bottom shows small figures in a row, with a seated man at the left and a seated woman with a child at the right.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Lorsch-Ivory-Cover.jpg",
 imageNote:"Five carved ivory plaques, set side by side to make one book cover.",
 detail:{image:"public/images/artworks/Lorsch-Angel-Detail.jpg",alt:"A close view of one ivory plaque held in a twisted metal frame. A winged angel with a nimbus and curly hair stands under a round arch, holding a tall staff. The long robe is carved with soft folds, and a band of tiny beads runs around the arch.",caption:"Detail: the angel on the left, with curled hair and heavy drapery folds carved in ivory",credit:{word:"Detail photo",url:"https://commons.wikimedia.org/wiki/File:Ivory_back_cover_-_Codex_Aureus_of_Lorsch_(c._778-820)_Vatican_Library.jpg",author:"Carolingian court school (photograph from Bibliotheca Laureshamensis digital)",license:"Public domain",licenseUrl:"https://creativecommons.org/publicdomain/mark/1.0/",changes:"Cropped from the main image."}},
 size:"",
 intro:"This book cover was carved from ivory about 810 C.E. at the court of Charlemagne, the Frankish king who united much of western Europe. He deliberately revived the art of ancient Rome, and his court carvers studied Roman sculptures and imitated their techniques: the heavy folds of the robes, the arch-and-column framing around each figure, and the arrangement of figures across five joined panels.",
 context:[{term:"Carolingian",pron:"care-oh-LIN-jee-un",def:"Of or relating to the dynasty of Charlemagne and his successors, who ruled much of western Europe from about 750 to 900 C.E. and sponsored a deliberate revival of Roman art and learning."},{term:"Drapery",pron:"",def:"The representation of cloth or clothing in a work of art, especially the folds and creases that suggest the shape of the body beneath."},{term:"Classical",pron:"",def:"Of or from ancient Greek or Roman art and culture, or imitating their forms."}],
 clues:[{id:"drapery",label:"Classical drapery",def:"Deep carved folds imitating Roman sculptural robes"},{id:"plaques",label:"Five-part composition",def:"Five ivory plaques fitted together in a single frame"},{id:"arch",label:"Triumphal arch framing",def:"Arch-and-column structure borrowed from Roman triumphal arches"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.",{head:"Choose two.",body:"Write at least one sentence about the feature. Try to use a Word to Know."}],
 closing:"Why might carvers in Charlemagne\u2019s time copy the look of much older Roman ivories?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. Heavy robe folds, plaques in a frame and figures under arches are features a detective can carry to the next case.",
 origin:{points:[{"label": "Aachen", "sub": "Charlemagne’s court", "lat": 50.7747, "lon": 6.0839}],map:"public/maps/EM-14.svg",text:"The ivory cover was carved about 810 C.E. by artists at Charlemagne’s court, probably at Aachen. It is now in Vatican City."},
 sourceNums:[24,25,27],
 credit:{word:"Photo",url:"https://commons.wikimedia.org/wiki/File:Ivory_back_cover_-_Codex_Aureus_of_Lorsch_(c._778-820)_Vatican_Library.jpg",author:"Carolingian court school (photograph from Bibliotheca Laureshamensis digital)",license:"Public domain",licenseUrl:"https://creativecommons.org/publicdomain/mark/1.0/"}};
var EM05={id:"EM-05",kind:"Icon painting",title:"Face to Face",object:"Saint Peter icon",playable:true,
 crumb:"Early Medieval Period, circa 300 C.E. \u2013 900 C.E.",
 work:"Saint Peter (icon)",date:"about 600 C.E.",location:"Saint Catherine\u2019s Monastery, Mount Sinai, Egypt",artist:"artist unknown",
 headline:"Look closely at the saint\u2019s face",
 alt:"A painting of a gray-haired, bearded man shown from the chest up, facing the viewer. A large gold nimbus glows behind his head. He wears a white robe and holds a tall staff with a cross and a bundle of keys. Above him, three small round portraits sit in a row against a dark background, with carved columns at each side.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Saint-Peter-Sinai.jpg",
 imageNote:"An upright panel about 93 cm (37 in) tall, with three small round portraits across the top.",
 detail:{image:"public/images/artworks/Saint-Peter-Detail.jpg",alt:"A close view of white and gray robe folds painted with thick, streaky strokes. Several thin dark keys lie against a darker patch near the center, and a pale orange hand curls beneath them. Small flecks of paint are missing across the surface.",caption:"Detail: Peter\u2019s keys and hand, framed by the folds of his white robe",credit:{word:"Detail photo",url:"https://commons.wikimedia.org/wiki/File:Saint_Peter-Sinai_(6th_Century).jpg",author:"Unknown artist (photograph by Michel Bakni)",license:"Public domain",licenseUrl:"https://creativecommons.org/publicdomain/mark/1.0/"}},
 size:"",
 intro:"This icon of Saint Peter was painted about 600 C.E. by an unknown artist, who mixed colored pigments into hot wax, a method called encaustic. It was kept at Saint Catherine\u2019s Monastery on Mount Sinai, where its remote setting helped it survive. Peter holds a cross-topped staff and keys. The painter gives him a calm, direct gaze and a gold nimbus, so the panel seems to look back at you.",
 context:[{term:"Icon",pron:"",def:"A holy picture, usually painted on a wooden panel, made for prayer."},{term:"Encaustic",pron:"en-KAW-stik",def:"A painting technique in which colored pigments are mixed with heated wax and applied to a surface."},{term:"Nimbus",pron:"",def:"A round disk of gold or yellow light placed behind the head of a figure, to signify holiness. A square nimbus often signifies the holy person is still living at the time the work was created."},{term:"Roundel",pron:"",def:"A small circular frame holding a portrait."}],
 clues:[{id:"nimbus",label:"Gold nimbus",def:"A large gold disk behind the head"},{id:"frontal",label:"Frontal gaze",def:"Eyes that look straight out at you"},{id:"roundel",label:"Roundel portraits",def:"Three small circles across the top, each holding a face"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.","Choose any two features to write about. For each, write at least one sentence about your own observations or what you find most interesting."],
 closing:"How does the painter make a flat panel feel like a living person who is looking back at you?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. A gold nimbus, a direct stare and small round portraits are features a detective can carry to the next case.",
 origin:{points:[{"label": "Mount Sinai", "sub": "Saint Catherine’s Monastery, Egypt", "lat": 28.5559, "lon": 33.976}],map:"public/maps/EM-05.svg",text:"This icon has been kept at Saint Catherine’s Monastery on Mount Sinai, in Egypt, for about 1,400 years. Some scholars think it was painted in Constantinople and sent there."},
 sourceNums:[29,30,31],
 credit:{word:"Photo",url:"https://commons.wikimedia.org/wiki/File:Saint_Peter-Sinai_(6th_Century).jpg",author:"Unknown artist (photograph by Michel Bakni)",license:"Public domain",licenseUrl:"https://creativecommons.org/publicdomain/mark/1.0/"}};
var EM06={id:"EM-06",kind:"Manuscript page",title:"Letters as Pictures",object:"Lindisfarne Gospels, Matthew page",playable:true,
 crumb:"Early Medieval Period, circa 300 C.E. \u2013 900 C.E.",
 work:"Lindisfarne Gospels, opening page of Matthew (folio 27r)",date:"about 700 C.E.",location:"British Library, London (made on Lindisfarne, England)",artist:"probably Eadfrith, bishop of Lindisfarne",
 headline:"Look closely at the letters",
 alt:"A page from a hand-copied Gospel book. The first letters of the Latin word Liber are huge and curl down the left side, packed with colorful knots, spirals and tiny animal heads. The rest of the word and the lines below are tall, dark capitals set in colored panels. Rows of tiny red dots trace the letters, and a woven border frames the right and bottom edges.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Lindisfarne-Incipit.jpg",
 imageNote:"A single upright page, about 36.5 cm (14\u00bd in) tall, from a book of 259 leaves.",
 detail:{image:"public/images/artworks/Lindisfarne-Matthew.jpg",alt:"A page from the same book. A seated man with a gray-blue beard and a gold nimbus draws on a board. He wears a green robe marked with red fold lines and a purple sleeve, and sits on an orange cushion. A winged figure with a trumpet hovers above him, and a second figure peers out from behind a red curtain.",caption:"Detail: a different page from the same book, with Saint Matthew, a winged figure above him and a second figure behind a curtain",credit:{word:"Detail photo",url:"https://commons.wikimedia.org/wiki/File:St._Matthew_-_Lindisfarne_Gospels_(710-721),_f.25v_-_BL_Cotton_MS_Nero_D_IV.jpg",author:"Eadfrith of Lindisfarne (presumed); image from the British Library",license:"CC0",licenseUrl:"https://creativecommons.org/publicdomain/zero/1.0/"}},
 size:"",
 intro:"This page opens the Gospel of Matthew in a hand-copied book made on Lindisfarne, an island off the coast of England, about 700 C.E. The maker was probably Eadfrith, the island\u2019s bishop, working to honor God and Saint Cuthbert. There is no scene here, only letters and patterns: the first letters of the Latin word Liber, meaning \u201cbook,\u201d swell into giant forms packed with woven knots, spirals and tiny animal heads.",
 context:[{term:"Manuscript",pron:"",def:"A book or document written out by hand."},{term:"Illuminated",pron:"",def:"Decorated by hand with colors, patterns or gold."},{term:"Interlace",pron:"",def:"A pattern of bands that weave over and under one another in an unbroken line."}],
 clues:[{id:"giant",label:"Giant first letters",def:"The opening letters are vastly larger than the rest of the text"},{id:"interlace",label:"Interlace knots",def:"Ribbons weaving over and under in tight, continuous knots"},{id:"dots",label:"Rows of red dots",def:"Tiny red dots outlining the edges of letters and shapes"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.",{head:"Choose two.",body:"Write at least one sentence about the feature. Try to use a Word to Know."}],
 closing:"Why might the maker have decorated the first words of the Gospel more richly than anything else on the page?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. Giant letters, interlace knots and red dotted outlines are features a detective can carry to the next case.",
 origin:{points:[{"label": "Lindisfarne", "sub": "island off northeast England", "lat": 55.669, "lon": -1.8007}],map:"public/maps/EM-06.svg",text:"The book was made on Lindisfarne, a small island off the northeast coast of England, about 700 C.E. It is now in London."},
 sourceNums:[32,33,172],
 credit:{word:"Photo",url:"https://commons.wikimedia.org/wiki/File:LindisfarneFol27rIncipitMatt.jpg",author:"Eadfrith of Lindisfarne (presumed); image from the British Library",license:"Public domain",licenseUrl:"https://creativecommons.org/publicdomain/mark/1.0/"}};
var EM15={id:"EM-15",kind:"Metalwork",title:"Patterns in Wire",object:"Ardagh Chalice (copy)",playable:true,
 crumb:"Early Medieval Period, circa 300 C.E. \u2013 900 C.E.",
 work:"Ardagh Chalice (early 20th-century copy)",date:"original about 750 C.E.",location:"The Metropolitan Museum of Art, New York (original in Dublin)",artist:"original by an unknown Irish maker",
 headline:"Look closely at the cup",
 alt:"A wide silver cup with two handles, seen from a slight angle, standing on a round, flaring foot. A band of gold-colored woven patterns circles the bowl just below the rim, dotted with round blue and red studs. Beside a handle, three larger studs sit on a cloverleaf-shaped panel. The rest of the bowl is smooth, plain silver with faint engraved letters.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Ardagh-Chalice.jpg",
 imageNote:"An early-20th-century copy of the Ardagh Chalice. The original was made in Ireland about 750 C.E.",
 detail:{image:"public/images/artworks/Ardagh-Chalice-Detail.jpg",alt:"A close view of one handle and the panels around it. Small squares of blue and red enamel are set in rows on the handle. Next to it, three round studs in blue, red and green sit on a cloverleaf panel packed with tiny woven wire patterns.",caption:"Detail: fine twisted wires form woven panels and colored enamel studs sit beside them, around one of the handles",credit:{word:"Detail photo",url:"https://commons.wikimedia.org/wiki/File:The_Ardagh_Chalice_MET_tem07658s2.jpg",author:"The Metropolitan Museum of Art (Rogers Fund, 1906)",license:"CC0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/",changes:"Cropped from the Commons file."}},
 size:"",
 intro:"The Ardagh Chalice is a silver cup made in Ireland around 750 C.E., one of the finest surviving examples of early medieval Irish metalwork. The original is kept in Dublin; the picture here shows an early-20th-century copy held by the Metropolitan Museum of Art in New York. The maker decorated the chalice with narrow bands of fine twisted-wire patterns and colored enamel studs, set against wide areas of plain silver. The design balances rich decoration against smooth, undecorated metal.",
 context:[{term:"Filigree",pron:"",def:"Decoration made from fine threads of gold or silver wire, twisted, coiled and soldered to a metal surface."},{term:"Enamel",pron:"",def:"A glassy coating made by fusing powdered minerals onto metal with heat, adding permanent color to metalwork."},{term:"Chalice",pron:"",def:"A tall cup, often richly decorated, used to hold wine in a Christian communion service."}],
 clues:[{id:"filigree",label:"Filigree bands",def:"Fine twisted-wire decoration concentrated at the foot and rim"},{id:"studs",label:"Enamel studs",def:"Glass fused to metal, set at intervals around the cup"},{id:"plain",label:"Plain silver fields",def:"Undecorated metal surfaces left as a deliberate design contrast"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.",{head:"Choose two.",body:"Write at least one sentence about the feature. Try to use a Word to Know."}],
 closing:"Why might the maker have left most of the cup plain and put the richest decoration in a few bands?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. Woven wire bands, colored studs and smooth silver beside rich decoration are features a detective can carry to the next case.",
 origin:{points:[{"label": "Ardagh", "sub": "County Limerick, Ireland", "lat": 52.495, "lon": -9.068}],map:"public/maps/EM-15.svg",text:"The original chalice was made in Ireland about 750 C.E. and found in 1868 at Ardagh, in County Limerick. It is now in Dublin; the cup shown is a copy."},
 sourceNums:[34,35,36],
 credit:{word:"Photo",url:"https://commons.wikimedia.org/wiki/File:The_Ardagh_Chalice_MET_tem07658s2.jpg",author:"The Metropolitan Museum of Art (Rogers Fund, 1906)",license:"CC0",licenseUrl:"https://creativecommons.org/publicdomain/zero/1.0/"}};
/* Target zones, in percent of the photo (x, y from the top left). Ellipses use cx, cy, rx, ry; boxes use x0, y0, x1, y1. */
EM15.zones={
 filigree:[{x0:36,y0:34,x1:63.5,y1:42},{x0:64.5,y0:30,x1:82,y1:40.5},{x0:17.5,y0:26.5,x1:27.5,y1:35.5},{x0:38,y0:63,x1:58.5,y1:75},{x0:27.5,y0:46,x1:48,y1:59}],
 studs:[{cx:45.9,cy:38.5,rx:3.8,ry:5},{cx:64.7,cy:37.9,rx:3.8,ry:5},{cx:78.1,cy:33.8,rx:3.8,ry:5},{cx:81.9,cy:27.9,rx:3.5,ry:4.7},{cx:25,cy:34.6,rx:3.8,ry:5},{cx:16.9,cy:27.9,rx:3.5,ry:4.7},{cx:30.3,cy:49.2,rx:5.5,ry:7.2},{cx:41.9,cy:51.7,rx:5.5,ry:7.2},{cx:36.9,cy:62.1,rx:5.5,ry:7.2}],
 plain:[{x0:48,y0:50,x1:73,y1:62},{x0:30,y0:73,x1:68,y1:86}]
};
EM05.zones={
 nimbus:[{x0:19.5,y0:24,x1:37,y1:47},{x0:66,y0:24,x1:85,y1:47},{x0:33,y0:18.5,x1:67,y1:26.5}],
 frontal:[{x0:37,y0:36.5,x1:62,y1:43.5}],
 roundel:[{cx:15.5,cy:9.3,rx:12.5,ry:7.4},{cx:51.7,cy:8.4,rx:13.5,ry:8},{cx:86.3,cy:8.4,rx:12.5,ry:7.6}]
};
EM06.zones={
 giant:[{x0:8.5,y0:2.5,x1:67,y1:43.5}],
 interlace:[{x0:82.5,y0:12,x1:89,y1:80},{x0:24,y0:76,x1:88,y1:81.5},{x0:10.5,y0:40,x1:24.5,y1:80},{x0:55.5,y0:12,x1:89,y1:16}],
 dots:[{x0:33,y0:39,x1:84.5,y1:77}]
};
var EM16={id:"EM-16",kind:"Manuscript page",title:"Hidden in the Swirls",object:"Book of Kells, Chi Rho page",playable:true,
 crumb:"Early Medieval Period, circa 300 C.E. – 900 C.E.",
 work:"Book of Kells, Chi Rho page (folio 34r)",date:"about 800 C.E.",location:"Trinity College Library, Dublin (made on Iona, Scotland, or at Kells, Ireland)",artist:"unknown Irish or Scottish monks",
 headline:"Look closely at the page",
 alt:"A full page from a hand-copied Gospel book, almost completely covered in decoration. Two huge letters, a slanting X and a looped P, spread across the page in purple and gold bands. Round patterns of curling lines like pinwheels fill the spaces around them. Tiny faces and figures are tucked in among the patterns, and a short line of ordinary-size letters sits at the bottom right.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Kells-ChiRho.jpg",
 imageNote:"The opening of the story of Jesus’s birth in Matthew’s Gospel. The Greek letters Chi and Rho, the first two letters of “Christ,” fill the page.",
 detail:{image:"public/images/artworks/Kells-ChiRho-Interlace.jpg",alt:"A close view of tightly interwoven red and gold bands and small figures within the Chi Rho page.",credit:{word:"Detail image",url:"https://commons.wikimedia.org/wiki/File:KellsFol034rXRhoDet3.jpeg",author:"Unknown artist; photographer not identified",license:"Public Domain Mark",licenseUrl:"https://creativecommons.org/publicdomain/mark/1.0/"}},
 size:"",
 intro:"This page was painted about 800 C.E. by monks working on the small island of Iona, off the coast of Scotland, or at the monastery of Kells in Ireland. It opens the Gospel of Matthew's account of the birth of Christ, and the painters packed almost every inch with tight spirals, woven patterns and tiny hidden figures. Two Greek letters, Chi and Rho, the first two letters of the word Christ, take up most of the page.",
 context:[{term:"Monogram",pron:"",def:"A design made from two or more letters combined into one symbol."},{term:"Insular",pron:"",def:"The art style developed in monasteries of Ireland and Britain between about 500 and 900 C.E., known for dense spirals, woven patterns and tiny hidden figures tucked into the decoration."},{term:"Scriptorium",pron:"scrip-TOR-ee-um",def:"A room in a medieval monastery where monks copied and decorated handwritten books."}],
 clues:[{id:"monogram",label:"Chi Rho monogram",def:"Two Greek letters combined into one symbol, filling the entire page"},{id:"spirals",label:"Spiral ornament",def:"Tightly curling patterns that radiate outward from central points"},{id:"hidden",label:"Hidden figures",def:"Tiny faces, animals, and human figures tucked into the decoration"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.",{head:"Choose two.",body:"Write at least one sentence about the feature. Try to use a Word to Know."}],
 closing:"Why might the makers have hidden tiny faces and animals inside the pattern, where a reader might take a long time to find them?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. Giant letters, swirling spirals and hidden creatures are features a detective can carry to the next case.",
 origin:{points:[{"label": "Iona", "sub": "island off western Scotland", "lat": 56.3346, "lon": -6.392}, {"label": "Kells", "sub": "Ireland", "lat": 53.7262, "lon": -6.8795}],map:"public/maps/EM-16.svg",text:"The book was made about 800 C.E. by monks on Iona, off the west coast of Scotland, or at Kells, in Ireland. It is now in Dublin."},
 sourceNums:[37,38,39],
 credit:{word:"Photo",url:"https://commons.wikimedia.org/wiki/File:KellsFol034rChiRhoMonogram.jpg",author:"Unknown Irish or Scottish monks; photographic reproduction",license:"Public domain",licenseUrl:"https://creativecommons.org/publicdomain/mark/1.0/"}};
EM16.zones={
 monogram:[{x0:26,y0:14,x1:50,y1:36},{x0:3,y0:8,x1:30,y1:32},{x0:42,y0:8,x1:80,y1:19},{x0:25,y0:36,x1:39,y1:76}],
 spirals:[{cx:88.2,cy:6.4,rx:7,ry:5},{cx:57.9,cy:19.9,rx:6.5,ry:5},{cx:61.4,cy:31.8,rx:6,ry:4.8},{cx:87.7,cy:41,rx:7,ry:5.2},{cx:8,cy:41.7,rx:7.5,ry:5.5},{cx:8.9,cy:80.9,rx:7.5,ry:5.5},{cx:29.4,cy:93,rx:7,ry:4}],
 hidden:[{cx:57.9,cy:60.3,rx:4.2,ry:3.8},{cx:34.3,cy:3.2,rx:3.6,ry:3},{cx:22.7,cy:35,rx:4,ry:3.5},{cx:17.4,cy:49.4,rx:4,ry:4},{cx:21.4,cy:59.4,rx:4,ry:4},{x0:22,y0:83.5,x1:44,y1:91.5}]
};
var EM17={id:"EM-17",kind:"Manuscript page",title:"A Writer in a Hurry",object:"Ebbo Gospels, Saint Matthew",playable:true,
 crumb:"Early Medieval Period, circa 300 C.E. – 900 C.E.",
 work:"Saint Matthew, Ebbo Gospels (folio 18 verso)",date:"about 816–841 C.E.",location:"Bibliothèque municipale, Épernay, France (made at Hautvillers)",artist:"unknown artist",
 headline:"Look closely at Matthew",
 alt:"A man with curly golden-brown hair sits hunched on a red cushioned seat, leaning over a large book on a stand. His eyes are wide. He holds a red pen in one hand and a white ink horn in the other. His white robe is covered in quick, jagged gray and white strokes, and a blue cloak hangs behind him. Behind him, hills sweep up to a skyline with columned buildings, a small tree, and a tiny winged figure at the upper right.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Ebbo-Matthew.jpg",
 imageNote:"Saint Matthew, one of the four writers of the Gospels, at work on his book. Painted in France about 1,200 years ago.",
 detail:{image:"public/images/artworks/Ebbo-Matthew-Detail.jpg",alt:"A close view of Matthew's head and hands. He has wild curly hair, wide eyes and a furrowed face. In one hand he holds a white ink horn, and in the other a red pen.",caption:"Detail: Matthew's wild curls and furrowed face, drawn with quick strokes of gold and brown",credit:{word:"Detail photo",url:"https://commons.wikimedia.org/wiki/File:Saint_Matthew2.jpg",author:"Unknown artist; photograph by Giraudon / Art Resource, NY",license:"Public domain",licenseUrl:"https://creativecommons.org/publicdomain/mark/1.0/",changes:"Cropped from the main image."}},
 size:"",
 intro:"This page of Saint Matthew was painted between 816 and 841 C.E. at Hautvillers, near Reims in France, for Archbishop Ebbo. Matthew sits hunched over his book, writing fast, his eyes wide and his robes rippling in jagged strokes. Painters at the courts of Charlemagne and his heirs revived the lifelike figure drawing of ancient Rome, but the artist of this page added a new restless energy, as if Matthew is caught in a burst of divine inspiration.",
 context:[{term:"Naturalism",pron:"",def:"A style in art that tries to show figures and objects as they would look in life, with bodies in natural poses and cloth falling in natural folds."},{term:"Evangelist",pron:"",def:"One of the four writers of the Gospels \u2014 Matthew, Mark, Luke and John. In medieval manuscripts, each Gospel opens with a portrait of its evangelist at work."},{term:"Illumination",pron:"",def:"The art of decorating a handwritten book with pictures, patterns and gold, so that each page becomes a work of art."}],
 clues:[{id:"brushwork",label:"Agitated brushwork",def:"Quick, jagged strokes of paint across the robe, suggesting motion and urgency"},{id:"evangelist",label:"Evangelist at work",def:"Matthew writing with a pen in one hand and an ink horn nearby"},{id:"landscape",label:"Classical landscape",def:"Hills, columned buildings, and a tiny tree in the distance behind the figure"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.",{head:"Choose two.",body:"Write at least one sentence about the feature. Try to use a Word to Know."}],
 closing:"Why might the artist have drawn Matthew in a rush of restless lines, instead of the calm, smooth poses of ancient Roman art?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. Streaky lines, writing tools and a landscape behind the figure are features a detective can carry to the next case.",
 origin:{points:[{"label": "Hautvillers", "sub": "near Reims, France", "lat": 49.0797, "lon": 3.9442}],map:"public/maps/EM-17.svg",text:"The book was made at the abbey of Hautvillers, near Reims in France, for Archbishop Ebbo. It is now in Épernay, nearby."},
 sourceNums:[40,41,42],
 credit:{word:"Photo",url:"https://commons.wikimedia.org/wiki/File:Saint_Matthew2.jpg",author:"Unknown artist; photograph by Giraudon / Art Resource, NY",license:"Public domain",licenseUrl:"https://creativecommons.org/publicdomain/mark/1.0/"}};
EM17.zones={
 brushwork:[{x0:14,y0:28,x1:68,y1:82}],
 evangelist:[{cx:66,cy:29.5,rx:7.5,ry:5.5},{x0:51,y0:32,x1:75,y1:47},{cx:76,cy:22,rx:3,ry:3}],
 landscape:[{x0:36,y0:0,x1:87,y1:10},{x0:4,y0:1.5,x1:19,y1:17},{x0:84,y0:1,x1:93,y1:13}]
};
var EM18={id:"EM-18",kind:"Pottery lid",title:"A Thinker in Clay",object:"Spong Man, urn lid",playable:true,
 crumb:"Early Medieval Period, circa 300 C.E. \u2013 900 C.E.",
 work:"Spong Man (cremation urn lid)",date:"about 450\u2013550 C.E.",location:"Norwich Castle Museum & Art Gallery, England (found at Spong Hill, Norfolk)",artist:"unknown Anglo-Saxon potter",
 headline:"Look closely at the figure",
 alt:"A small dark brown clay figure of a person seated on a high-backed chair, set on a round, flat lid. The figure holds the head between both hands, with the elbows resting on the knees. The head is bald and rounded, and the face is plain, with two small round eyes and a long, pinched nose. A few fine lines are scratched into the chair back and around the edge of the lid.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Spong-Man.jpg",
 imageNote:"The view shows the figure from the front and slightly to one side; it once sat on a pot of ashes and was found in Norfolk, England, in 1979.",
 detail:{image:"public/images/artworks/Spong-Man-Detail.jpg",alt:"A close view of the head. The face is plain, with two small round eyes and a long, pinched nose. Both hands press against the sides of the head.",caption:"Detail: the face and hands, shaped in clay with very few marks",credit:{word:"Detail photo",url:"https://commons.wikimedia.org/wiki/File:Spong_Man.JPG",author:"Geni",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/",changes:"Cropped."}},
 size:"",
 intro:"Between about 450 and 550, an Anglo-Saxon potter made this small clay figure to sit on the lid of a pot holding a person\u2019s ashes. The potter is unknown. It was found in 1979 in a large cemetery at Spong Hill, in Norfolk, England. Norwich Castle Museum calls it the only three-dimensional human figure of its period found in England. A seated figure shaped in the round, with its head in its hands, is rare for these centuries.",
 context:[{term:"Cremation urn",pron:"",def:"A pot that holds a person\u2019s ashes after the body has been burned."},{term:"In the round",pron:"",def:"Sculpture made to be viewed from all sides, not attached to a wall or background."},{term:"Incised",pron:"",def:"Cut into a surface with a pointed tool; an incised line is a cut line, not a painted one."}],
 clues:[{id:"gesture",label:"The gesture",def:"Both hands pressed against the sides of the head"},{id:"face",label:"A plain face",def:"A spare face with small round eyes and a long, pinched nose"},{id:"lines",label:"Incised lines",def:"Fine lines cut into the clay with a tool"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.","Choose any two features to write about. For each, write at least one sentence about your own observations or what you find most interesting."],
 closing:"Why might the maker have shaped the lid as a person holding their head in their hands, instead of a plain cover?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. A gesture of both hands at the head, a plain face and incised lines are features a detective can carry to the next case.",
 origin:{points:[{"label": "Spong Hill", "sub": "Norfolk, England", "lat": 52.716, "lon": 0.928}],map:"public/maps/EM-18.svg",text:"The figure was made in eastern England and found in an Anglo-Saxon cemetery at Spong Hill, in Norfolk."},
 sourceNums:[43,44,169],
 credit:{word:"Photo",url:"https://commons.wikimedia.org/wiki/File:Spong_Man.JPG",author:"Geni",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/"}};
EM18.zones={
 gesture:[{cx:36.5,cy:19,rx:5,ry:5},{cx:53,cy:20,rx:4.5,ry:5},{x0:37,y0:22,x1:68,y1:44}],
 face:[{cx:44,cy:14.5,rx:7,ry:7}],
 lines:[{x0:23,y0:34,x1:38,y1:62},{x0:28,y0:73,x1:72,y1:81}]
};
var EM19={id:"EM-19",kind:"Tableware",title:"Emperor on the Dinner Table",object:"Roselle red-slip cup",playable:true,
 crumb:"Early Medieval Period, circa 300 C.E. \u2013 900 C.E.",
 work:"Cup with an emperor in a four-horse chariot (African Red Slip ware)",date:"about 375\u2013430 C.E.",location:"Museo Archeologico e d\u2019Arte della Maremma, Grosseto, Italy (found at the Roman forum of Roselle)",artist:"unknown potter in North Africa",
 headline:"Look closely at the cup",
 alt:"A shallow, orange-red clay dish with a broken edge, held upright on clear stands. In the middle, a small figure rides a chariot pulled by four horses, two on each side, raising one arm over the team. The scene stands out from the surface in low relief. Below it sits a leaf-shaped design, and thin grooved circles run around the rim.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Roselle-Quadriga-Bowl.jpg",
 imageNote:"The view looks straight into the cup, whose rim is chipped and cracked; it was found in the Roman forum area at Roselle, in Italy.",
 detail:{image:"public/images/artworks/Roselle-Quadriga-Detail.jpg",alt:"A close view of the four horses pulling the chariot, with the driver\u2019s lower body above them. The horses lift their front legs, and thin lines mark their harness straps and manes. A chariot wheel shows between the legs.",caption:"Detail: the four horses and the chariot wheels, raised from the surface of the clay",credit:{word:"Detail photo",url:"https://commons.wikimedia.org/wiki/File:Coppa_in_terra_sigillata_africana_con_imperatore_su_quadriga,_375-430_dc_ca,_da_foro_romano_di_roselle.JPG",author:"Sailko",license:"CC BY 3.0",licenseUrl:"https://creativecommons.org/licenses/by/3.0/",changes:"Cropped."}},
 size:"",
 intro:"A potter in North Africa made this red clay cup between about 375 and 430. We do not know the potter\u2019s name, but the design is clear: an emperor driving a four-horse chariot, raised from the smooth surface in low relief. The cup crossed the Mediterranean and was found among the ruins of the Roman forum at Roselle, in Italy. It was made for use at the table, yet it carries a picture of an emperor.",
 context:[{term:"Slip",pron:"",def:"A watery mix of very fine clay that potters brush or dip onto a pot; this kind of pottery is named for its red slip."},{term:"Quadriga",pron:"kwah-DREE-guh",def:"A chariot drawn by a team of four horses."},{term:"Relief",pron:"",def:"A design that rises above its background surface; low relief rises only slightly."}],
 clues:[{id:"charioteer",label:"The charioteer",def:"A figure standing in the chariot, one arm raised"},{id:"quadriga",label:"The quadriga",def:"A team of four horses, fitted with harness straps, drawing the chariot"},{id:"foliate",label:"A leaf pattern",def:"A leaf shape with a central stem and rows of short ribs, in the lower part of the cup"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.","Choose any two features to write about. For each, write at least one sentence about your own observations or what you find most interesting."],
 closing:"Why might a potter put a scene of an emperor on a cup used at an ordinary table?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. A charioteer, a team of four horses and a leaf pattern are features a detective can carry to the next case.",
 origin:{points:[{"label": "North Africa", "sub": "probably today’s Tunisia", "lat": 35.7, "lon": 10.0}],region:true,map:"public/maps/EM-19.svg",text:"A potter in Roman North Africa, probably in today’s Tunisia, made this cup. It was found far away, at the Roman town of Roselle in Italy."},
 sourceNums:[45,46,47],
 credit:{word:"Photo",url:"https://commons.wikimedia.org/wiki/File:Coppa_in_terra_sigillata_africana_con_imperatore_su_quadriga,_375-430_dc_ca,_da_foro_romano_di_roselle.JPG",author:"Sailko",license:"CC BY 3.0",licenseUrl:"https://creativecommons.org/licenses/by/3.0/"}};
EM19.zones={
 charioteer:[{x0:29,y0:17,x1:58,y1:41}],
 quadriga:[{x0:13,y0:30,x1:80,y1:62}],
 foliate:[{x0:34,y0:66,x1:51,y1:90}]
};
var EM20={id:"EM-20",kind:"Burial artifact",title:"Red Stones in Gold",object:"Sutton Hoo purse lid",playable:true,
 crumb:"Early Medieval Period, circa 300 C.E. \u2013 900 C.E.",
 work:"Sutton Hoo purse lid",date:"early 7th century C.E.",location:"British Museum, London (found at Sutton Hoo, Suffolk, England)",artist:"unknown Anglo-Saxon craftsman",
 headline:"Look closely at the lid",
 alt:"A flat gold lid with a gently curved lower edge, mounted on a pale backing, with three hinges along the top. A border of tiny red cells alternating with blue-and-white checks runs around the edge. In the middle, two curved birds with hooked beaks face each other, each gripping a smaller bird. On either side of them, a figure with a face and arms stands between two curled beasts. Above these, two six-sided panels of fine gold patterns flank a panel of interlaced animals.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/SuttonHoo-PurseLid.jpg",
 imageNote:"The gold lid of a purse buried in a ship burial in England about 1,400 years ago. The pale backing is a modern display mount.",
 detail:{image:"public/images/artworks/SuttonHoo-PurseLid-Detail.jpg",alt:"A close view of the two central panels. Each shows a bird of prey with a hooked beak and a round blue-and-white eye, gripping a smaller bird in its claws. The red bodies are set in thin gold walls, and tiny gold feathers fill the gaps.",caption:"Detail: two birds of prey with red garnet bodies set inside thin gold walls",credit:{word:"Detail photo",url:"https://commons.wikimedia.org/wiki/File:Sutton_hoo_purse_lid02017_(bird_of_pray).JPG",author:"Geni",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/",changes:"Used as provided on Commons."}},
 detail2:{image:"public/images/artworks/SuttonHoo-PurseLid-Man-Beasts.jpg",alt:"A close view of a human figure between two curving beasts, made with red, gold and patterned inlays.",credit:{word:"Additional detail photo",url:"https://commons.wikimedia.org/wiki/File:Sutton_hoo_purse_lid02017_(cropped).JPG",author:"Geni",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/",changes:"Cropped and rotated from the original photograph by Blockhaj."}},
 size:"",
 intro:"This gold lid once covered a purse, buried in an Anglo-Saxon ship grave at Sutton Hoo, in England, around 625 C.E. The surface is set with thin gold walls forming tiny cells, each filled with a precisely cut red garnet or a piece of colored glass. Among the geometric patterns, the craftsman worked panels of stylized animals: birds of prey gripping smaller birds, and a standing man flanked by two beasts. The design is mirrored exactly on the left and right.",
 context:[{term:"Cloisonn\u00e9",pron:"klwah-zuh-NAY",def:"A metalwork technique in which thin strips of gold are soldered to a surface to form tiny cells, each filled with a precisely cut piece of garnet, colored glass or enamel. The gold walls catch the light between the stones."},{term:"Zoomorphic",pron:"zoh-uh-MOR-fik",def:"Using animal shapes as decoration, often stylized or combined into patterns rather than shown realistically."},{term:"Inlay",pron:"",def:"A material such as stone, glass or shell set into cells or recesses in another material to form a pattern or picture."}],
 clues:[{id:"garnets",label:"Cloisonné garnets",def:"Precisely cut pieces of deep red garnet set into tiny gold cells, with the gold walls catching light between the stones"},{id:"birds",label:"Zoomorphic birds",def:"Curved birds of prey with hooked beaks, each gripping a smaller bird in its talons, mirrored on both sides of the lid"},{id:"beasts",label:"Man between beasts",def:"A standing human figure flanked by two animals, a composition found across many cultures from ancient Mesopotamia to early medieval Europe"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.",{head:"Choose two.",body:"Write at least one sentence about the feature. Try to use a Word to Know."}],
 closing:"Why might a craftsman have put so much gold and stone into the lid of a small purse?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. Red stone inlay, birds of prey and a figure between beasts are features a detective can carry to the next case.",
 origin:{points:[{"label": "Sutton Hoo", "sub": "Suffolk, England", "lat": 52.089, "lon": 1.338}],map:"public/maps/EM-20.svg",text:"The purse lid was buried in a ship grave at Sutton Hoo, in Suffolk, England, around 625 C.E."},
 sourceNums:[48,49],
 credit:{word:"Photo",url:"https://commons.wikimedia.org/wiki/File:Sutton_hoo_(1).JPG",author:"Jononmac46",license:"CC BY-SA 3.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/3.0/"}};
EM20.zones={
 garnets:[{x0:12,y0:16,x1:88,y1:23},{x0:4,y0:25,x1:11,y1:78},{x0:89,y0:25,x1:96,y1:78},{x0:14,y0:67,x1:88,y1:83}],
 birds:[{x0:35.5,y0:41,x1:64.5,y1:70}],
 beasts:[{x0:16,y0:45,x1:33,y1:71},{x0:68,y0:45,x1:85,y1:71}]
};
var EM21={id:"EM-21",kind:"Architecture",wide:false,title:"Layers in Stone",object:"Great Mosque of C\u00f3rdoba",playable:true,
 crumb:"Early Medieval Period, circa 300 C.E. \u2013 900 C.E.",
 work:"Puerta de San Esteban, Great Mosque of C\u00f3rdoba",date:"mosque begun about 785 C.E.; doorway remodeled 855 C.E.",location:"C\u00f3rdoba, Spain",artist:"builders unknown; for Abd al-Rahman I and Muhammad I",
 headline:"Look closely at the doorway",
 alt:"A tall, weathered wall of tan stone blocks with a stepped, notched top edge against a blue sky. In the center is a doorway with a dark metal door. Above it, a horseshoe-shaped arch is built of alternating red and white wedge-shaped stones, set inside a rectangular carved frame. Carved stone panels are set into the wall on both sides.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Cordoba-SanEsteban.jpg",
 imageNote:"The Puerta de San Esteban, a doorway in the mosque\u2019s west wall.",
 detail:{image:"public/images/artworks/Cordoba-Hall-Detail.jpg",alt:"Inside a huge hall of columns. Rows of arches, striped red and white, rise in two levels over stone columns, with pale light coming from far down the hall.",caption:"Detail: the mosque\u2019s prayer hall, with two levels of striped horseshoe arches resting on reused Roman columns",credit:{word:"Detail photo",url:"https://commons.wikimedia.org/wiki/File:Mosque_of_Cordoba_Spain.jpg",author:"Steven J. Dunlop",license:"CC BY-SA 3.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/3.0/"}},
 detail2:{image:"public/images/artworks/Cordoba-SanEsteban-Detail-Losmininos.jpg",alt:"A close view of weathered carved stone ornament on the Puerta de San Esteban, with a pigeon tucked among the carvings.",credit:{word:"Doorway detail photo",url:"https://commons.wikimedia.org/wiki/File:Puerta_de_San_Esteban_-_Mezquita_de_C%C3%B3rdoba_002.jpg",author:"losmininos",license:"CC BY-SA 2.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/2.0/",changes:"Resized from the original."}},
 size:"",
 intro:"This doorway belongs to the Great Mosque of C\u00f3rdoba in Spain, begun about 785 C.E. for Abd al-Rahman I, the first Umayyad emir of C\u00f3rdoba. A carved inscription records that a later emir, Muhammad I, had the doorway remodeled in 855 C.E. Its builders turned structure into decoration: the arch alternates red brick with pale stone, and a rectangular frame outlines the whole entrance.",
 context:[{term:"Horseshoe arch",pron:"",def:"An arch that curves in past its widest point, narrowing before it meets the wall, like a horseshoe. It is a signature form of Islamic architecture in Spain."},{term:"Voussoir",pron:"voo-SWAR",def:"One of the wedge-shaped stones that fit together to form an arch."},{term:"Alfiz",pron:"al-FEEZ",def:"A rectangular frame built around an arch."}],
 clues:[{id:"striped",label:"Striped arch",def:"Alternating red and white voussoirs forming a horseshoe arch over the doorway"},{id:"frame",label:"Rectangular frame",def:"A carved border that outlines the arch in a rectangle"},{id:"panels",label:"Carved stone panels",def:"Blocks of stone with carved patterns set into the wall beside and above the arch"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.",{head:"Choose two.",body:"Write at least one sentence about the feature. Try to use a Word to Know."}],
 closing:"Why might builders have used red brick and pale stone in alternating stripes instead of plain stone?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. A striped arch, a framing band and carved panels are features a detective can carry to the next case.",
 origin:{points:[{"label": "Córdoba", "sub": "southern Spain", "lat": 37.8789, "lon": -4.7794}],map:"public/maps/EM-21.svg",text:"The doorway belongs to the Great Mosque of Córdoba, in southern Spain, begun about 785 C.E. It stands where it was built."},
 sourceNums:[50,51,52],
 credit:{word:"Photo",url:"https://commons.wikimedia.org/wiki/File:Puerta_de_San_Esteban_(Mezquita_de_C%C3%B3rdoba,_Espa%C3%B1a).jpg",author:"Jos\u00e9 Luis Filpo",license:"CC BY 2.0",licenseUrl:"https://creativecommons.org/licenses/by/2.0/"}};
EM21.zones={
 striped:[{x0:30,y0:42,x1:70,y1:63}],
 frame:[{x0:26,y0:38,x1:74,y1:42},{x0:25,y0:42,x1:29,y1:62},{x0:71,y0:42,x1:75,y1:62}],
 panels:[{x0:79,y0:40.5,x1:98,y1:51},{x0:3,y0:40.5,x1:22,y1:52},{x0:38,y0:29,x1:62,y1:37}]
};
var EM22={id:"EM-22",kind:"Ship burial",wide:true,title:"A Ship in the Ground",object:"Oseberg ship",playable:true,
 crumb:"Early Medieval Period, circa 300 C.E. \u2013 900 C.E.",
 work:"Oseberg ship",date:"built about 820 C.E.; buried 834 C.E.",location:"Museum of the Viking Age, Oslo, Norway (found at Oseberg, Norway)",artist:"Viking shipbuilders and carvers, names unknown",
 headline:"Look closely at the ship",
 alt:"A long, dark wooden ship on display inside a white, arched museum hall. Its front end sweeps up in a tall curve and ends in a spiral at the top. Rows of overlapping planks run along its side, and a tall mast stands in the middle of the open deck.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Oseberg-Ship.jpg",
 imageNote:"The view looks along the ship from its prow, in a museum hall; the ship is about 21 m (70 ft) long.",
 detail:{image:"public/images/artworks/Oseberg-Carvings-Detail.jpg",alt:"A carved wooden panel in a museum case. Tangled animals with scale-like patterns on their bodies fill the panel, and two round faces look out from among them.",caption:"Detail: tangled animals with scaly bodies and round faces, carved in wood",credit:{word:"Detail photo",url:"https://commons.wikimedia.org/wiki/File:Grave_goods_from_the_Oseberg_ship_burial._Viking_Ship_Museum,_Oslo,_Norway_(Vikingskipshuset_p%C3%A5_Bygd%C3%B8y)_November_2011.jpg",author:"Bochum1805",license:"CC BY-SA 2.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/2.0/"}},
 detail2:{image:"public/images/artworks/Oseberg-Ship-Excavation.jpg",alt:"A historic black-and-white photograph of the carved prow and overlapping planks of the Oseberg ship at its excavation site.",credit:{word:"Excavation photo",url:"https://commons.wikimedia.org/wiki/File:Excavation_Oseberg_ship_2.jpg",author:"unknown photographer; source: Viking Ship Museum, Oslo",license:"Public Domain Mark",licenseUrl:"https://creativecommons.org/publicdomain/mark/1.0/",changes:"Resized from the original."}},
 size:"",
 intro:"The Oseberg ship was built about 820 and, in 834, buried under a mound of clay and stone in Norway. Two women were laid to rest inside it, along with many possessions. Its unknown makers built the hull from overlapping planks and carved the prow with tightly packed patterns, ending in a tall spiral. The ship was dug out of its mound in 1904, more than a thousand years later.",
 context:[{term:"Prow",pron:"",def:"The front end of a ship."},{term:"Hull",pron:"",def:"The main body of a ship, the part that sits in the water."},{term:"Clinker-built",pron:"",def:"Made with overlapping planks, each edge resting over the one below."}],
 clues:[{id:"spiral",label:"The spiral",def:"A tightly coiled curl at the very top of the prow"},{id:"relief",label:"Relief carving",def:"Dark, tightly packed patterns carved into the wood of the prow"},{id:"clinker",label:"Clinker planking",def:"Long planks laid in overlapping rows along the hull"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.","Choose any two features to write about. For each, write at least one sentence about your own observations or what you find most interesting."],
 closing:"Why might people have chosen to bury a whole ship along with two women and their belongings?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. A spiral curl, a carved prow and overlapping planks are features a detective can carry to the next case.",
 origin:{points:[{"label": "Oseberg", "sub": "near the Oslofjord, Norway", "lat": 59.3046, "lon": 10.4246}],map:"public/maps/EM-22.svg",text:"The ship was built about 820 and buried in 834 in a mound at Oseberg, near the Oslofjord in Norway. It is now in Oslo."},
 sourceNums:[53,54,76],
 credit:{word:"Photo",url:"https://commons.wikimedia.org/wiki/File:Osebergskipet_2016.jpg",author:"Petter Ulleland",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/"}};
EM22.zones={
 spiral:[{x0:73,y0:1,x1:83,y1:14}],
 relief:[{x0:74.5,y0:16,x1:90,y1:62},{x0:70,y0:84,x1:84,y1:99}],
 clinker:[{x0:40,y0:66,x1:89,y1:95}]
};
var EM23={id:"EM-23",kind:"Casket",wide:true,title:"A Box of Whale Bone",object:"Franks Casket",playable:true,
 crumb:"Early Medieval Period, circa 300 C.E. \u2013 900 C.E.",
 work:"Franks Casket (also called the Auzon Casket)",date:"early 8th century C.E.",location:"British Museum, London (findspot recorded as Auzon, France)",artist:"unknown Anglo-Saxon carver",
 headline:"Look closely at the casket",
 alt:"A small casket of pale, carved bone seen from the front, with a clear plastic cover over its lid. Across the front, small figures are carved in low relief in two scenes side by side. Rows of angular runic letters frame the scenes along the top and bottom. A hole with a rough edge sits at the top center, where a metal fitting was once attached.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Franks-Casket.jpg",
 imageNote:"The front of the Franks Casket. The scene at left comes from a Germanic legend about a smith named Weland. The scene at right shows three kings visiting a mother and child.",
 detail:{image:"public/images/artworks/Franks-Casket-Weland-Detail.jpg",alt:"A close view of a carved scene in pale bone. A man at the left holds tools beside a low table. Two robed women stand in the middle, and a man at the right reaches toward several birds.",caption:"Detail: the Weland scene, with tiny figures carved in low relief into whale bone",credit:{word:"Detail photo",url:"https://commons.wikimedia.org/wiki/File:Franks_casket_03.jpg",author:"Michel wal",license:"CC BY-SA 3.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/3.0/",changes:"Cropped from the main image."}},
 size:"",
 intro:"This box was carved from whale bone by an Anglo-Saxon craftsman in the early 8th century C.E. Its front tells two different stories side by side: at the left, a scene from the Germanic legend of Weland the Smith; at the right, the Adoration of the Magi from the Bible. A riddle written in angular letters runs around the edge, and the riddle itself is about the whale whose bone was used to make the box.",
 context:[{term:"Runes",pron:"",def:"Angular letters used to write Old English and other early Germanic languages. Their straight lines were designed to be carved into hard materials such as wood, bone and stone."},{term:"Anglo-Saxon",pron:"",def:"Of or relating to the Germanic peoples who settled in England from the 5th century C.E. onward. Anglo-Saxon artists often blended their own traditions with Christian subjects."},{term:"Low relief",pron:"",def:"Sculpture that is only slightly raised from a flat background, so the figures look almost painted onto the surface."}],
 clues:[{id:"weland",label:"Weland the Smith",def:"A scene from Germanic legend: a figure at left holds tools at a forge"},{id:"magi",label:"Adoration of the Magi",def:"Three figures approach a seated mother and child, a scene from the Bible"},{id:"runes",label:"Runic inscription",def:"Angular letters carved around the edge of the scenes"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.",{head:"Choose two.",body:"Write at least one sentence about the feature. Try to use a Word to Know."}],
 closing:"Why might the carver have placed a story from Germanic legend and a story from the Bible side by side on the same box?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. A smith's scene, three kings and a border of runes are features a detective can carry to the next case.",
 origin:{points:[{"label": "Northumbria", "sub": "northern England", "lat": 54.95, "lon": -1.6}],region:true,map:"public/maps/EM-23.svg",text:"The casket was carved in the Anglo-Saxon kingdom of Northumbria, in northern England, in the early 8th century. It later turned up at Auzon, in France."},
 sourceNums:[55],
 credit:{word:"Photo",url:"https://commons.wikimedia.org/wiki/File:Franks_casket_03.jpg",author:"Michel wal",license:"CC BY-SA 3.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/3.0/"}};
EM23.zones={
 weland:[{x0:14,y0:51,x1:49,y1:75}],
 magi:[{x0:49.5,y0:55,x1:70,y1:76},{x0:71,y0:52,x1:84,y1:76}],
 runes:[{x0:14,y0:41,x1:37,y1:51},{x0:61,y0:41,x1:86,y1:52},{x0:13,y0:75,x1:84,y1:84}]
};
var EM24={id:"EM-24",kind:"Architecture",wide:true,title:"A Dome Above a Rock",object:"Dome of the Rock",playable:true,
 crumb:"Early Medieval Period, circa 300 C.E. \u2013 900 C.E.",
 work:"Dome of the Rock (Qubbat al-Sakhra)",date:"completed about 691\u2013692 C.E.",location:"Haram al-Sharif (Temple Mount), Jerusalem",artist:"builders unknown; built for the caliph Abd al-Malik",
 headline:"Look closely at the building",
 alt:"An eight-sided building seen from a corner against a deep blue sky. A large, rounded gold dome with a small gold ornament on top rises from its center. The walls have a band of blue tile writing along the top, a row of arched windows set in green and blue tile patterns, and pale stone panels along the bottom. A porch with slender stone columns stands at the left.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Dome-of-the-Rock.jpg",
 imageNote:"The view looks at the building from the outside, near one corner; its wall tiles were added in the 1500s and again in the 1960s.",
 detail:{image:"public/images/artworks/Dome-Mosaic-Detail.jpg",alt:"A close view of a mosaic of tiny colored pieces on a gold background. A jeweled vase with curved handles holds a large plant shape, and green vines with leaves curl around it.",caption:"Detail: a jeweled vase and curling vines in the mosaics inside the building",credit:{word:"Detail photo",url:"https://commons.wikimedia.org/wiki/File:Arabischer_Maler_um_690_001.jpg",author:"Unknown artists (photograph from the Yorck Project)",license:"Public domain",licenseUrl:"https://creativecommons.org/publicdomain/mark/1.0/"}},
 detail2:{image:"public/images/artworks/Dome-of-the-Rock-Exterior-Tiles.jpg",alt:"A close view of arched windows framed by blue, green and yellow tiles, with bands of Arabic writing above.",credit:{word:"Exterior detail photo",url:"https://commons.wikimedia.org/wiki/File:Jerusalem-2013-Temple_Mount-Dome_of_the_Rock-Detail_01.jpg",author:"Andrew Shiva / Wikipedia",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/",changes:"Resized from the original."}},
 size:"",
 intro:"In 691 or 692, the Umayyad caliph Abd al-Malik completed this shrine in Jerusalem around a large rock that stands at its center. The builders are unknown. They raised an eight-sided building under a rounded dome more than 20 meters wide, and decorated the inside with mosaics of vines, vessels and jewels, with no human figures. The colorful tiles on the outside are much newer, but the building\u2019s shape dates from the beginning.",
 context:[{term:"Octagonal",pron:"",def:"Having the shape of an octagon, a figure with eight sides."},{term:"Sheathed",pron:"",def:"Covered with a thin outer layer, like the metal skin on the dome."},{term:"Mosaic",pron:"",def:"A picture or pattern made of thousands of small pieces of colored stone or glass set into plaster."}],
 clues:[{id:"dome",label:"The crowning dome",def:"A large, rounded roof sheathed in gold-colored metal"},{id:"arches",label:"Tiled arches",def:"A row of arched windows framed by colorful, patterned tilework"},{id:"stone",label:"Stone paneling",def:"Smooth, light-colored stone panels along the base of the walls"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.","Choose any two features to write about. For each, write at least one sentence about your own observations or what you find most interesting."],
 closing:"Why might builders have covered the inside of a building with glittering mosaics of jewels and plants, but shown no people or animals?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. A crowning dome, tiled arches and stone paneling are features a detective can carry to the next case.",
 origin:{points:[{"label": "Jerusalem", "sub": "", "lat": 31.778, "lon": 35.2354}],map:"public/maps/EM-24.svg",text:"The shrine was completed in Jerusalem in 691 or 692 C.E., where it still stands."},
 sourceNums:[56,57,170],
 credit:{word:"Photo",url:"https://commons.wikimedia.org/wiki/File:Dome_of_the_Rock,_Jerusalem_(16197850416).jpg",author:"yeowatzup",license:"CC BY 2.0",licenseUrl:"https://creativecommons.org/licenses/by/2.0/"}};
EM24.zones={
 dome:[{x0:32,y0:10,x1:66,y1:40}],
 arches:[{x0:10,y0:54,x1:94,y1:71}],
 stone:[{x0:55,y0:71,x1:97,y1:92}]
};
var EM25={id:"EM-25",kind:"Wall painting",wide:true,title:"A Painted Wall of Saints",object:"Santa Maria Antiqua frescoes",playable:true,
 crumb:"Early Medieval Period, circa 300 C.E. \u2013 900 C.E.",
 work:"Wall paintings in Santa Maria Antiqua (Christ enthroned between saints)",date:"about 757\u2013767 C.E.",location:"Santa Maria Antiqua, Roman Forum, Rome",artist:"unknown painters; painted in the time of Pope Paul I",
 headline:"Look closely at the wall",
 alt:"A tall, weathered wall covered in paintings. A row of standing saints with gold nimbuses, each holding a book, stretches across the middle, with Christ seated on a throne at the center. Above them are framed story scenes, partly lost. Along the bottom is a band of painted curtains with swags and round ornaments. A small square stone structure stands at the foot of the wall.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Santa-Maria-Antiqua.jpg",
 imageNote:"A wall of Santa Maria Antiqua in the Roman Forum. Parts of the plaster have fallen away, but much of the paint is still bright.",
 detail:{image:"public/images/artworks/Santa-Maria-Antiqua-Basil.jpg",flex:29,alt:"A painted figure of a bearded saint in a dark robe, with a gold nimbus and large eyes. He holds a book. Greek letters beside his head give his name.",caption:"Detail: Saint Basil, one of the saints to the right of Christ, with large eyes and a long face",credit:{word:"Detail photo (Saint Basil)",url:"https://commons.wikimedia.org/wiki/File:Agios_Basileios_Santa_Maria_Antiqua.jpg",author:"Sailko",license:"CC BY 3.0",licenseUrl:"https://creativecommons.org/licenses/by/3.0/",changes:"Cropped for display."}},
 detail2:{image:"public/images/artworks/Santa-Maria-Antiqua-Hierarchs.jpg",alt:"Three standing figures with gold nimbuses, each holding a book. Greek letters between their heads give their names. Plaster is missing in places, and red and dark bands of color surround them.",caption:"Detail: three saints standing to the right of Christ, with Greek names beside each head",credit:{word:"Detail photo (three hierarchs)",url:"https://commons.wikimedia.org/wiki/File:Three_Holy_Hierarchs_Santa_Maria_Antiqua.jpg",author:"Sailko",license:"CC BY 3.0",licenseUrl:"https://creativecommons.org/licenses/by/3.0/"}},
 size:"",
 intro:"This wall stands in Santa Maria Antiqua, a church in the Roman Forum that was buried in 847 C.E., after an earthquake, and was not dug out until the early 1900s. Christ sits enthroned at the center, with saints standing in a row on either side. Greek letters beside each head name the saint, and a painted curtain runs along the bottom.",
 context:[{term:"Enthroned",pron:"",def:"Seated on a throne, usually in a central, raised position that shows authority."},{term:"Inscription",pron:"",def:"Writing or lettering on a work of art, often naming a figure or scene."}],
 clues:[{id:"throne",label:"Enthroned Christ",def:"A central figure seated on a throne and holding a book, placed above and apart from the standing saints"},{id:"saints",label:"Standing saints",def:"Figures arranged in a row on either side of the enthroned Christ, each holding a book and named by a Greek inscription"},{id:"curtain",label:"Painted curtain",def:"A decorative band of painted fabric with draped swags and round ornaments running along the base of the wall"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.",{head:"Choose two.",body:"Write at least one sentence about the feature. Try to use a Word to Know."}],
 closing:"Why might painters have shown saints in a long row, all facing forward, instead of in a lively scene?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. A seated Christ, a row of saints and a painted curtain are features a detective can carry to the next case.",
 origin:{points:[{"label": "Rome", "sub": "Roman Forum", "lat": 41.8915, "lon": 12.486}],map:"public/maps/EM-25.svg",text:"The paintings cover a wall of Santa Maria Antiqua, a church in the Roman Forum, where they remain today."},
 sourceNums:[58,59],
 credit:{word:"Photo",url:"https://commons.wikimedia.org/wiki/File:03_Santa_Maria_Antiqua_Mural.jpg",author:"NateBergin",license:"CC BY 4.0",licenseUrl:"https://creativecommons.org/licenses/by/4.0/"}};
EM25.zones={
 throne:[{x0:44,y0:41,x1:54.5,y1:68}],
 saints:[{x0:6,y0:41,x1:43.5,y1:68},{x0:54.5,y0:41,x1:99,y1:68}],
 curtain:[{x0:1,y0:72,x1:99,y1:93}]
};
var EM26={id:"EM-26",kind:"Icon painting",wide:false,title:"One Face, Two Sides",object:"Christ Pantocrator icon",playable:true,
 crumb:"Early Medieval Period, circa 300 C.E. \u2013 900 C.E.",
 work:"Christ Pantocrator (icon)",date:"6th century C.E. (about 600)",location:"Saint Catherine\u2019s Monastery, Mount Sinai, Egypt",artist:"unknown painter",
 headline:"Look closely at the painting",
 alt:"A painting of a man with long dark hair parted in the middle, a dark beard and large dark eyes, in front of a round gold nimbus. He wears a dark robe, raises one hand, and holds a gold book decorated with a dark cross and white dots. Pale buildings and a blue-gray sky fill the background.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Pantocrator-Sinai.jpg",
 imageNote:"A painting of Christ on a wooden panel.",
 detail:{image:"public/images/artworks/Pantocrator-Sinai-Face-Detail.jpg",alt:"A close view of a calm, bearded face with large dark eyes and long dark hair, set against a gold nimbus. The two sides of the face are not quite alike.",caption:"Detail: the face, where the left and right halves differ in shape and expression",credit:{word:"Detail photo",url:"https://commons.wikimedia.org/wiki/File:Jesus_Christ_3.jpg",author:"JoeyEspo984",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/",changes:"Cropped from the Commons file."}},
 size:"",
 intro:"This painting on a wooden panel was made about 600 C.E. at the monastery of Saint Catherine, on Mount Sinai in Egypt. The painter mixed colored pigments into hot beeswax, a method that has preserved the surface for about 1,400 years. The figure is Christ, shown as both judge and savior, raising one hand and holding a jeweled Gospel book. The two sides of his face are not quite alike.",
 context:[{term:"Pantocrator",pron:"pan-TOK-ruh-tor",def:"An image of Christ as judge and savior, facing the viewer directly and holding a Gospel book."},{term:"Symmetry and asymmetry",pron:"",def:"Symmetry means two sides match or are balanced around a center line. Asymmetry means the sides differ rather than match."}],
 clues:[{id:"face",label:"Asymmetric face",def:"Two halves of the face differ: one calm and gentle, the other sterner and more shadowed, suggesting mercy and judgment"},{id:"hand",label:"Blessing hand",def:"A specific gesture of blessing, a convention persisting across centuries of icon painting"},{id:"book",label:"Gospel book",def:"Identified as the Gospels, signaling Christ's role as teacher and source of divine law, another Pantocrator convention"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.",{head:"Choose two.",body:"Write at least one sentence about the feature. Try to use a Word to Know."}],
 closing:"Why might the painter have made the two sides of the face a little different, instead of perfectly matching?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. A face with two different sides, a raised hand and a jeweled book are features a detective can carry to the next case.",
 origin:{points:[{"label": "Mount Sinai", "sub": "Saint Catherine’s Monastery, Egypt", "lat": 28.5559, "lon": 33.976}],map:"public/maps/EM-26.svg",text:"This icon has been kept at Saint Catherine’s Monastery on Mount Sinai, in Egypt, for about 1,400 years. Some scholars think it was painted in Constantinople and sent there."},
 sourceNums:[30,31,60,61],
 credit:{word:"Photo",url:"https://commons.wikimedia.org/wiki/File:Jesus_Christ_3.jpg",author:"JoeyEspo984",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/"}};
EM26.zones={
 face:[{x0:28.5,y0:21,x1:62,y1:46}],
 hand:[{x0:17,y0:61.5,x1:38,y1:82}],
 book:[{x0:44,y0:57.5,x1:97,y1:85}]
};
// Curriculum pivot note: identify this chapel as Carolingian, and compare its
// design with the Byzantine-era church of San Vitale (EM-02) in its story.
var EM27={id:"EM-27",kind:"Architecture",wide:true,title:"Rounded Core, Pointed Edges",object:"Palatine Chapel, Aachen",playable:true,
 crumb:"Early Medieval Period, circa 300 C.E. \u2013 900 C.E.",
 work:"Palatine Chapel (Aachen Cathedral)",date:"begun about 790\u2013800 C.E.; consecrated 805 C.E.",location:"Aachen, Germany",artist:"Odo of Metz; built for Charlemagne",
 headline:"Look closely at the building",
 alt:"A large stone church seen from one side against a clear blue sky. In the middle stands an eight-sided building with a rounded, silvery-gray dome and a small lantern on top. A band of small rounded arches runs just below the dome. Around it rise tall, pointed windows with stone tracery, steep gray roofs, and a tall spire on a tower at the right. Houses and a leafy tree stand in the foreground.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Aachen-Palatine-Chapel.jpg",
 imageNote:"The domed octagon in the middle is Charlemagne\u2019s chapel. The tall pointed parts around it were added from the 1300s on.",
 detail:{image:"public/images/artworks/Aachen-Dome-Detail.jpg",alt:"A close view of the original chapel at the center of the building. An eight-sided drum of pale stone holds a silvery-gray dome topped by a small windowed lantern. A band of small rounded arches on short columns runs just below the dome.",caption:"Detail: the domed octagon at the center, with the lantern on top and a band of small rounded arches below the dome",credit:{word:"Detail photo",url:"https://commons.wikimedia.org/wiki/File:Aachen_Cathedral_And_Palatine_Chapel,_Germany.jpg",author:"Jim Linwood",license:"CC BY 2.0",licenseUrl:"https://creativecommons.org/licenses/by/2.0/",changes:"Cropped from the main image."}},
 detail2:{image:"public/images/artworks/Aachen-Cathedral-Interior-Leon.jpg",alt:"Looking upward inside the Palatine Chapel through a striped arch toward columns, galleries and decorated upper walls, with a chandelier hanging below.",credit:{word:"Interior detail photo",url:"https://commons.wikimedia.org/wiki/File:Inside_the_Aachen_Cathedral_1.jpg",author:"Leon petrosyan",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/"}},
 size:"",
 intro:"Charlemagne, the most powerful ruler in Western Europe, had this palatine chapel built beside his palace at Aachen between about 790 and 805 C.E. The original chapel is the domed octagon at the center, with alternating light-and-dark stone arches inspired by earlier churches at Ravenna in Italy. Over the centuries, later builders added the tall pointed structures around it in a different style.",
 context:[{term:"Palatine chapel",pron:"",def:"A private church built for a ruler and the royal court, usually inside or beside the palace."},{term:"Lantern",pron:"",def:"A small windowed tower on top of a dome that lets light into the space below."},{term:"Carolingian",pron:"care-oh-LIN-jee-un",def:"Of or relating to the dynasty of Charlemagne and his successors, who ruled much of western Europe from about 750 to 900 C.E. and sponsored a deliberate revival of Roman art and learning."}],
 clues:[{id:"dome",label:"Domed roof",def:"The rounded roof of the original chapel, with a lantern on top"},{id:"arches",label:"Rounded arches",def:"A band of small arches with curved tops, just below the dome"},{id:"windows",label:"Pointed windows",def:"Tall windows ending in a point, part of later additions"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.",{head:"Choose two.",body:"Write at least one sentence about the feature. Try to use a Word to Know."}],
 closing:"Why might a ruler choose to build a church whose shape and columns recall faraway Ravenna and Rome?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. A domed roof, rounded arches and pointed windows are features a detective can carry to the next case.",
 origin:{points:[{"label": "Aachen", "sub": "western Germany", "lat": 50.7747, "lon": 6.0839}],map:"public/maps/EM-27.svg",text:"Charlemagne built the chapel beside his palace at Aachen, in today’s western Germany, where it still stands."},
 sourceNums:[65,66],
 credit:{word:"Photo",url:"https://commons.wikimedia.org/wiki/File:Aachen_Cathedral_And_Palatine_Chapel,_Germany.jpg",author:"Jim Linwood",license:"CC BY 2.0",licenseUrl:"https://creativecommons.org/licenses/by/2.0/"}};
EM27.zones={
 dome:[{x0:41,y0:18,x1:59,y1:46}],
 arches:[{x0:41,y0:46,x1:59,y1:52}],
 windows:[{x0:56.5,y0:63,x1:69.5,y1:76.5},{x0:70,y0:63,x1:79,y1:87},{x0:23.5,y0:42,x1:38.5,y1:58}]
};
var EM28={id:"EM-28",kind:"Architecture",wide:false,title:"A Hall Built for a King",object:"Santa Mar\u00eda del Naranco",playable:true,
 crumb:"Early Medieval Period, circa 300 C.E. \u2013 900 C.E.",
 work:"Santa Mar\u00eda del Naranco (royal hall of King Ramiro I)",date:"about 842\u2013850 C.E.",location:"Mount Naranco, Oviedo, Asturias, Spain",artist:"builders unknown; built for King Ramiro I",
 headline:"Look closely at the building",
 alt:"A tall stone building of two floors seen from a corner, with a low pitched roof of red tiles. The upper floor at the left opens to the air through three rounded arches on slender columns with twisted shafts. Below them, three small arched niches are set into the wall. Along the long side at the right, tall, thick strips of stone stand against the wall, and a flight of stone steps climbs to a doorway on the upper floor. Gray cloud fills the sky.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Naranco-Exterior.jpg",
 imageNote:"The building was restored in 1929\u20131934.",
 detail:{image:"public/images/artworks/Naranco-Nave.jpg",flex:38,alt:"The long upper hall seen from one end. A rounded stone vault covers the room, held up by rounded arches that cross it. Tall columns with twisted, rope-like shafts stand along both walls, and round carved medallions decorate the stone above the arches. At the far end, three arched openings let in daylight.",caption:"Detail: the barrel-vaulted upper hall, with rounded arches, columns with twisted shafts and carved medallions",credit:{word:"Detail photo (interior)",url:"https://commons.wikimedia.org/wiki/File:Nave_superior_de_Santa_Mar%C3%ADa_del_Naranco_(Oviedo).jpg",author:"Jl FilpoC",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/"}},
 size:"",
 intro:"This stone hall on Mount Naranco, near Oviedo in Spain, was built between 842 and 850 C.E. for King Ramiro I of Asturias as the royal hall of his palace. It became a church only centuries later. Its builders covered the upper hall with a stone barrel vault and added buttresses along the long walls, while the upper floor opens to the light on all four sides.",
 context:[{term:"Buttress",pron:"",def:"A projecting stone support built against a wall to strengthen it against the outward push of a vault or roof."},{term:"Barrel vault",pron:"",def:"A continuous arched ceiling shaped like a tunnel. Look for it in the interior detail photo."},{term:"Arcade",pron:"",def:"A row of arches carried on columns or piers, often running along the front or side of a building."}],
 clues:[{id:"arches",label:"Open arcade",def:"A row of three rounded arches opening the upper floor to the outside air"},{id:"buttresses",label:"Buttresses",def:"Thick stone supports projecting from the long wall"},{id:"stairway",label:"External staircase",def:"A flight of stone steps climbing to the upper-floor entrance"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.",{head:"Choose two.",body:"Write at least one sentence about the feature. Try to use a Word to Know."}],
 closing:"The upper floor has open arches and windows on all sides, but the lower floor has almost none. Why might a builder put the grandest room above, in the light?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. An open arcade, buttresses and an outside stairway are features a detective can carry to the next case.",
 origin:{points:[{"label": "Oviedo", "sub": "Asturias, Spain", "lat": 43.3786, "lon": -5.867}],map:"public/maps/EM-28.svg",text:"The hall was built between 842 and 850 C.E. on Mount Naranco, above Oviedo in northern Spain, where it still stands."},
 sourceNums:[67,68],
 credit:{word:"Photo",url:"https://commons.wikimedia.org/wiki/File:Iglesia_de_Santa_Maria_de_Naranco_2-501.jpg",author:"Emilio Rubio Villanueva (edited by MenkinAlRire)",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/"}};
EM28.zones={
 arches:[{x0:20,y0:39,x1:37.5,y1:65}],
 buttresses:[{x0:49,y0:22,x1:65,y1:70},{x0:80,y0:47,x1:87,y1:85}],
 stairway:[{x0:59.5,y0:70,x1:76,y1:89}]
};
var EM29={id:"EM-29",kind:"Fresco wall painting",wide:true,title:"A Family on the Move",object:"The Flight into Egypt, Monastery of Saint John, M\u00fcstair",playable:true,
 crumb:"Early Medieval Period, circa 300 C.E. \u2013 900 C.E.",
 work:"The Flight into Egypt (north wall of the nave, Monastery of Saint John)",date:"about 800 C.E.",location:"M\u00fcstair, Graub\u00fcnden, Switzerland",artist:"painters unknown",
 headline:"Look closely at the painting",
 alt:"A wall painting in orange, brown and cream. A wide band shaped like a rounded arch curves across the top. Under it, a woman in an orange robe holds a small child, and a solid orange disk is set behind each of their heads. At the right, a man with a beard and a third disk behind his head holds a rope that loops around the nose and neck of a brown animal. At the far left, another man carries a large bundle on his shoulder. Dark tall shapes of buildings stand behind the animal.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Mustair-Flight.jpg",
 imageNote:"A straight-on view of the scene, scanned from a printed book, so the colors may differ from the original.",
 detail:{image:"public/images/artworks/Mustair-Mary-Detail.jpg",alt:"A close view of a woman with large dark eyes, wrapped in an orange cloth. A solid orange disk is set behind her head. She holds a small child, who has a smaller orange disk behind his head and points one hand outward. Dark outlines draw both faces.",caption:"Detail: Mary holding the Child, who points outward with one hand",credit:{word:"Detail",url:"https://commons.wikimedia.org/wiki/File:Meister_von_M%C3%BCstair_003.jpg",author:"James Steakley",license:"Public domain (flat reproduction of a 9th-century painting)",licenseUrl:"https://commons.wikimedia.org/wiki/File:Meister_von_M%C3%BCstair_003.jpg"}},
 size:"",
 intro:"Painted about 800 C.E. by unknown artists, this fresco fills a wall of the monastery church of Saint John in M\u00fcstair, Switzerland. It shows the Flight into Egypt, when Mary, Joseph and the infant Jesus flee danger, as told in the Gospel of Matthew. Solid orange nimbuses mark the holy figures, and the figures overlap in a crowded group, so the family seems to move across the wall.",
 context:[{term:"Fresco",pron:"",def:"A wall painting made by applying paint to fresh, wet plaster, so the colors dry into the surface."},{term:"A secco",pron:"ah SEK-koh",def:"A wall-painting technique in which color is applied to dry plaster. It can be used alongside fresco."},{term:"Carolingian",pron:"care-oh-LIN-jee-un",def:"Of or relating to the dynasty of Charlemagne and his successors, who ruled much of western Europe from about 750 to 900 C.E. and sponsored a deliberate revival of Roman art and learning."}],
 clues:[{id:"nimbus",label:"Nimbus",def:"A solid disk behind a holy head; three figures here have one"},{id:"arch",label:"Rounded arch",def:"A broad, curved band across the top of the scene"},{id:"rope",label:"Lead rope",def:"A rope looped around the animal\u2019s head and neck, held at the right"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.","Choose any two features to write about. For each, write at least one sentence about your own observations or what you find most interesting."],
 closing:"The painter has not shown the road, the sky or the distance, only the figures and a few buildings. What do you think the painter wanted you to notice first?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. A nimbus, a rounded arch and a lead rope are features a detective can carry to the next case.",
 origin:{points:[{"label": "Müstair", "sub": "Monastery of Saint John, Switzerland", "lat": 46.6293, "lon": 10.4479}],map:"public/maps/EM-29.svg",text:"The fresco was painted about 800 C.E. in the monastery church of Saint John at Müstair, in the Alps of eastern Switzerland, where it remains."},
 sourceNums:[70,71,72,171,194],
 credit:{word:"Scan",url:"https://commons.wikimedia.org/wiki/File:Meister_von_M%C3%BCstair_003.jpg",author:"James Steakley (scan of a book plate; painter unknown)",license:"Public domain (flat reproduction of a 9th-century painting)",licenseUrl:"https://commons.wikimedia.org/wiki/File:Meister_von_M%C3%BCstair_003.jpg"}};
EM29.zones={
 nimbus:[{cx:39.4,cy:17.3,rx:9.7,ry:8.6},{cx:47.9,cy:28.4,rx:5.9,ry:5.8},{cx:89.2,cy:29.8,rx:8.6,ry:9.3}],
 arch:[{x0:8.4,y0:0,x1:61,y1:21}],
 rope:[{x0:62.5,y0:37.4,x1:87.5,y1:59.7}]
};
var EM30={id:"EM-30",kind:"Architecture",wide:true,title:"Plain Outside, Starry Inside",object:"Mausoleum of Galla Placidia",playable:true,
 crumb:"Early Medieval Period, circa 300 C.E. \u2013 900 C.E.",
 work:"Mausoleum of Galla Placidia",date:"about 425 C.E.",location:"Ravenna, Italy",artist:"builders unknown; built during the rule of Galla Placidia",
 headline:"Look closely at the building",
 alt:"A small building of reddish-brown brick seen from a corner, on a lawn under a pale sky. Two low wings with triangular gable ends and red tile roofs meet in front of a taller square block that rises behind them. A row of rounded arches is set into the brick walls, most with a narrow slit and none with a door. Tall pine trees stand behind.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/GallaPlacidia-Exterior.jpg",
 imageNote:"Seen from a corner; the building was once attached to the porch of the church of Santa Croce.",
 detail:{image:"public/images/artworks/GallaPlacidia-Interior.jpg",alt:"The inside of one arm of the building. A rounded, tunnel-shaped ceiling is covered in deep blue mosaic scattered with gold stars and flower-like circles. A wide band of green leaves and fruit frames the ceiling, with a small gold cross at its top. Below, a half-circle mosaic shows a seated figure among white sheep.",caption:"Detail: inside, a rounded ceiling covered in mosaic stars, with the Good Shepherd mosaic below",credit:{word:"Detail photo (interior)",url:"https://commons.wikimedia.org/wiki/File:Galla_Placidia_Ravenna_05.JPG",author:"Superchilum",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/"}},
 detail2:{image:"public/images/artworks/GallaPlacidia-Interior-BradHostetler.jpg",alt:"A close view of the mausoleum's interior mosaic, with a gold cross and stars above colorful patterned arches.",credit:{word:"Additional interior photo",url:"https://commons.wikimedia.org/wiki/File:Ravenna,_%22Mausoleum%22_of_Galla_Placidia_-_12521668883.jpg",author:"bradhostetler",license:"CC BY 2.0",licenseUrl:"https://creativecommons.org/licenses/by/2.0/"}},
 size:"",
 intro:"Built about 425 C.E. by unknown builders, this small brick building in Ravenna, Italy, is named for the empress Galla Placidia, its likely patron, though she was probably buried in Rome. Its cross-shaped plan is plain outside, with blind arches, gable ends and a square tower. Inside, mosaics of tiny glass pieces cover the ceiling in gold stars on deep blue, so a modest exterior hides a glittering interior.",
 context:[{term:"Mausoleum",pron:"",def:"A building made to hold one or more tombs."},{term:"Blind arch",pron:"",def:"An arch set into a wall with no opening behind it."},{term:"Mosaic",pron:"",def:"A picture or pattern made of thousands of small pieces of colored stone or glass set into plaster."}],
 clues:[{id:"blind",label:"Blind arches",def:"Arches set into the brick walls with no opening behind them"},{id:"gable",label:"Gable ends",def:"The triangular shape where each wing's walls meet the sloped roof"},{id:"tower",label:"Square tower",def:"A tall, square block of brick rising above the lower wings"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.","Choose any two features to write about. For each, write at least one sentence about your own observations or what you find most interesting."],
 closing:"The outside is plain brick, but the inside glitters with mosaic. Why might a builder keep the outside simple and save the richest decoration for inside?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. Blind arches, gable ends and a square tower are features a detective can carry to the next case.",
 origin:{points:[{"label": "Ravenna", "sub": "northeastern Italy", "lat": 44.421, "lon": 12.1966}],map:"public/maps/EM-30.svg",text:"The mausoleum was built about 425 C.E. in Ravenna, in northeastern Italy, where it still stands."},
 sourceNums:[73,74,75],
 credit:{word:"Photo",url:"https://commons.wikimedia.org/wiki/File:Mausoleum_of_Galla_Placidia_in_Ravenna.JPG",author:"Petar Milo\u0161evi\u0107",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/"}};
EM30.zones={
 blind:[{x0:15.6,y0:64.6,x1:31.3,y1:85.4},{x0:36.3,y0:63.5,x1:62.5,y1:85.4},{x0:67.5,y0:63.8,x1:87.5,y1:84.6}],
 gable:[{x0:12.5,y0:44.6,x1:32.5,y1:58.5},{x0:66.3,y0:44.2,x1:88.8,y1:56.9}],
 tower:[{x0:30,y0:19,x1:77,y1:53}]
};
EM01.zones={
 blocky:[{x0:10,y0:20,x1:83,y1:81}],
 identical:[{x0:16,y0:3,x1:80,y1:26}],
 incised:[{x0:11,y0:31,x1:82,y1:64}]
};
EM02.zones={
 gold:[{x0:27,y0:9,x1:67,y1:29},{x0:70,y0:20,x1:88,y1:34}],
 hieratic:[{x0:33,y0:31,x1:67,y1:52}],
 weightless:[{x0:10,y0:50,x1:88,y1:88}]
};
EM03.zones={
 matching:[{x0:8,y0:27,x1:92,y1:43}],
 blocky:[{x0:8,y0:27,x1:50,y1:43}],
 two:[{x0:8,y0:45,x1:32,y1:82},{x0:68,y0:45,x1:95,y1:82},{x0:50,y0:27,x1:92,y1:43}]
};
// Approved Observation-First template: the shared renderer derives its notes
// and story from this card's established research, vocabulary, images, and zones.
EM03.backward={};
EM04.zones={
 atrium:[{x0:33,y0:30,x1:78,y1:72}],
 transept:[{x0:8,y0:0,x1:37,y1:20}],
 steps:[{x0:40,y0:82,x1:92,y1:100}]
};
// Approved Observation-First template: shared renderer uses the existing data.
EM04.backward={};
// Batch 1: approved Observation-First curriculum cards. The shared renderer
// uses each card's established research, vocabulary, image assets, and zones.
EM10.backward={};
EM11.backward={};
EM30.backward={};
EM12.backward={};
EM02.backward={};
EM26.backward={};
EM05.backward={};
// Card-specific interpretations for the first curriculum sequence. Existing
// images, credits, vocabulary, and feature zones remain on the card records.
EM03.backward={scale:{measurement:'About 20 m (66 ft) high and 25 m (82 ft) wide.',setting:'The arch stands in Rome between the Colosseum and the Roman Forum, along a route used for public processions.'},material:{text:'The arch combines stone and marble with carved pieces taken from earlier monuments. The older round panels and the narrow band carved for Constantine show different ways of representing people.'},synthesis:{subhead:'Why are two styles side by side?',title:'Old Stone, New Message',text:['The Senate and people of Rome dedicated the arch after Constantine defeated a rival in 312 C.E. Its location placed the monument along a busy ceremonial route.','Older carvings associated Constantine with respected earlier rulers, while the newer band told his own story. Their different styles help us see how artists used recognizable images to communicate power.']}};
EM03.sourceNums.push(174);
EM04.backward={scale:{measurement:'The drawing shows a large church complex rather than a single object.',setting:'Old Saint Peter’s stood in Rome on the site associated with the tomb of Saint Peter; the present basilica later replaced it.'},material:{text:'This is a reconstruction drawing, not a photograph of the original building. Scholars use surviving remains, written descriptions, and earlier images to propose how the complex may have looked.'},synthesis:{subhead:'How do we study a building that no longer stands?',title:'Reconstructing a Lost Church',text:['Built under Emperor Constantine in the fourth century, Old Saint Peter’s became an important destination for people visiting the site associated with Saint Peter’s tomb.','The long church, crossing space, and courtyard organized the approach to this important place. A reconstruction brings evidence together, but some details remain scholars’ best interpretation rather than certain fact.']}};
EM04.sourceNums.push(175);
EM10.backward={scale:{measurement:'A sarcophagus is a full-sized stone coffin intended to hold a body.',setting:'This sarcophagus is preserved in the Vatican, in the museum connected with Saint Peter’s Basilica.'},material:{text:'The scenes were carved in marble. The figures project deeply from the background, and deep cuts in their robes create strong patterns of light and shadow.'},synthesis:{subhead:'How can a coffin tell many stories?',title:'Faith Carved in Stone',text:['Junius Bassus was a Roman official who died in 359 C.E. His marble coffin brings together scenes from the Bible and early Christian tradition.','The familiar Roman columns and carefully draped figures frame stories important to Christians. The work connects Roman artistic traditions with a changing religious culture.']}};
EM11.backward={scale:{measurement:'Santa Sabina is a full-sized church designed for a gathering of worshippers.',setting:'The church stands on the Aventine Hill in Rome; its tall central space rises above lower aisles.'},material:{text:'Brick forms much of the exterior. Inside, rows of columns and arches separate the central nave from the side aisles, while high windows admit light.'},synthesis:{subhead:'How does a Roman building form become a church?',title:'A Gathering Place Filled With Light',text:['Early Christians adapted the basilica, a building form already used for public life in Rome, to create spaces for worship. Santa Sabina preserves many features of this early church design.','Its long central nave leads the eye toward the curved apse. High clerestory windows admit light above the lower aisles, giving the interior a different character from the plain brick exterior.']}};
EM30.backward={scale:{measurement:'This is a small building compared with the large churches in the surrounding city.',setting:'The brick building stands in Ravenna, Italy. Its star-covered mosaics are inside, while the main image shows the exterior.'},material:{text:'The exterior uses brick and tile. Inside, tiny pieces of colored glass and other materials form mosaics that cover the curved ceilings and walls.'},synthesis:{subhead:'Why does the outside look so different from the inside?',title:'A Starry Interior Behind Brick Walls',text:['This fifth-century monument is traditionally named for Galla Placidia, a powerful member of the imperial family. Its precise original purpose and connection to her burial remain uncertain.','The exterior is relatively restrained, but the inside surrounds visitors with deep blue and gold mosaics. The contrast makes the building’s interior a discovery for anyone who enters.']}};
EM12.backward={scale:{measurement:'The central dome spans more than 31 m (about 101 ft).',setting:'Hagia Sophia stands in Istanbul, the city once known as Constantinople. The photograph also shows minarets from its later history.'},material:{text:'Masonry arches, vaults, and curved supports carry the dome. The detail is a cutaway drawing: it makes the building’s interior structure easier to see.'},synthesis:{subhead:'How can a huge dome seem to float?',title:'Engineering Light and Space',text:['After an earlier church burned in 532 C.E., Emperor Justinian ordered Hagia Sophia rebuilt. Its architects combined a great dome with arches and half-domes to create a vast central space.','Windows at the dome’s base help light enter from above. The first dome later collapsed and was rebuilt, reminding us that even an admired design had to be repaired and adapted.','Hagia Sophia became a mosque in 1453. The large disks in the interior photograph were added centuries later, during a nineteenth-century restoration. Their gold Arabic calligraphy names Ali and Husayn, important figures in Islam. They are two of eight disks made by the calligrapher Kazasker Mustafa İzzet Efendi.']}};
EM02.backward={scale:{measurement:'The mosaic covers the curved apse above the church’s main worship space.',setting:'It is inside the Basilica of San Vitale in Ravenna, Italy.'},material:{text:'Artists set small pieces called tesserae into the curved surface. Colored stone and glass, including gold glass, build the figures and shining background.'},synthesis:{subhead:'How do small pieces create a heavenly scene?',title:'A Shimmering Vision Above the Altar',text:['In San Vitale’s apse, Christ sits on a globe between angels and other figures. The curved setting places the scene above the people gathered in the church.','The bright gold background and formal poses emphasize a sacred setting. Thousands of small pieces work together to make an image that changes with the light.']}};
EM26.backward={scale:{measurement:'About 84 × 45.5 cm (33 × 18 in): a wooden panel smaller than a person.',setting:'The icon is preserved at Saint Catherine’s Monastery on Mount Sinai in Egypt.'},material:{text:'The artist painted on wood using encaustic: pigments mixed with heated wax. The technique allows subtle modeling as well as visible strokes of color.'},synthesis:{subhead:'What can a face and gesture communicate?',title:'An Image Made for Devotion',text:['This early icon shows Christ raising a hand in blessing and holding a decorated book. Such images were made to support religious devotion.','The two sides of the face appear different. Some viewers interpret that contrast as suggesting different qualities of Christ, but the artist’s precise intention cannot be known for certain.']}};
EM05.backward={scale:{measurement:'This is a portable painted panel rather than a wall-sized image.',setting:'The icon is preserved at Saint Catherine’s Monastery on Mount Sinai in Egypt.'},material:{text:'The painter used encaustic, mixing pigments with heated wax and applying them to a wooden panel. The close detail reveals painted folds and areas where the surface has worn.'},synthesis:{subhead:'How can a painting make a saint recognizable?',title:'Meeting Saint Peter',text:['This icon presents Saint Peter facing the viewer. His keys and cross-topped staff help identify him, while a gold nimbus marks him as a holy figure.','The direct gaze creates a sense of encounter. Painted icons such as this one were important images for Christian devotion and survive today as evidence of early Byzantine painting.']}};
// Second group in the curriculum sequence: card-specific stories and notes.
EM13.backward={scale:{measurement:'This is one page from a handmade book, designed to be viewed at close range.',setting:'The surviving manuscript is held by the Austrian National Library in Vienna.'},material:{text:'The page is made from animal skin prepared as parchment and dyed purple. Its Greek text was written in silver, with painted scenes below.'},synthesis:{subhead:'How can one page tell a story over time?',title:'A Story in Words and Pictures',text:['The Vienna Genesis is a richly made manuscript containing stories from the Book of Genesis. Purple parchment and silver writing made it a costly object.','The artist placed figures in bands and repeated characters to show events at different moments. A reader could follow the written story and its painted interpretation together.']}};
EM13.sourceNums.push(176);
EM09.backward={scale:{measurement:'The painted niche was part of a building, rather than a portable painting.',setting:'The work comes from the Monastery of Apa Apollo at Bawit in Egypt and is now preserved in the Coptic Museum in Cairo.'},material:{text:'Artists painted figures and patterned areas on the curved surface of a wall niche. Dark outlines help distinguish the figures and their clothing.'},synthesis:{subhead:'How do artists organize a sacred scene?',title:'A Painted Niche at Bawit',text:['This niche came from a Christian monastery in Egypt. Its upper and lower bands bring together holy figures in a single architectural setting.','Christ appears above, while Mary, the Christ child, and apostles occupy the lower section. Their placement and front-facing poses help organize the scene for viewers.']}};
EM09.sourceNums.push(178);
EM25.backward={scale:{measurement:'These paintings cover a wall within a church.',setting:'Santa Maria Antiqua stands in the Roman Forum in Rome.'},material:{text:'Painters worked directly on the church wall. The surviving surface is worn and incomplete, so viewers see both the painted figures and evidence of time.'},synthesis:{subhead:'What can a damaged wall still tell us?',title:'Saints on a Church Wall',text:['Santa Maria Antiqua preserves layers of religious paintings made during the early Middle Ages. The church was buried after an earthquake and later rediscovered.','Christ appears among standing saints, whose names are written beside them. Although parts of the painting have been lost, the figures and inscriptions still reveal how the wall was organized.']}};
EM29.backward={scale:{measurement:'This painted scene forms part of a larger cycle on the church walls.',setting:'The painting is in the monastery church of Saint John at Müstair, Switzerland.'},material:{text:'The image is a wall painting. Artists applied color to the plaster surface and used dark lines to define the figures and forms. Researchers have found both fresco and a secco painting in wall-painting samples from Müstair.'},synthesis:{subhead:'How can a painting suggest a journey?',title:'A Family on the Move',text:['The painting represents the Flight into Egypt, a story from the Gospel of Matthew. It belongs to a larger group of early medieval wall paintings in the monastery church.','The clustered figures and animal bring a journey into a single scene. The painting has survived for more than a thousand years, although its surface has changed over time.']}};
EM19.backward={scale:{measurement:'The object is a table-sized ceramic vessel, much smaller than a monument.',setting:'Made in North Africa, it was found at the Roman site of Roselle in Italy.'},material:{text:'A potter formed the vessel from clay and gave it a red surface using slip, a fine liquid clay mixture. The design rises slightly above the surrounding surface.'},synthesis:{subhead:'Why put an emperor on a table vessel?',title:'An Imperial Image on the Move',text:['This ceramic vessel was made in North Africa and later found in Italy, evidence of objects moving across the Mediterranean world. Its decoration depicts a ruler in a four-horse chariot.','Unlike the huge Arch of Constantine, this image of authority could be encountered on a smaller object used at a table. Both use imagery to connect a ruler with public power.']}};
EM18.backward={scale:{measurement:'This is a small clay figure made to sit on the lid of an urn.',setting:'It was found in a cemetery at Spong Hill in Norfolk, England, and is preserved by Norwich Castle Museum.'},material:{text:'A potter shaped the figure and its seat from clay. Incised marks add detail to the chair and lid.'},synthesis:{subhead:'What can a small figure tell us about burial?',title:'A Figure From Spong Hill',text:['Known today as Spong Man, this figure was made as part of a lid for a cremation urn. It was discovered in a cemetery at Spong Hill.','Its posture invites questions about what the figure might express, but its maker left no explanation. Observations can help us discuss possibilities while recognizing what remains unknown.']}};
EM20.backward={scale:{measurement:'The decorated lid once belonged to a purse small enough to be worn from a belt.',setting:'It was found in the Sutton Hoo ship burial in Suffolk, England, and is in the British Museum.'},material:{text:'The lid combines gold with garnets and patterned glass. Thin metal walls form cells that hold cut pieces in place, a technique called cloisonné.'},synthesis:{subhead:'How can a useful object display skill and status?',title:'A Purse Lid Made to Impress',text:['This lid was part of a purse placed in the Sutton Hoo ship burial. Much of the original pouch was made of material that did not survive, but its decorated fittings remain.','The small panels combine geometric patterns and animal imagery. Their careful arrangement and materials show the work of highly skilled makers.']}};
EM22.backward={scale:{measurement:'The Oseberg ship is about 21.5 m (71 ft) long and 5 m (16 ft) wide.',setting:'It was excavated from a burial mound near Tønsberg, Norway.'},material:{text:'The ship was built from wooden planks that overlap along the hull. Its makers also carved decorative patterns into the wood.'},detailCaption:'A carved object from the Oseberg burial, shown separately from the ship.',detail2Caption:'The Oseberg ship during excavation, 1904 or 1905.',synthesis:{subhead:'Why was a ship buried on land?',title:'A Ship Used for Burial',text:['Built around 820 C.E., the Oseberg ship was later placed in a burial mound with two women and many objects in 834. Archaeologists excavated it in 1904.','The ship reveals practical woodworking as well as decoration. Its use in the burial gives us evidence of the people who arranged the grave, though many details of their lives remain uncertain.']}};
EM22.sourceNums.push(177);
EM06.backward={scale:{measurement:'The image is one page from a handwritten book, intended to be viewed close up.',setting:'The Lindisfarne Gospels are held by the British Library in London.'},material:{text:'A maker wrote and decorated the manuscript by hand. Colored patterns, enlarged letters, and tiny dots turn the opening text into an elaborate page.'},detailCaption:'Another page from the same book shows Saint Matthew.',synthesis:{subhead:'How can letters become a work of art?',title:'An Opening Page to Explore',text:['This page opens the Gospel of Matthew in the Lindisfarne Gospels, a book made in the early Middle Ages. The British Library identifies it as one of the manuscript’s decorated opening pages.','The opening letters are both text and design. Interlaced lines, shapes, and color reward a reader who looks closely at the page.']}};
EM06.sourceNums=EM06.sourceNums.filter(function(n){return n!==172});
EM07.backward={scale:{measurement:'The surviving shaft is a tall, upright stone monument.',setting:'It stands in the churchyard at Bewcastle in northern England.'},material:{text:'Carvers cut patterns and figures into the surface of the stone. Weathering has softened parts of the surviving carving.'},detailCaption:'A different face of the cross shaft shows a standing figure.',synthesis:{subhead:'How can a carved stone carry many designs?',title:'Patterns on a Cross Shaft',text:['The Bewcastle Cross survives as a carved stone shaft; the cross arms that once stood above it are lost. Its different faces carry several kinds of imagery and pattern.','The stacked panels organize the tall surface, encouraging viewers to look from one design to the next. The separate detail image shows another face of the same monument.']}};
// Observation-first stories for Early Medieval cards 21–30 in deck order.
EM23.backward={scale:{measurement:'A small carved box intended to be examined at close range.',setting:'The Franks Casket is in the British Museum in London.'},material:{text:'Its panels were carved from whale bone. The runic inscription on the front includes a riddle about a whale.'},synthesis:{subhead:'What stories can a single box hold?',title:'A Casket of Stories',text:['The front of this early medieval casket brings together two stories: the Germanic legend of Weland the Smith and the Christian story of the Magi visiting the infant Jesus.','A runic riddle surrounds the scenes. Its answer points to a stranded whale, connecting the words to the material from which the casket was made.']}};
EM15.backward={scale:{measurement:'The copy is about 16 cm (6¼ in) high without its mount.',setting:'The pictured early twentieth-century copy is in the Metropolitan Museum of Art in New York; the medieval original is in Dublin.'},material:{text:'The copy combines silver, copper alloy, enamel, and glass. Fine metalwork and colored settings recall the richly decorated medieval chalice.'},synthesis:{subhead:'How can an object balance plain and intricate surfaces?',title:'A Copy of the Ardagh Chalice',text:['The artwork shown here is an early twentieth-century copy of a chalice made in Ireland around 750 C.E. The original is in the National Museum of Ireland.','Small areas of detailed ornament contrast with the broad bowl. The copy gives viewers another way to study the design of the medieval object.']}};
EM16.backward={scale:{measurement:'The surviving manuscript pages measure about 33 by 25.5 cm (13 by 10 in).',setting:'The Book of Kells is held at Trinity College Dublin.'},material:{text:'Artists decorated prepared calfskin, called vellum, with pigments. They combined enlarged lettering with intricate patterns and small figures.'},synthesis:{subhead:'When can letters also be images?',title:'The Chi Rho Page',text:['This page introduces Matthew’s account of the birth of Christ in the Book of Kells. Its large Chi and Rho are the first two Greek letters in the name Christ.','The manuscript’s place of origin remains debated. The artists’ intricate decoration invites readers to look closely at the shapes that surround and become part of the text.']}};
EM24.backward={scale:{measurement:'An eight-sided shrine surrounds a rock beneath a large dome.',setting:'The Dome of the Rock stands on the Haram al-Sharif, also known as the Temple Mount, in Jerusalem.'},material:{text:'The building combines stone, a dome, and mosaic decoration. Its exterior tilework dates from later restoration, while interior mosaics preserve earlier decorative traditions.'},detailCaption:'Mosaic decoration inside the shrine.',detail2Caption:'Exterior tilework added in later restorations.',synthesis:{subhead:'How can a building bring artistic traditions together?',title:'A Shrine Around a Rock',text:['The Umayyad ruler Abd al-Malik commissioned the Dome of the Rock, completed in 691–692 C.E. It is a shrine, rather than a congregational mosque.','Its interior mosaics draw on artistic traditions from surrounding regions. The exterior has changed over time, including the addition of later tilework.']}};
EM21.backward={scale:{measurement:'This doorway is part of the much larger Great Mosque of Córdoba.',setting:'The mosque stands in Córdoba, Spain; the detail image shows its interior prayer hall.'},material:{text:'The doorway combines masonry, carved stone, and an arch with alternating light and dark elements.'},detailCaption:'Inside the mosque: the prayer hall.',synthesis:{subhead:'How can a doorway signal an important place?',title:'An Entrance at Córdoba',text:['The Great Mosque of Córdoba began under the Umayyad emir Abd al-Rahman I in the late eighth century. The doorway shown was remodeled in the ninth century.','The exterior entrance and the interior prayer hall organize arches in different ways. Comparing the two views helps us consider the building from outside and inside.']}};
EM28.backward={scale:{measurement:'A two-level stone building stands on Mount Naranco near Oviedo.',setting:'Built for King Ramiro I of Asturias, it was later converted into a church.'},material:{text:'The stone building uses arches, a barrel vault, and exterior supports. The second image looks into the upper hall.'},detailCaption:'The upper hall, seen from inside.',synthesis:{subhead:'How can a building change its use over time?',title:'A Royal Building Becomes a Church',text:['Santa María del Naranco was built in the ninth century under King Ramiro I of Asturias. It began as part of a royal residence and was converted into a church later.','Its interior and exterior offer different views of the design. The upper hall’s vault and the supports outside help us consider how the building was constructed.']}};
EM27.backward={scale:{measurement:'The original chapel forms the central octagonal part of the larger cathedral complex.',setting:'Charlemagne’s palace chapel stands at Aachen, in present-day Germany.'},material:{text:'The chapel was built with stone and incorporates columns and decorative surfaces. Later additions changed the surrounding cathedral.'},detail2Caption:'Inside the Palatine Chapel.',synthesis:{subhead:'How can one building draw on an earlier design?',title:'A Carolingian Chapel at Aachen',text:['Charlemagne’s Palatine Chapel is a Carolingian building. Its central plan was modeled on the earlier church of San Vitale at Ravenna, which was built during the Byzantine emperor Justinian’s reign.','Compare the chapel with San Vitale, studied earlier in the deck: both have a central plan, but they belong to different places and historical settings. At Aachen, later builders added to the cathedral around the original chapel.']}};
EM14.backward={scale:{measurement:'Five ivory panels form a cover meant for a substantial manuscript.',setting:'This back cover of the Lorsch Gospels is kept with the Vatican portion of the manuscript.'},material:{text:'The cover combines carved ivory panels. Carvers shaped figures, architectural frames, and scenes in relief.'},synthesis:{subhead:'How can a book cover show what its makers valued?',title:'A Carolingian Gospel Cover',text:['This cover was made for a Gospel book associated with the Carolingian court. Its central image shows Christ between angels, surrounded by additional scenes.','The makers drew on artistic ideas associated with ancient Rome while creating a Christian object for their own time. The manuscript and its covers are now held in separate collections.']}};
EM17.backward={scale:{measurement:'This page measures about 26 by 21 cm (10¼ by 8¼ in).',setting:'The Ebbo Gospels are held in Épernay, France, and were made near Reims.'},material:{text:'The image was made with ink and tempera on vellum, a prepared animal skin used for manuscript pages.'},synthesis:{subhead:'How can marks suggest energy?',title:'Saint Matthew in the Ebbo Gospels',text:['This manuscript portrait shows Matthew, one of the Gospel writers. It was made in the early ninth century for Archbishop Ebbo of Reims.','The artist used line and color to give the figure and surrounding landscape a sense of movement. Compare this portrait with earlier manuscript images in the deck.']}};
EM08.backward={scale:{measurement:'A surviving fragment of figural stained glass, reconstructed for display.',setting:'The fragment was found at Lorsch Abbey and is held in Darmstadt, Germany.'},material:{text:'Pieces of colored glass were joined with lead, and dark painted lines added details to the face.'},detailCaption:'A reconstruction showing the face as a whole.',synthesis:{subhead:'What can a fragment tell us?',title:'A Face Survives in Glass',text:['The so-called Lorscher Kopf is a surviving fragment of a face in stained glass found at Lorsch Abbey. Scholars have proposed different dates for it.','Missing and reconstructed areas remind us that the image has come down to us incomplete. Its glass, painted lines, and lead joins provide evidence of how a figure could be made for a window.']}};
EM16.sourceNums.push(179);
EM24.sourceNums.push(180);
EM28.sourceNums.push(181);
EM27.sourceNums.push(182);
EM14.sourceNums.push(183);
EM07.zones={
 knotwork:[{x0:36,y0:30,x1:54,y1:40.5},{x0:35,y0:70,x1:55,y1:89}],
 vines:[{x0:39,y0:41,x1:54,y1:70},{x0:43,y0:8,x1:54,y1:29}],
 stacked:[{x0:34,y0:5,x1:55,y1:90}]
};
EM08.zones={
 frontal:[{x0:28,y0:30,x1:70,y1:62}],
 lines:[{x0:20,y0:35,x1:31,y1:52},{x0:50,y0:20,x1:68,y1:33},{x0:35,y0:62,x1:66,y1:82}],
 lead:[{x0:15,y0:22,x1:30,y1:82},{x0:66,y0:25,x1:86,y1:85},{x0:30,y0:20,x1:66,y1:30},{x0:33,y0:83,x1:67,y1:93}]
};
EM09.zones={
 matching:[{x0:15,y0:54,x1:80,y1:83}],
 frontal:[{x0:41,y0:22,x1:56,y1:40},{x0:43,y0:55,x1:53,y1:70},{x0:15,y0:54,x1:80,y1:67}],
 outlines:[{x0:37,y0:20,x1:60,y1:52},{x0:15,y0:54,x1:80,y1:83}]
};
EM10.zones={
 scenes:[{x0:4,y0:36,x1:96,y1:62},{x0:4,y0:65,x1:96,y1:92}],
 deep:[{x0:10,y0:37,x1:60,y1:60},{x0:26,y0:66,x1:58,y1:90}],
 robes:[{x0:60,y0:37,x1:92,y1:60},{x0:62,y0:66,x1:96,y1:90}]
};
EM11.zones={
 tall:[{x0:14,y0:16,x1:78,y1:66}],
 windows:[{x0:16,y0:28,x1:50,y1:48}],
 curved:[{x0:52,y0:17,x1:78,y1:64}]
};
EM12.zones={
 dome:[{x0:40,y0:25,x1:61,y1:37}],
 windows:[{x0:38,y0:34,x1:62,y1:41}],
 domes:[{x0:28,y0:42,x1:72,y1:58}]
};
EM13.zones={
 registers:[{x0:3,y0:20,x1:88,y1:58},{x0:3,y0:58,x1:97,y1:96}],
 continuous:[{x0:16,y0:32,x1:24,y1:56},{x0:48,y0:32,x1:57,y1:56},{x0:44,y0:78,x1:52,y1:92}],
 script:[{x0:5,y0:0,x1:92,y1:16}]
};
EM14.zones={
 drapery:[{x0:5,y0:30,x1:28,y1:76},{x0:36,y0:30,x1:60,y1:76},{x0:70,y0:30,x1:92,y1:76}],
 plaques:[{x0:5,y0:3,x1:95,y1:19},{x0:5,y0:22,x1:95,y1:78},{x0:5,y0:80,x1:95,y1:96}],
 arch:[{x0:31,y0:24,x1:67,y1:78}]
};
var LM01={id:"LM-01",kind:"Architecture",wide:true,title:"A Square of Miracles",object:"Pisa Cathedral and its bell tower",playable:true,
 crumb:"Late Medieval Period, circa 900 C.E. – 1400 C.E.",
 work:"Pisa Cathedral and the Leaning Tower",date:"cathedral begun 1064 C.E., bell tower begun 1173 C.E.",location:"Piazza del Duomo, Pisa, Italy",artist:"Buscheto, Rainaldo and later builders",
 headline:"Look closely at the buildings",
 alt:"A large cathedral of gray and white striped marble seen from a corner across a green lawn under a blue sky. Its tall front, on the left, rises in stepped rows of small arches topped by a triangular gable, with dark green doors at the bottom. A dome wrapped in scaffolding rises behind the roof. At the right edge, a round white tower made of stacked rows of arches leans to one side.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Pisa-Cathedral-Tower.jpg",
 imageNote:"The ground beneath the whole square is soft river silt. The bell tower began to lean before it was finished and has been drifting ever since.",
 detail:{image:"public/images/artworks/Pisa-Cathedral-Interior.jpg",alt:"The long central hall inside the cathedral, seen from the entrance. Two rows of tall columns carry rounded arches built of alternating light and dark stone. High above, a flat gold ceiling is divided into square panels. At the far end, a half-round wall glows gold with a seated figure.",caption:"Detail: inside, arches and walls alternate bands of light and dark stone",credit:{word:"Detail photo (interior)",url:"https://commons.wikimedia.org/wiki/File:Pisa_Cathedral_Interior.jpg",author:"Eric Kilby",license:"CC BY-SA 2.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/2.0/"}},
 size:"",
 intro:"In 1064, the sea-trading republic of Pisa began this cathedral under the architect Buscheto. He drew on the Roman buildings he had seen along the Mediterranean — thick walls, round arches, and a solid, massive feel. The bell tower beside it was begun more than a century later, in 1173, on ground that proved too soft to hold it straight. The builders left almost no wall plain: a few patterns repeat across every surface of both buildings.",
 context:[{term:"Arcade",pron:"",def:"A row of arches carried on columns or piers, often running along the front or side of a building."},{term:"Romanesque",pron:"roh-muh-NESK",def:"A medieval building style from about 900 to 1200. Thick walls, round arches, and sturdy stone piers give it a solid, massive feel, like Roman buildings before it."},{term:"Campanile",pron:"kam-puh-NEE-lay",def:"An Italian bell tower, built as a separate tower next to a church. Pisa’s is the most famous — it began to lean before it was finished."}],
 clues:[{id:"arches",label:"Tiers of arcades",def:"Rows of small round arches stacked level above level"},{id:"stripes",label:"Banded marble",def:"Light and dark stone laid in alternating horizontal stripes"},{id:"diamonds",label:"Diamond-shaped stone panels",def:"Panels of colored stone fitted flush into the marble walls"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.","Choose any two features to write about. For each, write at least one sentence about your own observations or what you find most interesting."],
 closing:"The walls would stand just as firmly without stripes, diamonds or rows of arches. Why might the builders have added them?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. Rows of arches, striped marble and diamond shapes are features a detective can carry to the next case.",
 origin:{points:[{"label": "Pisa", "sub": "Piazza del Duomo", "lat": 43.723, "lon": 10.3966}],map:"public/maps/LM-01.svg",text:"The cathedral and tower were built in Pisa, a trading city near the coast of Tuscany, where they still stand."},
 sourceNums:[79,80,81,82],
 credit:{word:"Photo",url:"https://commons.wikimedia.org/wiki/File:Cathedral_and_Bell_Tower,_Square_of_Miracles,_Pisa_(29409772904).jpg",author:"Ray in Manila",license:"CC BY 2.0",licenseUrl:"https://creativecommons.org/licenses/by/2.0/"}};
LM01.zones={
 arches:[{x0:13.4,y0:16.6,x1:26.6,y1:25.8},{x0:12.2,y0:26.3,x1:28.1,y1:35.8},{x0:6.9,y0:36.4,x1:34.7,y1:47.2},{x0:4.7,y0:47.4,x1:35.0,y1:58.4},{x0:4.5,y0:59.0,x1:35.5,y1:70.5},{x0:36.5,y0:59.0,x1:50.0,y1:72.0},{x0:50.0,y0:61.5,x1:67.0,y1:77.0},{x0:67.0,y0:65.0,x1:82.0,y1:73.0},{x0:30.0,y0:28.0,x1:44.0,y1:44.0},{x0:44.0,y0:36.0,x1:57.0,y1:50.0},{x0:62.0,y0:43.0,x1:88.0,y1:60.0},{x0:87.5,y0:26.5,x1:99.5,y1:83.0}],
 stripes:[{x0:36.0,y0:57.0,x1:66.0,y1:84.0},{x0:62.0,y0:43.0,x1:88.0,y1:83.0},{x0:3.5,y0:58.0,x1:36.0,y1:84.0},{x0:30.0,y0:28.0,x1:44.0,y1:44.0},{x0:44.0,y0:36.0,x1:57.0,y1:50.0},{x0:6.9,y0:36.4,x1:34.7,y1:58.4}],
 diamonds:[{x0:6.4,y0:64.1,x1:9.0,y1:68.1},{x0:13.6,y0:63.2,x1:16.2,y1:67.2},{x0:22.2,y0:62.2,x1:25.0,y1:66.4},{x0:31.5,y0:60.6,x1:34.5,y1:65.2},{x0:37.5,y0:61.1,x1:39.7,y1:64.7},{x0:40.7,y0:61.7,x1:42.9,y1:65.3},{x0:45.7,y0:62.4,x1:47.9,y1:66.0},{x0:48.2,y0:62.8,x1:50.2,y1:66.2},{x0:50.4,y0:63.1,x1:52.4,y1:66.5},{x0:53.3,y0:64.4,x1:55.3,y1:67.6},{x0:57.6,y0:65.4,x1:59.6,y1:68.6},{x0:60.7,y0:66.5,x1:62.7,y1:69.7},{x0:63.5,y0:67.1,x1:65.5,y1:70.3},{x0:62.7,y0:48.9,x1:65.1,y1:52.3},{x0:66.8,y0:48.2,x1:69.2,y1:51.6},{x0:71.0,y0:47.3,x1:73.4,y1:50.7},{x0:75.8,y0:46.5,x1:78.2,y1:49.9},{x0:80.6,y0:45.4,x1:83.0,y1:48.8},{x0:68.6,y0:58.1,x1:70.4,y1:60.7},{x0:74.0,y0:57.4,x1:75.8,y1:60.0},{x0:79.8,y0:56.6,x1:81.6,y1:59.2},{x0:67.5,y0:67.6,x1:70.3,y1:71.6},{x0:73.1,y0:67.2,x1:75.9,y1:71.2},{x0:76.1,y0:67.3,x1:78.5,y1:70.9},{x0:79.1,y0:66.7,x1:81.9,y1:70.7},{x0:84.3,y0:66.3,x1:86.7,y1:69.9},{x0:86.1,y0:66.5,x1:88.1,y1:69.7}]};
var LM02={id:"LM-02",kind:"Embroidery",wide:true,title:"Stitched in Wool",object:"A scene from the Bayeux Tapestry",playable:true,
 crumb:"Late Medieval Period, circa 900 C.E. \u2013 1400 C.E.",
 work:"The Bayeux Tapestry (battle scenes)",date:"made in the 1070s C.E.",location:"Bayeux Tapestry Museum, Bayeux, France",artist:"Artists unknown",
 headline:"Look closely at how it is made",
 alt:"A section of an embroidered band showing a battle, photographed in warm light. On the left, mounted soldiers in dotted mail shirts ride red, brown and dark horses past fallen figures. On the right, a row of soldiers on foot stand behind a line of tall kite-shaped shields. Narrow strips above and below the scene hold small animals, diagonal stripes and fallen soldiers, and a few Latin letters are stitched at the upper left.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Bayeux-Hastings-Band.jpg",
 imageNote:"The whole embroidery is about 70 m (230 ft) long but only 50 cm (20 in) tall \u2014 longer than two basketball courts.",
 detail:{image:"public/images/artworks/Bayeux-Scene55-Eustace.jpg",alt:"A close view of embroidered cloth. A rider in a pointed helmet and a shirt of ring-patterned mail stretches one arm out to point. He sits on a deep blue horse, with a second, tan horse beside it. Latin letters are stitched into the empty space around them, and a banner with a cross flies near the top. The threads are blue, rust-red and tan on pale linen.",caption:"Detail: up close, the colors are filled with rows of tiny stitches, and each shape is edged with a darker thread",credit:{word:"Detail photo (scene 55)",url:"https://commons.wikimedia.org/wiki/File:Bayeux_Tapestry_scene55_Eustach.jpg",author:"Myrabella",license:"CC0 1.0",licenseUrl:"https://creativecommons.org/publicdomain/zero/1.0/"}},
 size:"",
 intro:"In 1066, William of Normandy invaded England and defeated the last Anglo-Saxon king at the Battle of Hastings. About ten years later, Odo of Bayeux — William’s half-brother and bishop — commissioned this seventy-meter embroidered band to tell the story. Although it celebrates a Norman victory, scholars believe English hands stitched it in Canterbury. It is called a tapestry, but it is not one — the scenes are sewn onto finished cloth, not woven into it.",
 context:[{term:"Embroidery",pron:"",def:"A picture or pattern sewn onto finished cloth with needle and colored thread. Unlike a tapestry, the image is added after the cloth is already made."},{term:"Narrative",pron:"",def:"A story told in pictures as well as words. The Bayeux embroidery runs its narrative along a single long band."},{term:"Patron",pron:"",def:"The person or group who pays for a work of art and shapes what it shows. Here the patron was Bishop Odo of Bayeux, William the Conqueror’s half-brother."}],
 clues:[{id:"outlines",label:"Outlined shapes",def:"Shapes edged in dark thread and filled in with flat color"},{id:"borders",label:"Border bands",def:"Narrow strips above and below the main scene, filled with small animals and patterns"},{id:"rings",label:"Ring pattern",def:"Armor drawn as rows of small repeating ovals"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.","Choose any two features to write about. For each, write at least one sentence about your own observations or what you find most interesting."],
 closing:"Every figure is outlined and filled with flat color, and strips of animals frame the story above and below. What does this way of making a picture do well when the story runs along a band about 70 meters long?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. Outlined shapes, border bands and a ring pattern are features a detective can carry to the next case.",
 origin:{points:[{"label": "Canterbury", "sub": "probably made here, England", "lat": 51.2798, "lon": 1.0828}],map:"public/maps/LM-02.svg",text:"The embroidery was probably made in England, perhaps at Canterbury, for Bishop Odo of Bayeux. It has been kept at Bayeux, in Normandy, for centuries."},
 sourceNums:[83,151],
 credit:{word:"Photo",url:"https://commons.wikimedia.org/wiki/File:Bayeux_Tapestry_4.jpg",author:"Gabriel Seah",license:"Public domain",licenseUrl:""}};
LM02.zones={
 outlines:[{x0:0,y0:26.6,x1:32.2,y1:75.5},{x0:22.5,y0:40.4,x1:50.8,y1:77.7},{x0:71.3,y0:33,x1:87.9,y1:62.8},{x0:90.8,y0:26.6,x1:97.7,y1:64.9},{x0:60.5,y0:26.6,x1:74.2,y1:60.6}],
 borders:[{x0:0,y0:4.3,x1:100,y1:19.1},{x0:0,y0:83,x1:100,y1:97.9}],
 rings:[{x0:85.9,y0:54.3,x1:96.7,y1:71.3},{x0:12.7,y0:28.7,x1:19.5,y1:47.9},{x0:7.8,y0:71.3,x1:19.5,y1:80.9},{x0:38.1,y0:71.3,x1:54.7,y1:84},{x0:34.2,y0:35.1,x1:39.1,y1:71.3},{x0:55.7,y0:50,x1:63.5,y1:75.5},{x0:63.5,y0:52.1,x1:68.4,y1:71.3},{x0:70.3,y0:58.5,x1:81.1,y1:79.8}]};
var LM03={id:"LM-03",kind:"Mosaic",wide:true,title:"Gold All Around",object:"Christ Pantocrator at Monreale",playable:true,
 crumb:"Late Medieval Period, circa 900 C.E. \u2013 1400 C.E.",
 work:"Christ Pantocrator (apse mosaic)",date:"late 12th century C.E.",location:"Monreale Cathedral, near Palermo, Sicily, Italy",artist:"Artists unknown",
 headline:"Look closely at the gold",
 alt:"A huge figure of Christ fills a curved wall, seen from the chest up and facing the viewer. He has long brown hair and a beard, and a gold disk with a cross inside it frames his head. His right hand is raised. He wears a blue cloak over a robe of gold and red lines. The whole background is gleaming gold, with Greek letters on either side of his head and a richly patterned border around the curve.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Monreale-Pantocrator.jpg",
 imageNote:"The mosaic is more than 20 meters (65 feet) across. It fills the curved half-dome of the apse above the main altar.",
 detail:{image:"public/images/artworks/Monreale-Arch-Saint-Detail.jpg",alt:"A close view of a bearded saint with a nimbus, bending forward in light-colored robes against the gold mosaic of the arch.",credit:{word:"Detail photo (saint)",url:"https://commons.wikimedia.org/wiki/File:Christ_Pantocrator_-_Cathedral_of_Monreale_-_Italy_2015.JPG",author:"José Luiz Bernardes Ribeiro",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/",changes:"Cropped from the main photograph."}},
 size:"",
 intro:"Around 1174, William II \u2014 king of Sicily \u2014 began a new cathedral at Monreale, overlooking Palermo. He brought Byzantine craftsmen from Constantinople to cover its walls with gold mosaics. This figure of Christ as ruler of all fills the half-dome above the altar, more than 20 meters across. Norman kings had ruled Sicily for less than a century, and William\u2019s cathedral deliberately mixed three worlds: Western Christian stonework, Byzantine mosaic, and Islamic arabesque carving.",
 context:[{term:"Pantocrator",pron:"pan-TOK-ruh-tor",def:"An image of Christ as judge and savior, facing the viewer directly and holding a Gospel book."},{term:"Mosaic",pron:"",def:"A picture or pattern made of thousands of small pieces of colored stone or glass set into plaster."},{term:"Byzantine",pron:"",def:"Of or relating to the Eastern Roman Empire, whose capital was Constantinople. Byzantine art is known for gold backgrounds, formal poses and holy subjects such as Christ and the saints."}],
 clues:[{id:"gold",label:"Gold background",def:"A flat field of shining gold behind the figure, with no sky or landscape"},{id:"folds",label:"Folds drawn as lines",def:"Cloth shown as bands of straight, parallel lines instead of soft shadows"},{id:"nimbus",label:"Nimbus with a cross",def:"A disk behind the head with a cross set inside it"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.","Choose any two features to write about. For each, write at least one sentence about your own observations or what you find most interesting."],
 closing:"The makers could have shown a sky, a landscape or a room behind Christ. Why might they have chosen a wall of gold instead?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. A gold background, folds drawn as lines and a nimbus with a cross are features a detective can carry to the next case.",
 origin:{points:[{"label": "Monreale", "sub": "near Palermo, Sicily", "lat": 38.082, "lon": 13.2925}],map:"public/maps/LM-03.svg",text:"The mosaic covers the apse of Monreale Cathedral, above Palermo in Sicily, where it remains."},
 sourceNums:[84,85,86,152],
 credit:{word:"Photo",url:"https://commons.wikimedia.org/wiki/File:Christ_Pantocrator_-_Cathedral_of_Monreale_-_Italy_2015.JPG",author:"Jos\u00e9 Luiz Bernardes Ribeiro",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/"}};
LM03.zones={
 gold:[{x0:30,y0:22,x1:50,y1:50},{x0:79,y0:20,x1:88,y1:48},{x0:33,y0:50,x1:46,y1:58}],
 folds:[{x0:29,y0:60,x1:68,y1:90},{x0:68,y0:50,x1:90,y1:93},{x0:30,y0:64,x1:45,y1:77}],
 nimbus:[{cx:62.9,cy:35.5,rx:15,ry:20.5}]};
var LM04={id:"LM-04",kind:"Architecture",wide:true,title:"Towers of Arches",object:"Durham Cathedral",playable:true,
 crumb:"Late Medieval Period, circa 900 C.E. – 1400 C.E.",
 work:"Durham Cathedral",date:"begun 1093 C.E., with later additions",location:"Durham, England",artist:"Builders unknown",
 headline:"Look closely at the towers",
 alt:"A large stone cathedral seen from far away, rising above green trees under a cloudy sky. Two matching square towers stand at the right, each ringed with rows of small arches and topped with pointed corner pinnacles. A tall pointed window sits between them. A taller, plainer square tower rises from the middle of the long roof. At the left end, two slim stone spires point up into the sky.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Durham-Exterior.jpg",
 imageNote:"Seen from the side, with the two west towers at the right. The cathedral stands on a peninsula at a bend in the River Wear and has been a UNESCO World Heritage Site since 1986.",
 detail:{image:"public/images/artworks/Durham-Vault.jpg",alt:"Looking straight up at the ceiling. Ribs of stone cross each other in an X shape between round arches, dividing the ceiling into sections.",caption:"Detail: looking up, ribs of stone cross in an X shape between round arches",credit:{word:"Detail photo (ceiling)",url:"https://commons.wikimedia.org/wiki/File:Durham_Cathedral%27s_Ceiling_-_geograph.org.uk_-_6973053.jpg",author:"Andy Beecroft",license:"CC BY-SA 2.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/2.0/"}},
 size:"",
 intro:"In 1093, Bishop William of Saint-Calais began a new cathedral at Durham, England, to house the shrine of Saint Cuthbert. Norman builders raised it in the Romanesque style, with thick walls and round arches. Inside, they roofed the great hall with ribbed stone vaults that use pointed arches, among the first in a Norman building. It was an early step toward the Gothic style.",
 context:[{term:"Arcade",pron:"",def:"A row of arches carried on columns or piers, often running along the front or side of a building."},{term:"Rib vault",pron:"",def:"A stone ceiling held up by arched ribs that cross one another and carry the weight down to the columns."},{term:"Pinnacle",pron:"",def:"A small pointed tower or spike set on top of a wall, tower or buttress."}],
 clues:[{id:"arcades",label:"Rows of round arches",def:"Round-topped openings set side by side in a row, called an arcade"},{id:"towers",label:"Tall square towers",def:"Towers with four flat sides and flat tops, rising above the roof"},{id:"points",label:"Pointed shapes",def:"Spires, pinnacles and a tall window that rise to a sharp point at the top"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.","Choose any two features to write about. For each, write at least one sentence about your own observations or what you find most interesting."],
 closing:"Round arches and pointed shapes appear on the same building. What might that tell you about how it was built?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. Rows of round arches, tall square towers and pointed shapes are features a detective can carry to the next case.",
 origin:{points:[{"label": "Durham", "sub": "northeast England", "lat": 54.7733, "lon": -1.5762}],map:"public/maps/LM-04.svg",text:"The cathedral was begun in 1093 at Durham, in northeast England, where it still stands."},
 sourceNums:[87,88,89,153],
 credit:{word:"Photo",url:"https://commons.wikimedia.org/wiki/File:Durham_MMB_02_Cathedral.jpg",author:"mattbuck",license:"CC BY-SA 2.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/2.0/"}};
LM04.zones={
 arcades:[{x0:58.5,y0:41.5,x1:74.3,y1:53},{x0:45,y0:53,x1:58,y1:57.5},{x0:45,y0:60.5,x1:58,y1:68.5},{x0:33,y0:49,x1:39,y1:55}],
 towers:[{x0:39.8,y0:21.8,x1:50.3,y1:53.4},{x0:58.3,y0:32.6,x1:74.5,y1:71.5}],
 points:[{x0:18.7,y0:41.3,x1:25.4,y1:53},{x0:32.8,y0:42,x1:39,y1:49},{x0:58.3,y0:32.4,x1:74.5,y1:37.5},{x0:66.9,y0:55,x1:70.2,y1:65}]};
var LM05={id:"LM-05",kind:"Relief sculpture",wide:true,title:"Framed in Stone",object:"Annunciation relief at Conques",playable:true,
 crumb:"Late Medieval Period, circa 900 C.E. – 1400 C.E.",
 work:"Annunciation relief",date:"early 12th century C.E.",location:"Abbey Church of Sainte-Foy, Conques, France",artist:"Artist unknown",
 headline:"Look closely at the wall",
 alt:"Part of an old stone wall inside a church, seen up close. Two tall arched windows stand at the left and right, each framed by rings of wedge-shaped stones. Between and above them, a carved block holds two small standing figures under little arches. Thin red lines run along the joints between the wall stones.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Conques-Interior.jpg",
 imageNote:"Part of the church\u2019s inner wall, with the relief set between two windows. The carved panel is about 2 meters (7 feet) tall.",
 detail:{image:"public/images/artworks/Conques-Detail.jpg",alt:"A close view of the carved block. Two figures stand side by side, each under a small round arch with a flat disk behind the head. On the left, a winged figure leans forward and points, holding a scroll with letters. On the right, a woman in a long robe raises one hand. Slim columns with leafy tops separate and frame them. Above them, the stone is carved as a wall with notched battlements and rows of small blocks.",caption:"Detail: the angel Gabriel, with his scroll, at the left and Mary, with one hand raised, at the right",credit:{word:"Detail photo (relief)",url:"https://commons.wikimedia.org/wiki/File:Conques_-_Abbatiale_Sainte-Foy_-_131.jpg",author:"Antoine Garnier",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/"}},
 detail2:{image:"public/images/artworks/Conques-Interior-Arches-Tournasol7.jpg",alt:"An interior view of the abbey church, with stone arches, a vaulted ceiling and a staircase.",credit:{word:"Church interior photo",url:"https://commons.wikimedia.org/wiki/File:Saint_Faith_abbey_church_in_Conques_(19).jpg",author:"Tournasol7",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/",changes:"Resized from the original."}},
 size:"",
 intro:"Between about 1105 and 1115, an unnamed sculptor carved this Annunciation \u2014 the angel Gabriel telling Mary she will bear Christ \u2014 for the abbey church of Sainte-Foy at Conques, in southern France. Pilgrims traveled long distances to honor the relics of Saint Faith, a young martyr. Instead of standing stiff and square, these stone figures lean, turn and gesture like real people.",
 context:[{term:"Voussoir",pron:"voo-SWAR",def:"One of the wedge-shaped stones that fit together to form an arch."},{term:"Annunciation",pron:"",def:"The Bible scene in which the angel Gabriel tells Mary she will bear the Son of God."},{term:"Relief",pron:"",def:"Carving that rises from a flat background instead of standing free."}],
 clues:[{id:"arches",label:"Rings of arch stones",def:"Wedge-shaped stones laid side by side to form curved rings above the windows"},{id:"frame",label:"Figures framed by columns",def:"Two people carved in one block, standing between slim columns under small arches"},{id:"pose",label:"Bodies that lean and turn",def:"Figures that bend forward, shift their weight and raise a hand, instead of standing stiff and square"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.","Choose any two features to write about. For each, write at least one sentence about your own observations or what you find most interesting."],
 closing:"Gabriel leans toward Mary, and Mary raises a hand. How does their way of standing help tell the story, compared with figures who stand stiff and square?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. Rings of arch stones, figures framed by columns and bodies that lean and turn are features a detective can carry to the next case.",
 origin:{points:[{"label": "Conques", "sub": "southern France", "lat": 44.5994, "lon": 2.3977}],map:"public/maps/LM-05.svg",text:"The relief was carved for the abbey church of Sainte-Foy at Conques, in southern France, where it remains."},
 sourceNums:[90,91],
 credit:{word:"Photo",url:"https://commons.wikimedia.org/wiki/File:Conques_-_Abbatiale_Sainte-Foy_10.jpg",author:"Christophe.Finot",license:"CC BY-SA 2.5",licenseUrl:"https://creativecommons.org/licenses/by-sa/2.5/"}};
LM05.zones={
 arches:[{x0:0,y0:24,x1:41,y1:61},{x0:70,y0:23,x1:100,y1:62}],
 frame:[{x0:44.5,y0:27,x1:67.5,y1:50},{x0:44.5,y0:50,x1:67.5,y1:81.5}],
 pose:[{x0:46,y0:38,x1:55.5,y1:80},{x0:57,y0:38,x1:65.5,y1:80}]};
var LM06={id:"LM-06",kind:"Wall painting",title:"Drawn in Bold Lines",object:"Christ in Majesty from Sant Climent de Taüll",playable:true,
 crumb:"Late Medieval Period, circa 900 C.E. – 1400 C.E.",
 work:"Christ in Majesty (apse painting)",date:"c. 1123 C.E.",location:"Sant Climent de Taüll, Catalonia, Spain (now in Barcelona)",artist:"Master of Taüll (real name unknown)",
 headline:"Look closely at the painting",
 alt:"A tall view into a curved wall painted in bright colors, seen in a museum. At the center, Christ sits facing us inside a large blue oval ringed with bands of red and white. He raises one hand and holds an open book. Winged figures and animals fill yellow and blue spaces on either side. Above the oval, a hand points out of a round frame, and a white lamb stands in another round frame higher up. Below, a row of standing figures with disks behind their heads stand under little arches. Every figure is outlined in thick dark lines.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Tahull-Apse.jpg",
 imageNote:"Seen as displayed in a museum in Barcelona. The original wall painting came from a village church in the Pyrenees.",
 detail:{image:"public/images/artworks/Tahull-Christ-Detail.jpg",alt:"A closer view of the painting's center. Christ sits inside a tall blue oval, facing front. He has long dark hair, a beard and a disk with a cross behind his head. His right hand is raised, and his left hand holds an open book with Latin letters. His robe shows rows of small red dots and bands of gray and blue. Winged figures fill the yellow and green spaces beside him.",caption:"Detail: Christ seated inside the blue oval, one hand raised and the other holding an open book",credit:{word:"Detail image",url:"https://commons.wikimedia.org/wiki/File:Meister_aus_Tahull_001.jpg",author:"The Yorck Project (2002), 10.000 Meisterwerke der Malerei",license:"Public domain",licenseUrl:"https://creativecommons.org/publicdomain/mark/1.0/"}},
 detail2:{image:"public/images/artworks/Tahull-Apse-Church-Copy-Michel-Wal.jpg",alt:"A close view of a reproduction of the apse painting, showing brightly colored winged figures and part of Christ's raised hand.",credit:{word:"Reproduction detail photo",url:"https://commons.wikimedia.org/wiki/File:STCLTA%C3%9CLL013.JPG",author:"Michel wal",license:"CC BY-SA 3.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/3.0/",changes:"Resized from the original."}},
 size:"",
 intro:"In 1123, Bishop Ramon of Roda consecrated the village church of Sant Climent de Ta\u00fcll, in the Catalan Pyrenees. The curved space at the end of the church had been painted by an artist now called the Master of Ta\u00fcll, whose real name is lost. He built this Christ in Majesty from flat, bright color and bold dark outlines. The painting was later bought for a Barcelona museum, where it now hangs.",
 context:[{term:"Apse",pron:"",def:"A rounded recess at the end of a church, often covered by a half-dome and decorated with important images."},{term:"Christ in Majesty",pron:"",def:"A picture of Christ seated and facing the viewer as ruler of heaven, often inside an oval frame."},{term:"Mandorla",pron:"man-DOR-luh",def:"An oval frame of light around a holy figure; the word means \u201calmond\u201d in Italian."}],
 clues:[{id:"outlines",label:"Thick dark outlines",def:"Heavy dark lines that trace the edges of faces, hands and robes"},{id:"rings",label:"Frames made of colored rings",def:"Oval and round frames built from bands of color, each holding a figure inside"},{id:"dots",label:"Dots and patterned bands",def:"Rows of small dots on robes and strips filled with repeating shapes"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.","Choose any two features to write about. For each, write at least one sentence about your own observations or what you find most interesting."],
 closing:"Christ is drawn much larger than the figures around him and sits alone inside the biggest oval. Why might the painter have shown the figures at such different sizes?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. Thick dark outlines, frames made of colored rings and dots and patterned bands are features a detective can carry to the next case.",
 origin:{points:[{"label": "Taüll", "sub": "Sant Climent church, Catalonia", "lat": 42.5177, "lon": 0.8458}],map:"public/maps/LM-06.svg",text:"The apse was painted for the village church of Sant Climent at Taüll, in the Pyrenees of Catalonia. The painting was moved to a museum in Barcelona in the 1900s."},
 sourceNums:[92,93,193],
 credit:{word:"Photo",url:"https://commons.wikimedia.org/wiki/File:(Barcelona)_Frescos_of_Sant_Climent_de_Ta%C3%BCll.jpg",author:"Didier Descouens",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/"}};
LM06.zones={
 outlines:[{x0:55,y0:70,x1:82,y1:88},{x0:34,y0:40,x1:63,y1:67},{x0:17,y0:70,x1:42,y1:82}],
 rings:[{x0:42,y0:25.5,x1:58.5,y1:35.5},{x0:31,y0:40,x1:66,y1:68},{x0:44.5,y0:5.5,x1:61.5,y1:19}],
 dots:[{x0:35,y0:47,x1:62,y1:64},{x0:17,y0:64,x1:84,y1:70},{x0:32,y0:57,x1:41,y1:61},{x0:56.5,y0:57,x1:66,y1:61.5}]};
var LM07={id:"LM-07",kind:"Manuscript painting",wide:true,title:"Outside the Frame",object:"A feast in the Luttrell Psalter",playable:true,
 crumb:"Late Medieval Period, circa 900 C.E. – 1400 C.E.",
 work:"Luttrell Psalter (feasting scene)",date:"c. 1325–1340 C.E.",location:"England (Lincolnshire); now in the British Library, London",artist:"Artists unknown",
 headline:"Look closely at the page",
 alt:"A feast painted on parchment. Seven people sit behind a long white table inside a dark blue panel dotted with white and closed in by an orange border. Two wear black hoods, two women wear veils, and one man in a hat with two points lifts a cup. Dishes, bowls, loaves and spoons are laid across the table. Outside the panel, a bearded man in a yellow tunic carries two bowls toward the table, and a kneeling man in a purple robe reaches out one arm. At the far left, a blue vine with orange and green leaves curls down the margin.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Luttrell-Dining.jpg",
 imageNote:"The servant stands outside the painted panel. The manuscript has about 300 parchment pages and is now in the British Library in London.",
 detail:{image:"public/images/artworks/Luttrell-Servant.jpg",alt:"A bearded servant in a long yellow tunic with a belt and a small pouch. He leans forward and holds out two dark bowls with both hands. He wears pointed black shoes and thin pinkish leggings. At the top right, part of a diner in a dark hood sits behind the table.",caption:"Detail: a servant in a yellow tunic carrying two bowls toward the table",credit:{word:"Detail image",url:"https://commons.wikimedia.org/wiki/File:Luttrell_servant.jpg",author:"Unknown artists (Luttrell Psalter, British Library Add MS 42130)",license:"Public domain",licenseUrl:"https://creativecommons.org/publicdomain/mark/1.0/"}},
 size:"",
 intro:"Around 1325 to 1340, Sir Geoffrey Luttrell, a wealthy landowner in Lincolnshire, England, commissioned this prayer book. Its anonymous artists filled the margins with farm work, games and feasting, an unusual choice for a book of prayers. Here, a feast is served at a table, probably in Sir Geoffrey\u2019s own household, and a servant carries food from outside the painted frame.",
 context:[{term:"Psalter",pron:"SAWL-ter",def:"A handwritten book of psalms, the songs and prayers of the Bible."},{term:"Marginalia",pron:"mar-jin-AY-lee-uh",def:"Small pictures painted in the margins of a page, around the main text or scene."},{term:"Illumination",pron:"",def:"The decoration of a handwritten page with painted scenes, patterned borders and often gold leaf."}],
 clues:[{id:"panel",label:"Diapered panel",def:"A rectangle of dark blue dotted with white, closed in by an orange border"},{id:"work",label:"Figures in the margin",def:"Servants doing ordinary jobs, such as carrying bowls and serving a meal, while they stand outside the panel"},{id:"vine",label:"Vine border",def:"A blue stem that loops and curls, with orange and green leaves, running down the side of the page"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.","Choose any two features to write about. For each, write at least one sentence about your own observations or what you find most interesting."],
 closing:"The diners sit behind the table, but the dishes look as if they are seen from above. Why might the artist have drawn the table top this way?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. A dark panel with a border, people at everyday work and a curling vine with leaves are features a detective can carry to the next case.",
 origin:{points:[{"label": "Lincolnshire", "sub": "Irnham, England", "lat": 52.82, "lon": -0.47}],map:"public/maps/LM-07.svg",text:"The book was made for Sir Geoffrey Luttrell, whose manor was at Irnham in Lincolnshire, England. It is now in London."},
 sourceNums:[94,95],
 credit:{word:"Image",url:"https://commons.wikimedia.org/wiki/File:Dining_room_scene_from_the_Luttrell_Psalter_(detail).jpg",author:"Unknown artists (Luttrell Psalter, British Library Add MS 42130); cropped by Chiswick Chap",license:"Public domain",licenseUrl:"https://creativecommons.org/publicdomain/mark/1.0/"}};
LM07.zones={
 panel:[{x0:27,y0:0,x1:98.5,y1:42}],
 work:[{x0:14,y0:19,x1:30,y1:97},{x0:39.5,y0:48,x1:58,y1:99}],
 vine:[{x0:0,y0:0,x1:13.5,y1:90}]};
var LM08={id:"LM-08",kind:"Architecture",title:"Points, Circles and Rows",object:"Notre-Dame de Paris, west front",playable:true,
 crumb:"Late Medieval Period, circa 900 C.E. – 1400 C.E.",
 work:"Notre-Dame de Paris (west front)",date:"begun 1163 C.E.",location:"Paris, France",artist:"Maurice de Sully (bishop) and later builders",
 headline:"Look closely at the front",
 alt:"The front of a huge stone cathedral seen straight on under a gray sky. Two tall square towers rise on either side, each with two tall narrow openings. Below them, a middle level holds a large round window with stone spokes, flanked by pairs of arched windows. A long row of small stone statues runs across the whole front. At ground level, three tall doorways end in points and are ringed with carved figures, with a crowd of people standing below.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/NotreDame-West.jpg",
 imageNote:"Seen straight on from the square. The row of statues is the Gallery of Kings, rebuilt in the 1800s after the French Revolution destroyed the originals.",
 detail:{image:"public/images/artworks/NotreDame-Tympanum.jpg",alt:"A close view of one tall doorway of the cathedral, ending in a point. Rings of small carved figures follow the curve of the pointed arch, one ring inside the next. Inside the rings, a flat triangle of stone shows a seated crowned woman holding a child, with angels and other figures beside her, above two rows of smaller scenes. Tall carved figures stand on either side of the dark double doorway.",caption:"Detail: one of the three doorways, with rings of carved figures around its pointed arch",credit:{word:"Detail photo (doorway)",url:"https://commons.wikimedia.org/wiki/File:Paris,_Notre_Dame_--_2014_--_1482.jpg",author:"Dietmar Rabich",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/"}},
 size:"",
 intro:"In 1163, Bishop Maurice de Sully began a great new cathedral for Paris. Its west front, the face the public sees first, was begun around 1200, and both towers were finished by about 1250. Builders divided the front into clear levels: three pointed doorways, a long row of statues, a huge round window and two towers rising about 69 meters (226 feet).",
 context:[{term:"Facade",pron:"",def:"The front of a building, the side people see first."},{term:"Rose window",pron:"",def:"A large round window filled with stone bars that spread out from the center like the petals of a flower."},{term:"Portal",pron:"",def:"A large, grand doorway, often framed by carved figures."}],
 clues:[{id:"pointed",label:"Pointed arches",def:"Arches that rise to a point at the top instead of curving in a half circle"},{id:"rose",label:"Rose window",def:"A huge round window filled with stone bars that spread out like the petals of a flower"},{id:"statues",label:"A row of statues",def:"A long band of stone figures standing side by side across the front"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.","Choose any two features to write about. For each, write at least one sentence about your own observations or what you find most interesting."],
 closing:"Review the round arches at Durham. Look at the doorways, the windows and the openings in the towers here: how many times can you find a pointed top, and why might the builders have repeated it?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. Pointed arches, a rose window and a row of statues are features a detective can carry to the next case.",
 closingRefs:[{link:"Durham",id:"LM-04"}],
 origin:{points:[{"label": "Paris", "sub": "Île de la Cité", "lat": 48.853, "lon": 2.3499}],map:"public/maps/LM-08.svg",text:"The cathedral was begun in 1163 on an island in the Seine at Paris, where it still stands."},
 sourceNums:[96,154],
 credit:{word:"Photo",url:"https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_Notre-Dame_de_Paris_-_12.jpg",author:"Carlos Delgado",license:"CC BY-SA 3.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/3.0/"}};
LM08.zones={
 pointed:[{x0:19,y0:20,x1:33,y1:38.5},{x0:66,y0:21,x1:79,y1:38},{x0:15.5,y0:77,x1:35,y1:93.5},{x0:38.5,y0:77,x1:61,y1:93.5},{x0:64.5,y0:77,x1:82,y1:93.5}],
 rose:[{x0:41,y0:55,x1:58.5,y1:69},{x0:22,y0:55,x1:30,y1:61},{x0:70,y0:55,x1:78,y1:61}],
 statues:[{x0:11,y0:71,x1:88,y1:76.5}]};
var LM09={id:"LM-09",kind:"Architecture and stained glass",wide:true,title:"Walls of Colored Glass",object:"Sainte-Chapelle, upper chapel",playable:true,
 crumb:"Late Medieval Period, circa 900 C.E. – 1400 C.E.",
 work:"Sainte-Chapelle (upper chapel)",date:"consecrated 1248 C.E.",location:"Paris, France",artist:"Built for King Louis IX of France",
 headline:"Look closely at the chapel",
 alt:"The inside of a tall chapel, seen from a corner. Very tall windows fill the walls, made of small pieces of glass in red, blue and purple that form many tiny pictures. Thin, gold-edged columns rise between the windows and spread into ribs across a dark blue ceiling dotted with small stars. Candle holders hang near the lower edge of the windows.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/SC-Interior.jpg",
 imageNote:"Seen from a corner of the upper chapel. About two-thirds of the stained glass is original; the rest has been reconstructed.",
 detail:{image:"public/images/artworks/SC-Ceiling.jpg",alt:"Looking straight up inside the chapel. Tall windows of red, blue and purple glass curve around the room on every side. Thin ribs of stone rise from the columns and meet in the dark, star-dotted ceiling. A carved and gilded canopy with angels stands at the bottom of the picture.",caption:"Detail: looking up, thin ribs of stone rise from the columns and spread across the star-dotted ceiling",credit:{"word": "Detail photo (ceiling)", "url": "https://commons.wikimedia.org/wiki/File:Santa_Capilla,_Par%C3%ADs,_Francia,_2022-11-01,_DD_62-64_HDR.jpg", "author": "Diego Delso", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"}},
 size:"",
 intro:"King Louis IX of France built the Sainte-Chapelle in Paris, completed in 1248, to house the Crown of Thorns and other relics of Christ\u2019s suffering. In the upper chapel, slender stone columns carry the roof, so the walls could become almost entirely colored glass. Fifteen windows, each about 15 meters (50 feet) tall, hold 1,113 scenes from the Old and New Testaments.",
 context:[{term:"Stained glass",pron:"",def:"Pieces of colored glass held together with strips of lead to form a picture or pattern."},{term:"Lancet",pron:"",def:"A tall, narrow window with a pointed top, common in Gothic buildings."},{term:"Rib",pron:"",def:"A thin, curved band of stone that crosses a ceiling and helps carry its weight."}],
 clues:[{id:"windows",label:"Stained-glass walls",def:"Very tall windows that stretch up the room so that glass, not solid stone, forms most of the wall"},{id:"pieces",label:"Lead patterns",def:"Many small pieces of colored glass, joined by dark lines into diamonds, circles and ovals"},{id:"columns",label:"Columns and ribs",def:"Thin shafts of stone that stretch upward between the windows and spread into ribs on the ceiling"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.","Choose any two features to write about. For each, write at least one sentence about your own observations or what you find most interesting."],
 closing:"Review the thick stone walls of Durham Cathedral. What has taken the place of the wall in this room, and how does that change the height and the light?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. Tall windows, red and blue glass and slender columns are features a detective can carry to the next case.",
 closingRefs:[{link:"Durham Cathedral",id:"LM-04"}],
 origin:{points:[{"label": "Paris", "sub": "Île de la Cité", "lat": 48.8554, "lon": 2.345}],map:"public/maps/LM-09.svg",text:"The chapel was built for King Louis IX inside the royal palace at Paris, where it still stands."},
 sourceNums:[98,99,155],
 credit:{"word": "Photo", "url": "https://commons.wikimedia.org/wiki/File:2017-07-29_France,_Paris_DSC_2711_DxO_2.jpg", "author": "Laurens R. Krol", "license": "CC BY 4.0", "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"}};
LM09.zones={
 windows:[{x0:28,y0:3,x1:42.5,y1:81},{x0:56,y0:36,x1:73.5,y1:88},{x0:0.5,y0:0,x1:26,y1:73}],
 pieces:[{x0:3,y0:8,x1:25,y1:48},{x0:57,y0:45,x1:72,y1:80},{x0:75,y0:30,x1:90,y1:80}],
 columns:[{x0:43,y0:34,x1:47,y1:88},{x0:27,y0:2,x1:30.5,y1:78},{x0:52.5,y0:42,x1:55.5,y1:90}]};
var LM10={id:"LM-10",kind:"Sculpture",wide:true,title:"Cloth, Curls and Turns",object:"Standing statues, Reims Cathedral",playable:true,
 crumb:"Late Medieval Period, circa 900 C.E. – 1400 C.E.",
 work:"Standing statues (west front)",date:"13th century C.E.",location:"Reims Cathedral, Reims, France",artist:"Unknown sculptors",
 headline:"Look closely at the figures",
 alt:"A row of stone statues standing side by side beside a doorway, each on its own small carved base under a leafy capital. The figures wear long robes and cloaks that fall in deep folds, and most hold a book. Their heads tilt a little and their hair is carved in curls. At the right, one figure wears a pointed bishop's hat and holds a staff.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Reims-Statues.jpg",
 imageNote:"Statues beside one doorway of the cathedral. Each stands on its own small carved base under a leafy capital.",
 detail:{image:"public/images/artworks/Reims-Detail.jpg",alt:"A close view of one young stone figure with curly hair. The head tilts slightly. One hand rests on the chest and the other holds a small book at the waist. A long cloak falls in deep folds down the body.",caption:"Detail: a young figure with curly hair, head tilted, one hand at the chest and a small book at the waist"},
 size:"",
 intro:"In 1211, Archbishop Aubry de Humbert laid the first stone of a new cathedral at Reims, where French kings were crowned. In the decades that followed, unnamed sculptors filled its doorways with life-size saints. These figures stand on their own bases, tilt their heads, shift their weight and wear robes carved in deep folds, a more lifelike look than earlier doorway statues.",
 context:[{term:"Drapery",pron:"",def:"The cloth of a figure\u2019s robes and cloak, as shown in art."},{term:"Jamb figure",pron:"JAM FIG-yer",def:"A tall statue carved beside the main door of a Gothic church, standing on its own small base."},{term:"Contrapposto",pron:"kon-truh-POS-toh",def:"A natural standing pose in which a figure\u2019s weight rests on one leg, so the hips and shoulders tilt in opposite directions."}],
 clues:[{id:"folds",label:"Hanging folds of cloth",def:"Long robes and cloaks carved with deep folds that fall in lines and curves"},{id:"stance",label:"Bodies that shift and turn",def:"Figures who tilt the head, shift their weight or bend an arm instead of standing straight and stiff"},{id:"faces",label:"Faces with curling hair",def:"Calm, gentle faces framed by carved curls of hair"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.","Choose any two features to write about. For each, write at least one sentence about your own observations or what you find most interesting."],
 closing:"Review the carved figures at Conques. What do these figures do with their bodies and their cloth that is different?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. Hanging folds, shifting bodies and gentle faces are features a detective can carry to the next case.",
 closingRefs:[{link:"Conques",id:"LM-05"}],
 origin:{points:[{"label": "Reims", "sub": "northeast France", "lat": 49.2535, "lon": 4.0341}],map:"public/maps/LM-10.svg",text:"The statues were carved for the west front of Reims Cathedral, in northeast France, where French kings were crowned."},
 sourceNums:[100,156],
 credit:{"word": "Photo", "url": "https://commons.wikimedia.org/wiki/File:2016_statues_nde_la_fa%C3%A7ade_de_la_cath%C3%A9drales_de_Reims,_soleil_couchant.jpg", "author": "Philippe Alès", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"}};
LM10.zones={
 folds:[{x0:44,y0:45,x1:53.4,y1:69},{x0:30,y0:38,x1:40,y1:69},{x0:59.4,y0:44,x1:69.4,y1:65}],
 stance:[{x0:59.4,y0:17,x1:68.8,y1:43},{x0:43.7,y0:22,x1:53.4,y1:44},{x0:30.6,y0:24,x1:40,y1:44}],
 faces:[{x0:22.8,y0:25,x1:26.6,y1:31.5},{x0:33,y0:24,x1:36.9,y1:32},{x0:46,y0:22,x1:50,y1:31},{x0:60.6,y0:16.5,x1:64.7,y1:24.5}]};
var LM11={id:"LM-11",kind:"Sculpture",wide:true,title:"Crowds in Marble",object:"Pulpit of the Pisa Baptistery",playable:true,
 crumb:"Late Medieval Period, circa 900 C.E. – 1400 C.E.",
 work:"Pulpit of the Baptistery",date:"1260 C.E.",location:"Baptistery, Pisa, Italy",artist:"Nicola Pisano",
 headline:"Look closely at the pulpit",
 alt:"A carved marble pulpit standing on columns inside a round stone building with bands of light and dark stone. Two large flat panels crowded with small figures wrap around the top, and a stone eagle spreads its wings above. Under the panels, arches made of three curves rest on columns with leafy tops, and small carved figures fill the spaces between the arches. A wooden staircase leads up at the right.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Pisano-Pulpit.jpg",
 imageNote:"Seen inside the Pisa Baptistery. The pulpit has six sides, with carved scenes from the life of Christ.",
 detail:{image:"public/images/artworks/Pisano-Detail.jpg",alt:"A close view of the corner of the pulpit. Two flat marble panels are packed with figures: a woman lying down with a baby and sheep at the left, and kneeling figures with a horse at the right. Below, a standing nearly bare figure stands at the corner between two arches made of three curves.",caption:"Detail: one corner, with the Nativity at the left, the Adoration of the Magi at the right and a nude figure below",credit:{"word": "Detail photo", "url": "https://commons.wikimedia.org/wiki/File:Pisa.Baptistery.pulpit02.jpg", "author": "JoJan", "license": "Public domain", "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"}},
 size:"",
 intro:"Nicola Pisano signed and dated this marble pulpit, a six-sided stand for preaching, in 1260 for the Baptistery of Pisa. Its program draws on a sermon by the city\u2019s archbishop, Federico Visconti. Nicola packed the panels with figures, echoing the crowded scenes on ancient Roman stone coffins, while the arches beneath keep Gothic three-lobed shapes. The pulpit was an early blend of Classical and Gothic ideas.",
 context:[{term:"Pulpit",pron:"",def:"A raised stand in a church where a speaker reads and preaches."},{term:"Trefoil arch",pron:"TREE-foyl ARCH",def:"An arch made of three curved lobes, used often in Gothic design."},{term:"Classical",pron:"",def:"Of or from ancient Greek or Roman art and culture, or imitating their forms."}],
 clues:[{id:"panels",label:"Crowded panels",def:"Flat marble panels packed with so many figures that there is almost no empty space"},{id:"arches",label:"Arches on columns",def:"Arches made of three curved lobes, resting on columns with carved leaves at the top"},{id:"faces",label:"Roman-style faces",def:"Strong, heavy faces with beards and curly hair, like late Roman and Early Medieval sculpture"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.","Choose any two features to write about. For each, write at least one sentence about your own observations or what you find most interesting."],
 closing:"Review the single figures at Reims. What changes when many figures share one flat space?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. Crowded panels, arches on columns and Roman-style faces are features a detective can carry to the next case.",
 closingRefs:[{link:"Reims",id:"LM-10"}],
 origin:{points:[{"label": "Pisa", "sub": "Baptistery", "lat": 43.7233, "lon": 10.3941}],map:"public/maps/LM-11.svg",text:"Nicola Pisano made the pulpit in 1260 for the Baptistery of Pisa, where it still stands."},
 sourceNums:[101,157],
 credit:{"word": "Photo", "url": "https://commons.wikimedia.org/wiki/File:Pisa_Battistero_di_San_Giovanni_Interno_Pulpito_3.jpg", "author": "Zairon", "license": "CC BY 4.0", "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"}};
LM11.zones={
 panels:[{x0:44,y0:21,x1:66,y1:46},{x0:22.5,y0:22,x1:40,y1:47}],
 arches:[{x0:24,y0:51,x1:38,y1:67},{x0:46,y0:51,x1:64,y1:67}],
 faces:[{x0:23,y0:30,x1:38,y1:41},{x0:51,y0:22,x1:60,y1:30},{x0:38,y0:49,x1:44,y1:58}]};
var LM12={id:"LM-12",kind:"Panel painting",title:"Gold, Rows and Patterns",object:"Santa Trinita Maest\u00e0",playable:true,
 crumb:"Late Medieval Period, circa 900 C.E. \u2013 1400 C.E.",
 work:"Virgin and Child Enthroned, and Prophets (Santa Trinita Maest\u00e0)",date:"c. 1290\u20131300 C.E.",location:"Uffizi Gallery, Florence, Italy",artist:"Cimabue",
 headline:"Look closely at the painting",
 alt:"A very tall painted wooden panel with a pointed top, covered in gold. Mary sits in the center in a dark blue robe, holding the child Jesus. Four angels with nimbi stand stacked one above another on each side, with colorful wings behind them. Mary’s throne looks like a small building with columns, arches and patterned bands. Below it, four bearded men hold scrolls under round arches.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Cimabue-Maesta.jpg",
 imageNote:"The panel stands 385 cm (12 ft 7 in) tall, about 2\u00bd feet taller than a basketball hoop.",
 detail:{image:"public/images/artworks/Cimabue-Detail.jpg",alt:"A close view of two bearded men holding scrolls with writing, each with a nimbus, standing under a round arch between two patterned columns. The gold background behind them is covered in tiny squares and lines, and rings of dots circle their heads. The man at the right wears a red cloak and a small striped hat.",caption:"Detail: two prophets holding scrolls under a round arch",credit:{"word": "Detail photo", "url": "https://commons.wikimedia.org/wiki/File:Cimabue_Uffizi_02.JPG", "author": "Miguel Hermoso Cuesta", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"}},
 size:"",
 intro:"Around 1290 to 1300, the painter Cimabue made this altarpiece for the Vallombrosan monks of the Church of Santa Trinita in Florence. It shows Mary enthroned, with angels stacked at her sides and four Old Testament prophets below. Cimabue kept the gold background and formal layout of Byzantine icons, but softened the faces with gentle shading, an early step away from rigid tradition.",
 context:[{term:"Maest\u00e0",pron:"my-ess-TAH",def:"A picture of Mary and the Christ child enthroned in majesty, often surrounded by angels."},{term:"Tempera",pron:"",def:"Paint made by mixing colored powder with egg yolk, used on wood panels before oil paint."},{term:"Prophet",pron:"",def:"A person in the Bible who speaks God\u2019s message; here, four prophets hold scrolls under the throne."},{term:"Byzantine",pron:"",def:"Of or relating to the Eastern Roman Empire, whose capital was Constantinople. Byzantine art is known for gold backgrounds, formal poses and holy subjects such as Christ and the saints."}],
 clues:[{id:"gold",label:"A gold background",def:"A flat background of gold, with tiny patterns marked into the surface"},{id:"angels",label:"Angels stacked in rows",def:"Angels placed one above another on each side of the throne, with wings behind them"},{id:"throne",label:"A throne of patterned shapes",def:"A huge seat built like a small building, with columns, arches and bands of pattern"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.","Choose any two features to write about. For each, write at least one sentence about your own observations or what you find most interesting."],
 closing:"Review the crowded panels of the Pisa pulpit. How does each artist fill a flat space with figures?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. A gold background, figures stacked in rows and a patterned throne are features a detective can carry to the next case.",
 closingRefs:[{link:"Pisa pulpit",id:"LM-11"}],
 origin:{points:[{"label": "Florence", "sub": "Santa Trinita church", "lat": 43.7699, "lon": 11.2506}],map:"public/maps/LM-12.svg",text:"Cimabue painted this altarpiece for the church of Santa Trinita in Florence. It is now in the Uffizi, in the same city."},
 sourceNums:[102,103],
 credit:{"word": "Photo", "url": "https://commons.wikimedia.org/wiki/File:Cimabue_Trinita_Madonna.jpg", "author": "Cimabue (painter); reproduction image from Wikimedia Commons", "license": "Public domain", "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"}};
LM12.zones={
 gold:[{x0:38,y0:6.5,x1:62,y1:10},{x0:39,y0:78,x1:56,y1:81},{x0:11.5,y0:80.3,x1:24.6,y1:83},{x0:76.7,y0:80,x1:91,y1:83}],
 angels:[{x0:9,y0:17,x1:36,y1:28},{x0:8,y0:30,x1:25,y1:40},{x0:6.5,y0:40,x1:21,y1:75},{x0:67,y0:17,x1:96,y1:28},{x0:77,y0:29,x1:92,y1:40},{x0:77,y0:39,x1:94,y1:74}],
 throne:[{x0:16.5,y0:47.5,x1:29.5,y1:69},{x0:71,y0:48,x1:84,y1:69},{x0:37,y0:68.5,x1:62,y1:73.5}]};
var LM13={id:"LM-13",kind:"Fresco wall painting",wide:true,title:"Leans, Slopes and Tears",object:"Lamentation, Arena Chapel",playable:true,
 crumb:"Late Medieval Period, circa 900 C.E. \u2013 1400 C.E.",
 work:"Lamentation (The Mourning of Christ)",date:"c. 1305 C.E.",location:"Arena (Scrovegni) Chapel, Padua, Italy",artist:"Giotto di Bondone",
 headline:"Look closely at the wall painting",
 alt:"A wall painting with a deep blue sky and a bare, rocky hillside that slopes down from the upper right. At the lower left, many mourners with gold nimbi kneel, bend and stand around the body of Christ, holding his head, hands and feet. Many winged angels with nimbi twist and swoop through the sky above, and a leafless tree grows on the hilltop at the right. A green and red border frames the scene.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Giotto-Lamentation.jpg",
 imageNote:"One scene on the wall of the Arena Chapel in Padua, which stands on the site of an ancient Roman arena.",
 detail:{image:"public/images/artworks/Giotto-Angels-Detail.jpg",alt:"A close view of angels in a deep blue sky, each with a gold nimbus and golden wings. One dives headfirst with arms spread wide, and another presses both hands to its cheeks with a face twisted in tears.",caption:"Detail: angels diving through the blue sky, one with both hands pressed to its face",credit:{"word": "Detail photo", "url": "https://commons.wikimedia.org/wiki/File:Giotto_di_Bondone_-_No._36_Scenes_from_the_Life_of_Christ_-_20._Lamentation_((detail)_-_WGA09223.jpg", "author": "Giotto di Bondone (painter); reproduction image from the Web Gallery of Art", "license": "Public domain", "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"}},
 size:"",
 intro:"Enrico Scrovegni, a wealthy banker of Padua, built the Arena Chapel and hired Giotto to cover its walls with scenes from the lives of Mary and Christ. The chapel was likely consecrated in 1305. In this Lamentation, mourners kneel, crouch and reach toward the body of Christ, and angels twist through the sky in grief. Giotto gave his figures weight and feeling instead of formal calm.",
 context:[{term:"Lamentation",pron:"",def:"A Christian subject showing the mourning over the body of Christ after he was taken down from the cross."},{term:"Naturalism",pron:"",def:"A style in art that tries to show figures and objects as they would look in life, with bodies in natural poses and cloth falling in natural folds."},{term:"Modeling",pron:"",def:"The use of light and shadow to make a figure look rounded and solid, as if it has real weight."}],
 clues:[{id:"lean",label:"Mourners leaning in",def:"Figures who bend, kneel and crouch toward the center, so their bodies show their sorrow"},{id:"slope",label:"A slanting rock",def:"A bare hillside that slopes down from the upper right, pointing the eye toward the main figures"},{id:"angels",label:"Angels in the sky",def:"Winged figures that dive through the blue sky, showing grief with their faces and hands"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.","Choose any two features to write about. For each, write at least one sentence about your own observations or what you find most interesting."],
 closing:"Review the angels on Cimabue\u2019s throne painting. How does each painter show feeling through bodies and poses?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. Leaning bodies, a slanting rock and crying angels are features a detective can carry to the next case.",
 closingRefs:[{link:"Cimabue’s throne painting",id:"LM-12"}],
 origin:{points:[{"label": "Padua", "sub": "Arena Chapel", "lat": 45.4116, "lon": 11.8796}],map:"public/maps/LM-13.svg",text:"Giotto painted this scene on a wall of the Arena Chapel in Padua, in northern Italy, where it remains."},
 sourceNums:[104,158,159],
 credit:{"word": "Photo", "url": "https://commons.wikimedia.org/wiki/File:Giotto_-_Scrovegni_-_-36-_-_Lamentation_(The_Mourning_of_Christ)_adj.jpg", "author": "Giotto di Bondone (painter); reproduction image from the Web Gallery of Art", "license": "Public domain", "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"}};
LM13.zones={
 lean:[{x0:45.5,y0:46,x1:72,y1:65},{x0:4,y0:48.5,x1:22,y1:69},{x0:16,y0:63,x1:35,y1:78},{x0:44,y0:61,x1:68,y1:76}],
 slope:[{x0:68,y0:33,x1:96,y1:48},{x0:4,y0:36,x1:46,y1:52},{x0:33,y0:58,x1:46,y1:69}],
 angels:[{x0:7,y0:4,x1:23,y1:13},{x0:25.5,y0:6,x1:41.5,y1:18},{x0:39,y0:12,x1:54.5,y1:23},{x0:51.5,y0:6,x1:64,y1:13},{x0:64,y0:12,x1:78,y1:24},{x0:53,y0:24,x1:65,y1:34}]};
var LM14={id:"LM-14",kind:"Fresco wall painting",wide:true,title:"Dances, Shops and Towers",object:"Effects of Good Government in the City",playable:true,
 crumb:"Late Medieval Period, circa 900 C.E. \u2013 1400 C.E.",
 work:"Effects of Good Government in the City",date:"1338\u20131339 C.E.",location:"Palazzo Pubblico, Siena, Italy",artist:"Ambrogio Lorenzetti",
 headline:"Look closely at the wall painting",
 alt:"A very wide wall painting of a crowded city. In the lower left, women in long dresses dance in a ring in the street, while riders on horses move through an archway beside them. Open shops line the street at the center and right, with a donkey and people carrying goods. Above them, houses and towers in pink, gray, red and green rise in crowded rows, and workers stand on a roof at the top center. A dark blue sky fills the top edge.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Lorenzetti-City-Larger.jpg",
 imageNote:"Parts of this fresco were repainted in later centuries, and this picture is also a digitally retouched copy.",
 detail:{image:"public/images/artworks/Lorenzetti-Dancers.jpg",alt:"A close view of women in long dresses dancing in a ring in the street, holding hands, with one of them holding a small round drum. Beside them an open arched shop shows people at work, with hanging stockings overhead, and a man stands by a donkey.",caption:"Detail: close up, dancers in the street and an open shop with goods hanging inside",credit:{"word": "Detail photo (dancers)", "url": "https://commons.wikimedia.org/wiki/File:Lorenzetti,_Ambrogio._Effeti_del_buon_governo_in_citt%C3%A0.jpg", "author": "Ambrogio Lorenzetti (painter); digitally retouched reproduction image on Wikimedia Commons", "license": "Public domain", "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"}},
 detail2:{image:"public/images/artworks/Lorenzetti-City-Wedding-WGA.jpg",alt:"A close view of a group of people and riders on horseback in the city painting.",credit:{word:"Additional detail image",url:"https://commons.wikimedia.org/wiki/File:Ambrogio_Lorenzetti_-_Effects_of_Good_Government_on_the_City_Life_(detail)_-_WGA13492.jpg",author:"Ambrogio Lorenzetti; reproduction from the Web Gallery of Art",license:"Public Domain Mark",licenseUrl:"https://creativecommons.org/publicdomain/mark/1.0/"}},
 size:"",
 intro:"In 1338, Siena’s governing council — nine wealthy merchants known as the Council of Nine — hired Ambrogio Lorenzetti to decorate the walls of the room where they met. On this wall he painted Siena itself: its streets, its buildings, and its people at work and play. Most paintings of this era showed saints and Bible stories; a painting of daily city life at this scale was unusual.",
 context:[{term:"Patron",pron:"",def:"The person or group who pays for a work of art and shapes what it shows; here the patron is the Council of Nine, Siena’s merchant governing council."},{term:"Civic",pron:"",def:"Relating to a city and its citizens; a civic subject celebrates public life rather than saints or scripture."},{term:"Personification",pron:"",def:"A human figure in art that stands for an idea — such as a winged woman representing Security, Justice, or Peace."}],
 clues:[{id:"dancers",label:"Dancers in the street",def:"Women in fancy dress linked hand in hand, dancing in the open street"},{id:"shops",label:"Shops and builders at work",def:"Open shop fronts where people sell goods, and workers building on a roof"},{id:"towers",label:"Tall city buildings",def:"Crowded houses and towers in many colors, rising high above the street"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.","Choose any two features to write about. For each, write at least one sentence about your own observations or what you find most interesting."],
 closing:"Review Giotto’s fresco, which shows one sacred moment. How does the painter of this work keep so many ordinary scenes from getting lost?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. Dancing in the street, shops and builders at work, and tall city buildings are features a detective can carry to the next case.",
 closingRefs:[{link:"Giotto’s fresco",id:"LM-13"}],
 origin:{points:[{"label": "Siena", "sub": "Palazzo Pubblico", "lat": 43.3184, "lon": 11.3316}],map:"public/maps/LM-14.svg",text:"Ambrogio Lorenzetti painted this wall in the town hall of Siena, in Tuscany, where it remains."},
 sourceNums:[105,106,140],
 credit:{"word": "Photo", "url": "https://commons.wikimedia.org/wiki/File:Lorenzetti,_Ambrogio._Effeti_del_buon_governo_in_citt%C3%A0.jpg", "author": "Ambrogio Lorenzetti (painter); digitally retouched reproduction image on Wikimedia Commons", "license": "Public domain", "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"}};
LM14.zones={
 dancers:[{x0:31.5,y0:65,x1:44,y1:96},{x0:44,y0:67,x1:55,y1:96}],
 shops:[{x0:55,y0:58,x1:64,y1:90},{x0:70.6,y0:52,x1:80,y1:77},{x0:57,y0:8.5,x1:65.5,y1:17}],
 towers:[{x0:18,y0:0,x1:26,y1:20},{x0:31,y0:11.5,x1:40,y1:40.5},{x0:67.5,y0:19,x1:74,y1:42},{x0:52.5,y0:3,x1:56,y1:25}]};
var LM15={id:"LM-15",kind:"Enamel on metal",wide:true,title:"Tiny Scenes in Blue and Gold",object:"Verdun Altar",playable:true,
 crumb:"Late Medieval Period, circa 900 C.E. \u2013 1400 C.E.",
 work:"Verdun Altar",date:"completed 1181 C.E., rearranged 1330 C.E.",location:"Klosterneuburg Abbey, Klosterneuburg, Austria",artist:"Nicholas of Verdun",
 headline:"Look closely at the altar",
 alt:"A wide gold altar panel covered in rows of small scenes. Three rows of little arched pictures fill the center, each with a deep blue background and golden figures. Bands of Latin lettering run between the rows, and patterned borders and round gold studs frame the whole panel. A small gold shrine sits above it.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Verdun-Altar.jpg",
 imageNote:"This is the central panel of a larger altar.",
 detail2:{image:"public/images/artworks/Verdun-Samson-Lion.jpg",alt:"A close view of an arched enamel panel showing Samson wrestling a lion, with gold figures against a blue background and lettering around the arch.",credit:{word:"Additional detail photo",url:"https://commons.wikimedia.org/wiki/File:Samson_and_the_Lion_detail_Verdun_altar.jpg",author:"Goodness Shamrock",license:"Public domain",licenseUrl:"https://commons.wikimedia.org/wiki/File:Samson_and_the_Lion_detail_Verdun_altar.jpg"}},
 detail:{image:"public/images/artworks/Verdun-Detail1.jpg",alt:"A close view of two small arched scenes framed in gold. At the left, a winged angel in a long robe speaks to a woman, with gold figures on a deep blue background. At the right, a man and two women gather around a baby inside a small building with a tiled roof. Gold Latin letters run around each frame.",caption:"Detail: close up, two small scenes with figures drawn in gold lines on blue, framed by Latin letters",credit:{"word": "Detail photo (left)", "url": "https://commons.wikimedia.org/wiki/File:Verdun_Altar_(Stift_Klosterneuburg)_2015-07-25-028.jpg", "author": "Hans A. Rosbach", "license": "CC BY-SA 3.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"}},
 size:"",
 intro:"Around 1181, the metalworker Nicholas of Verdun made this glowing panel for the abbey of Klosterneuburg, near Vienna. Its forty-five enamel scenes are arranged in three rows, and each New Testament scene in the middle row is deliberately flanked, above and below, by two Old Testament scenes that medieval viewers were taught to recognize as its 'previews.' Enamel is powdered glass melted onto metal, so each scene glows like a tiny stained-glass window.",
 context:[{term:"Enamel",pron:"",def:"Colored glass ground to powder and melted onto metal, where it hardens into a smooth, glassy surface."},{term:"Typology",pron:"",def:"A medieval way of reading the Bible in which Old Testament stories are treated as 'previews' of New Testament ones, and often shown together in art."},{term:"Register",pron:"",def:"A horizontal row or band in a work of art that holds a group of scenes or figures."}],
 clues:[{id:"gold",label:"Gold lines",def:"Shining gold lines that draw the figures and divide the surface into small spaces"},{id:"scenes",label:"Small framed scenes",def:"Many tiny pictures in neat rows, each set under its own little arch and framed in gold"},{id:"blue",label:"Strong blue",def:"A deep, glassy blue that fills the spaces around the figures"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.","Choose any two features to write about. For each, write at least one sentence about your own observations or what you find most interesting."],
 closing:"Review the stained glass at the Sainte-Chapelle. How do thin lines of metal help each artist build a picture out of colored glass?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. Gold lines, small framed scenes and a strong blue are features a detective can carry to the next case.",
 closingRefs:[{link:"Sainte-Chapelle",id:"LM-09"}],
 origin:{points:[{"label": "Klosterneuburg", "sub": "near Vienna, Austria", "lat": 48.3053, "lon": 16.3253}],map:"public/maps/LM-15.svg",text:"Nicholas of Verdun made the enamels for the abbey of Klosterneuburg, near Vienna, where they remain."},
 sourceNums:[107,108,141],
 credit:{"word": "Photo", "url": "https://commons.wikimedia.org/wiki/File:Verdun_Altar_(Stift_Klosterneuburg)_2015-07-25-005.jpg", "author": "Hans A. Rosbach", "license": "CC BY-SA 3.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"}};
LM15.zones={
 gold:[{x0:7,y0:27,x1:10,y1:81},{x0:11,y0:28.7,x1:92,y1:31.2},{x0:11,y0:44.3,x1:92,y1:46.8},{x0:11,y0:59,x1:92,y1:61.2},{x0:11,y0:74.5,x1:92,y1:77}],
 scenes:[{x0:13,y0:64,x1:90,y1:74.5},{x0:13,y0:33.5,x1:90,y1:44.5},{x0:13,y0:48.5,x1:90,y1:59.5}],
 blue:[{x0:39.4,y0:35,x1:44,y1:43},{x0:56,y0:50,x1:61,y1:59},{x0:39.5,y0:66,x1:44.5,y1:74},{x0:73.5,y0:66,x1:80,y1:74}]};
var LM16={id:"LM-16",kind:"Panel painting",wide:true,title:"Blue Angels and Stamped Gold",object:"The Wilton Diptych",playable:true,
 crumb:"Late Medieval Period, circa 900 C.E. \u2013 1400 C.E.",
 work:"The Wilton Diptych",date:"c. 1395\u20131399 C.E.",location:"National Gallery, London, England",artist:"Artist unknown",
 headline:"Look closely at the painting",
 alt:"A hinged painting of two panels standing open in gold frames. On the left, two crowned kings and a man in a rough brown cloak holding a lamb stand against a gold background, while a young crowned king in a gold robe kneels in front of them. On the right, Mary in a deep blue cloak holds the baby Jesus, surrounded by many angels in blue robes with flower wreaths and tall white and dark wings. A flag with a red cross flies above them, and flowers cover the ground.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Wilton-Diptych.jpg",
 imageNote:"The two hinged panels are shown standing open; each is about 53 cm (21 in) tall.",
 detail:{image:"public/images/artworks/Wilton-Angels.jpg",alt:"A close view of four angels in a row, each in a bright blue robe with a gold-trimmed collar and a wreath of white flowers in curly golden hair. Tall white and gray wings rise behind them. A small white stag with gold antlers, set in a dark oval badge, is pinned to the chest of each blue robe. Thin cracks run across the paint.",caption:"Detail: close up, four angels in blue with flower wreaths and a white stag badge pinned to each robe",credit:{"word": "Detail photo (angels)", "url": "https://commons.wikimedia.org/wiki/File:Anonimo_inglese_o_francese,_dittico_wilton,_1395-99_ca._06_madonna_col_bambino_e_11_angeli_4.jpg", "author": "Sailko", "license": "CC BY 3.0", "licenseUrl": "https://creativecommons.org/licenses/by/3.0/"}},
 size:"",
 intro:"Around 1395, Richard II of England commissioned this small folding painting to carry with him in private prayer. When open, the left panel shows Richard himself kneeling before three saints who present him to Mary and the Christ child on the right. Around her stand eleven angels — and every single angel wears Richard’s own personal emblem, a small white hart, pinned to its chest.",
 context:[{term:"Diptych",pron:"DIP-tik",def:"A painting made of two panels joined by hinges, so it can open and close like a book."},{term:"Ultramarine",pron:"",def:"A deep blue pigment made from lapis lazuli, a rare stone imported from Afghanistan. In 1400 a pound of ultramarine cost more than a laborer earned in a year."},{term:"Emblem",pron:"",def:"A small picture or sign that stands for a particular person or family; Richard II’s own emblem was a white hart (an adult male deer), which he gave to his retainers as a mark of loyalty."}],
 clues:[{id:"gold",label:"Gold leaf stamped with patterns",def:"A background covered in gold leaf, which is gold beaten into very thin sheets, with tiny repeating patterns pressed into it"},{id:"angels",label:"Angels in blue",def:"Many angels in matching blue robes, with flower wreaths in their hair and tall wings behind them"},{id:"robes",label:"Robes with patterns and badges",def:"Rich robes woven with gold patterns, and small badges pinned to the clothes"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.","Choose any two features to write about. For each, write at least one sentence about your own observations or what you find most interesting."],
 closing:"Review Cimabue\u2019s throne painting, made about a century earlier. What has stayed the same, and what has changed?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. Stamped gold leaf, angels in blue and patterned robes with badges are features a detective can carry to the next case.",
 closingRefs:[{link:"Cimabue’s throne painting",id:"LM-12"}],
 origin:{points:[{"label": "London", "sub": "court of King Richard II", "lat": 51.5072, "lon": -0.1276}],map:"public/maps/LM-16.svg",text:"The diptych was made for King Richard II of England, probably for use at his court. Whether its painter was English or French is unknown. It is now in London."},
 sourceNums:[109,142],
 credit:{"word": "Photo", "url": "https://commons.wikimedia.org/wiki/File:Anonimo_inglese_o_francese,_dittico_wilton,_1395-99_ca._01.jpg", "author": "Sailko", "license": "CC BY 3.0", "licenseUrl": "https://creativecommons.org/licenses/by/3.0/"}};
LM16.zones={
 gold:[{x0:8,y0:9,x1:44,y1:26},{x0:56,y0:9.5,x1:92,y1:14.5}],
 angels:[{x0:72.5,y0:27,x1:92.5,y1:42},{x0:71,y0:43.6,x1:91,y1:85},{x0:55,y0:27,x1:63,y1:49},{x0:55,y0:49,x1:65,y1:76.5}],
 robes:[{x0:8,y0:36,x1:20.6,y1:78},{x0:17.5,y0:47,x1:41,y1:85},{x0:74,y0:35,x1:89.5,y1:41}]};
var LM17={id:"LM-17",kind:"Wood sculpture",wide:true,title:"Weight, Stillness and Simple Shapes",object:"Gero Cross",playable:true,
 crumb:"Late Medieval Period, circa 900 C.E. \u2013 1400 C.E.",
 work:"Gero Cross",date:"c. 970 C.E.",location:"Cologne Cathedral, Cologne, Germany",artist:"Unknown sculptor, made for Archbishop Gero",
 headline:"Look closely at the crucifix",
 alt:"A tall, narrow gold setting inside a stone church, framed by two black columns and a pointed black roof. Rays of gold burst out around a large gold oval, and a tall gold cross stands in front of it. A small wooden figure of Christ hangs on the cross with his arms stretched out. A blue wall fills the space behind, and candles burn on each side below.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Gero-Cross.jpg",
 imageNote:"The carved figure is about 1.88 m (6 ft 2 in) tall. The gold rays and frame around it were added in the 1600s.",
 detail:{image:"public/images/artworks/Gero-Detail.jpg",alt:"A close view of the carved wooden head and chest of Christ hanging on a gold cross. The head droops forward and to one side, the eyes are closed, and the beard and long hair are carved in simple lines. The arms stretch out along the cross, and a round gold nimbus set with small colored stones sits behind the head.",caption:"Detail: Christ\u2019s head, drooping forward and to one side, with closed eyes",credit:{"word": "Detail photo", "url": "https://commons.wikimedia.org/wiki/File:Gerokreuz_detail_20050903.jpg", "author": "Elke Wetzig (Elya)", "license": "CC BY-SA 3.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"}},
 size:"",
 intro:"Between 969 and 976, Archbishop Gero of Cologne commissioned this life-size oak crucifix, which still hangs in Cologne Cathedral. At about 1.88 meters (6 ft 2 in) tall, it is among the oldest surviving large sculptures of the Crucifixion. Instead of a living, triumphant Christ, the sculptor showed him slumped and dead, with a drooping head and closed eyes, a new emphasis on his human suffering.",
 context:[{term:"Crucifix",pron:"",def:"A cross with a figure of Christ carved or painted on it."},{term:"Gold leaf",pron:"",def:"Paper-thin sheets of hammered gold, pressed onto a surface to make it shine like solid gold."},{term:"Polychrome",pron:"",def:"Painted in many colors."}],
 clues:[{id:"weight",label:"A sagging body",def:"A body that hangs heavily from the outstretched arms, with the head dropped forward"},{id:"eyes",label:"Closed eyes",def:"Shut eyelids that make the face look still and tired"},{id:"shapes",label:"Simple carved shapes",def:"Large, smooth forms in the arms, chest and cloth, carved with few small details"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.","Choose any two features to write about. For each, write at least one sentence about your own observations or what you find most interesting."],
 closing:"Review the mourners in Giotto\u2019s Lamentation, made more than three centuries later. How does each artist show weight and feeling in a body?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. A sagging body, closed eyes and simple carved shapes are features a detective can carry to the next case.",
 closingRefs:[{link:"Giotto’s Lamentation",id:"LM-13"}],
 origin:{points:[{"label": "Cologne", "sub": "Cologne Cathedral, Germany", "lat": 50.9413, "lon": 6.9583}],map:"public/maps/LM-17.svg",text:"The crucifix was made for Archbishop Gero of Cologne, in Germany, and still hangs in Cologne Cathedral."},
 sourceNums:[110,111],
 credit:{"word": "Photo", "url": "https://commons.wikimedia.org/wiki/File:K%C3%B6ln_-_Dom_in_-_Gerokreuz_02_ies.jpg", "author": "Frank Vincentz", "license": "CC BY-SA 3.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"}};
LM17.zones={
 weight:[{x0:48.2,y0:43,x1:51.4,y1:48.5},{x0:48.4,y0:48.5,x1:51.7,y1:64},{x0:42.3,y0:37.5,x1:48,y1:41.5},{x0:51.4,y0:36.8,x1:57,y1:41},{x0:48.4,y0:38.5,x1:50.3,y1:43}],
 eyes:[{x0:48.6,y0:40.6,x1:50.1,y1:42.5}],
 shapes:[{x0:48.4,y0:49.5,x1:51.7,y1:55},{x0:48.6,y0:55,x1:51.4,y1:64},{x0:42.3,y0:37.5,x1:48,y1:41.5},{x0:51.4,y0:36.8,x1:57,y1:41}]};
var LM18={id:"LM-18",kind:"Stone relief",wide:true,title:"Long Bodies, an Almond Frame and Bands",object:"Last Judgment Tympanum, Autun Cathedral",playable:true,
 crumb:"Late Medieval Period, circa 900 C.E. \u2013 1400 C.E.",
 work:"Last Judgment Tympanum",date:"c. 1130\u20131146 C.E.",location:"Cathedral of Saint-Lazare, Autun, France",artist:"Artist unknown",
 headline:"Look closely at the doorway",
 alt:"A tall stone church doorway under a rounded arch, with two dark wooden doors and a single tall statue standing between them. Above the doors, a half-circle of crowded carving shows one large figure seated inside an almond-shaped frame, with smaller figures in bands on each side and a row of slim figures along the bottom. Wide arches of carved circles and leafy scrolls surround the half-circle.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Autun-Portal.jpg",
 imageNote:"The carved half-circle above the doors, seen from the front. Christ\u2019s head was cut off in 1766 and returned to its place in 1948.",
 detail:{image:"public/images/artworks/Autun-Lintel.jpg",alt:"A close view of the lower left part of the carving. A row of slim standing figures, some holding tall curved staffs, fills the bottom band, with a line of Latin letters carved above it. In the band above, bare figures stand among robed figures and an angel with large wings.",caption:"Detail: the lower left of the carving, with slim figures in a row under a line of Latin letters",credit:{"word": "Detail photo (figures)", "url": "https://commons.wikimedia.org/wiki/File:Autun,_Cath%C3%A9drale_Saint-Lazare_PM_48394.jpg", "author": "PMRMaeyaert", "license": "CC BY-SA 3.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"}},
 size:"",
 intro:"Around 1130 to 1146, sculptors at Autun Cathedral in France carved this Last Judgment above the main doorway of a church built to house the bones of Saint Lazarus. An inscription under Christ\u2019s feet reads \u201cGislebertus made this,\u201d though scholars debate who he was. Christ sits huge and alone at the center, while long, thin figures fill the rows around him.",
 context:[{term:"Tympanum",pron:"TIM-puh-num",def:"The carved half-circle of stone above a church doorway."},{term:"Mandorla",pron:"man-DOR-luh",def:"An almond-shaped frame around a holy figure, used to set that figure apart."},{term:"Last Judgment",pron:"",def:"The Christian belief, and the artwork subject, in which Christ judges every soul at the end of time."}],
 clues:[{id:"stretch",label:"Elongated figures",def:"Tall, slim bodies with long arms and legs, stretched beyond ordinary proportions"},{id:"mandorla",label:"Central mandorla",def:"One large figure seated inside an almond-shaped frame (a mandorla), which sets him apart from everyone else"},{id:"bands",label:"Stacked bands",def:"Figures arranged in horizontal rows, with one band stacked above another"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.","Choose any two features to write about. For each, write at least one sentence about your own observations or what you find most interesting."],
 closing:"Review the almond frame around Christ in the Ta\u00fcll painting. How does each artist, one in paint and one in stone, show that this figure matters most?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. Stretched bodies, an almond frame around the main figure and figures in bands are features a detective can carry to the next case.",
 closingRefs:[{link:"Taüll painting",id:"LM-06"}],
 origin:{points:[{"label": "Autun", "sub": "Burgundy, France", "lat": 46.9452, "lon": 4.299}],map:"public/maps/LM-18.svg",text:"The tympanum was carved above the main door of the cathedral at Autun, in Burgundy, France, where it remains."},
 sourceNums:[112,113,160,161],
 credit:{"word": "Photo", "url": "https://commons.wikimedia.org/wiki/File:Autun_-_Cath%C3%A9drale_Saint-Lazare_-_Portail_principal_-_01.jpg", "author": "Benjamin Smith", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"}};
LM18.zones={
 stretch:[{x0:28,y0:52,x1:50,y1:57.2},{x0:50,y0:52,x1:73,y1:57.2},{x0:44,y0:29,x1:55.5,y1:51}],
 mandorla:[{x0:44,y0:29,x1:55.5,y1:51}],
 bands:[{x0:28,y0:29,x1:44,y1:52},{x0:55.5,y0:29,x1:73,y1:52},{x0:28,y0:51.8,x1:73,y1:57.2}]};
var LM19={id:"LM-19",kind:"Polychrome (painted) statue",title:"A Face, a Collar and a Crown",object:"Uta, Naumburg Cathedral",playable:true,
 crumb:"Late Medieval Period, circa 900 C.E. \u2013 1400 C.E.",
 work:"Uta (founder figure)",date:"c. 1250 C.E.",location:"Naumburg Cathedral, Naumburg, Germany",artist:"Naumburg Master (real name unknown)",
 headline:"Look closely at the statue",
 alt:"Two painted stone statues stand against a wall inside a church. At the right, a woman in a gold crown and a white head cloth wears a long cloak in red, blue-green and gray. She lifts one edge of the cloak up beside her face with one hand and holds the front of it with the other. At the left stands a man in a long robe with a red belt, holding a shield with a gold edge. A stone column rises at the far right.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Uta-Naumburg.jpg",
 imageNote:"Uta stands at the right, beside her husband Ekkehard at the left. Twelve founder statues like these stand in the cathedral\u2019s west choir.",
 detail:{image:"public/images/artworks/Uta-Detail.jpg",alt:"A close view of the woman’s head and shoulders. She has a narrow face with wide eyes, and a white cloth wraps under her chin below a gold crown with small leaf-like shapes along the top. She lifts the stiff edge of her cloak up beside her cheek. Her other hand, wearing a ring, rests on the front of the cloak. Paint has worn away in patches.",caption:"Detail: Uta\u2019s face and crown, with one hand lifting the edge of her cloak",credit:{"word": "Detail photo", "url": "https://commons.wikimedia.org/wiki/File:Naumburg_2013-08-04k.jpg", "author": "Rabe!", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"}},
 size:"",
 intro:"Around 1245 to 1250, a sculptor known only as the Naumburg Master carved twelve life-size statues of the cathedral\u2019s founders for its west choir in Germany. This figure, Uta, was the wife of Margrave Ekkehard II and lived roughly two centuries earlier, so no one alive had seen her face. Even so, the sculptor gave her an individual face and a natural gesture.",
 context:[{term:"Founder figure",pron:"",def:"A carved statue honoring a person who gave money or land to help build a church, placed inside the building."},{term:"Polychrome",pron:"",def:"Painted in many colors; traces of the original paint survive on Uta."},{term:"Naturalism",pron:"",def:"A style in art that tries to show figures and objects as they would look in life, with bodies in natural poses and cloth falling in natural folds."}],
 clues:[{id:"face",label:"An individual face",def:"A face carved to look like one particular person, with its own eyes, mouth and expression"},{id:"hand",label:"A natural gesture",def:"A natural gesture, with one hand raising the edge of a cloak up beside the face"},{id:"crown",label:"Surviving paint",def:"A crown covered in gold paint, with small leaf-like shapes along its top edge"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.","Choose any two features to write about. For each, write at least one sentence about your own observations or what you find most interesting."],
 closing:"Review the stretched figures at Autun, made more than a century earlier. How does each artist make a figure look like a particular person, or not?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. An individual face, a natural gesture and a painted crown are features a detective can carry to the next case.",
 closingRefs:[{link:"Autun",id:"LM-18"}],
 origin:{points:[{"label": "Naumburg", "sub": "eastern Germany", "lat": 51.1546, "lon": 11.8037}],map:"public/maps/LM-19.svg",text:"The statue was carved for the west choir of Naumburg Cathedral, in eastern Germany, where it still stands."},
 sourceNums:[114,115,162,163],
 credit:{"word": "Photo", "url": "https://commons.wikimedia.org/wiki/File:Naumburg_2013-08-04j.jpg", "author": "Rabe!", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"}};
LM19.zones={
 face:[{x0:45.5,y0:16.8,x1:56.5,y1:21.5}],
 hand:[{x0:43,y0:21,x1:53.5,y1:27.5}],
 crown:[{x0:44.5,y0:12.8,x1:57.5,y1:17.2}]};
var LM20={id:"LM-20",kind:"Fresco wall painting",wide:true,title:"Story Bands, Earth Colors and Long Figures",object:"Nave Vault Paintings, Saint-Savin",playable:true,
 crumb:"Late Medieval Period, circa 900 C.E. \u2013 1400 C.E.",
 work:"Nave vault paintings",date:"c. 1100 C.E.",location:"Abbey Church of Saint-Savin-sur-Gartempe, France",artist:"Artist unknown",
 headline:"Look closely at the ceiling",
 alt:"A view looking up at part of a long, curved church ceiling covered in painted scenes. The scenes run in three horizontal bands, with many tall, slim figures in robes standing, walking and gesturing. The colors are reds, yellow-browns and soft greens on a pale background. A painted strip with round medallions runs down the middle, parts of the paint have flaked away, and pale arches show along the bottom edge.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/SaintSavin-Vault.jpg",
 imageNote:"The paintings cover the curved ceiling of the nave, the long main space of the church. Some of the paint has been lost.",
 detail:{image:"public/images/artworks/SaintSavin-Ark.jpg",alt:"A close view of a painted wooden ship with a carved animal-head prow, in dark red-brown with many curved planks. Three rows of arched windows rise above the hull, with faces and animals looking out. A person stands at each end of the top row. A bird flies above at the right, and a tall figure in a long robe stands at the right edge. Bands of yellow-brown and green fill the background.",caption:"Detail: Noah\u2019s ark, a ship with an animal-head prow and rows of windows",credit:{"word": "Detail photo", "url": "https://commons.wikimedia.org/wiki/File:Saint-savin_arche_noah1.jpg", "author": "B. Welleschik", "license": "CC BY-SA 3.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"}},
 size:"",
 intro:"Between about 1095 and 1115, painters whose names are lost covered the nave ceiling of the abbey church at Saint-Savin-sur-Gartempe, France, with scenes from Genesis and Exodus, including Noah, Abraham and Joseph. The vault is about 42 meters (138 feet) long, and 44 of its original 61 scenes survive. The church is a UNESCO World Heritage Site, listed in 1983.",
 context:[{term:"Vault",pron:"",def:"A ceiling built as a curved arch; here, one long rounded vault runs the length of the nave."},{term:"Register",pron:"",def:"A horizontal band holding a row of scenes or figures; several registers can be stacked one above another."},{term:"Fresco",pron:"",def:"A wall painting made by applying paint to fresh, wet plaster, so the colors dry into the surface."}],
 clues:[{id:"bands",label:"Registers",def:"Scenes painted in long horizontal bands, one band above another, so the story reads like a strip"},{id:"colors",label:"Earth colors",def:"A palette of browns, reds, yellows and muted greens, like the colors of soil and clay"},{id:"figures",label:"Long figures",def:"Tall, slim figures with long bodies, shaped mostly by dark outlines"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.","Choose any two features to write about. For each, write at least one sentence about your own observations or what you find most interesting."],
 closing:"Review the single large Christ at Ta\u00fcll. How does each painter organize a wall or ceiling to guide your eye?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. Bands of story, earth colors and long figures are features a detective can carry to the next case.",
 closingRefs:[{link:"Christ at Taüll",id:"LM-06"}],
 origin:{points:[{"label": "Saint-Savin", "sub": "abbey church, western France", "lat": 46.5647, "lon": 0.8655}],map:"public/maps/LM-20.svg",text:"The vault was painted for the abbey church of Saint-Savin-sur-Gartempe, in western France, where it remains."},
 sourceNums:[116,117,164],
 credit:{"word": "Photo", "url": "https://commons.wikimedia.org/wiki/File:Saint-Savin-120-Mittelschiff-Deckenfresken-2008-gje.jpg", "author": "Gerd Eichmann", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"}};
LM20.zones={
 bands:[{x0:0,y0:49,x1:100,y1:70},{x0:0,y0:72,x1:100,y1:88},{x0:0,y0:3,x1:100,y1:40}],
 colors:[{x0:0,y0:73,x1:40,y1:88},{x0:44,y0:73,x1:82,y1:88},{x0:0,y0:3,x1:100,y1:40}],
 figures:[{x0:5,y0:51,x1:13,y1:70},{x0:46,y0:51,x1:53,y1:70},{x0:71,y0:51,x1:85,y1:70}]};
var LM21={id:"LM-21",kind:"Architecture",title:"Pointed Arches, Stone Ribs and High Windows",object:"Nave of Chartres Cathedral",playable:true,
 crumb:"Late Medieval Period, circa 900 C.E. \u2013 1400 C.E.",
 work:"Nave of Notre-Dame de Chartres",date:"rebuilt c. 1194\u20131220 C.E.",location:"Chartres, France",artist:"Architect unknown",
 headline:"Look closely at the nave and its ceiling",
 alt:"A view down the long main space of a stone church toward a distant altar. Pale stone columns rise on both sides. Along the bottom of each wall stands a row of tall pointed arches. Above them runs a narrow band of small arches, and above that a row of tall stained-glass windows in deep blue and red. The ceiling is a series of curved bays crossed by thin raised bands of stone that meet at round gilded bosses. Rows of wooden chairs stand on the stone floor, and trays of lit red candles stand in the foreground.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Chartres-Nave.jpg",
 imageNote:"The view looks east along the nave, the long main space of the church, toward the altar; the vaults rise about 37 m (120 ft) above the floor.",
 detail:{image:"public/images/artworks/Chartres-Vault.jpg",alt:"A close view looking straight up at the church ceiling. Thin raised bands of stone curve up from the corners and cross each other at the top of each bay. Where they meet, a round boss is carved and painted with gold petals around a dark center. The stone between the bands is laid in small blocks and lit a warm cream and pink.",caption:"Detail: the stone ribs meeting at a painted and gilded boss",credit:{"word": "Detail photo (vault)", "url": "https://commons.wikimedia.org/wiki/File:Chartres_Notre-Dame_Interior_018_2856.jpg", "author": "Ludvig14", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/", "changes": "Cropped."}},
 size:"",
 intro:"In 1194, a fire destroyed most of the old cathedral at Chartres, a pilgrimage town in northern France. Its builders rebuilt the main hall on a bold new structural idea. The old thick walls had held everything up. In the new design, the weight of the stone ceiling runs down thin ribs onto narrow stone piers, leaving the walls themselves free to open up into tall stained-glass windows.",
 context:[{term:"Pointed arch",pron:"",def:"An arch that rises to a point at the top instead of curving in a smooth half-circle. The pointed shape sends weight more straight down, with less push outward."},{term:"Rib vault",pron:"",def:"A stone ceiling made of curved sections joined by raised stone bands called ribs. The ribs carry the ceiling’s weight down to the piers and columns below."},{term:"Clerestory",pron:"KLEER-stor-ee",def:"The upper wall of a building, raised above a lower adjoining space and pierced with windows to let light pour down into the central space."}],
 clues:[{"id": "arches", "label": "Pointed arches", "def": "Arches that rise to a point at the top instead of curving in a smooth half-circle"}, {"id": "ribs", "label": "Stone ribs", "def": "Thin raised bands of stone that cross the ceiling and meet at its highest points"}, {"id": "windows", "label": "High windows", "def": "Tall stained-glass windows set in the top level of the wall, the clerestory"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.", "Choose any two features to write about. For each, write at least one sentence about your own observations or what you find most interesting."],
 closing:"Review Durham Cathedral, where the weight is carried by thick walls. Here the weight runs down the ribs and the columns. What happens to a wall once it no longer has to hold everything up?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. Pointed arches, stone ribs and high windows are features a detective can carry to the next case.",
 closingRefs:[{link:"Durham Cathedral",id:"LM-04"}],
 origin:{points:[{"label": "Chartres", "sub": "northern France", "lat": 48.4477, "lon": 1.4877}],map:"public/maps/LM-21.svg",text:"The nave was rebuilt after a fire of 1194 at Chartres, a pilgrimage town southwest of Paris, where it still stands."},
 sourceNums:[118,119,143],
 credit:{"word": "Photo", "url": "https://commons.wikimedia.org/wiki/File:Chartres_Notre-Dame_Interior_018_2856.jpg", "author": "Ludvig14", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"}};
LM21.zones={
 arches:[{x0:3,y0:40,x1:24,y1:60},{x0:77,y0:39,x1:97,y1:58},{x0:29,y0:52,x1:40,y1:63}],
 ribs:[{x0:35,y0:0,x1:62,y1:10},{x0:38,y0:17,x1:60,y1:26},{x0:40,y0:28,x1:58,y1:36}],
 windows:[{x0:12,y0:6,x1:25,y1:27},{x0:74,y0:6,x1:86,y1:27},{x0:26,y0:20,x1:35,y1:36},{x0:67,y0:24,x1:74,y1:39}]};
var LM22={id:"LM-22",kind:"Architecture",title:"Stretched Arches, Thin Piers and Doubled Supports",object:"Choir of Beauvais Cathedral",playable:true,
 crumb:"Late Medieval Period, circa 900 C.E. \u2013 1400 C.E.",
 work:"Choir of the Cathedral of Saint-Pierre",date:"begun 1225 C.E.; the vault fell in 1284",location:"Beauvais, France",artist:"Architect unknown",
 headline:"Look closely at the supports and the arches",
 alt:"A view into the tall choir of a stone church. Very slender stone supports rise from the floor and run up past the top of the picture without a break. Behind them stand tall, narrow pointed arches, far taller than they are wide. Above those runs a band of small arches, and above that are rows of stained-glass windows in blue, red and white. An altar with yellow cloth stands at the center, with rows of wooden chairs in front of it.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Beauvais-Choir.jpg",
 imageNote:"The ceiling lies above the top edge of the picture; at about 47 m (155 ft), it is the tallest Gothic stone vault ever built.",
 detail:{image:"public/images/artworks/Beauvais-Piers.jpg",alt:"A close view of four slender stone supports standing in two close pairs. Between and behind them rise very tall narrow pointed arches. A band of small arches on short columns runs across the middle, and bright stained-glass windows with circular patterns glow above and below it.",caption:"Detail: slender piers standing in close pairs, added after the collapse",credit:{"word": "Detail photo (piers)", "url": "https://commons.wikimedia.org/wiki/File:Beauvais_Cath%C3%A9drale_Saint-Pierre_Innen_Chor_3.jpg", "author": "Zairon", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/", "changes": "Cropped."}},
 size:"",
 intro:"In 1225, the builders of Beauvais Cathedral in northern France set out to build the tallest church in the world. They pushed every Gothic idea \u2014 pointed arches, rib vaults, flying buttresses \u2014 further than any builder before them. The vault rose 47 m (155 ft), higher than any stone vault ever raised. In 1284 it collapsed. When the choir was rebuilt, new piers were set in close pairs where a single pier had stood alone.",
 context:[{term:"Choir",pron:"",def:"The eastern end of a church, around the altar, often with its own tall arches and vaulting."},{term:"Pier",pron:"",def:"An upright stone support, thicker than a column, that carries the weight of what stands above it."},{term:"Flying buttress",pron:"",def:"An arched stone prop on the outside of a church, which carries the outward push of the vault down to the ground."}],
 clues:[{"id": "doubled", "label": "Doubled supports", "def": "Piers standing in close pairs, where a single pier would usually stand alone"}, {"id": "stretched", "label": "Stretched arches", "def": "Pointed arches pulled far taller than they are wide"}, {"id": "smallarches", "label": "Band of small arches", "def": "A narrow row of small arches running across the wall, between the tall arches below and the windows above"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.", "Choose any two features to write about. For each, write at least one sentence about your own observations or what you find most interesting."],
 closing:"Review Chartres. Both cathedrals use the same ideas, but Beauvais pushes them further than the stone could bear. When the builders added the extra piers, what did they gain, and what did they give up?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. Doubled supports, stretched arches and a band of small arches are features a detective can carry to the next case.",
 closingRefs:[{link:"Chartres",id:"LM-21"}],
 origin:{points:[{"label": "Beauvais", "sub": "northern France", "lat": 49.4325, "lon": 2.0817}],map:"public/maps/LM-22.svg",text:"The choir was begun in 1225 at Beauvais, north of Paris, where it still stands."},
 sourceNums:[120,121,144],
 credit:{"word": "Photo", "url": "https://commons.wikimedia.org/wiki/File:Beauvais_Cath%C3%A9drale_Saint-Pierre_Innen_Chor_3.jpg", "author": "Zairon", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"}};
LM22.zones={
 doubled:[{x0:41,y0:32,x1:46,y1:68},{x0:27,y0:32,x1:32,y1:68},{x0:54,y0:32,x1:59,y1:68},{x0:67,y0:32,x1:72,y1:68}],
 stretched:[{x0:34,y0:25,x1:40,y1:37},{x0:47,y0:25,x1:53,y1:37},{x0:60,y0:25,x1:66,y1:37}],
 smallarches:[{x0:33,y0:41,x1:40,y1:48},{x0:46,y0:41,x1:53,y1:48},{x0:59,y0:41,x1:66,y1:48}]};
var LM23={id:"LM-23",kind:"Timber architecture",wide:true,title:"Stacked Roofs, Dragon Heads and Upright Boards",object:"Borgund Stave Church",playable:true,
 crumb:"Late Medieval Period, circa 900 C.E. \u2013 1400 C.E.",
 work:"Borgund Stave Church",date:"c. 1180\u20131200 C.E.",location:"Borgund, L\u00e6rdal, Norway",artist:"Builders unknown",
 headline:"Look closely at the roofs and the walls",
 alt:"A dark wooden church standing in a grassy graveyard below a green mountain. Its roofs are stacked one above another, each smaller than the one below, rising to a slim tower with a spire. Every roof and much of the wall is covered in small overlapping wooden tiles. Carved animal heads on long necks rise from the roof peaks. Below the roofs the walls are made of upright wooden boards set side by side. Pale gravestones stand in the grass in front.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Borgund-Church.jpg",
 imageNote:"Coatings of tar have protected the timber for centuries, which is why the wood is almost black.",
 detail:{image:"public/images/artworks/Borgund-Dragons.jpg",alt:"A close view of the top of the wooden tower. Two carved animal heads on long curved necks rise from the roof ridges and face outward, their surfaces cut with looping ribbon patterns. Between them a small shingled tower rises to a point, and a square panel below is pierced with carved interlacing vines.",caption:"Detail: carved heads and interlace on the tower. The heads in place today may be later replacements.",credit:{"word": "Detail photo (tower)", "url": "https://commons.wikimedia.org/wiki/File:Borgund_stave_church_exterior_20230926-5.jpg", "author": "Bj\u00f8rn Erik Pedersen", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/", "changes": "Cropped."}},
 size:"",
 intro:"Around 1180, builders in a Norwegian valley raised this church entirely of timber. Norway had been Christian for less than two centuries, and the carpenters who made it drew on skills their grandfathers had used to build Viking longships. The uprights are called staves \u2014 tall pine posts standing on a stone foundation. The dragon heads at the roof peaks and the carved vines on the doors use a decorative language centuries older than Norway\u2019s conversion to Christianity.",
 context:[{term:"Stave",pron:"",def:"An upright wooden post. A stave church is built on a frame of tall staves, with walls of upright boards instead of stacked logs."},{term:"Interlace",pron:"",def:"A pattern of bands that weave over and under one another in an unbroken line."},{term:"Finial",pron:"FIN-ee-ul",def:"A decorative figure or shape set at the top of a roof or spire. The dragon-shaped finials at Borgund stand where the carved prows of Viking ships once stood."}],
 clues:[{"id": "roofs", "label": "Stacked roofs", "def": "Roofs set one above another, each smaller than the one below it"}, {"id": "dragons", "label": "Dragon heads", "def": "Carved animal heads rising from the roof peaks, like the prows of Viking ships"}, {"id": "boards", "label": "Upright boards", "def": "Walls made of tall wooden boards standing side by side, not stacked logs"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.", "Choose any two features to write about. For each, write at least one sentence about your own observations or what you find most interesting."],
 closing:"Review Durham and Chartres. All three buildings had to hold up a roof and keep out the weather. What did timber let these builders do that stone did not?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. Stacked roofs, dragon heads and upright boards are features a detective can carry to the next case.",
 closingRefs:[{link:"Durham",id:"LM-04"},{link:"Chartres",id:"LM-21"}],
 origin:{points:[{"label": "Borgund", "sub": "Lærdal valley, Norway", "lat": 61.0476, "lon": 7.8123}],map:"public/maps/LM-23.svg",text:"The church was built about 1180 in the Lærdal valley of western Norway, where it still stands."},
 sourceNums:[122,123,145],
 credit:{"word": "Photo", "url": "https://commons.wikimedia.org/wiki/File:Borgund_stavkyrkje_2022c.jpg", "author": "Tulipasylvestris", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"}};
LM23.zones={
 roofs:[{x0:22,y0:48,x1:40,y1:62},{x0:48,y0:38,x1:68,y1:52},{x0:58,y0:56,x1:76,y1:70}],
 dragons:[{x0:36,y0:21,x1:42,y1:28},{x0:43,y0:15,x1:49,y1:22},{x0:47,y0:19,x1:53,y1:26},{x0:33,y0:31,x1:40,y1:38}],
 boards:[{x0:44,y0:73,x1:60,y1:85},{x0:62,y0:73,x1:74,y1:84}]};
var LM24={id:"LM-24",kind:"Architecture",wide:true,title:"Open Arches, a Lacy Walkway and a Patterned Wall",object:"Doge\u2019s Palace, Venice",playable:true,
 crumb:"Late Medieval Period, circa 900 C.E. \u2013 1400 C.E.",
 work:"Doge\u2019s Palace, lagoon front",date:"begun c. 1340 C.E.",location:"Venice, Italy",artist:"Architect unknown",
 headline:"Look closely at the three levels of the wall",
 alt:"A large stone palace seen from below along its waterfront side. At ground level a row of wide pointed arches stands open to the street. Above them runs a second row of slimmer arches on columns, with round carved openings between their tops, forming a covered walkway. Above that rises a solid wall faced in pink and white stone laid in a diamond pattern, with a few tall windows. At the near corner a carved group of two figures stands beneath a small statue. The sky is clear blue.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Doges-Facade.jpg",
 imageNote:"The view looks up at the south-west corner from the waterfront, with Saint Mark\u2019s Basilica at the far left.",
 detail2:{image:"public/images/artworks/Doges-Porta-della-Carta-Foscari.jpg",alt:"A stone sculpture above a doorway shows a kneeling doge beside a winged lion holding a book.",credit:{word:"Additional detail photo",url:"https://commons.wikimedia.org/wiki/File:Palazzo_Ducale_(Venice)_-_Porta_della_carta_-_Doge_Francesco_Foscari.jpg",author:"Didier Descouens",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/"}},
 detail:{image:"public/images/artworks/Doges-Corner.jpg",alt:"A close view of the palace's corner. Two carved figures stand on either side of a tree on the angle of the building, with a small winged figure on a pedestal above them. Behind and above rise slim columns with deeply carved leafy capitals, a stone balcony rail, and the pink and white diamond-patterned wall. Wide pointed arches open below.",caption:"Detail: the carved corner group of Adam and Eve, with the Archangel Michael above. 14th century.",credit:{"word": "Detail photo (corner)", "url": "https://commons.wikimedia.org/wiki/File:Venice,_Palazzo_Ducale,_Adam_and_Eve,_Michael.jpg", "author": "Armin Kleiner", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"}},
 size:"",
 intro:"In 1340, Venice began a new front for the palace of its elected ruler. It is not a church or a fortress, but the public face of a city built on trade with the Eastern Mediterranean. The building draws on three worlds Venetian merchants knew: Gothic pointed arches from the West, patterned stone from Byzantium, and latticed walkways from the Islamic world. Most stone buildings put their heaviest walls at the bottom. This one does the opposite.",
 context:[{term:"Doge",pron:"DOHZH",def:"The title of the elected leader of Venice, who held the office for life. The Doge’s Palace was both his home and the meeting place of the Venetian government."},{term:"Loggia",pron:"LOJ-ee-uh",def:"A covered walkway with one side open to the air, carried on a row of columns and arches."},{term:"Facade",pron:"",def:"The main outward-facing front of a building, often the side most carefully designed to impress the viewer."}],
 clues:[{"id": "arches", "label": "Open arches below", "def": "A row of wide pointed arches at ground level, open to the street"}, {"id": "loggia", "label": "Lacy upper walkway", "def": "A second row of slimmer arches on columns, with carved openings between their tops"}, {"id": "pattern", "label": "Patterned wall on top", "def": "A solid upper wall faced in pink and white stone laid in a diamond pattern"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.", "Choose any two features to write about. For each, write at least one sentence about your own observations or what you find most interesting."],
 closing:"Review Durham and Chartres, churches built to carry weight down to the ground. This is a government building, and it puts its heaviest-looking wall on top. What might the builders have wanted people to feel as they walked underneath?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. Open arches, a lacy walkway and a patterned wall are features a detective can carry to the next case.",
 closingRefs:[{link:"Durham",id:"LM-04"},{link:"Chartres",id:"LM-21"}],
 origin:{points:[{"label": "Venice", "sub": "Doge’s Palace", "lat": 45.4337, "lon": 12.3404}],map:"public/maps/LM-24.svg",text:"The palace front was begun about 1340 facing the lagoon at Venice, where it still stands."},
 sourceNums:[124,125,146],
 credit:{"word": "Photo", "url": "https://commons.wikimedia.org/wiki/File:Doge%27s_Palace_from_Molo,_Venice_-_Venezia_300_77.jpg", "author": "FrDr", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"}};
LM24.zones={
 arches:[{x0:30,y0:80,x1:52,y1:96},{x0:55,y0:78,x1:72,y1:94},{x0:75,y0:80,x1:88,y1:95}],
 loggia:[{x0:40,y0:48,x1:60,y1:66},{x0:63,y0:33,x1:82,y1:55},{x0:25,y0:62,x1:38,y1:78}],
 pattern:[{x0:30,y0:12,x1:48,y1:34},{x0:50,y0:3,x1:62,y1:18},{x0:78,y0:2,x1:92,y1:14}]};
var LM25={id:"LM-25",kind:"Ivory carving",title:"A Graceful Sway",object:"Virgin and Child from the Sainte-Chapelle",playable:true,
 crumb:"Late Medieval Period, circa 900 C.E. \u2013 1400 C.E.",
 work:"Virgin and Child from the Sainte-Chapelle",date:"c. 1260\u20131279 C.E.",location:"Mus\u00e9e du Louvre, Paris",artist:"Carver unknown",
 headline:"Look closely at the way she stands",
 alt:"A small standing statue carved in cream-white ivory, shown in a museum case. A woman in a long robe and cloak holds a child on her left arm. She wears a rounded cap with a veil falling beside her face, and she turns her head slightly toward the child, who sits on her raised arm and reaches a hand toward her shoulder. A narrow gold belt crosses her waist on a slant, rising toward the child's side instead of running level, and below it her body swings out that way. From that side the cloak falls in long curved folds that sweep down and across the front of the robe toward the opposite side, while on that other side the cloth hangs in a plain, almost straight line to the floor. Thin gold borders and lines of gold pattern run along the hems and the neckline, and a small dark red stone is set at her breast. She stands on a shallow many-sided base carved with a row of diamond shapes. Her head does not sit above the middle of that base.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/SainteChapelle-Virgin.jpg",
 imageNote:"Photographed in its case at the Louvre. The statuette is 41 cm (16 in) tall, small enough to hold in two hands.",
 detail:{image:"public/images/artworks/SainteChapelle-Virgin-Detail.jpg",alt:"A close view of the upper part of the same statue. The woman's face is seen nearly in profile, her eyes lowered toward the child. She wears a rounded cap over a veil with a decorated edge. The child sits on her arm, smiling, holding a round fruit in one hand and reaching the other up to touch her shoulder. Gold patterns run along her neckline, down the front edge of her cloak, and around the child's collar and cuffs. A dark red stone is set at her breast and another at the child's. Fine cracks run through the ivory.",caption:"Detail: the faces of mother and child, with gold patterns along the neckline and the cloak\u2019s edge",credit:{"word": "Detail photo", "url": "https://commons.wikimedia.org/wiki/File:Vierge_%C3%A0_l%27Enfant_de_la_Sainte-Chapelle_(Louvre,_OA_57)_detail2.jpg", "author": "Tangopaso", "license": "Public domain", "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"}},
 size:"",
 intro:"Between about 1260 and 1279, an unknown carver cut this statuette from a single elephant tusk. It belonged to the treasury of the Sainte-Chapelle, the royal chapel built by King Louis IX, and appears in the treasury\u2019s earliest inventory. Instead of standing straight, Mary sways at the hip as she turns toward her child, and her drapery follows the movement. The ivory keeps the natural curve of the tusk.",
 context:[{term:"Hanchement",pron:"ahnsh-MAHN",def:"A French term for the pose in which a standing figure shifts her weight onto one hip."},{term:"S-curve",pron:"",def:"The shallow S shape a standing figure makes when the body bends one way at the hips and the other way at the shoulders."},{term:"Gilding",pron:"",def:"Decoration with a thin layer of gold."}],
 clues:[{"id": "belt", "label": "A belt on a slant", "def": "A narrow gold belt crossing her waist"}, {"id": "folds", "label": "Cloth falling across", "def": "Long folds of the cloak pouring down across the front of the robe"}, {"id": "tilt", "label": "A leaning body", "def": "The line of the whole figure, from her head down to the base"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.", "Choose any two features to write about. For each, write at least one sentence about your own observations or what you find most interesting."],
 closing:"Review the Gero Cross and the Reims statues. This statue was cut from a single curved tusk, and the Louvre says the figure keeps that curve. Which came first: the carver\u2019s idea of how a body should stand, or the shape of the material?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. A tilted belt, cloth falling across the body and a leaning line are features a detective can carry to the next case.",
 closingRefs:[{link:"Gero Cross",id:"LM-17"},{link:"Reims statues",id:"LM-10"}],
 origin:{points:[{"label": "Paris", "sub": "Sainte-Chapelle treasury", "lat": 48.8554, "lon": 2.345}],map:"public/maps/LM-25.svg",text:"The ivory was carved in Paris for the treasury of the Sainte-Chapelle, the royal chapel. It is now in the Louvre, also in Paris."},
 sourceNums:[126,127],
 credit:{"word": "Photo", "url": "https://commons.wikimedia.org/wiki/File:Louvre_Virgen_Sainte_Chapelle.JPG", "author": "Miguel Hermoso Cuesta", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"}};
LM25.zones={
 belt:[{x0:38,y0:31,x1:68,y1:39}],
 folds:[{x0:43,y0:40,x1:71,y1:53},{x0:37,y0:53,x1:63,y1:67},{x0:31,y0:67,x1:57,y1:81}],
 tilt:[{x0:28,y0:3,x1:51,y1:17},{x0:25,y0:91,x1:82,y1:99}]};
var LM26={id:"LM-26",kind:"Tomb effigy",wide:true,title:"A Young Face, an Open Book and Long Folds of Cloth",object:"Tomb effigy of Eleanor of Aquitaine",playable:true,
 crumb:"Late Medieval Period, circa 900 C.E. \u2013 1400 C.E.",
 work:"Tomb effigy of Eleanor of Aquitaine",date:"c. 1204 C.E.",location:"Fontevraud Abbey, Anjou, France",artist:"Carver unknown",
 headline:"Look closely at the figure lying on the tomb",
 alt:"Two life-size painted stone figures lie side by side on low tomb chests in a bare stone church. The figure in front is a woman. She lies flat on her back, her head on a pillow at the left and her feet at the right. A white cloth covers her hair, wraps under her chin and frames her face, and a narrow decorated band crosses her forehead. Her face is smooth, oval and young, and her eyes are open. She holds an open book upright in both hands above her chest, as though reading it. A blue cloak lies across her body, and long folds of cream and red cloth run the length of her legs to her feet. The side of the tomb chest beneath her is carved to look like a hanging curtain. Behind her lies a second figure, a man wearing a crown, his eyes closed and his hands resting on his body.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Fontevraud-Eleanor.jpg",
 imageNote:"The stone is tuffeau, a pale local limestone, and the effigies have been repainted more than once, so today\u2019s colors are not a guide to how the tomb looked in 1204.",
 detail2:{image:"public/images/artworks/Fontevraud-Eleanor-Adam-Bishop.jpg",alt:"A close view from the side of Eleanor's painted stone face, framed by a white veil and resting on a colored pillow.",credit:{word:"Additional detail photo",url:"https://commons.wikimedia.org/wiki/File:Church_of_Fontevraud_Abbey_Eleanor_of_Aquitaine_effigy2.jpg",author:"Adam Bishop",license:"CC BY-SA 3.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/3.0/"}},
 detail:{image:"public/images/artworks/Fontevraud-Eleanor-Detail.jpg",alt:"A close view of the heads of the same two figures, seen from above. In front, the woman's face is smooth and oval with open eyes and a straight nose, framed by a white cloth that passes under her chin, with a jewelled band across her forehead and worn blue and red paint on the pillow behind her. Her hands hold the open book at the right edge of the view. Behind her, the crowned man lies with his head on a long pillow, his eyes closed. Paint survives in patches on both figures.",caption:"Detail: the queen's face and the paint that survives, with Henry II behind her. Photographed in 2025.",credit:{"word": "Detail photo", "url": "https://commons.wikimedia.org/wiki/File:2025_Abtei_Fontevraud_-_Grabstelle_(Eleonore_von_Aquitanien).jpg", "author": "Stefan Oemisch", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"}},
 size:"",
 intro:"Eleanor of Aquitaine was Queen of France, then Queen of England, and mother of Richard the Lionheart. She died in 1204 at about 82. The abbey records say she commissioned this effigy before her death, choosing how she would be seen for the rest of time. Her husband, Henry II, lies behind her, shown in death, eyes closed and hands folded. She is shown alive, awake, and reading.",
 context:[{term:"Effigy",pron:"",def:"A carved figure of a dead person, placed on a tomb to stand for them."},{term:"Gisant",pron:"zhee-ZAHN",def:"A tomb effigy shown lying down, as if asleep or at rest. From the French verb for 'lying.'"},{term:"Patron",pron:"",def:"The person or group who pays for and shapes a work of art. Here the patron was Eleanor herself: she chose how she would be shown after her death."}],
 clues:[{"id": "face", "label": "A smooth young face", "def": "An oval face with open eyes, calm and unlined, framed by a white cloth that passes under the chin"}, {"id": "book", "label": "An open book", "def": "A book held upright in both hands above her chest, as though she were reading it"}, {"id": "folds", "label": "Long folds of cloth", "def": "Folds of cloak and robe that run the length of the body, following it as it lies flat"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.", "Choose any two features to write about. For each, write at least one sentence about your own observations or what you find most interesting."],
 closing:"Review Uta of Naumburg and set her face beside Eleanor\u2019s. Eleanor chose how she would be seen for the rest of time. Why a book?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. A young face, an open book and long folds of cloth are features a detective can carry to the next case.",
 closingRefs:[{link:"Uta of Naumburg",id:"LM-19"}],
 origin:{points:[{"label": "Fontevraud", "sub": "Anjou, France", "lat": 47.181, "lon": 0.0512}],map:"public/maps/LM-26.svg",text:"The effigy was carved for Eleanor of Aquitaine’s tomb at Fontevraud Abbey, in the Loire valley of France, where it remains."},
 sourceNums:[128,129,147],
 credit:{"word": "Photo", "url": "https://commons.wikimedia.org/wiki/File:Gisant_de_l%27Abbaye_de_Fontevraud_DSC_1778.jpg", "author": "GuyFrancis", "license": "CC BY-SA 3.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"}};
LM26.zones={
 face:[{x0:11,y0:12,x1:22,y1:26}],
 book:[{x0:24,y0:12,x1:34,y1:27}],
 folds:[{x0:30,y0:28,x1:45,y1:41},{x0:45,y0:30,x1:60,y1:46},{x0:58,y0:33,x1:72,y1:48}]};
var LM27={id:"LM-27",kind:"Stone sculpture",title:"A Crown, a Carved Harness and a Perch on the Wall",object:"The Bamberg Rider",playable:true,
 crumb:"Late Medieval Period, circa 900 C.E. \u2013 1400 C.E.",
 work:"The Bamberg Rider",date:"c. 1225\u20131237 C.E.",location:"Bamberg Cathedral, Bavaria, Germany",artist:"Sculptor unknown",
 headline:"Look closely at the rider and at where he stands",
 alt:"A life-size stone statue of a young man on horseback, set against the pillar of a church. The horse stands facing right, its head turned slightly toward the viewer, with a braided mane, a bridle of carved straps and a chain at the bit. The rider sits upright. He wears a crown over long wavy hair, a tunic and a cloak fastened at the shoulder, and he carries no sword, shield or armor. He holds the reins in one hand and the cord of his cloak in the other, and his head is turned away from the way the horse is walking, so that he looks out to one side. Above him, jutting from the pillar, hangs a small canopy carved as a stone building with gables, pointed arches and pinnacles. Below, the horse's hooves rest on a bracket carved with deep curling leaves, which projects from the pillar well above the floor. The stone is pale and bare.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Bamberg-Rider.jpg",
 imageNote:"The statue is life-size and stands high on a pillar of the cathedral. Traces of color show it was once painted.",
 detail:{image:"public/images/artworks/Bamberg-Rider-Detail2.jpg",alt:"A close view of the rider's head and shoulders. He wears a crown, a broad band studded with raised bosses and topped with small carved leaves. His hair falls in long carved waves on either side of his face. The brow is furrowed, the eyes are open and turned to one side, and the mouth is closed. At his shoulder a cord crosses his chest, and he holds its carved clasp between the fingers of one hand. Behind him the tracery of the stone canopy is out of focus; at the right edge is the horse's ear and mane.",caption:"Detail: the rider\u2019s crown and long wavy hair, with his eyes turned to one side",credit:{"word": "Detail photo (face)", "url": "https://commons.wikimedia.org/wiki/File:Detail_Bamberger_Reiter.jpg", "author": "Holger Uwe Schmitt", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/", "changes": "Cropped."}},
 size:"",
 intro:"Around 1225 to 1237, an unknown sculptor carved this life-size king on horseback and attached him to a pillar inside Bamberg Cathedral in Germany. He is believed to be the first life-size equestrian statue made since ancient times. The rider wears a crown but carries no sword, shield or banner, and scholars still debate who he is. Saint Stephen of Hungary is among the likeliest candidates.",
 context:[{term:"Equestrian",pron:"",def:"A statue or picture of a person riding a horse."},{term:"Attribute",pron:"AT-ri-byoot",def:"An object a figure holds or wears that identifies who they are, such as keys for Saint Peter or a sword for a knight."},{term:"Canopy",pron:"",def:"A small roof carved over a statue, like a tiny architectural shelter."}],
 clues:[{"id": "crown", "label": "A crown but no attributes", "def": "A crown on the head of a figure who carries no weapon, shield or banner"}, {"id": "harness", "label": "A real harness", "def": "Straps, a bridle and a braided mane, carved in fine detail"}, {"id": "perch", "label": "High on the pillar", "def": "A leafy bracket and a stone canopy, set high above the floor"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.", "Choose any two features to write about. For each, write at least one sentence about your own observations or what you find most interesting."],
 closing:"Scholars have proposed several riders, from Saint Stephen of Hungary to a Hohenstaufen king, and none is proven. What evidence would you need to settle it?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. A crown, a carved harness and a perch on the wall are features a detective can carry to the next case.",
 origin:{points:[{"label": "Bamberg", "sub": "Bavaria, Germany", "lat": 49.8907, "lon": 10.8822}],map:"public/maps/LM-27.svg",text:"The rider was carved for Bamberg Cathedral, in Bavaria, Germany, where it remains."},
 sourceNums:[130,131,165,166],
 credit:{"word": "Photo", "url": "https://commons.wikimedia.org/wiki/File:2020-07-03_07-05_Franken_102_Bamberg,_Dom,_Bamberger_Reiter_(50126573137).jpg", "author": "Allie Caulfield", "license": "CC BY 2.0", "licenseUrl": "https://creativecommons.org/licenses/by/2.0/"}};
LM27.zones={
 crown:[{x0:37,y0:24,x1:48,y1:31}],
 harness:[{x0:61,y0:31,x1:81,y1:48},{x0:53,y0:46,x1:67,y1:53}],
 perch:[{x0:31,y0:5,x1:57,y1:24},{x0:13,y0:76,x1:68,y1:88}]};
var LM28={id:"LM-28",kind:"Panel painting",wide:true,title:"Raised Gold Words, an Olive Branch and a Figure Drawing Back",object:"The Annunciation, from Siena Cathedral",playable:true,
 crumb:"Late Medieval Period, circa 900 C.E. \u2013 1400 C.E.",
 work:"Annunciation with Saint Ansanus",date:"1333 C.E.",location:"Galleria degli Uffizi, Florence",artist:"Simone Martini and Lippo Memmi",
 headline:"Look closely at what passes between the two figures",
 alt:"A large altarpiece of three painted panels in a tall gold frame with pointed gables, spires and four round portraits of prophets along the top. The background of every panel is plain gold. In the wide center panel an angel kneels at the left, in a white and gold robe, with great patterned wings still spread and his cloak swirling behind him as though he has just landed. He wears a wreath of dark olive leaves with a small crown, and holds a branch of olive in his lower hand. His mouth is open, and a line of gold letters rises from it across the gold background toward the woman opposite. Between them a slim vase holds white lilies. At the right a woman in a deep blue cloak sits on an inlaid throne. She presses back against it and pulls the cloak across her body, one hand at her throat, her thumb still holding her place in a red book. Above the center a white dove flies down in a ring of winged heads. A young saint with a banner stands in the left panel and a veiled saint with a cross and a palm in the right.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Martini-Annunciation.jpg",
 imageNote:"Painted for the altar of Saint Ansanus in Siena Cathedral; the three panels together are about 305 cm (10 ft) wide and 265 cm (8 ft 8 in) high.",
 detail2:{image:"public/images/artworks/Martini-Annunciation-Virgin-Hand-Paolo-Villa.jpg",alt:"A close view of Mary's hand resting on a red book, her blue and gold clothing, and the patterned throne.",credit:{word:"Additional detail photo",url:"https://commons.wikimedia.org/wiki/File:03_2015_Annunciazione_tra_i_santi_Ansano_e_Margherita-mano_trono_e_stoffe_della_Vergine-Simone_Martini-Galleria_degli_Uffizi_(Firenze)_Photo_Paolo_Villa_FOTO9243.JPG",author:"Paolo Villa",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/",changes:"Resized from the original."}},
 detail:{flex:58,image:"public/images/artworks/Martini-Annunciation-Detail.jpg",alt:"A close view of the center of the painting. At the left the angel's head is seen in profile, wearing a wreath of dark olive leaves set with a small jewelled crown, his mouth open and a thin gold halo behind him. From his mouth a line of Latin capitals rises across the plain gold background, the letters standing up from the surface and catching the light. At the right edge the words reach the face of the woman, under the tooled rays of her halo. Below, a dark olive branch and the pale trumpets of lilies cross the gold.",caption:"Detail: the angel’s greeting rising across the gold from his mouth toward Mary: AVE GRATIA PLENA DOMINVS TECVM.",credit:{"word": "Detail photo (the greeting)", "url": "https://commons.wikimedia.org/wiki/File:Simone_Martini_%E2%80%94_Annunciation_with_St._Margaret_and_St._Ansanus.jpg", "author": "Gleb Simonov", "license": "CC0 1.0", "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"}},
 size:"",
 intro:"In 1333, the Sienese painters Simone Martini and his brother-in-law Lippo Memmi signed and dated this altarpiece for Siena Cathedral. It shows the Annunciation: an angel tells a young woman named Mary that she will bear a son. Most earlier painters showed Mary quiet and accepting. Simone shows her frightened, pulling back, her thumb still marking her place in her book. The angel\u2019s words rise across the gold in raised Latin letters that catch the light.",
 context:[{term:"Annunciation",pron:"",def:"The moment told in the Gospel of Luke when the angel Gabriel appears to Mary and tells her she will bear Jesus."},{term:"Gold ground",pron:"",def:"A background covered in gold leaf instead of a painted sky or room. Gold grounds set holy figures apart from any ordinary place."},{term:"Altarpiece",pron:"",def:"A painting or sculpted work placed above the altar of a church, often made of several panels joined side by side."}],
 clues:[{"id": "words", "label": "Words written in gold", "def": "A line of Latin capitals crossing the gold background from the angel's mouth toward the woman, raised up from the surface"}, {"id": "olive", "label": "An olive branch", "def": "A wreath of olive leaves on the angel's head, and a branch of olive held in his lower hand"}, {"id": "recoil", "label": "A figure drawing back", "def": "The woman pressing back into her throne and pulling her cloak across her body, her thumb still holding her place in a book"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.", "Choose any two features to write about. For each, write at least one sentence about your own observations or what you find most interesting."],
 closing:"Review Giotto\u2019s Lamentation, painted nearly thirty years earlier. Giotto gives his figures weight and real ground to stand on; Simone gives his a marble floor and a sky of solid gold. Which would a person kneeling at this altar in 1333 have found more convincing, and why?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. Raised gold words, an olive branch and a figure drawing back are features a detective can carry to the next case.",
 closingRefs:[{link:"Giotto’s Lamentation",id:"LM-13"}],
 origin:{points:[{"label": "Siena", "sub": "Siena Cathedral", "lat": 43.3177, "lon": 11.3289}],map:"public/maps/LM-28.svg",text:"Simone Martini and Lippo Memmi painted this altarpiece for Siena Cathedral in 1333. It is now in the Uffizi in Florence."},
 sourceNums:[132,133,148],
 credit:{"word": "Photo", "url": "https://commons.wikimedia.org/wiki/File:Simone_Martini_%E2%80%94_Annunciation_with_St._Margaret_and_St._Ansanus.jpg", "author": "Gleb Simonov", "license": "CC0 1.0", "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"}};
LM28.zones={
 words:[{x0:44,y0:51,x1:65,y1:58}],
 olive:[{x0:37,y0:50,x1:44,y1:56},{x0:42,y0:59,x1:48,y1:72}],
 recoil:[{x0:57,y0:59,x1:73,y1:72},{x0:52,y0:72,x1:70,y1:86}]};
var LM29={id:"LM-29",kind:"Tapestry",wide:true,title:"A Giant Reader, Two Rows of Scenes and Backgrounds That Switch",object:"The Apocalypse Tapestry",playable:true,
 crumb:"Late Medieval Period, circa 900 C.E. \u2013 1400 C.E.",
 work:"The Apocalypse Tapestry",date:"1377\u20131382 C.E.",location:"Ch\u00e2teau d\u2019Angers, France",artist:"Designed by Jean Bondol; woven in Paris",
 headline:"Look closely at how the story is laid out",
 alt:"A very long woven hanging displayed along a dark gallery wall, seen at an angle so that it runs away into the distance. At the left a huge seated figure in a red robe sits under a tall carved canopy, holding an open scroll; he is several times the size of the figures beside him. To his right the hanging is divided into framed scenes stacked in two rows, one above the other, which continue down the wall as far as the picture goes. The background behind the figures in each scene is either deep red or dark blue scattered with small flowers, and it changes from one to the other from scene to scene. A pale strip of sky runs above the upper row and a strip of flowered ground below the lower row. The wool has faded to soft browns, greens and pale blues.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Angers-Apocalypse.jpg",
 imageNote:"Originally about 140 m (460 ft) long and 6 m (20 ft) high, and about seventy of its ninety woven scenes survive.",
 detail:{flex:44,image:"public/images/artworks/Angers-Apocalypse-Detail2.jpg",alt:"A close view of another scene. A bearded man in a red cloak stands praying inside a small arched building at the left. Beside him a walled city collapses into rubble, its towers and roofs falling sideways. Winged demons and birds tumble through a dark blue background covered in a pattern of curling stems and red flowers. At the right two small groups of people stand on a pale green hillside, watching and turning away. The edges of the hanging are worn and pale.",caption:"Detail: the fall of the city, woven against a blue ground patterned with stems and flowers.",credit:{"word": "Detail photo (the fall of Babylon)", "url": "https://commons.wikimedia.org/wiki/File:Angers-_Apocalypse_(11).JPG", "author": "R\u00e9mi Jouan", "license": "CC BY-SA 3.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"}},
 size:"",
 intro:"In 1377, Louis I of Anjou — brother of the king of France — commissioned a tapestry longer than a football field. Jean Bondol designed it; weavers in Paris turned the designs into wool. Its subject is the Apocalypse, the visions of John of Patmos from the last book of the Christian Bible. At the start of each section John sits enormous, holding a scroll, while his visions run down the wall beside him.",
 context:[{term:"Tapestry",pron:"",def:"A picture woven into cloth on a loom, not stitched on afterwards."},{term:"Apocalypse",pron:"",def:"The visions told in the last book of the Christian Bible, Revelation, in which a man named John sees how the world will end."},{term:"Register",pron:"",def:"A horizontal row or band in a work of art that holds a group of scenes or figures."}],
 clues:[{"id": "reader", "label": "A giant seated reader", "def": "One huge figure, far larger than anyone in the scenes, seated under a carved canopy with an open scroll"}, {"id": "rows", "label": "Two rows of scenes", "def": "Framed scenes stacked in two rows, one above the other, running away down the wall"}, {"id": "switch", "label": "Backgrounds that switch", "def": "The background behind the figures changing from red to blue and back again, scene by scene"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.", "Choose any two features to write about. For each, write at least one sentence about your own observations or what you find most interesting."],
 closing:"Review the Bayeux Tapestry. Its pictures were stitched onto cloth that had already been woven; here the pictures are the cloth, built thread by thread on the loom. Which method do you think would be harder to correct after a mistake?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. A giant reader, two rows of scenes and backgrounds that switch are features a detective can carry to the next case.",
 closingRefs:[{link:"Bayeux Tapestry",id:"LM-02"}],
 origin:{points:[{"label": "Paris", "sub": "weavers’ workshops", "lat": 48.8566, "lon": 2.3522}],map:"public/maps/LM-29.svg",text:"Weavers in Paris made the tapestry for Louis I of Anjou between 1377 and 1382. It is now at the castle of Angers, in western France."},
 sourceNums:[134,135,149],
 credit:{"word": "Photo", "url": "https://commons.wikimedia.org/wiki/File:France-001407_-_Apocalypse_Tapestry_(15369796881).jpg", "author": "Dennis G. Jarvis", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/"}};
LM29.zones={
 reader:[{x0:3,y0:39,x1:19,y1:66}],
 rows:[{x0:25,y0:10,x1:46,y1:33},{x0:25,y0:40,x1:46,y1:63}],
 switch:[{x0:48,y0:14,x1:60,y1:33},{x0:62,y0:18,x1:74,y1:36}]};
var LM30={id:"LM-30",kind:"Panel painting",title:"A Face Built in Shadow, Heavy Hands and a Working Desk",object:"Saint Jerome, from the Chapel of the Holy Cross",playable:true,
 crumb:"Late Medieval Period, circa 900 C.E. \u2013 1400 C.E.",
 work:"Saint Jerome",date:"c. 1360\u20131365 C.E.",location:"N\u00e1rodn\u00ed galerie, Prague",artist:"Master Theodoric",
 headline:"Look closely at how the man is built",
 alt:"A square painted panel, almost filled by a single man seen from the waist up. He wears a wide red cardinal's hat and a heavy red cloak, and he turns to his right to look down at a book he holds open in both hands. His face is lined and deeply shadowed under the brows and cheekbones, with a short gray curled beard. His hands are large and bony, with raised knuckles and veins, pressed against the green jewelled cover of the book. Behind his shoulder stands a wooden writing desk with a sloping top, a rolled scroll, a dark round inkwell and a long pen. The whole background is gold, pressed into a close diamond pattern that stands up from the surface, and a wide band of the same worked gold runs round the panel as a frame.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Theodoric-Jerome.jpg",
 imageNote:"Painted for the Chapel of the Holy Cross at Karl\u0161tejn Castle; the panel is about 115 \u00d7 104 cm (45 \u00d7 41 in).",
 detail:{image:"public/images/artworks/Theodoric-Jerome-Detail.jpg",alt:"A second panel of the same set, showing a bishop or pope seen from the waist up, reading a red book held in both hands. He wears a tall white mitre patterned with gold, and a broad band of gold discs down his chest. The point of the mitre rises above the painted field and is carried straight on over the gold frame at the top of the panel. Behind him a writing desk holds books and papers. The background is gold worked in a diamond pattern.",caption:"Detail: another panel from the same chapel, in which the bishop\u2019s mitre breaks out of the gold frame",credit:{"word": "Detail photo (a second panel)", "url": "https://commons.wikimedia.org/wiki/File:Master_Theodoricus_1-IMG_3356.JPG", "author": "PetrDejmek", "license": "CC BY-SA 3.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"}},
 size:"",
 intro:"Around 1360, Master Theodoric — court painter to Emperor Charles IV — painted this panel of Saint Jerome for a chapel at Karlštejn Castle in Bohemia. It was one of 129 he made for the same small room. Jerome was the scholar who translated the Bible into Latin. His face is not drawn in outline the way earlier painters built a face — it is built up from shadow and light, so the head seems to turn in real space.",
 context:[{term:"Modeling",pron:"",def:"The use of light and shadow to make a flat painting look solid and rounded."},{term:"Panel painting",pron:"",def:"A painting made on a flat wooden board, often framed and hung in a church or chapel."},{term:"Attribute",pron:"AT-ri-byoot",def:"An object a figure holds or wears that identifies who they are, such as keys for Saint Peter or a sword for a knight."}],
 clues:[{"id": "face", "label": "A face built in shadow", "def": "Deep shadow under the brows, beside the nose and below the cheekbones, so the head looks solid rather than drawn in outline"}, {"id": "hands", "label": "Heavy hands", "def": "Large bony hands with raised knuckles and veins, pressed against the covers of the book"}, {"id": "desk", "label": "A working desk behind", "def": "A wooden writing desk behind his shoulder, with a rolled scroll, a dark inkwell and a long pen"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.", "Choose any two features to write about. For each, write at least one sentence about your own observations or what you find most interesting."],
 closing:"Review the Christ at Ta\u00fcll, painted more than two hundred years earlier. That one is built from lines: a dark outline with flat color inside. This one is built from shadow, and the outlines have nearly disappeared. This is the last case in the file. What has changed between the first case and this one?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. A face built in shadow, heavy hands and a working desk are the last features in the Late Medieval file.",
 closingRefs:[{link:"Christ at Taüll",id:"LM-06"}],
 origin:{points:[{"label": "Karlštejn", "sub": "castle near Prague, Bohemia", "lat": 49.9394, "lon": 14.1882}],map:"public/maps/LM-30.svg",text:"Master Theodoric painted this panel for a chapel at Karlštejn Castle, near Prague in Bohemia. It is now in Prague."},
 sourceNums:[136,137,150],
 credit:{"word": "Photo", "url": "https://commons.wikimedia.org/wiki/File:Meister_Theoderich_von_Prag_002.jpg", "author": "The Yorck Project", "license": "Public domain", "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"}};
LM30.zones={
 face:[{x0:33,y0:22,x1:63,y1:50}],
 hands:[{x0:44,y0:54,x1:63,y1:67},{x0:70,y0:56,x1:87,y1:72}],
 desk:[{x0:70,y0:16,x1:96,y1:52}]};
window.DECKS[0].cards[0]=EM01;
window.DECKS[0].cards[1]=EM03;
window.DECKS[0].cards[2]=EM04;
window.DECKS[0].cards[3]=EM10;
window.DECKS[0].cards[4]=EM11;
window.DECKS[0].cards[5]=EM30;
window.DECKS[0].cards[6]=EM12;
window.DECKS[0].cards[7]=EM02;
window.DECKS[0].cards[8]=EM26;
window.DECKS[0].cards[9]=EM05;
window.DECKS[0].cards[10]=EM13;
window.DECKS[0].cards[11]=EM09;
window.DECKS[0].cards[12]=EM25;
window.DECKS[0].cards[13]=EM29;
window.DECKS[0].cards[14]=EM19;
window.DECKS[0].cards[15]=EM18;
window.DECKS[0].cards[16]=EM20;
window.DECKS[0].cards[17]=EM22;
window.DECKS[0].cards[18]=EM06;
window.DECKS[0].cards[19]=EM07;
window.DECKS[0].cards[20]=EM23;
window.DECKS[0].cards[21]=EM15;
window.DECKS[0].cards[22]=EM16;
window.DECKS[0].cards[23]=EM24;
window.DECKS[0].cards[24]=EM21;
window.DECKS[0].cards[25]=EM28;
window.DECKS[0].cards[26]=EM27;
window.DECKS[0].cards[27]=EM14;
window.DECKS[0].cards[28]=EM17;
window.DECKS[0].cards[29]=EM08;
window.DECKS[1].cards[0]=LM01;
window.DECKS[1].cards[1]=LM04;
window.DECKS[1].cards[2]=LM08;
window.DECKS[1].cards[3]=LM02;
window.DECKS[1].cards[4]=LM06;
window.DECKS[1].cards[5]=LM03;
window.DECKS[1].cards[6]=LM20;
window.DECKS[1].cards[7]=LM07;
window.DECKS[1].cards[8]=LM09;
window.DECKS[1].cards[9]=LM18;
window.DECKS[1].cards[10]=LM19;
window.DECKS[1].cards[11]=LM27;
window.DECKS[1].cards[12]=LM05;
window.DECKS[1].cards[13]=LM10;
window.DECKS[1].cards[14]=LM11;
window.DECKS[1].cards[15]=LM12;
window.DECKS[1].cards[16]=LM13;
window.DECKS[1].cards[17]=LM17;
window.DECKS[1].cards[18]=LM16;
window.DECKS[1].cards[19]=LM14;
window.DECKS[1].cards[20]=LM21;
window.DECKS[1].cards[21]=LM23;
window.DECKS[1].cards[22]=LM26;
window.DECKS[1].cards[23]=LM15;
window.DECKS[1].cards[24]=LM24;
window.DECKS[1].cards[25]=LM28;
window.DECKS[1].cards[26]=LM22;
window.DECKS[1].cards[27]=LM29;
window.DECKS[1].cards[28]=LM25;
window.DECKS[1].cards[29]=LM30;
window.DECKS[1].vocab=[{"id": "VOC-10", "after": 5, "word": "Stylized", "crumb": "Late Medieval Period, circa 900 C.E. \u2013 1400 C.E.", "def": "Figures and scenes shown according to a fixed, repeated pattern, rather than observed from life \u2014 flat, facing forward, and evenly spaced.", "look": ["Are figures repeated with little variation between them?", "Is everyone facing forward, with little sense of weight or motion?", "Does the background stay flat and symbolic \u2014 gold or pattern \u2014 rather than a believable space?"], "example": {"id": "LM-06", "history": "This painting comes from Sant Climent de Taüll, a church consecrated in 1123. Its maker is known only as the Master of Taüll.", "points": ["Every figure is drawn with a thick dark outline and filled in with flat color, the same way all across the painting. Nobody is shaded or rounded.", "Christ is drawn far larger than the figures around him. Size here shows who matters most, not who is standing closest.", "The frames, rings, dots and bands repeat in even rows rather than describing a real place. There is no room, no sky and no ground to stand on."]}, "sourceNums": [92, 93], "recognize": {"prompt": "For 3 bonus points, identify this work. You have seen it before.", "points": 3, "correct": 1, "options": [{"case": "LM-03"}, {"case": "LM-06"}, {"case": "LM-20"}]}}, {"id": "VOC-12", "after": 11, "word": "Romanesque", "crumb": "Late Medieval Period, circa 900 C.E. \u2013 1400 C.E.", "def": "A medieval style of about 900 to 1200, known for thick walls, round arches and a solid, massive look, in its buildings and in the figures carved and painted on them.", "look": ["Are the walls thick and heavy, with small openings?", "Do the arches curve in a smooth half-circle?", "Do the figures follow a simple, strong pattern that fills the space they are given?"], "example": {"id": "LM-18", "history": "The sculpture greets visitors at the entrance to Saint-Lazare Cathedral. An inscription names Gislebertus, but scholars disagree about whether that person was the sculptor.", "points": ["Christ sits huge and alone at the center, far larger than the figures around him.", "The long, thin figures are stretched beyond ordinary proportions, in the same way all across the relief.", "The figures sit in stacked horizontal bands, one above another, filling the half-circle of stone above the doorway."]}, "sourceNums": [167], "recognize": {"prompt": "For 3 bonus points, identify this work. You have seen it before.", "points": 3, "correct": 1, "options": [{"case": "LM-21"}, {"case": "LM-18"}, {"case": "LM-28"}]}}, {"id": "VOC-07", "after": 17, "word": "Naturalism", "crumb": "Late Medieval Period, circa 900 C.E. \u2013 1400 C.E.", "def": "Figures that look weighed down by gravity, caught in a real emotion, or standing in a believable space \u2014 rather than held to a flatter, more symbolic way of showing the human figure.", "look": ["Does the body seem to have real weight, leaning or sagging the way a real body would?", "Do the faces show a particular emotion, or a calm, unchanging expression?", "Do figures overlap or turn in space, or do they stand side by side on the same flat plane?"], "example": {"id": "LM-13", "history": "The Lamentation is one scene in Giotto’s much larger cycle of religious paintings in the Scrovegni Chapel.", "points": ["The mourners lean, slope and bend around Christ\u2019s body the way grieving people actually do, not in a fixed pose.", "Several faces show open grief \u2014 mouths open, brows pulled down \u2014 rather than the calm, composed expressions common earlier in the deck.", "The group is built in overlapping rows, so some figures read as nearer and some farther, rather than lined up flat across the picture."]}, "sourceNums": [104], "recognize": {"prompt": "For 3 bonus points, identify this work. You have seen it before.", "points": 3, "correct": 1, "options": [{"case": "LM-03"}, {"case": "LM-13"}, {"case": "LM-06"}]}}, {"id": "VOC-13", "after": 23, "word": "Gothic", "crumb": "Late Medieval Period, circa 900 C.E. \u2013 1400 C.E.", "def": "A medieval style that began in northern France in the twelfth century, known for pointed arches, ribbed stone ceilings and walls opened up into tall windows.", "look": ["Do the arches rise to a point?", "Do thin ribs carry the weight of the ceiling down onto slim piers?", "Is the wall opened up into tall windows, rather than thick and solid?"], "example": {"id": "LM-21", "history": "After the fire of 1194, builders reconstructed much of Chartres Cathedral. Its nave and choir became influential examples of Gothic architecture.", "points": ["After the 1194 fire, the builders rebuilt the main hall with pointed arches in place of round ones.", "The weight of the stone ceiling runs down thin ribs onto narrow piers, not through thick walls.", "Freed from carrying the load, the upper wall opens into tall stained-glass windows."]}, "sourceNums": [168], "recognize": {"prompt": "For 3 bonus points, identify this work. You have seen it before.", "points": 3, "correct": 1, "options": [{"case": "LM-18"}, {"case": "LM-21"}, {"case": "LM-14"}]}}, {"id": "VOC-08", "after": 29, "word": "Patronage", "crumb": "Late Medieval Period, circa 900 C.E. \u2013 1400 C.E.", "def": "Who paid for a work, and what their reasons tell us about why it was made the way it was.", "look": ["Does the record name who ordered or paid for the piece?", "Does knowing who paid for it change what you think the work was meant to do \u2014 comfort, impress, remember, instruct?", "Would a different patron likely have asked for something different?"], "example": {"id": "LM-26", "history": "Eleanor of Aquitaine was queen of France and later queen of England. Her effigy belongs to the royal tomb ensemble at Fontevraud Abbey.", "points": ["The abbey\u2019s own records say Eleanor ordered this figure of herself before she died \u2014 she was her own patron.", "Because she commissioned it herself, she could decide how she wanted to be remembered: shown alive and reading, not simply lying in death like her husband beside her.", "That is a different kind of patronage than a king or bishop paying an artist to honor someone else \u2014 here, the subject and the patron are the same person."]}, "sourceNums": [128, 129], "recognize": {"prompt": "For 3 bonus points, identify this work. You have seen it before.", "points": 3, "correct": 1, "options": [{"case": "LM-19"}, {"case": "LM-26"}, {"case": "LM-16"}]}}];
window.DECKS[1].review={"id": "REV-LM", "title": "The Case File", "crumb": "Late Medieval Period, circa 900 C.E. \u2013 1400 C.E.", "lead": "Thirty-four cases are closed, and Vasario has read every note you filed. The first file showed you a period that held still for six hundred years. This one does not. What you have gathered here is a record of things changing \u2014 and of a few things refusing to. Here is what it adds up to.", "traitsHead": "What the evidence shows", "traits": [{"id": "weight", "claim": "Stone learns to let go of weight", "note": "At the start of this file a wall holds everything up, and the windows are small holes cut into it. By the end the weight runs down ribs and piers instead, the wall has turned into glass, and at Beauvais the builders found out exactly where the limit was.", "cases": ["LM-04", "LM-08", "LM-09", "LM-21", "LM-22", "LM-23", "LM-24"]}, {"id": "bend", "claim": "Bodies learn to bend", "note": "Figures stop standing square to the front. They lean toward one another, turn at the hip, let cloth fall across the body and take a shape that a living person could actually hold.", "cases": ["LM-05", "LM-10", "LM-13", "LM-25", "LM-26"]}, {"id": "face", "claim": "A face becomes a particular person", "note": "Early in the file a face is a type, made the same way every time. Later, carvers and painters start making faces that could belong to one person and nobody else \u2014 and in two of these cases we are still arguing about who that person was.", "cases": ["LM-19", "LM-26", "LM-27", "LM-30"]}, {"id": "surface", "claim": "One bright picture, four different crafts", "note": "Wool sewn onto finished cloth, colored glass held in lead, powdered glass melted onto metal, wool woven into the cloth on a loom. Four workshops, four completely different sets of hands, all reaching for the same thing: a picture that glows.", "cases": ["LM-02", "LM-09", "LM-15", "LM-29"]}, {"id": "story", "claim": "A story needs more than one moment", "note": "A single picture holds a single moment. To tell a whole story, these artists ran it along a band, stacked it in rows up a ceiling, broke it into framed scenes, or filled one wall with many small moments happening at once.", "cases": ["LM-02", "LM-07", "LM-14", "LM-20", "LM-29"]}, {"id": "patron", "claim": "The people who paid begin to appear in the record", "note": "Names arrive. A queen orders her own tomb figure and settles how she will be seen for the rest of time. A duke orders a weaving longer than a football field. An emperor fills a private chapel behind nineteen locks. The work stops being anonymous.", "cases": ["LM-19", "LM-26", "LM-29", "LM-30"]}, {"id": "gold", "claim": "Gold holds on, and then lets go", "note": "For most of this file the space behind a holy figure is gold: no sky, no room, nowhere to stand. It is still gold in the last century of the period. What changes is the figure in front of it, which stops being built from outlines and starts being built from shadow.", "cases": ["LM-03", "LM-06", "LM-12", "LM-16", "LM-28", "LM-30"]}], "work": {"head": "One last work", "kicker": "You have not seen this one.", "lede": "This is an altarpiece painted by Giotto and his assistants between about 1315 and 1320, for the old basilica of St Peter in Rome. It is painted on both sides. Look at it for a while before you read on.", "image": "public/images/artworks/Stefaneschi-Peter.jpg", "alt": "A wide altarpiece of three tall painted panels, each topped by a pointed wooden gable, standing side by side in a plain wooden frame. The background of every panel is gold. In the center panel a bearded man in a red cloak over white robes sits on a high throne, raising one hand and holding a long staff. Two angels stand behind the throne. At his feet two much smaller figures kneel on a patterned floor, one on each side. The one at the left, in pale robes patterned all over with small flowers, holds up a small gold model of a three-gabled altarpiece. The one at the right, in a dark blue cloak, holds an open book. The left panel shows two standing saints, one with a staff and a red book, the other holding a green book. The right panel shows two more standing saints, one bearded in a green cloak, one in pink and blue. Below the left panel a narrow strip shows three small seated figures against gold; below the center and right panels the matching strips are missing, leaving bare wood.", "caption": "The Stefaneschi Triptych, the side showing Saint Peter enthroned; Giotto and assistants, about 1315\u20131320 C.E. Pinacoteca Vaticana, Rome.", "credit": {"word": "Photo", "url": "https://commons.wikimedia.org/wiki/File:Giotto._The_Stefaneschi_Triptych_(verso)_c.1330__220x245cm._Pinacoteca,_Vatican..jpg", "author": "Giotto and assistants (painters); reproduction image from Wikimedia Commons", "license": "Public domain", "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"}, "detail": {"image": "public/images/artworks/Stefaneschi-Model.jpg", "alt": "A close view of the kneeling figure at the foot of the throne. He wears cream-colored robes patterned all over with small red and gold flowers, and a tall jewelled headdress. He looks up and holds out, in both hands, a small gold model of this same altarpiece: three panels with pointed gables, with tiny figures painted inside each one. Behind him a young man in blue and gold rests a hand on his shoulder, and a small dark dragon lies under that man's feet. The whole paint surface is covered in a fine web of cracks.", "caption": "Detail: the kneeling cardinal holds up a model of this very altarpiece, with tiny figures painted inside its three gables.", "credit": {"word": "Detail photo", "url": "https://commons.wikimedia.org/wiki/File:Giotto,_polittico_stefaneschi,_san_pietro_in_cattedra,_1320_ca.,_cardinale_stefaneschi_che_dona_il_trittico,_02.jpg", "author": "Sailko", "license": "CC BY 3.0", "licenseUrl": "https://creativecommons.org/licenses/by/3.0/"}}, "detail2": {"image": "public/images/artworks/Stefaneschi-Christ.jpg", "alt": "The other side of the same altarpiece, again three panels under pointed gables on a gold ground. In the center a bearded figure in a blue robe sits on a high throne beneath a carved canopy, raising one hand, surrounded by rows of angels, with two small figures kneeling at the foot of the throne. The left panel shows a crowd gathered around a man being crucified upside down between two tall stone monuments. The right panel shows a kneeling man about to be beheaded by a soldier, with a crowd, horsemen and a hillside behind. Across the bottom runs a continuous row of standing figures in bright robes, with a seated woman and child at the center.", "caption": "Detail: the other side of the same panel, painted front and back so it could be read from both sides of the altar.", "credit": {"word": "Detail photo", "url": "https://commons.wikimedia.org/wiki/File:Giotto._The_Stefaneschi_Triptych_(recto)_c.1330__220x245cm._Pinacoteca,_Vatican..jpg", "author": "Giotto and assistants (painters); reproduction image from Wikimedia Commons", "license": "Public domain", "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"}}, "prompt": "Write down everything you recognize. You are not being scored on this. Name the features you can see and say where you saw them before.", "placeholder": "I recognize\u2026", "revealBtn": "Show what an art historian would say", "reveal": ["Nearly every feature in your case file is here at once. The ground is gold: no sky, no room, nowhere for anyone to stand. The most important figure is the largest and sits dead center, square to the front, while the two kneeling men are shrunk to a third his size \u2014 size here means importance, not distance. And yet look at the cloth. The red cloak has real weight; it falls and pools on the step. The two kneeling faces are not a type: they are particular, and you could pick them out of a crowd. The older way of showing a figure and the newer way are sitting in the same picture.", "Now look at what the kneeling man on the left is holding. It is this altarpiece \u2014 three panels, three pointed gables, tiny figures painted inside each one. He is Cardinal Jacopo Caetani degli Stefaneschi, and he paid for it. He had himself painted into his own gift, in the act of handing it over, at the feet of the saint he was giving it to. He kneels again on the other side. This is patronage made visible: not a name in a record somewhere, but the man himself, inside the picture, holding the thing he bought.", "One more thing. This panel is painted on both sides because it stood where it could be seen from both sides; the Vatican's own catalogue says it was meant for the priest and for the congregation alike. And the church it was painted for was the old basilica of St Peter in Rome \u2014 the building you studied as case 3 of the Early Medieval file. That building was pulled down in the sixteenth century to make room for the St Peter's that stands there today. The painting survived. The building did not."], "closing": "Two files are closed. You can now set two objects three hundred years apart side by side and say what changed between them, and what refused to. That is what an art historian does."}, "sourceNums": [138, 139], "outro": "Late Medieval closed. The Renaissance file opens next."};
window.DECKS[0].vocab=[{id:"VOC-01",after:27,word:"Composition",crumb:"Early Medieval Period, circa 300 C.E. \u2013 900 C.E.",def:"How an artist arranges the parts of a work so they fit together within its space.",look:["Where do the biggest or brightest parts sit?","Which lines or shapes lead your eye from one part to the next?","Is the arrangement balanced, with similar parts on each side, or does one side feel heavier?"],example:{id:"EM-01", "history": "After decades of civil war in the third century C.E., Emperor Diocletian divided rule among four co-emperors. This arrangement, called the Tetrarchy, needed to persuade people that power could be shared without falling apart.",points:["The four figures are arranged in two pairs. In each pair the figures embrace, which ties them together.","The two pairs match in size, clothing and stance. No one figure takes the center, so the arrangement feels balanced and steady.","The group is packed into one compact block, so it reads as a single unit rather than four separate people."]},sourceNums:[28],recognize:{prompt:"For 3 bonus points, identify this work. You have seen it before.",points:3,correct:1,options:[{case:"EM-10"},{case:"EM-01"},{case:"EM-07"}]}},{id:"VOC-02",after:15,word:"Nimbus",crumb:"Early Medieval Period, circa 300 C.E. \u2013 900 C.E.",def:"A round disk of gold or yellow light placed behind the head of a figure, to signify holiness. A square nimbus often signifies the holy person is still living at the time the work was created.",look:["Is the space behind the head a solid disk, or only a thin outline?","Is the disk gold, as it almost always is in early medieval art?","Do any words on or beside the disk name the holy person?"],example:{id:"EM-29", "history": "The painting represents the Flight into Egypt, a story from the Gospel of Matthew. It has survived on the wall of the monastery church for more than a thousand years.",points:["Behind the head of each holy figure sits a solid disk, filled in like a plate standing on edge. That filled disk is a nimbus. It is filled right in, not drawn as a thin ring.","Three figures in this painting have one. Counting them tells you who the painter treated as holy.","The disks are plain inside, with no pattern on them. Their job is to mark the figures as holy, not to decorate the wall."]},sourceNums:[63,64],recognize:{prompt:"For 3 bonus points, identify this work. You have seen it before.",points:3,correct:1,options:[{case:"EM-05"},{case:"EM-29"},{case:"EM-10"}]}},{id:"VOC-03",after:10,word:"Attribute",pron:"AT-ri-byoot",crumb:"Early Medieval Period, circa 300 C.E. \u2013 900 C.E.",def:"An object that goes with a particular person in art, so you can tell who it is.",look:["What is the figure holding, wearing or standing beside?","Does the same object appear with this person in other works?","What might the object tell you about the person\u2019s story?"],example:{id:"EM-05", "history": "Painted icons such as this one were important images for Christian devotion, and they survive today as evidence of early Byzantine painting.",points:["Saint Peter holds a bundle of keys against his chest, beside a tall cross. The keys are his attribute, so a viewer who knows his story can tell who he is.","Attributes often come from an event in a saint\u2019s life. They helped viewers recognize saints in paintings.","Look for the same attribute object in other works to help identify the subject.","A symbol stands for an idea, like a dove for peace or a dog for loyalty. An attribute is a symbol that belongs to one person, like keys for Saint Peter."]},sourceNums:[62],recognize:{prompt:"For 3 bonus points, identify this work. You have seen it before.",points:3,correct:2,options:[{case:"EM-26"},{case:"EM-02"},{case:"EM-05"}]}},{id:"VOC-04",after:21,word:"Interlace",crumb:"Early Medieval Period, circa 300 C.E. \u2013 900 C.E.",def:"A pattern of ribbons or bands that weave over and under one another, usually with no beginning and no end.",look:["Follow one ribbon with your eye. Does it pass over, then under, then over again?","Can you find where a ribbon starts or stops, or does it run on without end?","Do any ribbons turn into animals, with a head, a leg or a tail hidden in the weave?"],example:{id:"EM-06", "history": "This page opens the Gospel of Matthew in the Lindisfarne Gospels, a book made in the early Middle Ages.",points:["The panels around the big letters are filled with narrow ribbons that cross over and under each other. Follow one with your eye and it carries you around the panel and back.","The crossings fall at even intervals, so the weave keeps a steady rhythm all the way across a panel.","Interlace shows nothing from the world. It is pure pattern, and here it fills the space that a picture fills in other kinds of painting."]},sourceNums:[77],recognize:{prompt:"For 3 bonus points, identify this work. You have seen it before.",points:3,correct:1,options:[{case:"EM-07"},{case:"EM-06"},{case:"EM-22"}]}},{id:"VOC-05",after:5,word:"Nave, Transept and Apse",crumb:"Early Medieval Period, circa 300 C.E. \u2013 900 C.E.",def:"Three parts of an early Christian church. The nave is the long central hall. The transept is the arm that crosses it near the far end. The apse is the half-round recess beyond, behind the altar.",look:["Find the longest space first. The nave runs from the main doors toward the altar, and it is wider than the aisles beside it.","Look for an arm that crosses the building near the far end and juts out past the walls on both sides. That is the transept.","At the very end, look for a wall that curves instead of turning a corner. That is the apse."],locate:{heading:"Find each part",prompt:"Click each part on the plan.",points:1,image:"public/images/artworks/OldStPeters-Plan.png",alt:"A floor plan of a long church. Four rows of columns divide a long rectangle into a wide central space with two narrower spaces on each side. Near the right end a tall arm crosses the whole building and juts out past the walls above and below. Beyond it a half-round wall bulges to the right, with a small altar enclosure inside.",caption:"The body of Old St. Peter\u2019s Basilica, Rome, begun circa 330 C.E. You played this building as case 3.",creditWord:"Plan",credit:{word:"Plan",url:"https://commons.wikimedia.org/wiki/File:Old_St_Peters_Basilica_plan.png",author:"Locutus Borg, English labelling by Amandajm",license:"Public domain",licenseUrl:""},clues:[{id:"nave",label:"Nave",def:"The long central hall, wider than the spaces beside it"},{id:"transept",label:"Transept",def:"The arm crossing the building near the far end"},{id:"apse",label:"Apse",def:"The half-round recess beyond the crossing"}],zones:{nave:[{x0:4,y0:39,x1:61,y1:61}],transept:[{x0:63.5,y0:4,x1:81.5,y1:92}],apse:[{x0:82.5,y0:37,x1:95,y1:64}]}},sourceNums:[6,7]}];
window.DECKS[0].review={"id": "REV-EM", "title": "The Case File", "crumb": "Early Medieval Period, circa 300 C.E. – 900 C.E.", "lead": "Thirty-two cases are closed. Vasario has read every note you filed. Separately the cases are individual objects; together they are a period, and a period has features. Here is what your evidence adds up to.", "traitsHead": "What the evidence shows", "traits": [{"id": "pattern", "claim": "Pattern is the thing, not decoration added to it", "note": "In this period a pattern is rarely a border around the real subject. Very often it is the subject. A page, a purse lid or a cup can be given over almost entirely to shapes that show nothing from the world.", "cases": ["EM-19", "EM-22", "EM-06", "EM-07", "EM-01", "EM-20", "EM-15", "EM-16"]}, {"id": "gold", "claim": "Gold replaces space", "note": "Where a Roman painter would have put a landscape or a room, these artists put gold. Nothing stands behind the figures, so they seem to float in front of something endless rather than stand somewhere.", "cases": ["EM-24", "EM-05", "EM-30", "EM-06", "EM-25", "EM-02", "EM-20", "EM-26", "EM-15", "EM-17", "EM-16", "EM-27"]}, {"id": "arch", "claim": "The round arch travels everywhere", "note": "From Rome to Cordoba to Aachen, across Christian and Islamic building alike, the same half-circle keeps appearing. It is the one shape that crosses every border in this period.", "cases": ["EM-24", "EM-29", "EM-30", "EM-21", "EM-28", "EM-14", "EM-27"]}, {"id": "frontal", "claim": "Figures face front and look straight out at you", "note": "They rarely turn, rarely glance aside and rarely do anything. The figure is not caught in a moment; it is presented to you, and it looks back.", "cases": ["EM-05", "EM-09", "EM-02", "EM-08"]}, {"id": "signs", "claim": "Bodies are signs, not studies", "note": "Nobody here was working from a model. Bodies are blocky, repeated and often identical to one another, because the point is what the figure means rather than how a particular person looked.", "cases": ["EM-18", "EM-09", "EM-01", "EM-03"]}, {"id": "nimbus", "claim": "A nimbus marks the holy", "note": "Holy figures are not drawn in a different style from everyone else. They are drawn the same way and then marked. The solid disk does all the work.", "cases": ["EM-05", "EM-29", "EM-06", "EM-09", "EM-25", "EM-08", "EM-26", "EM-14"]}, {"id": "rome", "claim": "Artists kept looking back to Rome", "note": "Rome had fallen, but it never went away. Carvers copied Roman drapery, builders reused Roman columns, and rulers put up buildings meant to look like the empire they claimed to inherit.", "cases": ["EM-21", "EM-25", "EM-10", "EM-11", "EM-14", "EM-17", "EM-27", "EM-03"]}], "work": {"head": "One last work", "kicker": "You have not seen this one.", "lede": "This is the Chapel of San Zeno in the church of Santa Prassede in Rome, finished about 820 C.E. It was not one of your cases. Look at it for a while before you read on.", "image": "public/images/artworks/SanZeno-Saints.jpg", "alt": "A small chapel end covered in gold mosaic. Under a barrel vault patterned with rings and stars, a half-round panel shows a lamb standing on a hill with four more lambs approaching. Below, four women stand facing forward in a row, each with a disk behind her head. Three of the disks are round; the one at the far left is square and blue.", "caption": "Chapel of San Zeno, Santa Prassede, Rome; about 817–824 C.E.", "credit": {"word": "Photo", "url": "https://commons.wikimedia.org/wiki/File:Rom,_Santa_Prassede,_Mosaik_in_der_Zeno-Kapelle,_Bild_1.JPG", "author": "Dguendel", "license": "CC BY 3.0", "licenseUrl": "https://creativecommons.org/licenses/by/3.0/"}, "detail": {"image": "public/images/artworks/SanZeno-Arch.jpg", "alt": "A wall of the same chapel. A round arch of gold mosaic rises over a window, with a standing figure in white on each side. Panels of green and gold plants sit below, and carved stone columns with leafy tops stand at each edge.", "caption": "Detail: a round arch over the window, carried on reused ancient columns", "credit": {"word": "Detail photo", "url": "https://commons.wikimedia.org/wiki/File:Santa_Prassede_cappella_di_San_Zeno,_lato_s.JPG", "author": "Sailko", "license": "CC BY 2.5", "licenseUrl": "https://creativecommons.org/licenses/by/2.5/"}}, "detail2": {"image": "public/images/artworks/SanZeno-Doorway.jpg", "alt": "The doorway into the chapel. Two dark polished stone columns with carved tops hold a heavy stone beam carved with leaves and rows of small shapes. Worn Roman letters are cut into the beam. Gold mosaic shows above.", "caption": "Detail: the doorway, built from Roman stone carried in and reused", "credit": {"word": "Detail photo", "url": "https://commons.wikimedia.org/wiki/File:SPrassedeSZenonePortale01.jpg", "author": "MM", "license": "CC BY-SA 3.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"}}, "prompt": "Write down everything you recognize. You are not being scored on this. Name the features you can see and say where you saw them before.", "placeholder": "I recognize…", "revealBtn": "Show what an art historian would say", "reveal": ["Every feature in your case file is here at once. The ground is gold, so there is no room and no sky. Four women stand in a row facing straight out, almost identical to one another, each marked by a disk behind the head. The vault above them is given over entirely to pattern. A round arch frames the whole thing, and the columns at the doorway are Roman stone, carried in and built into a ninth-century wall.", "Now look again at the woman on the far left. Her nimbus is square, not round. A square nimbus was not used for saints. It was the form reserved for someone who was not one, and almost always for the living. The letters beside her head name her: Theodora, mother of the pope who built this chapel.", "This is the whole Early Medieval period in one wall. Old Roman stone holding up new Christian gold, and a mother worked into the mosaic beside the saints, marked out by the shape of her nimbus as someone of a different order."], "closing": "You can now walk into a building made twelve hundred years ago and read it. That is what an art historian does."}, "sourceNums": [64, 78], "outro": "Early Medieval closed. The Late Medieval file opens next."};

window.DECKS[2].span="circa 1400 C.E. – 1600 C.E.";

var RE01={id:"RE-01",kind:"Gilt bronze relief",title:"A Contest That Opened a New Age",object:"Sacrifice of Isaac",playable:true,
 crumb:"Renaissance Period, circa 1400 C.E. – 1600 C.E.",
 work:"Sacrifice of Isaac (competition panel)",date:"1401 C.E.",location:"Bargello Museum, Florence",artist:"Lorenzo Ghiberti",
 headline:"Look closely at the panel",
 alt:"A small gilt bronze panel in the shape of a quatrefoil, a four-lobed Gothic frame. In the upper right, a bearded man raises a knife above a kneeling nude boy, while a winged angel reaches in from the upper right to stop him. A ram stands in rocks between them. Below, two servants wait with a donkey at a stream.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Ghiberti-Isaac-1401.jpg",
 imageNote:"Abraham raises a knife over his son Isaac, as an angel swoops in to stop him. A gilt bronze competition panel for the Florence Baptistery’s second set of doors. The four-lobed frame was a Gothic form already in use on the Baptistery’s earlier doors; the figures inside pointed to a new age.",
 detail:{image:"public/images/artworks/Ghiberti-North-Doors.jpg",alt:"A tall photograph of one valve of a pair of ornate bronze doors on a building in Florence. The door is divided into a vertical grid of panels. Each panel holds a four-lobed quatrefoil frame, and inside each quatrefoil is a scene from the Bible carved in low bronze relief: figures standing, kneeling and gathered in groups. Carved foliage, flowers, fruit and small human heads decorate the strips of metal between the panels.",caption:"Detail: the finished North Doors of the Florence Baptistery, the commission Ghiberti won after the 1401 contest. He spent more than twenty years casting these doors, with twenty-eight scenes from the Life of Christ, each framed in its own quatrefoil.",credit:{word:"Detail photo",url:"",author:"Deror avi",license:"CC BY-SA 3.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/3.0/",changes:"Downloaded at original size."}},
 detail2:{image:"public/images/artworks/Ghiberti-Isaac-1401-Detail.jpg",alt:"Very close surface view of a section of the bronze panel. Every curl of hair, fold of cloth and muscle is modeled in gleaming gilt metal. Small nicks and warm reflections show the real surface of the fire-gilded bronze.",caption:"Detail: a very close view of the gilt-bronze surface, showing the fineness of Ghiberti's modeling",credit:{word:"Detail photo",url:"https://commons.wikimedia.org/wiki/File:Ghiberti\u0027s_Competition_Panel_Close_Up.jpg",author:"Lorenzo Ghiberti (photograph by Eric Parker)",license:"CC BY 2.0",licenseUrl:"https://creativecommons.org/licenses/by/2.0/",changes:"Close view of the surface."}},
 size:"Height: 45 cm / 17.7 in. Width: 38 cm / 15 in. About the size of a laptop screen.",
 intro:"In 1401, Florence held a contest to choose a sculptor for the next bronze doors of its ancient Baptistery. Seven young artists cast small panels showing Abraham ready to sacrifice his son Isaac. The judges chose the panel by Lorenzo Ghiberti, just twenty years old. His winning design used the pointed, four-lobed frame of Gothic art, but inside it he carved bodies in the calm, muscular style of ancient Rome — a first work of a new age.",
 context:[{term:"Renaissance",pron:"REN-uh-sahns",def:"A French word meaning ‘rebirth.’ A long period of new art, learning and science in Italy and northern Europe, from about 1400 to 1600, when artists and thinkers looked back to the ancient Greeks and Romans and worked to match or surpass them."},{term:"Quatrefoil",pron:"KWAT-ruh-foyl",def:"A frame or ornament in the shape of four joined lobes, like a four-leaf clover. A favorite shape of the Gothic Middle Ages, still in use in the early Renaissance."},{term:"Classical revival",pron:"",def:"The Renaissance return to the art and ideas of ancient Greece and Rome. Artists studied ancient statues, buildings and writings and tried to match their calm, muscular figures and balanced forms."}],
 clues:[{id:"frame",label:"Four-lobed Gothic frame",def:"The outer shape of the panel is a quatrefoil, four joined curves that come to four gentle points. The same shape already framed the scenes on the Baptistery’s earlier doors."},{id:"drama",label:"Abraham and the angel",def:"Abraham raises his knife above Isaac, who kneels on an altar. The angel reaches in from the upper right to stop him, and a ram waits in the rocks to be sacrificed in Isaac’s place."},{id:"figures",label:"Figures in the Classical style",def:"Ghiberti's Isaac kneels in the pose of an ancient Greek athlete, nude and muscular, with weight shifted onto one leg. His body revives the sculpture of ancient Rome inside a medieval Gothic frame."}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.",{head:"Choose two.",body:"Write at least one sentence about the feature. Try to use a Word to Know."}],
 closing:"Why might a young sculptor keep the old Gothic frame but fill it with figures in the style of ancient Rome?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. A four-lobed Gothic frame, the drama of Abraham and the angel, and figures in the Classical style are features a detective can carry to the next case.",
 origin:{points:[{"label": "Florence", "sub": "Baptistery doors contest", "lat": 43.7731, "lon": 11.2549}],map:"public/maps/RE-01.svg",text:"Ghiberti made this panel in Florence for the 1401 contest to design new bronze doors for the city’s Baptistery. It is now in the Bargello Museum."},
 sourceNums:[],
 credit:{word:"Photo",url:"",author:"Lorenzo Ghiberti",license:"public domain",licenseUrl:"https://creativecommons.org/publicdomain/mark/1.0/"}};
RE01.zones={
 frame:[{x0:0,y0:0,x1:99,y1:15},{x0:85,y0:15,x1:99,y1:85},{x0:0,y0:15,x1:15,y1:85},{x0:0,y0:85,x1:99,y1:99}],
 drama:[{x0:30,y0:15,x1:95,y1:60}],
 figures:[{x0:35,y0:30,x1:85,y1:62}]
};

var RE02={id:"RE-02",kind:"Marble statue",title:"A Knight Who Stands Like a Real Person",object:"Saint George",playable:true,
 crumb:"Renaissance Period, circa 1400 C.E. – 1600 C.E.",
 work:"Saint George",date:"about 1415–17 C.E.",location:"Bargello National Museum, Florence (made for the Orsanmichele church)",artist:"Donatello",
 headline:"Look closely at the statue",
 alt:"A marble statue of a young knight standing in a niche between two decorated columns. He wears armor under a cloak that falls in soft folds across his shoulders, and he rests one hand on a tall shield in front of him. His feet are apart, one knee slightly bent, and his curly-haired head is turned a little to one side.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Donatello-St-George.jpg",
 imageNote:"A young knight in armor stands alert, resting a hand on his tall shield. A marble knight, about 6 feet 10 inches (209 cm) tall, made for an outdoor Florence church. This is the original.",
 detail:{image:"public/images/artworks/Donatello-St-George-Detail.jpg",alt:"A close view of the knight's head and shoulders. Curls of hair are carved separately on top of the head, the brow is furrowed, and the deep-set eyes look off to one side.",caption:"Detail: curls, a furrowed brow and deep-set eyes carved in marble",credit:{word:"Detail photo",url:"https://commons.wikimedia.org/wiki/File:Donatello,_St._George_(cropped).jpg",author:"unknown (cropped reproduction)",license:"public domain",licenseUrl:"https://creativecommons.org/publicdomain/mark/1.0/",changes:"Cropped from the main image."}},
 size:"",
 intro:"This marble knight was carved in Florence between 1415 and 1417 by the sculptor Donatello. It stood in one of fourteen outdoor hollows on the walls of the Orsanmichele church, each holding a statue of a saint paid for by one of the city's guilds. Saint George stands with his weight shifted onto one leg, so that his body curves slightly, and his head turns as if hearing a sound. The original is now kept at the Bargello Museum in Florence.",
 context:[{term:"Guild",pron:"",def:"A trade or craft association. Fourteen Florence guilds commissioned statues of their patron saints for the outside walls of Orsanmichele."},{term:"Contrapposto",pron:"kon-truh-POH-stoh",def:"A pose in which a figure stands with its weight resting on one leg, so the hips and shoulders tilt in opposite directions and the body curves slightly. The pose was recovered from ancient Greek and Roman sculpture."},{term:"Niche",pron:"NEESH",def:"A hollow, arched space set into a wall or building, designed to hold a statue."}],
 clues:[{id:"contrapposto",label:"Contrapposto stance",def:"Weight shifted onto one leg, with the body bent slightly and the head turned"},{id:"drapery",label:"Soft drapery",def:"The cloak falling in soft folds across the shoulders"},{id:"face",label:"Watchful face",def:"Carved curls, a furrowed brow and eyes looking off to one side"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.",{head:"Choose two.",body:"Write at least one sentence about the feature. Try to use a Word to Know."}],
 closing:"Why might a sculptor want a stone knight to look relaxed and alert, as if he could move, and not stiff and still?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. A contrapposto stance, soft drapery and a watchful face are features a detective can carry to the next case.",
 origin:{points:[{"label": "Florence", "sub": "Orsanmichele church", "lat": 43.7707, "lon": 11.2549}],map:"public/maps/RE-02.svg",text:"Donatello carved Saint George in Florence for an outdoor niche of the Orsanmichele church. It is now in the Bargello Museum, in the same city."},
 sourceNums:[],
 credit:{word:"Photo",url:"https://commons.wikimedia.org/wiki/File:St._Georg,_Donatello,_1416-17,_Bargello_Florenz-03.jpg",author:"Rufus46",license:"CC BY-SA 3.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/3.0/"}};
RE02.zones={
 contrapposto:[{x0:26,y0:56,x1:70,y1:99.5}],
 drapery:[{x0:32,y0:20,x1:68,y1:50}],
 face:[{x0:34,y0:7,x1:56,y1:22}]
};

var RE03={id:"RE-03",kind:"Architecture",wide:true,title:"Arches in a Calm, Even Row",object:"Ospedale degli Innocenti",playable:true,
 crumb:"Renaissance Period, circa 1400 C.E. – 1600 C.E.",
 work:"Ospedale degli Innocenti (Hospital of the Innocents)",date:"begun 1419 C.E.",location:"Florence",artist:"Filippo Brunelleschi",
 headline:"Look closely at the building",
 alt:"A long, pale building front in Florence. A row of round arches on slender gray columns runs along the ground floor, with a round blue-and-white plaque between each pair of arches. Above it, evenly spaced windows with small triangular tops line the upper wall under a tiled roof.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Innocenti-Arcade.jpg",
 imageNote:"A long row of arches on slender columns runs across the front of this Florence hospital. The blue-and-white plaques between the arches were added by a later artist.",
 detail:{image:"public/images/artworks/Innocenti-Arches-Detail.jpg",alt:"Close view of two round arches meeting at a column with a carved leafy top. Gray stone outlines each arch against the white wall, and a blue-and-white round plaque with a baby in swaddling cloth sits above each arch.",caption:"Detail: a close view of two arches of the arcade, where gray stone outlines each arch, column and round plaque against the white wall",credit:{word:"Detail photo",url:"https://commons.wikimedia.org/wiki/File:Ospedale_degli_Innocenti,_Particolare.jpg",author:"Giacomo Augusto",license:"CC BY-SA 3.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/3.0/",changes:"Cropped from the main image."}},
 detail2:{image:"public/images/artworks/Innocenti-Cloister.jpg",alt:"A courtyard inside the same building, with pale walls. Round arches on slender gray columns run around all four sides. A large, twisting brown sculpture and two mirrored spheres stand on the paving.",caption:"Detail: the same arcade design continues around an inner courtyard of the hospital (the large sculpture is a 2019 artwork by Tony Cragg, not part of the building)",credit:{word:"Detail photo",url:"https://commons.wikimedia.org/wiki/File:Spedale_degli_innocenti,_chiostro_degli_uomini_01_con_scultura_di_tony_cragg,_stack,_2019-157.jpg",author:"Sailko (edited by MenkinAlRire)",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/",changes:"Resized from the Commons file."}},
 intro:"In 1419 the Silk Guild of Florence commissioned the architect Filippo Brunelleschi to design this building, a hospital that would take in abandoned children. The massive, towering arches of earlier Medieval cathedrals were intended to lift the eye to heaven. Here the arches are smaller and the columns slender, sized to the people who walk beneath them. Brunelleschi planned every part of the front to fit together in a calm, repeating rhythm, so the eye moves evenly across the whole building.",
 context:[{term:"Arcade",pron:"",def:"A row of arches carried on columns or piers, often running along the front or side of a building."},{term:"Classical",pron:"",def:"Of or from ancient Greek or Roman art and culture, or imitating their forms."},{term:"Proportion",pron:"",def:"The careful relationship between the sizes of the parts of a building or work of art, so that each part fits with every other."}],
 clues:[{id:"arcade",label:"Arcade of round arches",def:"Half-circle arches side by side along the ground floor, each one the same size as the next"},{id:"columns",label:"Slender columns",def:"Thin columns with carved tops holding up the arches"},{id:"proportion",label:"The spacing across the front",def:"How do the windows, plaques and arches line up with one another across the building?"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.",{head:"Choose two.",body:"Write at least one sentence about the feature. Try to use a Word to Know."}],
 closing:"Why might a builder want a place for abandoned children to feel calm and orderly, and not grand and towering?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. An arcade, slender columns and measured proportion are features a detective can carry to the next case.",
 origin:{points:[{"label": "Florence", "sub": "Piazza Santissima Annunziata", "lat": 43.7765, "lon": 11.2607}],map:"public/maps/RE-03.svg",text:"Brunelleschi’s hospital was begun in 1419 in Florence, where it still stands."},
 sourceNums:[],
 credit:{word:"Photo",url:"https://commons.wikimedia.org/wiki/File:Ospedale_degli_Innocenti_Florenz.jpg",author:"Ricardalovesmonuments",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/",changes:"Cropped."}};
RE03.zones={
 arcade:[{x0:9,y0:57,x1:99.5,y1:78}],
 columns:[{x0:9,y0:73,x1:99.5,y1:99.5}],
 proportion:[{x0:1,y0:29,x1:99.5,y1:47},{x0:9,y0:56,x1:99.5,y1:65}]
};

var RE04={id:"RE-04",kind:"Oil painting",title:"A Room Full of Tiny Things",object:"The Arnolfini Portrait",playable:true,
 crumb:"Renaissance Period, circa 1400 C.E. – 1600 C.E.",
 work:"The Arnolfini Portrait",date:"1434 C.E.",location:"National Gallery, London",artist:"Jan van Eyck",
 headline:"Look closely at the painting",
 alt:"A man in a dark hat and a fur-trimmed cloak and a woman in a long green gown stand side by side in a bedroom, holding hands. A brass chandelier with one lit candle hangs above them, and a round mirror hangs on the back wall. A small shaggy dog stands at their feet, a pair of wooden shoes lies at the left, and daylight comes in through a window on the left.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Arnolfini-Portrait.jpg",
 imageNote:"A richly dressed man and woman stand hand in hand in a bedroom. The painter signed his name on the back wall, just above the round mirror.",
 detail:{image:"public/images/artworks/Arnolfini-Mirror-Detail.jpg",alt:"A round mirror in a dark frame with ten tiny scenes set around its edge. In the curved glass the whole room is reflected again, very small, with two figures standing in the doorway. The painter's flowing signature runs above it, and a string of beads hangs at the left.",caption:"Detail: the whole room painted again, tiny, in a curved mirror, with ten small scenes set around its frame",credit:{word:"Detail photo",url:"https://commons.wikimedia.org/wiki/File:Jan_van_Eyck_-_Portrait_of_Giovanni_Arnolfini_and_his_Wife_(detail)_-_WGA7695.jpg",author:"Jan van Eyck (Web Gallery of Art)",license:"public domain",licenseUrl:"https://creativecommons.org/publicdomain/mark/1.0/",changes:"Cropped from the main image."}},
 size:"",
 intro:"Jan van Eyck painted this portrait of Giovanni Arnolfini, a merchant from the Italian city of Lucca, and his wife in the Flemish city of Bruges in 1434. Van Eyck worked in slow-drying paints that let him build up tiny details one thin layer at a time: the texture of fur, the gleam of the brass chandelier, the painted frame of the mirror on the back wall. The painting is one of the earliest great works of the Northern Renaissance.",
 context:[{term:"Oil paint",pron:"",def:"Paint made from powdered pigments mixed with slow-drying oil, usually linseed. The oil lets painters blend soft colors and build up tiny details one thin layer at a time."},{term:"Symbol",pron:"",def:"An object in art that stands for an idea. A dog can stand for loyalty, a single lit candle for the presence of God, a pair of shoes set aside for holy ground."},{term:"Panel painting",pron:"",def:"A painting made on a wooden board, often oak or poplar, prepared with a smooth white ground before the painter begins."}],
 clues:[{id:"symbols",label:"Symbolic objects",def:"The small dog, the single lit candle in the brass chandelier and the pair of shoes set aside, each one standing for an idea"},{id:"textures",label:"Oil-paint textures",def:"Fur trim, green wool and folds of cloth painted in thin layers so you can almost feel them"},{id:"light",label:"Soft window light",def:"Daylight from the window falling gently across the back of the room"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.",{head:"Choose two.",body:"Write at least one sentence about the feature. Try to use a Word to Know."}],
 closing:"Why might a painter spend so much care on a chandelier, a pair of shoes and a small dog?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. Symbolic objects, oil-paint textures and soft window light are features a detective can carry to the next case.",
 origin:{points:[{"label": "Bruges", "sub": "Flanders, today Belgium", "lat": 51.2093, "lon": 3.2247}],map:"public/maps/RE-04.svg",text:"Jan van Eyck painted this portrait in Bruges, a trading city in Flanders, in 1434. It is now in London."},
 sourceNums:[],
 credit:{word:"Photo",url:"https://commons.wikimedia.org/wiki/File:Van_Eyck_-_Arnolfini_Portrait.jpg",author:"Jan van Eyck (National Gallery Photographic Department)",license:"public domain",licenseUrl:"https://creativecommons.org/publicdomain/mark/1.0/"}};
RE04.zones={
 symbols:[{x0:36,y0:1,x1:65,y1:19},{x0:42,y0:24,x1:58,y1:36},{x0:0,y0:85,x1:15,y1:98},{x0:7,y0:51,x1:13,y1:56}],
 textures:[{x0:54,y0:30,x1:99,y1:98},{x0:7,y0:25,x1:50,y1:78}],
 light:[{x0:3,y0:0,x1:13,y1:48}]
};

var RE05={id:"RE-05",kind:"Marble sculpture",title:"Two Figures That Make One Triangle",object:"Pietà",playable:true,
 crumb:"Renaissance Period, circa 1400 C.E. – 1600 C.E.",
 work:"Pietà",date:"1498–99 C.E.",location:"St. Peter’s Basilica, Rome",artist:"Michelangelo",
 headline:"Look closely at the sculpture",
 alt:"A white marble sculpture of a seated woman in a hooded veil holding a man’s lifeless body across her lap. Her head is bowed over him. Her wide robe spreads out around her knees and falls in deep folds to the base. The group stands on a stone base in front of panels of orange-brown and green marble.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Michelangelo-Pieta.jpg",
 imageNote:"Mary holds the dead body of her son, Jesus, across her lap. A sculpture of two figures carved in white stone, kept in St. Peter's Basilica in Rome. Michelangelo signed his name across the sash on Mary's chest — the only work he ever signed.",
 detail:{image:"public/images/artworks/Pieta-Body-Detail.jpg",alt:"Close view of the lower half of the sculpture. The polished marble of the man's body rests across the woman's lap. Her hand supports his side. Her robe falls in many deep, heavy folds across her lap and down to the stone base.",caption:"Detail: the polished marble of Christ's body and the deep folds of Mary's robe, cropped from the main image",credit:{word:"Detail photo",url:"https://commons.wikimedia.org/wiki/File:Michelangelo_Pieta_ret_w.jpg",author:"Stanislav Traykov (retouched version)",license:"CC BY-SA 3.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/3.0/",changes:"Cropped from the main image."}},
 size:"",
 intro:"Michelangelo carved this sculpture in Rome between 1498 and 1499, when he was twenty-three years old. He chose a single block of white stone from the quarries at Carrara and polished it to a finish so smooth that the folds of cloth almost look soft. Mary holds the body of her son, Jesus, across her lap after the crucifixion. Her figure is carved larger than his, so the two of them settle together in a single calm triangle.",
 context:[{term:"Piet\u00e0",pron:"pee-ay-TAH",def:"A type of religious art showing Mary holding the body of her son, Jesus, after the crucifixion. The word is Italian for 'pity.'"},{term:"Marble",pron:"",def:"A hard, smooth white or pale stone that can be carved and polished to a fine finish. Michelangelo worked in white marble from Carrara, in northern Italy."},{term:"Composition",pron:"",def:"The way the parts of a work of art are arranged."}],
 clues:[{id:"composition",label:"The outline of the group",def:"If you trace around Mary and her son together, what shape do they make?"},{id:"polish",label:"Polished marble",def:"Faces and skin worked to a glass-smooth finish, with no chisel marks left on the surface"},{id:"drapery",label:"Deep drapery",def:"The robe falling in thick, heavy folds across Mary's lap and down to the base"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.",{head:"Choose two.",body:"Write at least one sentence about the feature. Try to use a Word to Know."}],
 closing:"Review Giotto’s Lamentation, where mourners gather around Christ. Why might Michelangelo fit the two figures inside one calm triangle rather than spread them out around the body?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. A triangle composition, polished marble and deep drapery are features a detective can carry to the next case.",
 closingRefs:[{link:"Giotto’s Lamentation",id:"LM-13"}],
 origin:{points:[{"label": "Rome", "sub": "Old Saint Peter’s Basilica", "lat": 41.9022, "lon": 12.4539}],map:"public/maps/RE-05.svg",text:"Michelangelo carved the Pietà in Rome for a chapel at Old Saint Peter’s Basilica. It is now in the new Saint Peter’s on the same site."},
 sourceNums:[],
 credit:{word:"Photo",url:"https://commons.wikimedia.org/wiki/File:Michelangelo_Pieta_ret_w.jpg",author:"Stanislav Traykov (retouched version)",license:"CC BY-SA 3.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/3.0/"}};
RE05.zones={
 composition:[{x0:10,y0:13,x1:90,y1:85}],
 polish:[{x0:28,y0:33,x1:84,y1:68},{x0:48,y0:18,x1:60,y1:31}],
 drapery:[{x0:22,y0:60,x1:70,y1:84}]
};

var RE06={id:"RE-06",kind:"Panel painting",title:"A Garden Where the Lines Dance",object:"Primavera",playable:true,
 crumb:"Renaissance Period, circa 1400 C.E. – 1600 C.E.",
 work:"La Primavera (Spring)",date:"about 1477–82 C.E.",location:"Uffizi Gallery, Florence",artist:"Sandro Botticelli",
 headline:"Look closely at the painting",
 alt:"A wide painting of nine figures in an orange grove, with flowers scattered across the grass. At the left, a young man in a red cloak reaches up toward the branches. Three women in thin white dresses dance in a circle beside him. In the center, a woman in a red cloak stands under an arch of leaves, and a winged child with a bow hovers above her. At the right, a woman in a flowered dress walks forward, while a pale blue-gray figure reaches out from the trees to grasp a fleeing woman.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Primavera.jpg",
 imageNote:"Figures from ancient myths stand and dance in a flowering orange grove, celebrating spring. A very large panel painting, about ten feet wide and nearly seven feet tall. It was made for a young Medici cousin to hang in his Florence townhouse.",
 detail:{image:"public/images/artworks/Primavera-Venus-Detail.jpg",alt:"Close view of a woman in the center of the painting. Her head tilts gently to one side, and a thin veil lies over her long, wavy hair. She wears a see-through white dress with gold trim and a red cloak, and she raises one hand.",caption:"Detail: Venus at the center, a thin veil over her hair and fine curling lines along every strand, cropped from the main image",credit:{word:"Detail photo",url:"https://commons.wikimedia.org/wiki/File:Sandro_Botticelli_-_La_Primavera_-_Google_Art_Project_-_Venus.jpg",author:"Sandro Botticelli (photograph by Google Art Project)",license:"public domain",licenseUrl:"https://creativecommons.org/publicdomain/mark/1.0/",changes:"Cropped from the main image."}},
 detail2:{image:"public/images/artworks/Primavera-Flora-Detail.jpg",alt:"Close view of two figures on the right side of the painting. One woman wears a dress covered with small painted flowers and holds a fold of the cloth full of roses. Beside her, a second woman in a thin, see-through gown turns, while a blue-gray figure reaches toward her from the trees.",caption:"Detail: on the right, Flora in her flowered dress beside Chloris, who turns as Zephyrus reaches from the trees, cropped from the main image",credit:{word:"Detail photo",url:"https://commons.wikimedia.org/wiki/File:Sandro_Botticelli_-_La_Primavera_-_Google_Art_Project_(cropped)_(Chloris%2BZephyrus%3DFlora).jpg",author:"Sandro Botticelli (photograph by Google Art Project)",license:"public domain",licenseUrl:"https://creativecommons.org/publicdomain/mark/1.0/",changes:"Cropped from the main image."}},
 size:"",
 intro:"Sandro Botticelli painted Primavera in Florence around 1480 for a young cousin of Lorenzo de' Medici, the city's ruler. In an orange grove near the sea, nine figures from the old Greek and Roman stories stand side by side across the panel. Venus, the goddess of love, stands at the center under an arch of leaves; her son Cupid aims an arrow above her. Each figure is outlined in long, curving lines so clear the eye can follow one across the whole painting.",
 context:[{term:"Mythology",pron:"",def:"Old stories of gods and goddesses from the Greek and Roman worlds. Renaissance painters often returned to these stories after a thousand years of mostly Christian subjects."},{term:"Tempera",pron:"",def:"A paint made by mixing powdered pigments with egg yolk. It dries quickly and gives bright, clear colors. Botticelli painted Primavera in tempera on a large panel."},{term:"Allegory",pron:"",def:"A painting where each figure or object stands for an idea. In Primavera, Venus stands for love, Flora for spring, and the dancing Graces for the beauties of a well-ordered life."}],
 clues:[{id:"outlines",label:"Flowing lines",def:"Long, curving outlines on arms, hair and thin cloth that lead the eye across the whole painting"},{id:"garden",label:"Flowering grove",def:"Hundreds of flowers across the grass, roses spilling from a dress, and oranges hanging in the trees"},{id:"row",label:"Row of mythic figures",def:"Nine figures from the old Greek and Roman stories, standing and dancing side by side across the front of the panel"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.",{head:"Choose two.",body:"Write at least one sentence about the feature. Try to use a Word to Know."}],
 closing:"Why might a painter arrange figures in a row across a garden, drawing each one in long, flowing lines, rather than crowd them close together?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. Flowing lines, a flowering grove and a row of mythic figures are features a detective can carry to the next case.",
 origin:{points:[{"label": "Florence", "sub": "a Medici family house", "lat": 43.771, "lon": 11.255}],map:"public/maps/RE-06.svg",text:"Botticelli painted Primavera in Florence for a young cousin of Lorenzo de’ Medici. It is now in the Uffizi, in the same city."},
 sourceNums:[],
 credit:{word:"Photo",url:"https://commons.wikimedia.org/wiki/File:Sandro_Botticelli_-_La_Primavera_-_Google_Art_Project.jpg",author:"Sandro Botticelli (photograph by Google Art Project)",license:"public domain",licenseUrl:"https://creativecommons.org/publicdomain/mark/1.0/"}};
RE06.zones={
 outlines:[{x0:16,y0:24,x1:46,y1:90},{x0:70,y0:22,x1:97,y1:92}],
 garden:[{x0:3,y0:80,x1:99,y1:99},{x0:59,y0:30,x1:76,y1:78}],
 row:[{x0:4,y0:18,x1:98,y1:92}]
};

var RE07={id:"RE-07",kind:"Architecture",title:"A Building Worked Out Like a Puzzle",object:"Tempietto",playable:true,
 crumb:"Renaissance Period, circa 1400 C.E. – 1600 C.E.",
 work:"Tempietto (San Pietro in Montorio)",date:"begun 1502 C.E.",location:"San Pietro in Montorio, Rome",artist:"Donato Bramante",
 headline:"Look closely at the building",
 alt:"A small round stone chapel standing in a courtyard. A ring of tall, plain gray columns surrounds the round walls and holds up a curved balcony with a stone railing. Above the balcony, a round upper wall with shell-shaped hollows supports a dome covered in ribbed metal, with a small knob at the very top. Wide, curved steps circle the base.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Tempietto.jpg",
 imageNote:"A small round chapel built on the spot where tradition says Saint Peter was crucified. Commissioned by the Spanish royal family, it stands in the courtyard of San Pietro in Montorio.",
 detail:{image:"public/images/artworks/Tempietto-Columns-Detail.jpg",alt:"Close view of the lower half of the chapel. A ring of plain gray stone columns with simple square caps surrounds the round inner wall. Above the columns, a carved horizontal band shows small panels with religious symbols. A stone-balustered balcony sits above the band. Niches and a doorway are visible between the columns.",caption:"Detail: the ring of Doric columns, with plain shafts and simple square caps, carrying the carved stone band and the balcony above, cropped from the main image",credit:{word:"Detail photo",url:"https://commons.wikimedia.org/wiki/File:Tempietto_del_Bramante_Vorderseite.jpg",author:"Peter1936F",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/",changes:"Cropped from the main image."}},
 detail2:{image:"public/images/artworks/Tempietto-Plan.png",alt:"A black-and-white floor plan seen from above. Three circles nest around a round center. A ring of sixteen small dark circles, the columns, sits between the outer circles and the inner walls. A scale bar at the bottom runs from 0 to 10 meters.",caption:"Detail: a floor plan of the chapel, seen from above, shows a ring of sixteen columns around a round inner room (the scale bar is 10 m)",credit:{word:"Floor plan",url:"https://commons.wikimedia.org/wiki/File:Grundriss_vom_Tempietto_di_Bramante.svg",author:"JTSH26",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/",changes:"Floor plan from Wikimedia Commons."}},
 size:"",
 intro:"Donato Bramante began this small stone chapel in Rome in 1502, on the spot where tradition says Saint Peter was crucified. The design is a round temple in the ancient Roman style, with every proportion worked out by Bramante himself. Sixteen slender columns ring the base, carrying a carved stone band, a ringed balcony and a smooth dome. The whole stands on three circular steps, each narrower than the one below, so the eye climbs ring by ring from the courtyard to the sky.",
 context:[{term:"Doric order",pron:"",def:"The simplest of the three ancient Greek column styles. A Doric column has no base, a plain round shaft, and a simple square cap at the top. The horizontal band above a row of Doric columns is divided into small panels."},{term:"Centrally planned",pron:"",def:"A building designed around a single center point, so the plan looks the same from every side. The Tempietto is a circle; a square or an equal-armed cross can also be centrally planned."},{term:"High Renaissance",pron:"",def:"The brief, balanced peak of Renaissance art and architecture, from about 1495 to 1520, when painters, sculptors and architects worked with perfect proportion, calm order and clear classical forms."}],
 clues:[{id:"layers",label:"The levels of the building",def:"How does each level, from the steps to the top of the dome, compare in width?"},{id:"curves",label:"Ringed form",def:"The same round shape returns at larger and smaller sizes, from the circular steps to the crown of the dome"},{id:"doric",label:"Ring of Doric columns",def:"A ring of sixteen plain columns with simple square capitals, carrying the carved stone band and the balcony above"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.",{head:"Choose two.",body:"Write at least one sentence about the feature. Try to use a Word to Know."}],
 closing:"Why might a builder work out every part to answer to the others, so that nothing could be added or removed, rather than let the building grow piece by piece?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. Narrowing tiers, a ringed form and a ring of Doric columns are features a detective can carry to the next case.",
 origin:{points:[{"label": "Rome", "sub": "San Pietro in Montorio", "lat": 41.8885, "lon": 12.4662}],map:"public/maps/RE-07.svg",text:"Bramante began the Tempietto in 1502 in a courtyard on the Janiculum Hill in Rome, where it still stands."},
 sourceNums:[],
 credit:{word:"Photo",url:"https://commons.wikimedia.org/wiki/File:Tempietto_del_Bramante_Vorderseite.jpg",author:"Peter1936F",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/"}};
RE07.zones={
 layers:[{x0:12,y0:1,x1:88,y1:99}],
 curves:[{x0:30,y0:33,x1:73,y1:41},{x0:24,y0:15,x1:76,y1:31},{x0:1,y0:88,x1:98,y1:99}],
 doric:[{x0:14,y0:57,x1:86,y1:86}]
};

var RE08={id:"RE-08",kind:"Fresco wall painting",title:"A Wall That Opens Into a Chapel",object:"The Holy Trinity",playable:true,
 crumb:"Renaissance Period, circa 1400 C.E. – 1600 C.E.",
 work:"The Holy Trinity",date:"about 1426–28 C.E.",location:"Santa Maria Novella, Florence",artist:"Masaccio",
 headline:"Look closely at the painting",
 alt:"A tall wall painting in a pink-and-white painted frame. Two fluted columns and a round arch frame a deep, arched chapel whose ceiling is covered in rows of square boxes. Inside the chapel, a bearded man in red and blue stands behind a crucified figure. Two standing figures in purple and red robes stand beside the cross. Two kneeling figures in red and blue robes kneel outside the arch. Below, on a stone ledge, a skeleton lies on a tomb.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Trinity.jpg",
 imageNote:"Mary and John stand beside Christ on the cross, with God the Father behind him. A very large wall painting in Santa Maria Novella, a Dominican church in Florence. The wall is flat, but Masaccio made it look like a deep side chapel carved into it.",
 detail:{image:"public/images/artworks/Trinity-Ceiling.jpg",alt:"Close view of the top of the painting. A pink round arch frames a curved ceiling covered in rows of small boxes. The boxes are larger at the front and smaller and closer together toward the back, where a figure in red and blue stands.",caption:"Detail: the coffered ceiling, where the painted boxes shrink and crowd together toward the back of the chapel",credit:{word:"Detail image",url:"https://commons.wikimedia.org/wiki/File:Masaccio,_trinit%C3%A0,_dettaglio_2.jpg",author:"Masaccio (scan of a reproduction in John T. Spike, Masaccio, 2002)",license:"public domain",licenseUrl:"https://creativecommons.org/publicdomain/mark/1.0/",changes:"Close view of the ceiling area of the fresco."}},
 detail2:{image:"public/images/artworks/Trinity-Donors-Detail.jpg",alt:"Close view of the lower half of the painting. On the left, a man in a red cloak and hood kneels with hands clasped. Inside the arch, a woman in dark purple stands beside the cross, and a young man in a rose robe stands on the other side. On the right, a woman in a dark blue veil kneels with hands clasped.",caption:"Detail: the Lenzi donors kneel outside the arch, with Mary and John the Evangelist inside, cropped from the main image",credit:{word:"Detail photo",url:"https://commons.wikimedia.org/wiki/File:Masaccio_-_Trinity_-_Santa_Maria_Novella.jpg",author:"Oursana (as assumed on Commons)",license:"public domain",licenseUrl:"https://creativecommons.org/publicdomain/mark/1.0/",changes:"Cropped from the main image."}},
 size:"",
 intro:"Masaccio finished this large wall painting in Florence around 1427, when he was in his mid-twenties. He painted it directly onto the wet plaster of a church wall, which has stayed flat for six hundred years. Yet when the viewer stands in front of it, a deep chapel seems to open into the wall: columns step back, the ceiling shrinks toward the distance, and five figures stand at clearly different depths. On the ledge below, a painted skeleton reminds the viewer that all flesh must die.",
 context:[{term:"Fresco",pron:"",def:"A painting made directly on fresh, wet plaster. The colors soak into the plaster and dry with the wall, becoming part of the building. A fresco cannot be moved."},{term:"Linear perspective",pron:"",def:"A way of drawing on a flat surface that makes the space look deep and real. Lines that are parallel in the real world are drawn so they meet at a single point in the distance, pulling the eye into the picture."},{term:"Donor portrait",pron:"",def:"A picture of the person (or family) who paid for a religious artwork, placed within the painting as a kneeling witness to the holy scene."}],
 clues:[{id:"coffers",label:"The ceiling of the painted chapel",def:"How do the square ceiling boxes change in size as they go back into the chapel?"},{id:"architecture",label:"Painted architecture",def:"A rose arch, carved capitals and pairs of columns shaded to look like a solid stone chapel built into the wall"},{id:"donors",label:"Kneeling donors",def:"A man in red on the left and a woman in black on the right, kneeling outside the arch as witnesses to the holy scene"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.",{head:"Choose two.",body:"Write at least one sentence about the feature. Try to use a Word to Know."}],
 closing:"Why might a painter want a flat wall to feel like a deep chapel the viewer could step into?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. Shrinking coffers, painted architecture and kneeling donors are features a detective can carry to the next case.",
 origin:{points:[{"label": "Florence", "sub": "Santa Maria Novella", "lat": 43.7745, "lon": 11.2494}],map:"public/maps/RE-08.svg",text:"Masaccio painted this wall in the church of Santa Maria Novella in Florence, where it remains."},
 sourceNums:[],
 credit:{word:"Photo",url:"https://commons.wikimedia.org/wiki/File:Masaccio_-_Trinity_-_Santa_Maria_Novella.jpg",author:"Oursana (as assumed on Commons)",license:"public domain",licenseUrl:"https://creativecommons.org/publicdomain/mark/1.0/"}};
RE08.zones={
 coffers:[{x0:26,y0:17,x1:75,y1:33}],
 architecture:[{x0:18,y0:11,x1:82,y1:30},{x0:8,y0:18,x1:20,y1:62},{x0:79,y0:18,x1:93,y1:62}],
 donors:[{x0:4,y0:52,x1:22,y1:75},{x0:78,y0:52,x1:96,y1:75}]
};

var RE09={id:"RE-09",kind:"Oil painting",title:"A Winter World Seen From Above",object:"Hunters in the Snow",playable:true,
 crumb:"Renaissance Period, circa 1400 C.E. – 1600 C.E.",
 work:"Hunters in the Snow",date:"1565 C.E.",location:"Kunsthistorisches Museum, Vienna",artist:"Pieter Bruegel the Elder",
 headline:"Look closely at the painting",
 alt:"A winter landscape seen from a hilltop. In the lower left, three hunters with spears and a pack of dogs trudge down a snowy slope past tall, bare, dark trees. Beside them, people gather around a fire outside a brick inn. Far below, a wide valley holds frozen ponds with many tiny skaters, a village with a church tower, a mill and a stone bridge. Jagged snowy mountains rise in the distance under a gray-green sky, and black birds fly overhead.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Hunters.jpg",
 imageNote:"Three hunters and their dogs trudge home through the snow above a valley full of villagers. An oil painting on wood panel, about five feet wide. Bruegel painted six such panels showing the months of the year. This one, for December and January, is kept in Vienna.",
 detail:{image:"public/images/artworks/Hunters-Mill.jpg",alt:"Close view of the lower right of the painting. A stone bridge with two arches crosses a frozen pond beside a mill with deep snow on its roofs. A tiny figure carries a bundle of sticks across the bridge. Two women in white caps stand on the ice, joined by a thin line. Dark figures stand on the ice farther back.",caption:"Detail: the mill and frozen pond in the middle distance, where Bruegel paints the figures smaller and softer so the eye can measure how far it has traveled into the picture",credit:{word:"Detail image",url:"https://commons.wikimedia.org/wiki/File:Pieter_Bruegel_the_Elder_-_Hunters_in_the_Snow_(Detail,_Mill).jpg",author:"Pieter Bruegel the Elder (edited by Zorr\u00f3Aszter)",license:"public domain",licenseUrl:"https://creativecommons.org/publicdomain/mark/1.0/",changes:"Close view, cropped from the main image."}},
 detail2:{image:"public/images/artworks/Hunters-Fire.jpg",alt:"Close view of the lower left of the painting. Outside a brick building, three people work around a small fire on the snow: one leans over a round object on a stand, one reaches into the fire with a long tool, and one bends over holding a bundle of straw. A small child in a dark cap stands at the right. Streaky brushstrokes show in the flames and smoke.",caption:"Detail: villagers tending a small fire outside the inn, one of many scenes of everyday life Bruegel places throughout the landscape",credit:{word:"Detail photo",url:"https://commons.wikimedia.org/wiki/File:Hunters_in_the_snow,_1565_-_detail1.jpg",author:"Karmakolle",license:"CC0 1.0",licenseUrl:"https://creativecommons.org/publicdomain/zero/1.0/",changes:"Close view, cropped from the main image."}},
 size:"",
 intro:"Pieter Bruegel the Elder painted this winter scene in Antwerp in 1565, one of six panels showing the months of the year \u2014 this one for December and January. Three hunters trudge home with their dogs across a snow-covered hilltop. Below them a whole village lives through the shortest, coldest days of the year: skaters cross a frozen pond, children slide and play, people stoke a small fire outside an inn. In the distance, jagged, snow-topped mountains fade into a gray-green sky.",
 context:[{term:"Landscape",pron:"",def:"A painting whose main subject is a stretch of natural or lived-in land \u2014 hills, fields, villages, mountains or sea \u2014 rather than a particular person or event. Bruegel's winter scene is one of the first great Northern landscapes in European art."},{term:"Atmospheric perspective",pron:"",def:"A way of showing depth by changing color rather than by drawing converging lines. As the land stretches into the distance, Bruegel paints it in paler blues and grays and softens its edges, as the eye really sees distant air and haze."},{term:"Northern Renaissance",pron:"",def:"The Renaissance as it unfolded in the Low Countries and northern Europe \u2014 Flanders, the Netherlands, Germany \u2014 from the late 1400s into the 1500s. Northern painters favored detailed landscapes, oil paint and scenes of everyday life, often without the classical mythology of the Italian South."}],
 clues:[{id:"slope",label:"Tilted hillside",def:"The ground drops steeply from the hunters' feet into the valley below, a high vantage point that lets the whole winter scene unfold at once"},{id:"atmosphere",label:"The far mountains and sky",def:"How do the colors of the distant mountains differ from those of the trees up close?"},{id:"life",label:"Villagers at every distance",def:"People working and playing throughout the painting \u2014 tending a fire at left, skating on the frozen ponds, crossing the bridge \u2014 shown at every scale from large to tiny"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.",{head:"Choose two.",body:"Write at least one sentence about the feature. Try to use a Word to Know."}],
 closing:"Why might a painter choose a high viewpoint that shows a whole village at work, rather than a close view of only the hunters?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. A tilted hillside, blue distance and villagers at every distance are features a detective can carry to the next case.",
 origin:{points:[{"label": "Antwerp", "sub": "home of Niclaes Jongelinck", "lat": 51.2194, "lon": 4.4025}],map:"public/maps/RE-09.svg",text:"Bruegel painted this panel as one of a set of six for the Antwerp home of the merchant Niclaes Jongelinck. It is now in Vienna."},
 sourceNums:[],
 credit:{word:"Image",url:"https://commons.wikimedia.org/wiki/File:Pieter_Bruegel_the_Elder_-_Hunters_in_the_Snow_-_opt.jpg",author:"Pieter Bruegel the Elder (retouched image)",license:"public domain",licenseUrl:"https://creativecommons.org/publicdomain/mark/1.0/"}};
RE09.zones={
 slope:[{x0:3,y0:45,x1:62,y1:98}],
 atmosphere:[{x0:25,y0:8,x1:98,y1:40}],
 life:[{x0:1,y0:55,x1:20,y1:70},{x0:20,y0:55,x1:60,y1:82},{x0:55,y0:50,x1:98,y1:72},{x0:75,y0:72,x1:99,y1:98}]
};

var RE10={id:"RE-10",kind:"Fresco wall painting",title:"A Grand Hall Full of Thinkers",object:"The School of Athens",playable:true,
 crumb:"Renaissance Period, circa 1400 C.E. – 1600 C.E.",
 work:"The School of Athens",date:"1509–11 C.E.",location:"Vatican Palace, Rome",artist:"Raphael",
 headline:"Look closely at the painting",
 alt:"A huge wall painting under a curved arch in a decorated room. Inside the painting, a series of tall stone arches and vaulted ceilings recedes toward a bright blue sky. Statues stand in recesses at left and right. On a wide flight of steps, dozens of robed figures stand, lean, kneel and recline in groups. Two men in the center, one in red and one in blue, walk side by side. A patterned floor of squares and rectangles runs across the foreground.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/School.jpg",
 imageNote:"Great thinkers of ancient Greece gather in a vast hall to read, write, argue and teach. A very large fresco in the Stanza della Segnatura, Pope Julius II's private library in the Vatican Palace. The painted hall is eighteen feet tall and more than twenty-five feet wide.",
 detail:{image:"public/images/artworks/School-Pythagoras.jpg",alt:"Close view of the lower left of the painting. A bearded man in a pink robe and white cloak kneels beside a stone block, writing in a large book. A curly-haired boy beside him holds a small black tablet marked with a diagram. Around them stand a man in a turban-like cap, a long-haired figure in white, and a bearded man in an orange robe holding a slate.",caption:"Detail: Pythagoras writes at the lower left, surrounded by students; the figure in the white turban behind him is the Arab philosopher Averroes",credit:{word:"Detail image",url:"https://commons.wikimedia.org/wiki/File:Cropped_image_of_Pythagoras_from_Raphael%27s_School_of_Athens.jpg",author:"Raphael (cropped reproduction)",license:"public domain",licenseUrl:"https://creativecommons.org/publicdomain/mark/1.0/",changes:"Cropped from the main image."}},
 detail2:{image:"public/images/artworks/School-Raphael.jpg",alt:"Close view of the far right of the painting. A young man in a black cap looks straight out of the painting, circled in yellow. Beside him, an older man in a gray-white cap looks out toward the viewer's right. In front of them, a figure in a gold and blue cloak stands with his back to us, and a bearded man in a red cap looks to the left.",caption:"Detail: Raphael himself (circled), traditionally identified as the young man in the black cap at the far right of the crowd, looking out at the viewer",credit:{word:"Detail photo",url:"https://commons.wikimedia.org/wiki/File:The_School_of_Athens_by_Raphael_in_the_Apostolic_Palace.jpg",author:"Bradley Weber",license:"CC BY 2.0",licenseUrl:"https://creativecommons.org/licenses/by/2.0/",changes:"Cropped, brightened and circled."}},
 size:"",
 intro:"Raphael painted this wall in Pope Julius II's private library between 1509 and 1511, when he was in his mid-twenties. He gathered more than fifty of the greatest Greek and Roman thinkers into a single imagined hall: Plato and Aristotle at the center, Pythagoras writing at lower left, Euclid bent over a diagram at lower right. The painter himself stands with them at the far right, looking out. Every line of the grand classical building meets at a single spot between the two central philosophers.",
 context:[{term:"Humanism",pron:"",def:"The intellectual movement at the heart of the Renaissance, which placed human reason, dignity and the study of ancient Greek and Roman writers at the center of learning."},{term:"Idealization",pron:"",def:"Showing figures or buildings not as any one real person or place looked, but as they ideally should: calm, dignified and perfectly balanced. A guiding aim of Renaissance art."},{term:"Vanishing point",pron:"",def:"The single spot in a picture where all the lines that are parallel in the real world \u2014 floor edges, tops of walls, rows of arches \u2014 are drawn to meet."}],
 clues:[{id:"structure",label:"Receding classical hall",def:"Barrel vaults, round arches and coffered ceilings that recede toward the far wall, modeled on the great buildings of ancient Rome"},{id:"philosophers",label:"Groups of philosophers",def:"Clusters of thinkers scattered across the steps and the foreground, each busy with a different idea \u2014 reading, writing, arguing or lecturing"},{id:"vp",label:"A single vanishing point",def:"The spot between Plato and Aristotle where the floor lines, arches and ceiling bands all meet, pulling the whole scene together"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.",{head:"Choose two.",body:"Write at least one sentence about the feature. Try to use a Word to Know."}],
 closing:"Why might a painter gather so many different thinkers into one grand hall, rather than paint each one alone?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. A receding classical hall, groups of philosophers and a single vanishing point are features a detective can carry to the next case.",
 origin:{points:[{"label": "Rome", "sub": "Vatican Palace", "lat": 41.9038, "lon": 12.4561}],map:"public/maps/RE-10.svg",text:"Raphael painted this wall in Pope Julius II’s library in the Vatican Palace, in Rome, where it remains."},
 sourceNums:[],
 credit:{word:"Photo",url:"https://commons.wikimedia.org/wiki/File:The_School_of_Athens_by_Raphael_in_the_Apostolic_Palace.jpg",author:"Bradley Weber",license:"CC BY 2.0",licenseUrl:"https://creativecommons.org/licenses/by/2.0/"}};
RE10.zones={
 structure:[{x0:0,y0:5,x1:99,y1:38}],
 philosophers:[{x0:2,y0:69,x1:19,y1:95},{x0:35,y0:47,x1:55,y1:70},{x0:40,y0:65,x1:62,y1:85},{x0:62,y0:64,x1:83,y1:95},{x0:80,y0:55,x1:99,y1:85}],
 vp:[{x0:44,y0:30,x1:58,y1:48}]
};

var RE11={id:"RE-11",kind:"Oil painting",title:"A Smile With No Hard Edges",object:"Mona Lisa",playable:true,
 crumb:"Renaissance Period, circa 1400 C.E. – 1600 C.E.",
 work:"Mona Lisa",date:"about 1503–19 C.E.",location:"Louvre, Paris",artist:"Leonardo da Vinci",
 headline:"Look closely at the painting",
 alt:"A half-length portrait of a woman with long dark hair under a thin veil, seated and turned slightly to her right, with a faint smile. Her face and chest glow in warm tones against a dark dress. Her folded hands rest on the arm of a chair at the bottom. Behind her, a winding landscape of rocky hills, a path and water fades into a blue-green haze beneath a pale sky.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/MonaLisa.jpg",
 imageNote:"A young woman sits with her hands folded and a faint smile, before a winding landscape. A small portrait in oil on a poplar panel, only 30 inches tall — much smaller than most visitors to the Louvre expect. The sitter was Lisa Gherardini; \"Mona\" comes from an old Italian title, ma donna, meaning \"my lady.\"",
 detail:{image:"public/images/artworks/MonaLisa-Face.jpg",alt:"A close view of Mona Lisa’s face: the famous half-smile, the corners of the mouth and the eyes fading softly into shadow with no hard line. The fine web of cracks across the paint surface is more than five hundred years of age showing through.",caption:"Detail: Mona Lisa’s face — the smile, lip edges and eye corners where Leonardo’s sfumato is unmistakable",credit:{word:"Detail image",url:"https://commons.wikimedia.org/wiki/File:Leonardo_di_ser_Piero_da_Vinci_-_Portrait_de_Mona_Lisa_(dite_La_Joconde)_-_Louvre_779_-_Detail_(hands).jpg",author:"Leonardo da Vinci (photographic reproduction)",license:"public domain",licenseUrl:"https://creativecommons.org/publicdomain/mark/1.0/",changes:"Cropped from the main image."}},
 detail2:{image:"public/images/artworks/MonaLisa-Landscape.jpg",alt:"Close view of part of the background landscape. Dark, softly blurred shapes of trees and hills sit above flat bands of muted green, brown and gray land and water. A web of fine cracks covers the surface, and a small, low structure that may be a bridge sits near the bottom center.",caption:"Detail: part of the hazy landscape behind her, painted in thin, soft layers of muted green and brown (the fine cracks come from the paint's age)",credit:{word:"Detail image",url:"https://commons.wikimedia.org/wiki/File:Leonardo_da_Vinci_-_Mona_Lisa_(detail)_-_WGA12715.jpg",author:"Leonardo da Vinci (via the Web Gallery of Art)",license:"public domain",licenseUrl:"https://creativecommons.org/publicdomain/mark/1.0/",changes:"Cropped from the main image."}},
 size:"",
 intro:"Leonardo da Vinci began this small portrait of a Florentine silk merchant's wife, Lisa Gherardini, around 1503 and kept working on it for the rest of his life. He carried the panel with him through Italy and finally to France, where he died in 1519. Lisa sits turned partway toward the viewer, her folded hands resting on the arm of a chair. Behind her, a winding path, rocky hills and distant water fade softly into a blue-green haze.",
 context:[{term:"Sfumato",pron:"sfoo-MAH-toh",def:"An Italian word meaning 'smoky.' A technique Leonardo made famous: edges are blurred so softly that one shade fades into the next with no hard line between them, as if seen through a thin veil of smoke."},{term:"Three-quarter view",pron:"",def:"A pose in a portrait where the sitter turns partway toward the viewer, so you see most of the face plus the side of the nose and one ear. The Mona Lisa established it as the standard Renaissance portrait pose."}],
 clues:[{id:"pose",label:"Three-quarter pose",def:"The body turned partway toward the viewer, with the folded hands forming a wide base that leads the eye up through the shoulders to the face"},{id:"sfumato",label:"Around the eyes and mouth",def:"Where does light turn into shadow on her face, and can you find a hard edge?"},{id:"landscape",label:"Hazy distant landscape",def:"Rocky hills and winding water fading into blue-green haze behind her, painted so the eye reads real distance"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.",{head:"Choose two.",body:"Write at least one sentence about the feature. Try to use a Word to Know."}],
 closing:"Why might a painter leave the edges soft and the smile hard to pin down, rather than draw every feature in a clear line?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. A three-quarter pose, sfumato edges and a hazy landscape are features a detective can carry to the next case.",
 origin:{points:[{"label": "Florence", "sub": "where Leonardo began it", "lat": 43.7696, "lon": 11.2558}],map:"public/maps/RE-11.svg",text:"Leonardo began this portrait in Florence about 1503 and carried it with him for years, to Rome and finally to France. It is now in the Louvre in Paris."},
 sourceNums:[],
 credit:{word:"Image",url:"https://commons.wikimedia.org/wiki/File:Leonardo_da_Vinci_-_Mona_Lisa_(Louvre,_Paris).jpg",author:"Leonardo da Vinci (photographic reproduction)",license:"public domain",licenseUrl:"https://creativecommons.org/publicdomain/mark/1.0/"}};
RE11.zones={
 pose:[{x0:6,y0:11,x1:95,y1:98}],
 sfumato:[{x0:35,y0:22,x1:58,y1:40}],
 landscape:[{x0:62,y0:18,x1:97,y1:55},{x0:3,y0:20,x1:33,y1:62}]
};

var RE12={id:"RE-12",kind:"Architecture",wide:true,title:"A Dome That Could Not Be Built",object:"Dome of Florence Cathedral",playable:true,
 crumb:"Renaissance Period, circa 1400 C.E. – 1600 C.E.",
 work:"Dome of Florence Cathedral (Santa Maria del Fiore)",date:"1420–1436 C.E.",location:"Florence",artist:"Filippo Brunelleschi",
 headline:"Look closely at the building",
 alt:"A view of the city of Florence from across the Arno River. The red-brick dome of the Cathedral rises above the rooftops, topped by a small white marble tower with a gold ball. Beside it stands a tall, slender bell tower (Giotto’s Campanile) and the striped marble body of the cathedral. Round windows show on the sides of the eight-sided wall below the dome. Hazy hills rise behind the city.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Florence-Dome.jpg",
 imageNote:"The Florence Cathedral (Santa Maria del Fiore) seen from across the Arno River. The dome sits on an eight-sided base with a large round window on each side. Next to it rises Giotto’s Campanile, the free-standing bell tower built in the 1300s.",
 detail:{image:"public/images/artworks/Florence-Dome-Detail.jpg",alt:"A close view of the dome, cropped from the main image. The eight-sided marble base below the dome shows large round windows; from the base, eight white stone ribs curve up over the red-tiled dome to a small white marble lantern crowned with a gold ball.",caption:"Detail: a close view of the dome, cropped from the main image — the red-tiled surface, the eight white stone ribs, the round windows on the base, and the marble lantern on top",credit:{word:"Photo",url:"",author:"Stefano Vigorelli",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/",changes:"Cropped from the main image."}},
 detail2:{image:"public/images/artworks/Dome-Herringbone-Detail.jpg",alt:"A ground-level brick reconstruction in a park, showing the eight-sided base of Brunelleschi’s dome at roughly life-sized scale. Red bricks laid in zig-zag diagonal lines rise up the walls; small round openings appear near the top of several faces.",caption:"Detail: a modern reconstruction in a Florence park (Parco dell’Anconella) showing the shape of Brunelleschi’s dome at ground level — the eight-sided base, round windows, and the zig-zag brickwork pattern Brunelleschi used higher up",credit:{word:"Photo",url:"",author:"Sailko",license:"CC BY 3.0",licenseUrl:"https://creativecommons.org/licenses/by/3.0/",changes:"Downloaded at original size."}},
 size:"Height: about 114 m / 375 ft from the cathedral floor to the top of the lantern. Inner diameter at the base: about 42 m / 138 ft — wider than a doubles tennis court is long.",
 intro:"Filippo Brunelleschi finished the dome of the Florence Cathedral in 1436, more than a hundred years after the cathedral itself had been begun. The church had been left with a vast hole at the top because no one had figured out how to build a dome wide enough to cover it. Brunelleschi designed an octagonal brick vault, more than 140 feet across, that rose ring by ring with no wooden scaffolding from the ground. His dome is still the largest brick-and-mortar dome ever built.",
 context:[{term:"Drum",pron:"",def:"The tall, round or many-sided wall that holds up a dome. The Florence Cathedral’s drum is octagonal — eight-sided — with a large round window on each of its faces."},{term:"Herringbone brickwork",pron:"",def:"A brickwork pattern in which the bricks are laid in a zig-zag of diagonal lines, like the bones of a fish. Brunelleschi used it to lock the dome's bricks together so each ring stayed in place without wooden supports."},{term:"Oculus",pron:"OCK-yuh-lus",def:"A round window or opening in a wall or dome; Latin for ‘eye.’ The drum of the Florence dome has eight oculi, one on each face, that let daylight into the space below the dome."}],
 clues:[{id:"drum",label:"Octagonal drum",def:"The eight-sided marble wall just below the dome, pierced with a large round window on each of its faces"},{id:"oculi",label:"Round oculi",def:"The circular windows set into the sides of the drum, bringing daylight into the space below the dome"},{id:"bricks",label:"Herringbone brick dome",def:"The red-brick dome itself, built in a zig-zag pattern that let each ring of brick hold its place without wooden supports from the ground"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.",{head:"Choose two.",body:"Write at least one sentence about the feature. Try to use a Word to Know."}],
 closing:"Why might a builder borrow a brick pattern from ancient Rome to solve a problem no one else of his day could solve?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. An octagonal drum, round oculi and a herringbone brick dome are features a detective can carry to the next case.",
 origin:{points:[{"label": "Florence", "sub": "Florence Cathedral", "lat": 43.7731, "lon": 11.256}],map:"public/maps/RE-12.svg",text:"Brunelleschi built the dome on Florence Cathedral between 1420 and 1436, where it still rises over the city."},
 sourceNums:[],
 credit:{word:"Photo",url:"",author:"Stefano Vigorelli",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/"}};
RE12.zones={
 drum:[{x0:65,y0:38,x1:84,y1:53}],
 oculi:[{x0:66,y0:38,x1:84,y1:46}],
 bricks:[{x0:66,y0:14,x1:84,y1:38}]
};

var RE13={id:"RE-13",kind:"Gilt bronze relief",wide:true,title:"Twenty-Seven Years in Gold",object:"Gates of Paradise",playable:true,
 crumb:"Renaissance Period, circa 1400 C.E. – 1600 C.E.",
 work:"Gates of Paradise (East Doors, Florence Baptistery)",date:"1425–1452 C.E.",location:"Museo dell’Opera del Duomo, Florence (replicas on the Baptistery)",artist:"Lorenzo Ghiberti",
 headline:"Look closely at the panel",
 alt:"A gilt bronze panel from Ghiberti’s East Doors. In the center, three tall round arches fall back into the distance over a tiled floor. Groups of robed figures stand in the foreground: an old man leaning on another, a woman between younger figures, two dogs at a trough. On the right, an elderly man sits blessing a kneeling young man. Small distant figures and a landscape are carved in the upper right, nearly flat against the background. Decorative strips of standing figures and carved heads frame the panel on either side.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Gates-Isaac-Jacob-Esau.jpg",
 imageNote:"A single panel from Ghiberti’s East Doors (the Gates of Paradise). This panel tells the story of Isaac, Esau, and Jacob from the book of Genesis in several scenes at once, inside one deep, arched hall.",
 detail:{image:"public/images/artworks/Gates-of-Paradise.jpg",alt:"A view of the full Gates of Paradise as installed in the Museo dell’Opera del Duomo in Florence. Two tall golden door valves stand side by side, each divided into five large square panels. Decorative strips with small standing figures and carved heads run between the panels. A group of marble statues of the Baptism of Christ stands on a shelf above the doors.",caption:"Detail: the Gates of Paradise as a whole, with Ghiberti’s ten Bible scenes arranged in two columns of five. The panel on the main image is the third panel down on the left door.",credit:{word:"Photo",url:"",author:"Yair-haklai",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/",changes:"Downloaded at original size."}},
 size:"Each panel: about 79 × 79 cm (31 × 31 in). Height of the whole doors: about 5.2 m / 17 ft.",
 intro:"Twenty-four years after winning the 1401 contest, Lorenzo Ghiberti was given a second commission: a new set of bronze doors for the east side of the Florence Baptistery. He abandoned the four-lobed Gothic frame of his North Doors and set his new scenes in ten large square panels. Each panel shows one story from the Bible, told in several moments at once. Michelangelo later called these the ‘Gates of Paradise.’ Ghiberti worked on them for twenty-seven years, finishing in 1452.",
 context:[{term:"Schiacciato",pron:"skyaht-CHAH-toh",def:"An Italian word meaning 'squashed or flattened.' A relief carving technique in which the design is cut only very slightly into the surface."},{term:"Perspective relief",pron:"",def:"Relief sculpture that uses the rules of linear perspective, as a painting does."},{term:"Gilt bronze",pron:"",def:"Bronze that has been coated and fired with a very thin layer of gold, so the dark metal takes on a lasting golden surface."}],
 clues:[{id:"perspective",label:"Receding Classical arches",def:"The architecture inside the panel."},{id:"schiacciato",label:"The upper right corner",def:"How do the carved figures in the far corner compare with the large ones in front?"},{id:"scene",label:"Bible story",def:"The group of large figures in the foreground."}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.",{head:"Choose two.",body:"Write at least one sentence about the feature. Try to use a Word to Know."}],
 closing:"Why might a sculptor want a bronze panel to look like a painting that opens into real depth, rather than a flat picture in gold?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. Receding Classical arches, shrinking distant figures and a Bible story are features a detective can carry to the next case.",
 origin:{points:[{"label": "Florence", "sub": "Baptistery", "lat": 43.7731, "lon": 11.2549}],map:"public/maps/RE-13.svg",text:"Ghiberti made these doors for the east side of the Baptistery in Florence. The originals are now in the cathedral museum nearby."},
 sourceNums:[],
 credit:{word:"Photo",url:"",author:"Sailko",license:"CC BY 3.0",licenseUrl:"https://creativecommons.org/licenses/by/3.0/"}};
RE13.zones={
 perspective:[{x0:28,y0:15,x1:62,y1:55}],
 schiacciato:[{x0:70,y0:12,x1:85,y1:50}],
 scene:[{x0:25,y0:60,x1:78,y1:95}]
};

var RE14={id:"RE-14",kind:"Fresco wall painting",wide:true,title:"A Story Told Three Times at Once",object:"The Tribute Money",playable:true,
 crumb:"Renaissance Period, circa 1400 C.E. – 1600 C.E.",
 work:"The Tribute Money",date:"about 1425 C.E.",location:"Brancacci Chapel, Santa Maria del Carmine, Florence",artist:"Masaccio",
 headline:"Look closely at the fresco",
 alt:"A horizontal wall painting. In the center, a bearded Jesus in pink and blue robes stands among his apostles, every head ringed by a flat gold disk. A young man in an orange tunic, seen from the back, points at Jesus. On the far left, a crouching figure reaches into the mouth of a fish beside a stretch of water. On the far right, the same figure in orange robes gives a coin to the man in the orange tunic in front of a stone building. Bare trees and brown mountains rise behind the group.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Tribute-Money.jpg",
 imageNote:"Jesus and his apostles are asked to pay a tax. One story is told in three scenes: the demand, Peter finding a coin in a fish, and Peter paying. A fresco on the upper left wall of the Brancacci Chapel in Santa Maria del Carmine, Florence. Masaccio painted several frescoes for the chapel.",
 detail:{image:"public/images/artworks/Tribute-Money-Center.jpg",alt:"A close view of the central group: Jesus stands at the center in a pink tunic and blue robe, pointing with his right hand. Peter stands just to his left in a yellow and pink robe. The tax collector, seen from behind in a short orange tunic, holds out one hand toward Jesus. Several apostles with golden halos look on from behind.",caption:"Detail: the central group, cropped from the main image — Jesus, the apostles, and the tax collector in his orange tunic",credit:{word:"Detail photo",url:"",author:"Eugene_a",license:"public domain",licenseUrl:"https://creativecommons.org/publicdomain/mark/1.0/",changes:"Close view of the central group."}},
 size:"Height: about 247 cm / 8 ft. Width: about 597 cm / 19.6 ft — nearly as wide as a modern garage.",
 intro:"Masaccio was in his early twenties when he painted this scene around 1425 on the wall of the Brancacci Chapel in Florence. He was dead at twenty-six, leaving behind only a handful of works, but this fresco changed the course of painting in Italy. It shows a story from the Bible: Jesus is asked to pay a Roman tax. He tells Peter to catch a fish and find a coin in its mouth; Peter then pays the tax. Masaccio folds all three moments into one scene.",
 context:[{term:"Classical dress",pron:"",def:"Long flowing robes modeled on the togas and tunics of ancient Greek and Roman art."},{term:"Volume",pron:"",def:"The look of three-dimensional roundness and solid weight in a figure painted on a flat surface."},{term:"Halo",pron:"",def:"The circle of light hovering over the head of a holy figure. Differs from the Medieval nimbus — the fixed gold disk placed behind the head."}],
 clues:[{id:"robes",label:"Classical dress",def:"The robes worn by the apostles."},{id:"volume",label:"The central group of apostles",def:"What makes these apostles look solid and heavy, as if they stand on real ground?"},{id:"halos",label:"Golden halos",def:"Above the heads of the holy figures."}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.",{head:"Choose two.",body:"Write at least one sentence about the feature. Try to use a Word to Know."}],
 closing:"Why might a painter dress Bible figures like ancient Romans, rather than in the clothes of his own day or earlier church art?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. Classical dress, weighted figures and golden halos are features a detective can carry to the next case.",
 origin:{points:[{"label": "Florence", "sub": "Brancacci Chapel", "lat": 43.768, "lon": 11.2437}],map:"public/maps/RE-14.svg",text:"Masaccio painted this scene on a wall of the Brancacci Chapel in Florence, where it remains."},
 sourceNums:[],
 credit:{word:"Photo",url:"",author:"Web Gallery of Art",license:"public domain",licenseUrl:"https://creativecommons.org/publicdomain/mark/1.0/"}};
RE14.zones={
 robes:[{x0:18,y0:40,x1:78,y1:92}],
 volume:[{x0:20,y0:35,x1:55,y1:85}],
 halos:[{x0:30,y0:15,x1:68,y1:32}]
};

var RE15={id:"RE-15",kind:"Bronze sculpture",title:"The First Nude Since Antiquity",object:"David",playable:true,
 crumb:"Renaissance Period, circa 1400 C.E. – 1600 C.E.",
 work:"David",date:"about 1440 C.E.",location:"Bargello Museum, Florence",artist:"Donatello",
 headline:"Look closely at the figure",
 alt:"A bronze statue of a slender, bare-chested young man wearing a laurel-wreathed shepherd's hat, shown from the top of the hat down to the hip line. The figure's shoulders tilt gently and one hand rests on the left hip. The surface of the bronze has a dark brown patina.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Donatello-David-WaistUp.jpg",
 imageNote:"The young hero David, who has just defeated the giant Goliath, stands at ease. A bronze statue, about five feet tall, cast for the inner courtyard of the Medici palace in Florence. The image is cropped at the waist; the full statue stands in the Bargello Museum.",
 detail:{image:"public/images/artworks/Donatello-David-Head.jpg",alt:"A close view of the top of the statue: a laurel-wreathed broad-brimmed hat, long curling hair, a youthful face with downcast eyes, and the top of a bare shoulder.",caption:"Detail: a close view of David's laurel-crowned hat and youthful face, showing Donatello's fine modeling of the bronze",credit:{word:"Detail photo",url:"",author:"Rufus46; resized and lighting-adjusted by Muschio Di Quercia",license:"CC BY-SA 3.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/3.0/",changes:"Close view of the head and hat of the same statue."}},
 detail2:{image:"public/images/artworks/Donatello-David-Goliath.jpg",alt:"A close view of the base of the statue: David's bare foot rests on top of the severed head of the giant Goliath, with its elaborate winged helmet. The tip of David's sword lies beside Goliath's head, and an ornate bronze base with a laurel-leaf pattern sits on a marble pedestal.",caption:"Detail: the base of the statue — David's foot rests on the severed head of the giant Goliath, with the tip of David's sword beside it",credit:{word:"Detail photo",url:"",author:"Miguel Hermoso Cuesta",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/",changes:"Close view of the base of the same statue."}},
 size:"Height: about 158 cm / 5.2 ft. The first freestanding nude statue cast in bronze since the fall of Rome.",
 intro:"Donatello cast this bronze David for the inner courtyard of the Medici palace in Florence around 1440. It was the first freestanding nude statue cast in bronze since the fall of Rome, more than a thousand years earlier. David stands at ease after killing the giant Goliath — one hand on his hip, the other resting on his sword, his foot on Goliath's severed head. For a church or a public square such a figure would have been unthinkable; inside the private Medici courtyard, surrounded by collectors of ancient art, it declared that Florence had equaled the sculpture of ancient Greece and Rome.",
 context:[{term:"Freestanding sculpture",pron:"",def:"A statue that stands on its own in the round, meant to be walked around and seen from every side, not attached to a wall or to a building."},{term:"Bronze",pron:"",def:"A hard golden-brown metal alloy of copper and tin, poured into a mold when molten and left to harden. A bronze statue is hollow inside."},{term:"Contrapposto",pron:"kon-trah-POH-stoh",def:"An Italian word meaning ‘placed opposite.’ A relaxed standing pose from ancient Greek and Roman sculpture: the weight rests on one leg, so one hip is higher than the other and the shoulders tilt the opposite way, giving the body a gentle S-curve."}],
 clues:[{id:"contrapposto",label:"Contrapposto",def:"The shoulders and the hips."},{id:"hat",label:"Laurel-crowned hat",def:"At the top of the figure."},{id:"hand",label:"Hand on the hip",def:"The left side of the figure."}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.",{head:"Choose two.",body:"Write at least one sentence about the feature. Try to use a Word to Know."}],
 closing:"Why might a private family like the Medici have been willing to display a nude bronze statue that no church or public square would accept?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. Contrapposto, laurel-crowned hat and hand on the hip are features a detective can carry to the next case.",
 origin:{points:[{"label": "Florence", "sub": "Medici Palace", "lat": 43.7752, "lon": 11.2559}],map:"public/maps/RE-15.svg",text:"Donatello cast this David in Florence for the courtyard of the Medici Palace. It is now in the Bargello Museum, in the same city."},
 sourceNums:[],
 credit:{word:"Photo",url:"",author:"Miguel Hermoso Cuesta",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/",changes:"Cropped from the original to show the figure from the waist up."}};
RE15.zones={
 contrapposto:[{x0:15,y0:25,x1:85,y1:98}],
 hat:[{x0:25,y0:3,x1:70,y1:22}],
 hand:[{x0:60,y0:55,x1:95,y1:92}]
};

var RE16={id:"RE-16",kind:"Fresco wall painting",wide:true,title:"An Angel at the Top of the Stairs",object:"Annunciation",playable:true,
 crumb:"Renaissance Period, circa 1400 C.E. – 1600 C.E.",
 work:"Annunciation",date:"about 1440–1445 C.E.",location:"Convent of San Marco, Florence",artist:"Fra Angelico",
 headline:"Look closely at the fresco",
 alt:"A fresco set under three round arches supported by slender columns. On the left, an angel in a pink robe with iridescent wings kneels with hands crossed over the chest. On the right, Mary sits on a wooden bench in a dark blue robe, her hands crossed over her chest and her head bowed toward the angel. Both figures have gold halos. Behind and to the left of the arcade, a fenced garden with flowers and trees is visible.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/FraAngelico-Annunciation.jpg",
 imageNote:"The angel Gabriel kneels before Mary to tell her she will bear the Son of God. A fresco painted directly on the plaster wall at the top of the dormitory stairs at the Convent of San Marco in Florence. Fra Angelico decorated many of the convent's cells and shared spaces with similar scenes.",
 detail:{image:"public/images/artworks/FraAngelico-Garden-Angel.jpg",alt:"A close view of the left side of the fresco: a fenced garden with flowers and trees behind the Classical columns, and the angel Gabriel in a pink robe with iridescent wings, kneeling with hands crossed over the chest.",caption:"Detail: the left side of the fresco, cropped from the main image — the fenced garden (hortus conclusus) and the kneeling angel Gabriel, with Corinthian column capitals above",credit:{word:"Detail photo",url:"",author:"Fra Angelico",license:"public domain",licenseUrl:"https://creativecommons.org/publicdomain/mark/1.0/",changes:"Cropped from the main image."}},
 detail2:{image:"public/images/artworks/FraAngelico-Mary.jpg",alt:"A close view of Mary from the same fresco: her head bowed, a gold halo behind her, her hands crossed over her chest. A small barred window and part of a column capital are visible behind her.",caption:"Detail: a close view of Mary from the same fresco, showing her folded hands and quiet bowed head",credit:{word:"Detail photo",url:"",author:"carulmare",license:"CC BY 2.0",licenseUrl:"https://creativecommons.org/licenses/by/2.0/",changes:"Close view of Mary from the same fresco."}},
 size:"Height: about 230 cm / 7.5 ft. Width: about 321 cm / 10.5 ft.",
 intro:"Around 1440, the Dominican friar Fra Angelico painted this fresco at the top of the dormitory stairs of his monastery of San Marco in Florence. His brother monks would pass it every morning on their way to prayer. It shows the moment when the angel Gabriel appears to Mary, the mother of Jesus, with news that she will bear a son. The two figures stand quietly inside a Classical arcade, with an enclosed garden visible on the left.",
 context:[{term:"Annunciation",pron:"an-un-see-AY-shun",def:"The Christian subject showing the angel Gabriel announcing to the Virgin Mary (Mary, the mother of Jesus) that she will bear a son. One of the most often painted scenes in Western art."},{term:"Hortus conclusus",pron:"HOR-tus kon-KLOO-sus",def:"Latin for ‘enclosed garden.’ A walled or fenced garden painted as a symbol for Mary's purity."},{term:"Loggia",pron:"LOH-juh",def:"An open gallery along the side of a building, with columns and arches instead of a solid wall."}],
 clues:[{id:"arches",label:"Three Classical arches",def:"The architecture framing the figures."},{id:"garden",label:"Hortus conclusus",def:"The garden on the left."},{id:"annunciation",label:"The Annunciation",def:"The two figures inside the arches."}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.",{head:"Choose two.",body:"Write at least one sentence about the feature. Try to use a Word to Know."}],
 closing:"Why would Fra Angelico — a Dominican friar — have painted this scene at the top of the stairs his fellow monks used every day?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. Three Classical arches, the hortus conclusus and the Annunciation are features a detective can carry to the next case.",
 origin:{points:[{"label": "Florence", "sub": "Convent of San Marco", "lat": 43.7785, "lon": 11.2591}],map:"public/maps/RE-16.svg",text:"Fra Angelico painted this fresco on a wall of the Convent of San Marco in Florence, where it remains today."},
 sourceNums:[],
 credit:{word:"Photo",url:"",author:"Fra Angelico",license:"public domain",licenseUrl:"https://creativecommons.org/publicdomain/mark/1.0/"}};
RE16.zones={
 arches:[{x0:4,y0:0,x1:98,y1:38}],
 garden:[{x0:0,y0:10,x1:18,y1:88}],
 annunciation:[{x0:17,y0:22,x1:98,y1:95}]
};

var RE17={id:"RE-17",kind:"Oil painting",wide:true,title:"A Painted Sculpture of Grief",object:"Descent from the Cross",playable:true,
 crumb:"Renaissance Period, circa 1400 C.E. – 1600 C.E.",
 work:"Descent from the Cross",date:"about 1435 C.E.",location:"Museo del Prado, Madrid",artist:"Rogier van der Weyden",
 headline:"Look closely at the altarpiece",
 alt:"A large oil painting on an oak panel, painted against a solid gold-leaf wall. Ten mourning figures gather around the body of Christ as it is lowered from the cross. On the left, Mary swoons in a blue robe, her body echoing the curve of her son’s. On the right, Mary Magdalene wrings her hands in anguish, wearing orange damask and a white headdress.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Weyden-Descent.jpg",
 imageNote:"Friends lower the dead Christ from the cross as Mary, his mother, faints in grief. An oil painting on oak panel, about 7 feet tall by 8.5 feet wide (220 × 262 cm) — roughly the size of a doorway laid on its side. The painted frame with its Gothic tracery is part of the panel itself.",
 detail:{image:"public/images/artworks/Weyden-Magdalene.jpg",alt:"A close view of Mary Magdalene at the right edge of the altarpiece: her white headdress, the orange damask of her sleeve, a single tear on her cheek, her hands wrung together.",caption:"Detail: Mary Magdalene at the right edge of the altarpiece — her white headdress, the orange damask of her sleeve, a single tear on her cheek, her wrung hands",credit:{"word":"Detail photo","url":"","author":"Rogier van der Weyden","license":"Public domain","licenseUrl":"https://creativecommons.org/publicdomain/mark/1.0/","changes":"Close view of Mary Magdalene from the same altarpiece."}},
 detail2:{image:"public/images/artworks/Weyden-Mourner.jpg",alt:"A close view of another female mourner from the same altarpiece, wiping her tears into a white handkerchief, with the gold ground visible behind her head.",caption:"Detail: another mourner from the same painting, wiping her tears with a handkerchief, the gold ground visible behind her",credit:{"word":"Detail photo","url":"","author":"Rogier van der Weyden","license":"Public domain","licenseUrl":"https://creativecommons.org/publicdomain/mark/1.0/","changes":"Close view of a female mourner from the same altarpiece."}},
 size:"",
 intro:"Rogier van der Weyden painted this altarpiece in Brussels around 1435 for the chapel of the Louvain crossbow-makers’ guild. Soon after, the city of Brussels named him its official painter. He worked in the new oil technique perfected a few years earlier by Jan van Eyck, and his designs became a model for Flemish painters for the next century. The altarpiece was carried to Spain in the 1500s and eventually entered the royal collection in Madrid.",
 context:[{"term":"Lamentation","pron":"lam-en-TAY-shun","def":"The mourning of Christ after he is taken down from the cross. A subject often painted in Christian art, in which his family and followers gather around his body before he is laid in the tomb."},{"term":"Gold ground","pron":"","def":"A solid gold background painted behind figures. Used in medieval and early Renaissance art to show that the scene belongs to heaven or holy space rather than the everyday world."},{"term":"Altarpiece","pron":"","def":"A large painting or carving placed above and behind the altar in a Christian church, often made of several joined panels that can open and close."}],
 clues:[{"id":"lamentation","label":"Lamentation","def":"The ten figures grouped around Christ’s body."},{"id":"gold","label":"Gold ground","def":"The solid gold wall behind the figures."},{id:"curves",label:"Mary in blue, lower left",def:"Whose body does the shape of Mary’s fainting body repeat?"}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.",{head:"Choose two.",body:"Write at least one sentence about the feature. Try to use a Word to Know."}],
 closing:"Why did Van der Weyden set his mourners against a flat gold wall instead of a real landscape or room?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. Lamentation, Gold ground and Mirroring curves are features a detective can carry to the next case.",
 origin:{points:[{"label": "Leuven", "sub": "crossbowmen’s chapel, near Brussels", "lat": 50.8798, "lon": 4.7005}],map:"public/maps/RE-17.svg",text:"Rogier van der Weyden painted this altarpiece for the chapel of the crossbowmen’s guild in Leuven (Louvain), near Brussels. It is now in the Prado in Madrid."},
 sourceNums:[],
 credit:{"word":"Photo","url":"","author":"Rogier van der Weyden","license":"Public domain","licenseUrl":"https://creativecommons.org/publicdomain/mark/1.0/"}};
RE17.zones={
 lamentation:[{"x0":18,"y0":20,"x1":82,"y1":80}],
 gold:[{"x0":5,"y0":4,"x1":95,"y1":40}],
 curves:[{"x0":8,"y0":55,"x1":35,"y1":90}]
};
var RE18={id:"RE-18",kind:"Woodcut print",title:"Four Horsemen at the End of Days",object:"The Four Horsemen of the Apocalypse",playable:true,
 crumb:"Renaissance Period, circa 1400 C.E. – 1600 C.E.",
 work:"The Four Horsemen of the Apocalypse",date:"1497–1498 C.E.",location:"from the Apocalypse series, published Nuremberg",artist:"Albrecht Dürer",
 headline:"Look closely at the woodcut",
 alt:"A tall black-and-white woodcut. Four horsemen charge diagonally across the sheet, from upper right to lower left. In the lower left, Death on a pale horse carries a trident. Behind him, Famine holds up a pair of scales; War raises a sword above his head; and the crowned Conquest draws a bow at the upper right. In the clouds at the top right, an angel descends with a sword. Below the horses, small figures are trampled on the ground, and in the lower left corner a dragon-like beast — Hell — bites down on a bishop.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Durer-Horsemen.jpg",
 imageNote:"Four riders from the Bible’s last book charge across the earth, bringing disaster. A woodcut on paper, about 15 by 11 inches (39 × 28 cm). The four horsemen, from the front rider back, are Death (with a trident), Famine (with scales), War (with a sword), and Conquest (crowned, with a bow).",
 detail:{image:"public/images/artworks/Durer-Horsemen-Riders.jpg",alt:"A close view of Death on the pale horse at the front of the four horsemen’s charge. His skeletal body, thin bearded face and trident are visible. In the lower left corner, the jaws of a beast — Hell — are visible among the trampled.",caption:"Detail: Death at close range — the thin, skeletal rider on the pale horse, carrying his trident at the front of the four horsemen’s charge. The beast at the lower left is Hell, which follows Death in the Bible’s account",credit:{"word":"Detail photo","url":"","author":"Albrecht Dürer","license":"Public domain","licenseUrl":"https://creativecommons.org/publicdomain/mark/1.0/","changes":"Close crop of the main woodcut."}},
 size:"",
 intro:"Albrecht Dürer carved this woodcut in his Nuremberg workshop in 1497 or 1498 as part of his Apocalypse series — fifteen large woodcuts illustrating the Book of Revelation, the final book of the Bible. He published the series as a bound book in 1498, in editions in both German and Latin, and printed many hundreds of copies on his own press. The prints sold across Europe and made Dürer, at twenty-seven, the most famous printmaker on the continent.",
 context:[{"term":"Woodcut","pron":"","def":"A print made by carving a design into a block of wood, inking the raised surfaces that remain, and pressing paper onto the block. One block produces many copies."},{"term":"Apocalypse","pron":"uh-POK-uh-lips","def":"Greek for ‘uncovering’ or ‘revelation.’ Also the last book of the Bible, which describes a future end of the world. The four horsemen appear in its sixth chapter."},{"term":"Allegory","pron":"AL-uh-gor-ee","def":"A picture or story in which figures and objects stand for larger ideas. Each of the four horsemen stands for a disaster the Bible promises."}],
 clues:[{"id":"riders","label":"The riders","def":"The four horsemen charging diagonally across the sheet."},{"id":"angel","label":"The angel","def":"The winged figure descending from the clouds in the upper right."},{"id":"trampled","label":"The trampled","def":"The figures crushed beneath the horses in the lower half."}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.",{head:"Choose two.",body:"Write at least one sentence about the feature. Try to use a Word to Know."}],
 closing:"Why did Dürer send his four horsemen charging from the upper right down toward the viewer rather than lining them up calmly across the picture?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. The riders, The angel and The trampled are features a detective can carry to the next case.",
 origin:{points:[{"label": "Nuremberg", "sub": "Dürer’s workshop", "lat": 49.4521, "lon": 11.0767}],map:"public/maps/RE-18.svg",text:"Dürer cut and printed this woodcut in his workshop in Nuremberg, in southern Germany."},
 sourceNums:[],
 credit:{"word":"Photo","url":"","author":"Albrecht Dürer","license":"Public domain","licenseUrl":"https://creativecommons.org/publicdomain/mark/1.0/"}};
RE18.zones={
 riders:[{"x0":10,"y0":25,"x1":95,"y1":78}],
 angel:[{"x0":55,"y0":0,"x1":90,"y1":22}],
 trampled:[{"x0":5,"y0":72,"x1":95,"y1":99}]
};
var RE19={id:"RE-19",kind:"Fresco wall painting",wide:true,title:"Lines That Lead the Eye",object:"Delivery of the Keys to Peter",playable:true,
 crumb:"Renaissance Period, circa 1400 C.E. – 1600 C.E.",
 work:"Delivery of the Keys to Peter",date:"1481–1482 C.E.",location:"Sistine Chapel, Vatican City",artist:"Pietro Perugino",
 headline:"Look closely at the fresco",
 alt:"A wide fresco on the Sistine Chapel wall. In the foreground, a row of figures in colored robes stands on a vast paved plaza of pale stone. In the center, Christ hands two keys to Peter, who kneels before him. Far behind, a large round domed temple stands at the center of the square, flanked by two triumphal arches. The paving stones run from the foreground back to the temple in receding lines.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Perugino-Keys.jpg",
 imageNote:"Christ hands the keys of heaven to Peter in a vast city square. A fresco painted on the north wall of the Sistine Chapel in the Vatican, as part of a cycle of scenes from the lives of Moses and Christ. About 11 by 18 feet (335 × 550 cm).",
 detail:{image:"public/images/artworks/Perugino-Keys-Center.jpg",alt:"A closer view of the center of the fresco: Christ in red and blue hands the keys to the kneeling Peter, surrounded by apostles in colored robes, with the pavement’s receding lines leading back to the round domed temple behind them.",caption:"Detail: Christ hands the keys to Peter at the center of the pavement. The lines of the paving stones meet at a single point behind the figures — the vanishing point",credit:{"word":"Detail photo","url":"","author":"Pietro Perugino","license":"Public domain","licenseUrl":"https://creativecommons.org/publicdomain/mark/1.0/","changes":"Close crop of the central group."}},
 size:"",
 intro:"Pope Sixtus IV called Pietro Perugino and a team of other painters down from Umbria in 1481 to decorate the walls of his newly built chapel in the Vatican. This fresco was one of the first he finished, painted in 1481 or 1482. The subject came from the Gospel of Matthew: Christ handing Peter the keys that make him the first pope. The round temple in the background is Perugino’s invention — a classical building designed to recall the Temple of Jerusalem.",
 context:[{"term":"Vanishing point","pron":"","def":"The single point on the horizon where parallel lines running back into a picture appear to meet. Italian Renaissance artists used it to show real space on a flat surface."},{"term":"Orthogonals","pron":"or-THOG-uh-nulz","def":"The receding parallel lines in a perspective picture — the edges of floors, pavements, walls and ceilings — that appear to meet at the vanishing point. They are the tool the Italian Renaissance invented perspective with."},{"term":"Symmetry","pron":"","def":"An arrangement where the parts on one side of a center line match the parts on the other side. Italian Renaissance painters and architects prized symmetry as a sign of order and calm."}],
 clues:[{"id":"vanish","label":"Vanishing point","def":"The spot where the paving lines meet, behind the central figures."},{"id":"orthogonals","label":"Orthogonals","def":"The paving-stone lines that run back toward the vanishing point."},{"id":"symmetry","label":"Symmetry","def":"The matching halves of the composition, left and right."}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.",{head:"Choose two.",body:"Write at least one sentence about the feature. Try to use a Word to Know."}],
 closing:"How does the setting of a vast empty plaza change the way you read the small central event of handing over the keys?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. Vanishing point, Orthogonals and Symmetry are features a detective can carry to the next case.",
 origin:{points:[{"label": "Rome", "sub": "Sistine Chapel, Vatican", "lat": 41.9029, "lon": 12.4545}],map:"public/maps/RE-19.svg",text:"Perugino painted this scene on a wall of the Sistine Chapel in the Vatican, in Rome, where it remains."},
 sourceNums:[],
 credit:{"word":"Photo","url":"","author":"Pietro Perugino","license":"Public domain","licenseUrl":"https://creativecommons.org/publicdomain/mark/1.0/"}};
RE19.zones={
 vanish:[{"x0":47,"y0":35,"x1":55,"y1":45}],
 orthogonals:[{"x0":2,"y0":2,"x1":98,"y1":98}],
 symmetry:[{"x0":5,"y0":40,"x1":95,"y1":80}]
};
var RE20={id:"RE-20",kind:"Tempera painting",wide:true,title:"A Goddess Blown to Shore",object:"The Birth of Venus",playable:true,
 crumb:"Renaissance Period, circa 1400 C.E. – 1600 C.E.",
 work:"The Birth of Venus",date:"about 1485 C.E.",location:"Uffizi Gallery, Florence",artist:"Sandro Botticelli",
 headline:"Look closely at the painting",
 alt:"A wide tempera painting on canvas. In the center, the nude goddess Venus stands on a giant scallop shell that floats on a calm blue-green sea. Her long gold hair falls over her shoulder and she covers herself with one hand. On the left, the wind god Zephyr, wrapped around a smaller female figure, blows her toward the shore; pink roses scatter in the air. On the right, a woman in a flower-patterned dress waits to clothe her with a billowing pink cloak.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Botticelli-Venus.jpg",
 imageNote:"The goddess Venus, just born from the sea, is blown to shore on a shell. A tempera painting on canvas, about 5.5 by 9 feet (172 × 278 cm). Botticelli probably painted it for a Medici family villa outside Florence; it hangs today in the Uffizi, two rooms away from his Primavera.",
 detail:{image:"public/images/artworks/Botticelli-Venus-Detail1.jpg",alt:"A close view of the goddess Venus at the center of the painting: her long gold hair, her raised hand covering her chest, her quiet face turned slightly to the side.",caption:"Detail: Venus at the center of the painting — her long gold hair and the quiet tilt of her head",credit:{"word":"Detail photo","url":"","author":"Sandro Botticelli","license":"Public domain","licenseUrl":"https://creativecommons.org/publicdomain/mark/1.0/","changes":"Close crop of the central figure."}},
 detail2:{image:"public/images/artworks/Botticelli-Venus-Zephyr.jpg",alt:"A close view of the wind god Zephyr at the left side of the painting: a muscular figure with blue wings, wrapped around a smaller female figure. His cheeks puff out as he blows a stream of air toward Venus, and pink roses fall around them.",caption:"Detail: Zephyr at the left side of the painting, blowing Venus toward the shore, with the nymph Chloris in his arms and pink roses in the air",credit:{"word":"Detail photo","url":"","author":"Sandro Botticelli","license":"Public domain","licenseUrl":"https://creativecommons.org/publicdomain/mark/1.0/","changes":"Close crop of the left-side figures."}},
 size:"",
 intro:"Botticelli painted this large canvas in Florence around 1485, probably for a member of the Medici family. The subject is the birth of Venus, the ancient Roman goddess of love: blown to shore on a shell by the west wind Zephyr and his companion Chloris, and received by an attendant with a pink cloak. Classical subjects like this were a new idea in Italian painting — Botticelli was one of the first painters since antiquity to make a large picture of an ancient Roman goddess rather than a Christian scene.",
 context:[{"term":"Tempera","pron":"TEM-pur-uh","def":"A paint made from powdered pigment mixed with egg yolk and water. It dries quickly to a matte finish and was the usual paint of European painters before oil replaced it in the 1400s and 1500s."},{"term":"Zephyr","pron":"ZEF-ur","def":"The ancient Greek and Roman name for the gentle west wind, often shown in art as a winged male figure."}],
 clues:[{"id":"venus","label":"Venus on the shell","def":"The nude goddess standing in the center on a scallop shell."},{"id":"zephyr","label":"Zephyr blowing","def":"The winged figure on the left blowing wind toward Venus."},{"id":"attendant","label":"The attendant","def":"The woman on the right with a pink cloak, waiting to clothe Venus."}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.",{head:"Choose two.",body:"Write at least one sentence about the feature. Try to use a Word to Know."}],
 closing:"What makes this painting feel ancient and new at the same time?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. Venus on the shell, Zephyr blowing and The attendant are features a detective can carry to the next case.",
 origin:{points:[{"label": "Florence", "sub": "", "lat": 43.771, "lon": 11.255}],map:"public/maps/RE-20.svg",text:"Botticelli painted this canvas in Florence, probably for a member of the Medici family. It is now in the Uffizi, in the same city."},
 sourceNums:[],
 credit:{"word":"Photo","url":"","author":"Sandro Botticelli","license":"Public domain","licenseUrl":"https://creativecommons.org/publicdomain/mark/1.0/"}};
RE20.zones={
 venus:[{"x0":38,"y0":18,"x1":63,"y1":90}],
 zephyr:[{"x0":0,"y0":12,"x1":35,"y1":55}],
 attendant:[{"x0":65,"y0":15,"x1":100,"y1":80}]
};
var RE21={id:"RE-21",kind:"Tempera painting",title:"A Body That Reaches Toward You",object:"The Dead Christ",playable:true,
 crumb:"Renaissance Period, circa 1400 C.E. – 1600 C.E.",
 work:"The Dead Christ",date:"about 1480 C.E.",location:"Pinacoteca di Brera, Milan",artist:"Andrea Mantegna",
 headline:"Look closely at the painting",
 alt:"A small tempera painting on canvas. The dead body of Christ lies on a marble slab, his feet pointing straight toward the viewer and his head at the back of the picture. His body is shown in sharp perspective so the feet look almost life-size and the head looks smaller and farther away. The soles of his feet, with dark nail wounds, fill the foreground. At the upper left, three mourning figures with lined faces press in close.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Mantegna-Christ.jpg",
 imageNote:"The dead Christ lies on a stone slab as three mourners weep beside him. A small tempera painting on canvas, about 27 by 32 inches (68 × 81 cm). Christ’s body rests on a marble anointing slab; the three mourners at the upper left are traditionally identified as Mary, the mother of Jesus, Saint John the Evangelist, and Mary Magdalene.",
 detail:{image:"public/images/artworks/Mantegna-Mourners.jpg",alt:"A close view of the three mourners at the upper left of the painting: lined, grieving faces pressed close together, their mouths slightly open.",caption:"Detail: the three mourners at the upper left of the painting, their faces lined and wet with tears",credit:{"word":"Detail photo","url":"","author":"Andrea Mantegna","license":"Public domain","licenseUrl":"https://creativecommons.org/publicdomain/mark/1.0/","changes":"Close crop of the upper-left figures."}},
 detail2:{image:"public/images/artworks/Mantegna-Feet.jpg",alt:"A close view of Christ’s feet in the lower foreground: the soles turned toward the viewer, with the dark holes of the nail wounds visible on each foot.",caption:"Detail: Christ’s feet in the lower foreground, with the dark holes of the nail wounds visible",credit:{"word":"Detail photo","url":"https://commons.wikimedia.org/wiki/File:Mantegna_Cristo_morto_dettaglio.jpg","author":"Francesco Bini","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","changes":"Close crop from a photograph of the painting."}},
 size:"",
 intro:"Andrea Mantegna painted this small picture in northern Italy around 1480, probably for his own use rather than for a patron. It was found in his workshop after his death in 1506. Mantegna was trained in Padua, where artists studied the remains of ancient Roman sculpture and architecture, and he became one of the most inventive painters of his generation in the handling of the human body in space. The painting entered the Brera collection in Milan in the 19th century.",
 context:[{"term":"Foreshortening","pron":"FOR-shor-ten-ing","def":"A method of drawing an object or figure in extreme perspective, with its length sharply compressed."},{"term":"Lamentation","pron":"lam-en-TAY-shun","def":"The mourning of Christ after he is taken down from the cross. A subject often painted in Christian art, in which his family and followers gather around his body before he is laid in the tomb."},{"term":"Tempera","pron":"TEM-pur-uh","def":"A paint made from powdered pigments mixed with egg yolk and water. It dries quickly to a matte finish and was the most common paint of European painters for centuries, before oil paint replaced it in the 1400s and 1500s."}],
 clues:[{"id":"foreshort","label":"Foreshortening","def":"Christ’s body stretched from feet to head."},{"id":"lamentation","label":"Lamentation","def":"The three mourning figures at the upper left."},{"id":"slab","label":"Anointing slab","def":"The stone slab beneath Christ’s body."}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.",{head:"Choose two.",body:"Write at least one sentence about the feature. Try to use a Word to Know."}],
 closing:"Why would Mantegna put Christ’s feet, and not his head, nearest to the viewer?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. Foreshortening, Lamentation and Anointing slab are features a detective can carry to the next case.",
 origin:{points:[{"label": "Mantua", "sub": "northern Italy", "lat": 45.1564, "lon": 10.7914}],map:"public/maps/RE-21.svg",text:"Mantegna painted this picture in Mantua, in northern Italy, where he was court painter; it was found in his workshop after his death. It is now in Milan."},
 sourceNums:[],
 credit:{"word":"Photo","url":"","author":"Andrea Mantegna","license":"Public domain","licenseUrl":"https://creativecommons.org/publicdomain/mark/1.0/"}};
RE21.zones={
 foreshort:[{"x0":15,"y0":30,"x1":85,"y1":90}],
 lamentation:[{"x0":0,"y0":5,"x1":40,"y1":35}],
 slab:[{"x0":5,"y0":55,"x1":95,"y1":98}]
};
var RE22={id:"RE-22",kind:"Tempera mural",wide:true,title:"A Room Where the Lines Meet",object:"The Last Supper",playable:true,
 crumb:"Renaissance Period, circa 1400 C.E. – 1600 C.E.",
 work:"The Last Supper",date:"1495–1498 C.E.",location:"Santa Maria delle Grazie, Milan",artist:"Leonardo da Vinci",
 headline:"Look closely at the mural",
 alt:"A very wide painting covering the entire end wall of a long dining hall. Christ sits at the center of a long table, with his twelve apostles grouped three on each side of him in four clusters. Behind the table, the back wall opens into a long room with coffered ceilings, windows on either side of Christ’s head, and a distant landscape through the center window. The lines of the ceiling and the side walls appear to run toward a point directly behind Christ.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Leonardo-LastSupper.jpg",
 imageNote:"At his last meal with his twelve apostles, Christ has just said that one of them will betray him. A wall painting made with experimental paints applied to dry plaster, about 15 by 29 feet (460 × 880 cm). It covers the whole end wall of the dining room (refectory) of the Dominican friary attached to the church of Santa Maria delle Grazie in Milan.",
 detail:{image:"public/images/artworks/Leonardo-LastSupper-Detail1.jpg",alt:"A close view of the central three figures: Christ in red and blue at the center with hands open on the table, Judas leaning back with a bag of silver held behind him, Peter leaning in behind Judas with a knife in his hand.",caption:"Detail: Christ at the center, with Judas (leaning back, gripping a bag of silver) and Peter (behind, holding a knife) in the first group to his right",credit:{"word":"Detail photo","url":"","author":"Leonardo da Vinci","license":"Public domain","licenseUrl":"https://creativecommons.org/publicdomain/mark/1.0/","changes":"Close crop of the central group."}},
 detail2:{image:"public/images/artworks/Leonardo-LastSupper-Detail2.jpg",alt:"A close view of the landscape visible through the central window behind Christ’s head: distant hills and sky in soft, hazy blue.",caption:"Detail: the landscape framed by the window behind Christ’s head — soft, hazy blue hills typical of Leonardo’s treatment of distant space",credit:{"word":"Detail photo","url":"","author":"Leonardo da Vinci","license":"Public domain","licenseUrl":"https://creativecommons.org/publicdomain/mark/1.0/","changes":"Close crop of the window and distant landscape."}},
 size:"",
 intro:"Duke Ludovico Sforza of Milan commissioned Leonardo to paint this scene on the wall of a monastery dining room in 1495. Leonardo worked on it for three years, painting in an experimental mixture of oil and tempera applied to dry plaster rather than the standard fresco technique. The paint began to flake within twenty years. The subject — Christ sharing his last meal with his apostles and announcing that one of them will betray him — is set in a room whose architecture Leonardo painted as a continuation of the real dining hall below.",
 context:[{"term":"One-point perspective","pron":"","def":"A perspective arrangement in which all receding lines in a picture meet at a single vanishing point directly in front of the viewer."},{"term":"Refectory","pron":"re-FEK-to-ree","def":"The dining hall of a monastery, convent, or college. This painting covers the whole end wall of one."},{"term":"Composition","pron":"","def":"How an artist arranges the parts of a picture. In this one, the twelve apostles are grouped into four sets of three around the single central figure of Christ."}],
 clues:[{"id":"christ","label":"Christ at center","def":"The still figure at the middle of the long table."},{id:"groups",label:"The apostles at the table",def:"How has Leonardo arranged the twelve apostles on either side of Christ?"},{"id":"vanish","label":"Vanishing point","def":"The spot behind Christ’s head where the ceiling and wall lines meet."}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.",{head:"Choose two.",body:"Write at least one sentence about the feature. Try to use a Word to Know."}],
 closing:"Why would Leonardo make Christ’s head the exact point where every line in the room converges?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. Christ at center, Four groups of three and Vanishing point are features a detective can carry to the next case.",
 origin:{points:[{"label": "Milan", "sub": "Santa Maria delle Grazie", "lat": 45.4659, "lon": 9.1709}],map:"public/maps/RE-22.svg",text:"Leonardo painted the Last Supper on the dining-hall wall of the convent of Santa Maria delle Grazie in Milan, where it remains."},
 sourceNums:[],
 credit:{"word":"Photo","url":"","author":"Leonardo da Vinci","license":"Public domain","licenseUrl":"https://creativecommons.org/publicdomain/mark/1.0/"}};
RE22.zones={
 christ:[{"x0":43,"y0":28,"x1":57,"y1":70}],
 groups:[{"x0":5,"y0":30,"x1":95,"y1":78}],
 vanish:[{"x0":47,"y0":32,"x1":53,"y1":42}]
};
var RE23={id:"RE-23",kind:"Marble sculpture",title:"The Giant Who Shows His Nerves",object:"David",playable:true,
 crumb:"Renaissance Period, circa 1400 C.E. – 1600 C.E.",
 work:"David",date:"1501–1504 C.E.",location:"Galleria dell’Accademia, Florence",artist:"Michelangelo Buonarroti",
 headline:"Look closely at the sculpture",
 alt:"A waist-up view of a towering white marble statue of the young David, carved from a single block. He stands turned slightly to one side, looking off into the distance over his left shoulder with a frown. His sling is slung over his left shoulder; his right hand, oversized, hangs down against his thigh with a stone held loosely. His neck muscles are tensed, his brow furrowed, the vein on his right hand swollen.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Michelangelo-David.jpg",
 imageNote:"The young David waits, sling on his shoulder, before his fight with the giant Goliath. A sculpture carved from a single block of Carrara marble, about 17 feet tall (5.2 m) — three times life size. It was commissioned for one of the buttresses of Florence Cathedral but the city placed it in the main square in front of the town hall instead.",
 detail:{image:"public/images/artworks/Michelangelo-David-Head.jpg",alt:"A close view of David’s face: his furrowed brow, parted lips, and distant stare over his left shoulder. His hair is carved in thick, waving locks.",caption:"Detail: David’s face — furrowed brow, tensed neck, and the distant stare that gives the figure its charged waiting energy",credit:{"word":"Detail photo","url":"","author":"Michelangelo","license":"Public domain","licenseUrl":"https://creativecommons.org/publicdomain/mark/1.0/","changes":"Close crop of the head."}},
 detail2:{image:"public/images/artworks/Michelangelo-David-Back.jpg",alt:"A close view of David’s right hand and forearm: oversized, muscular, veins standing on the back of the hand, a stone held loosely in the fingers.",caption:"Detail: David’s right hand — oversized for the body, veins standing on the back of the hand, a stone held loosely before the throw",credit:{"word":"Detail photo","url":"","author":"Michelangelo","license":"Public domain","licenseUrl":"https://creativecommons.org/publicdomain/mark/1.0/","changes":"Close crop of the right hand."}},
 size:"",
 intro:"The city of Florence gave Michelangelo the commission for this statue in 1501, when he was twenty-six. He worked on it for three years, carving it from a block of marble that had sat abandoned in the cathedral workshop for forty years. Florence had just thrown off the rule of the Medici family and faced bigger neighboring powers. David — a small shepherd who had defeated the giant Goliath — made a natural symbol for the city. The statue was placed in front of the town hall and became an image of Florentine resolve.",
 context:[{"term":"Colossal","pron":"kuh-LOS-ul","def":"Much larger than life size. This David stands about three times the height of a real person."},{"term":"Tension","pron":"","def":"The charged energy of a body or face that is about to act but has not acted yet. Michelangelo built it into David’s face, hand and neck."},{"term":"High Renaissance","pron":"","def":"The brief, intense period of Italian Renaissance art, roughly 1495–1527, when Leonardo, Michelangelo and Raphael were all working at the height of their powers."}],
 clues:[{"id":"face","label":"The tensed face","def":"David’s furrowed brow and distant stare."},{"id":"hand","label":"The oversized hand","def":"David’s right hand, loose with a stone."},{"id":"sling","label":"The sling","def":"The strap slung over his left shoulder."}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.",{head:"Choose two.",body:"Write at least one sentence about the feature. Try to use a Word to Know."}],
 closing:"Michelangelo carved David at the moment before the fight with Goliath, not after. How does that choice change what the figure stands for?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. The tensed face, The oversized hand and The sling are features a detective can carry to the next case.",
 origin:{points:[{"label": "Florence", "sub": "Florence Cathedral workshop", "lat": 43.7731, "lon": 11.256}],map:"public/maps/RE-23.svg",text:"Michelangelo carved David in Florence between 1501 and 1504. It stood in the main square for centuries and is now in the city’s Accademia Gallery."},
 sourceNums:[],
 credit:{"word":"Photo","url":"","author":"Michelangelo","license":"Public domain","licenseUrl":"https://creativecommons.org/publicdomain/mark/1.0/"}};
RE23.zones={
 face:[{"x0":35,"y0":6,"x1":70,"y1":28}],
 hand:[{"x0":48,"y0":72,"x1":78,"y1":95}],
 sling:[{"x0":15,"y0":18,"x1":48,"y1":42}]
};
var RE24={id:"RE-24",kind:"Fresco wall painting",wide:true,title:"Fingers That Nearly Touch",object:"Creation of Adam",playable:true,
 crumb:"Renaissance Period, circa 1400 C.E. – 1600 C.E.",
 work:"Creation of Adam (from the Sistine Chapel ceiling)",date:"1508–1512 C.E.",location:"Sistine Chapel, Vatican City",artist:"Michelangelo Buonarroti",
 headline:"Look closely at the fresco",
 alt:"A wide fresco panel from a painted ceiling. On the left, Adam reclines nude on a hillside, his torso turned toward the center, one leg bent. He stretches out his left arm with a limp hand. On the right, God the Father — an old man with white beard and hair, in a swirling pink robe — flies through the air, carried by a crowd of angels inside a billowing cloak. God reaches out his right index finger toward Adam’s. A small gap of empty space separates the two fingertips.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Michelangelo-CreationAdam.jpg",
 imageNote:"God reaches out to give life to Adam, the first man in the Bible. A fresco painted on a central panel of the Sistine Chapel ceiling, about 9 by 18 feet (280 × 570 cm). Pope Julius II commissioned Michelangelo to paint the whole ceiling in 1508; he finished in October 1512.",
 detail:{image:"public/images/artworks/Michelangelo-CreationAdam-Reaching.jpg",alt:"A close view of the two hands reaching toward each other across a small gap: God’s right hand firm and extended, Adam’s left hand limp and hanging from the wrist.",caption:"Detail: the two fingertips with the famous gap of about 5 cm between them — called one of the most poignant painted surfaces in all of Western art",credit:{"word":"Detail photo","url":"","author":"Michelangelo","license":"Public domain","licenseUrl":"https://creativecommons.org/publicdomain/mark/1.0/","changes":"Close crop of the fingertips."}},
 detail2:{image:"public/images/artworks/Michelangelo-CreationAdam-Hands.jpg",alt:"A close view of God and the angels on the right half of the fresco: God with long white beard and hair, wrapped in pink robes, surrounded by nude angel figures all carried inside a large billowing cloak.",caption:"Detail: God the Father carried by angels inside a billowing cloak — the shape of the cloak has been read as the outline of a human brain",credit:{"word":"Detail photo","url":"","author":"Michelangelo","license":"Public domain","licenseUrl":"https://creativecommons.org/publicdomain/mark/1.0/","changes":"Close crop of the right-side figures."}},
 size:"",
 intro:"Michelangelo painted this panel in 1511 or 1512 as part of a four-year commission to fresco the whole ceiling of Pope Julius II’s private chapel. He worked lying on his back on wooden scaffolding, with the paint dripping into his eyes. In the Book of Genesis, God creates Adam from dust and breathes life into him. Michelangelo gives the two figures the same proportions and treats them as equal in scale — a Renaissance idea called Christian Humanism, which held that human beings were made in the image of God.",
 context:[{"term":"Imago Dei","pron":"ee-MAH-go DAY-ee","def":"Latin for ‘the image of God.’ A central Christian idea that human beings were made in God’s image and share in his dignity. Michelangelo gives Adam and God the same proportions on this panel."},{"term":"Christian Humanism","pron":"","def":"The Renaissance movement that combined the new Humanist interest in classical Greek and Roman writers with the older Christian faith. Michelangelo was shaped by it."},{"term":"Fresco cycle","pron":"","def":"A series of frescoes painted across the walls or ceiling of a single room, telling connected stories. The Sistine ceiling is one of the most famous of all."}],
 clues:[{"id":"gap","label":"The fingertips’ gap","def":"The small space between God’s and Adam’s outstretched fingers."},{"id":"adam","label":"Adam reclining","def":"The nude figure on the left, waiting to be given life."},{"id":"god","label":"God carried","def":"The old man on the right, flying inside the cloak of angels."}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.",{head:"Choose two.",body:"Write at least one sentence about the feature. Try to use a Word to Know."}],
 closing:"Why do you think Michelangelo left a gap of five centimeters between the two fingers, when he could have let them touch?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. The fingertips’ gap, Adam reclining and God carried are features a detective can carry to the next case.",
 origin:{points:[{"label": "Rome", "sub": "Sistine Chapel, Vatican", "lat": 41.9029, "lon": 12.4545}],map:"public/maps/RE-24.svg",text:"Michelangelo painted this scene on the ceiling of the Sistine Chapel in the Vatican, in Rome, where it remains."},
 sourceNums:[],
 credit:{"word":"Photo","url":"","author":"Michelangelo","license":"Public domain","licenseUrl":"https://creativecommons.org/publicdomain/mark/1.0/"}};
RE24.zones={
 gap:[{"x0":43,"y0":38,"x1":58,"y1":55}],
 adam:[{"x0":5,"y0":30,"x1":45,"y1":90}],
 god:[{"x0":55,"y0":10,"x1":100,"y1":85}]
};
var RE25={id:"RE-25",kind:"Oil painting",title:"Mary Rising in Red",object:"Assumption of the Virgin",playable:true,
 crumb:"Renaissance Period, circa 1400 C.E. – 1600 C.E.",
 work:"Assumption of the Virgin",date:"1516–1518 C.E.",location:"Santa Maria Gloriosa dei Frari, Venice",artist:"Tiziano Vecellio (Titian)",
 headline:"Look closely at the altarpiece",
 alt:"A tall oil painting above a church altar. In three horizontal tiers: at the bottom, twelve apostles gather on a dark plot of ground, arms raised and faces turned upward. In the center, Mary rises on a cloud among a ring of angels, wearing a brilliant red robe, her blue cloak flying out behind her and her hands lifted. At the top, God the Father, golden and bearded, leans down from a burst of yellow light, reaching toward Mary’s crown.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Titian-Assumption.jpg",
 imageNote:"The apostles look up as Mary rises into heaven, where God waits above. An oil painting on wood panel, about 22 feet by 11 feet (690 × 360 cm). It still stands over the main altar of Santa Maria Gloriosa dei Frari in Venice, where Titian painted it and where generations of worshippers have knelt beneath it for more than five centuries.",
 detail:{image:"public/images/artworks/Titian-Assumption-God.jpg",alt:"A close view of God the Father at the top of the painting: a bearded elderly figure in gold robes leaning down from a burst of yellow light, with loose, visible brushwork.",caption:"Detail: God the Father at the top of the painting — Titian’s loose, painterly brushwork is a mark of the Venetian school",credit:{"word":"Detail photo","url":"","author":"Titian","license":"Public domain","licenseUrl":"https://creativecommons.org/publicdomain/mark/1.0/","changes":"Close crop of the upper tier."}},
 detail2:{image:"public/images/artworks/Titian-Assumption-Apostles.jpg",alt:"A close view of the twelve apostles in the lower tier of the painting: a tight group of figures, many with arms raised and faces turned upward toward the rising Mary.",caption:"Detail: the twelve apostles in the lower tier of the painting, cropped from the main image — their reaching gestures turn inward and upward toward the rising Mary",credit:{"word":"Detail photo","url":"","author":"Titian","license":"Public domain","licenseUrl":"https://creativecommons.org/publicdomain/mark/1.0/","changes":"Close crop of the lower tier."}},
 size:"",
 intro:"Titian painted this altarpiece in Venice between 1516 and 1518 for the Franciscan church of Santa Maria Gloriosa dei Frari, where it still stands over the main altar. He was in his early thirties; the painting made his reputation across Europe within a few years. He went on to work for the Holy Roman Emperor Charles V, the French king, the Spanish king, and three popes, counted as the fourth of the great High Renaissance masters after Leonardo, Michelangelo, and Raphael.",
 context:[{"term":"Closed composition","pron":"","def":"An arrangement in which the figures turn inward toward the center of the picture. A compositional ideal of the High Renaissance, later broken by Baroque painters who let figures spill outward toward the viewer."},{"term":"Venetian colorism","pron":"","def":"An approach to painting developed in Venice, favoring rich color and the effects of light over the sharp line and drawing of Florence. Associated with the Venetian school of Titian and his contemporaries."},{"term":"Assumption","pron":"","def":"The Christian subject showing the Virgin Mary (Mary, the mother of Jesus) taken up to heaven, body and soul, at the end of her earthly life. One of the main scenes of Mary’s life in Christian art."}],
 clues:[{"id":"closed","label":"Closed composition","def":"The figures and gestures turning inward toward the center."},{"id":"color","label":"Venetian color","def":"The brilliant reds, blues, and gold throughout."},{"id":"mary","label":"Mary rising","def":"Mary at the center, carried upward by angels."}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.",{head:"Choose two.",body:"Write at least one sentence about the feature. Try to use a Word to Know."}],
 closing:"What is Titian doing with color that none of the Florentine painters you have met would have done?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. Closed composition, Venetian color and Mary rising are features a detective can carry to the next case.",
 origin:{points:[{"label": "Venice", "sub": "Santa Maria Gloriosa dei Frari", "lat": 45.437, "lon": 12.3263}],map:"public/maps/RE-25.svg",text:"Titian painted this altarpiece for the Frari church in Venice, where it still stands over the main altar."},
 sourceNums:[],
 credit:{"word":"Photo","url":"","author":"Titian","license":"Public domain","licenseUrl":"https://creativecommons.org/publicdomain/mark/1.0/"}};
RE25.zones={
 closed:[{"x0":5,"y0":10,"x1":95,"y1":95}],
 color:[{"x0":30,"y0":35,"x1":70,"y1":70}],
 mary:[{"x0":35,"y0":32,"x1":65,"y1":68}]
};
var RE26={id:"RE-26",kind:"Oil painting",title:"A Deposition That Floats",object:"Deposition from the Cross",playable:true,
 crumb:"Renaissance Period, circa 1400 C.E. – 1600 C.E.",
 work:"Deposition from the Cross",date:"1525–1528 C.E.",location:"Capponi Chapel, Santa Felicita, Florence",artist:"Jacopo da Pontormo",
 headline:"Look closely at the altarpiece",
 alt:"A tall oil altarpiece without a cross, a tomb, a ground line, or a clear setting. Figures in pink, blue and acid-green robes float together, their bodies twisted into S-shapes. In the center, the limp body of Christ is carried by a figure crouched on tiptoe. Around him, grieving women turn and lean. Mary swoons at the upper right, a blue-and-pink figure turning away in the foreground.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Pontormo-Deposition.jpg",
 imageNote:"Mourners carry the dead body of Christ, taken down from the cross. An oil painting on a tall arched panel, about 10 feet by 6.5 feet (313 × 192 cm), still hanging over the altar of the Capponi family chapel in the Florentine church of Santa Felicita, where Pontormo painted it to be seen by worshippers kneeling at the altar below.",
 detail:{image:"public/images/artworks/Pontormo-Deposition-D1.jpg",alt:"A close view of three long, narrow hands reaching across the center of the painting: pale, with long tapered fingers, overlapping one another.",caption:"Detail: three hands reaching across the center of the painting — the long, tapered fingers typical of Pontormo and his generation",credit:{"word":"Detail photo","url":"","author":"Jacopo da Pontormo","license":"Public domain","licenseUrl":"https://creativecommons.org/publicdomain/mark/1.0/","changes":"Close crop of the central hands."}},
 detail2:{image:"public/images/artworks/Pontormo-Deposition-D2.jpg",alt:"A close view of Mary at the center of the painting: her face drawn and wet with tears, her mouth slightly open. In front of her, a young woman in a pink dress turns her back to the viewer.",caption:"Detail: Mary, the mother of Jesus, at the center of the painting, her face drawn and wet with tears, with a young woman in pink turning before her",credit:{"word":"Detail photo","url":"","author":"Jacopo da Pontormo","license":"Public domain","licenseUrl":"https://creativecommons.org/publicdomain/mark/1.0/","changes":"Close crop of the central group."}},
 size:"",
 intro:"Jacopo da Pontormo painted this altarpiece in Florence between 1525 and 1528 for the Capponi family chapel at the church of Santa Felicita, where it still hangs today. He was one of the leading figures of a new generation of Florentine painters called the Mannerists, who worked in the shadow of Michelangelo and Raphael. The painting shows a scene often called the Deposition — the moment Christ’s body is taken down from the cross.",
 context:[{"term":"Mannerism","pron":"","def":"An art movement in Europe from about 1520 to 1580. Mannerist artists broke with the calm balance of High Renaissance art."},{"term":"Figura serpentinata","pron":"feh-GOO-rah ser-pen-tee-NAH-tah","def":"Italian for ‘serpentine figure.’ A twisting, S-shaped human pose favored by Mannerist artists."},{"term":"Altarpiece","pron":"","def":"A large painting or carving placed above and behind the altar in a Christian church, often made of several joined panels that can open and close."}],
 clues:[{"id":"serp","label":"Figura serpentinata","def":"The twisting, S-shaped poses of the figures."},{"id":"acid","label":"Acid palette","def":"The bright pinks, blues, and greens."},{"id":"elong","label":"Elongated bodies","def":"The stretched proportions of the figures."}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.",{head:"Choose two.",body:"Write at least one sentence about the feature. Try to use a Word to Know."}],
 closing:"Review Titian’s Assumption, painted only a few years earlier. How is Pontormo pulling against the ideals Titian worked within?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. Figura serpentinata, Acid palette and Elongated bodies are features a detective can carry to the next case.",
 closingRefs:[{link:"Titian’s Assumption",id:"RE-25"}],
 origin:{points:[{"label": "Florence", "sub": "Santa Felicita", "lat": 43.7665, "lon": 11.2525}],map:"public/maps/RE-26.svg",text:"Pontormo painted this altarpiece for the Capponi Chapel in the church of Santa Felicita in Florence, where it still hangs."},
 sourceNums:[],
 credit:{"word":"Photo","url":"","author":"Jacopo da Pontormo","license":"Public domain","licenseUrl":"https://creativecommons.org/publicdomain/mark/1.0/"}};
RE26.zones={
 serp:[{"x0":10,"y0":15,"x1":90,"y1":95}],
 acid:[{"x0":10,"y0":10,"x1":90,"y1":95}],
 elong:[{"x0":10,"y0":10,"x1":90,"y1":95}]
};
var RE27={id:"RE-27",kind:"Oil painting",title:"Mary With a Neck Like a Swan",object:"Madonna of the Long Neck",playable:true,
 crumb:"Renaissance Period, circa 1400 C.E. – 1600 C.E.",
 work:"Madonna of the Long Neck",date:"about 1534–1540 C.E.",location:"Uffizi Gallery, Florence",artist:"Girolamo Francesco Maria Mazzola (Parmigianino)",
 headline:"Look closely at the altarpiece",
 alt:"A tall oil altarpiece. In the center, Mary sits with an unnaturally long neck and elongated body, dressed in a shimmering blue-grey gown. A large sleeping infant Christ stretches across her lap, his body limp. On the left, a group of elegant adolescent angels press forward with a tall urn. In the lower right, a tiny figure of Saint Jerome stands unfinished beside the base of a single marble column; the rest of the setting fades out, incomplete.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Parmigianino-LongNeck.jpg",
 imageNote:"Mary holds the sleeping infant Jesus across her lap as angels crowd in beside her. An oil painting on wood panel, about 7 feet by 4.5 feet (219 × 135 cm). The lower edge and the small figure of Saint Jerome at the lower right are unfinished — Parmigianino died in 1540 before completing the work.",
 detail:{image:"public/images/artworks/Parmigianino-LongNeck-D1.jpg",alt:"A close view of the sleeping Christ child stretched across Mary’s lap, limp and overlong, with the attendant angels pressed in from the left of the painting.",caption:"Detail: the sleeping Christ child stretched across Mary’s lap, with the attendant angels at the left of the painting",credit:{"word":"Detail photo","url":"https://commons.wikimedia.org/wiki/File:Parmigianino_015.jpg","author":"Francesco Bini","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","changes":"Close crop from a photograph of the altarpiece."}},
 detail2:{image:"public/images/artworks/Parmigianino-LongNeck-D2.jpg",alt:"A close view of Mary’s right hand and forearm: long slender fingers, an elongated wrist. The hand is drawn much longer than life.",caption:"Detail: Mary’s right hand and forearm — fingers and wrist drawn much longer than life",credit:{"word":"Detail photo","url":"https://commons.wikimedia.org/wiki/File:Parmigianino_015.jpg","author":"Francesco Bini","license":"CC BY-SA 4.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/4.0/","changes":"Close crop from a photograph of the altarpiece."}},
 size:"",
 intro:"Parmigianino painted this altarpiece in the Italian city of Parma between 1534 and 1540 for a private chapel in the church of Santa Maria dei Servi. He died in 1540 before finishing the painting, as the incomplete lower edge and the small figure of Saint Jerome at the right show. The painting passed to the Medici family in Florence in the 17th century and hangs today in the Uffizi Gallery, considered one of the clearest statements of Mannerist taste.",
 context:[{"term":"Grazia","pron":"GRAHT-syah","def":"Italian for ‘grace’ or ‘elegance.’ A central ideal of Mannerist art: refined, poised, slightly artificial beauty."},{"term":"Elongation","pron":"","def":"The stretching of figures and features beyond natural proportion, favored by Mannerist painters."},{"term":"Madonna","pron":"","def":"Italian for ‘my lady.’ The Christian subject showing Mary, the mother of Jesus, usually with the Christ child."}],
 clues:[{"id":"grazia","label":"Grazia","def":"The poised, elegant postures of the figures."},{id:"elong",label:"Mary’s neck, body and fingers",def:"How do the proportions of Mary’s neck, body and hands compare with a real person’s?"},{"id":"infant","label":"Oversized infant","def":"The large baby across Mary’s lap."}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.",{head:"Choose two.",body:"Write at least one sentence about the feature. Try to use a Word to Know."}],
 closing:"Mannerist painters knew the High Renaissance ideals — they chose to bend them. Why would an artist bend ideals he already knew how to follow?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. Grazia, Elongation and Oversized infant are features a detective can carry to the next case.",
 origin:{points:[{"label": "Parma", "sub": "northern Italy", "lat": 44.8015, "lon": 10.3279}],map:"public/maps/RE-27.svg",text:"Parmigianino painted this altarpiece in Parma, in northern Italy, for a private chapel. It is now in the Uffizi in Florence."},
 sourceNums:[],
 credit:{"word":"Photo","url":"","author":"Parmigianino","license":"Public domain","licenseUrl":"https://creativecommons.org/publicdomain/mark/1.0/"}};
RE27.zones={
 grazia:[{"x0":10,"y0":10,"x1":90,"y1":90}],
 elong:[{"x0":40,"y0":15,"x1":65,"y1":70}],
 infant:[{"x0":25,"y0":45,"x1":70,"y1":85}]
};
var RE28={id:"RE-28",kind:"Architecture",title:"A Villa with Four Faces",object:"Villa Rotonda",playable:true,
 crumb:"Renaissance Period, circa 1400 C.E. – 1600 C.E.",
 work:"Villa Rotonda (Villa Almerico–Capra)",date:"1566–1570 C.E.",location:"hilltop outside Vicenza, Italy",artist:"Andrea Palladio",
 headline:"Look closely at the villa",
 alt:"A country villa seen from one corner. Two columned entrance porches with triangular pediments are visible, one on each visible face. A small shallow dome rises above the center of the building. Classical statues stand along the edges of each pediment. Green lawn in the foreground, grey-blue sky behind.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Palladio-Rotonda.jpg",
 imageNote:"A country villa built of stone and stucco, about 80 feet square at the base of its porticos. Two of the four identical porticos are visible in the view above; the central hall rises into a shallow dome at the heart of the villa.",
 detail:{image:"public/images/artworks/Palladio-Rotonda-Section.jpg",alt:"An architectural section drawing of the villa, showing a cross-section cut through the center: the round central hall rising into the dome, with the two opposite porticos and their staircases on either side.",caption:"Detail: an architectural section cut through the villa, showing the central domed hall and the staircases of two opposite porticos",credit:{"word":"Detail","url":"","author":"after Vincenzo Scamozzi","license":"Public domain","licenseUrl":"https://creativecommons.org/publicdomain/mark/1.0/","changes":"Historical engraving of the villa’s cross-section, published 1778."}},
 detail2:{image:"public/images/artworks/Palladio-Rotonda-Plate.jpg",alt:"A page from Palladio’s Four Books of Architecture (1570). The top half shows the villa’s floor plan: a round central hall with four identical porticos radiating out, one on each face. The bottom half shows the front elevation.",caption:"Detail: the page from Palladio’s Four Books of Architecture (Venice, 1570), showing the floor plan (top — four porticos radiating from the central circular hall) and the front elevation (bottom)",credit:{"word":"Detail","url":"","author":"Andrea Palladio, I Quattro Libri dell’Architettura (Venice, 1570), Book 2, page 19","license":"Public domain","licenseUrl":"https://creativecommons.org/publicdomain/mark/1.0/","changes":"Plate from the Metropolitan Museum of Art, Open Access collection."}},
 size:"",
 intro:"Andrea Palladio designed this country villa in the Veneto for Paolo Almerico, a retired canon of the papal court, on a hilltop just outside the town of Vicenza. Construction began in 1566, in a tradition of centrally planned Renaissance buildings that stretched back to Bramante’s Tempietto of sixty years earlier. Palladio died in 1580 before the villa was finished; his pupil Vincenzo Scamozzi completed it. Palladio had already published the design in his Four Books of Architecture in 1570, and the book carried his villa to architects across Europe for the next 250 years — including Thomas Jefferson, who studied it while designing Monticello.",
 context:[{"term":"Villa","pron":"","def":"A country residence of a wealthy Renaissance family, usually with land or a garden attached. Distinct from a palazzo, which is a town or urban residence."},{"term":"Portico","pron":"POR-ti-koh","def":"A roofed entrance porch supported by columns. A feature of ancient Greek and Roman temples carried forward into Renaissance architecture."},{"term":"Central plan","pron":"","def":"A building organized symmetrically around a central point, so that it looks the same from each of its main directions. The alternative is the longitudinal plan, with one long axis, used in most Christian churches."}],
 clues:[{"id":"portico","label":"Portico","def":"A columned entrance porch on the front of the villa."},{"id":"dome","label":"Dome","def":"The round roof at the center of the villa."},{"id":"pediment","label":"Pediment","def":"The triangular gable above the portico, topped with statues."}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.",{head:"Choose two.",body:"Write at least one sentence about the feature. Try to use a Word to Know."}],
 closing:"Review Bramante’s Tempietto. What has Palladio done with the central plan that Bramante did not?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. Portico, Dome and Pediment are features a detective can carry to the next case.",
 closingRefs:[{link:"Bramante’s Tempietto",id:"RE-07"}],
 origin:{points:[{"label": "Vicenza", "sub": "Veneto, Italy", "lat": 45.5317, "lon": 11.5602}],map:"public/maps/RE-28.svg",text:"Palladio designed the villa for a hilltop just outside Vicenza, in northern Italy, where it still stands."},
 sourceNums:[],
 credit:{"word":"Photo","url":"https://commons.wikimedia.org/wiki/File:Villa_Rotonda_side(2).jpg","author":"Hans A. Rosbach","license":"CC BY-SA 3.0","licenseUrl":"https://creativecommons.org/licenses/by-sa/3.0/"}};
RE28.zones={
 portico:[{"x0":48,"y0":28,"x1":85,"y1":82}],
 dome:[{"x0":35,"y0":12,"x1":58,"y1":36}],
 pediment:[{"x0":55,"y0":25,"x1":85,"y1":42}]
};
var RE29={id:"RE-29",kind:"Oil painting",title:"The Painter as Gentleman",object:"Self-Portrait at Twenty-Six",playable:true,
 crumb:"Renaissance Period, circa 1400 C.E. – 1600 C.E.",
 work:"Self-Portrait at Twenty-Six",date:"1498 C.E.",location:"Museo del Prado, Madrid",artist:"Albrecht Dürer",
 headline:"Look closely at the self-portrait",
 alt:"A tall oil portrait. A young man in his mid-twenties faces three-quarters toward the viewer, auburn hair falling in long curls past his shoulders. He wears a black-and-white striped soft cap with a long tassel, a striped silk gown with gold trim, kid-leather gloves, and a twisted cord around his shoulders. Through a window on the right, a distant landscape of blue Alpine mountains is visible. A gold inscription with a date sits in the upper right.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Durer-Self26.jpg",
 imageNote:"A young artist poses in fine clothes beside a window that looks out on mountains. An oil painting on wood panel, about 20 by 16 inches (52 × 41 cm). The inscription at the upper right gives the date 1498, the artist’s name, and his age — twenty-six.",
 detail:{image:"public/images/artworks/Durer-Self26-Inscription.jpg",alt:"A close view of the gold inscription at the upper right of the painting: the date 1498, three lines of German script, and the AD monogram beneath.",caption:"Detail: the gold inscription at the upper right — the date 1498, the German text ‘das malt ich nach meiner gestalt / Ich was sex und zwenzig Jor alt’ (‘I painted this after my own appearance; I was twenty-six years old’), and Dürer’s AD monogram",credit:{"word":"Detail photo","url":"","author":"Albrecht Dürer","license":"Public domain","licenseUrl":"https://creativecommons.org/publicdomain/mark/1.0/","changes":"Close crop of the inscription."}},
 detail2:{image:"public/images/artworks/Durer-Self26-Eyes.jpg",alt:"A close view of the painter’s eyes in extreme close-up. A fine web of hairline cracks — the age of the paint — crosses the surface.",caption:"Detail: Dürer’s eyes in extreme close-up — the fine web of cracks across the paint surface is more than five hundred years of age showing through",credit:{"word":"Detail photo","url":"","author":"Albrecht Dürer","license":"Public domain","licenseUrl":"https://creativecommons.org/publicdomain/mark/1.0/","changes":"Close crop of the eyes."}},
 size:"",
 intro:"Albrecht Dürer painted this self-portrait in Nuremberg in 1498, when he was 26 years old, just after his first trip to Venice. He was already running one of Europe’s most successful printmaking workshops, selling his woodcuts and engravings as far south as Spain and Italy — his fame had spread through prints before any of his paintings left German lands. The panel entered the Spanish royal collection in the seventeenth century and hangs today in the Prado in Madrid.",
 context:[{"term":"Self-portrait","pron":"","def":"A picture an artist makes of their own face. Renaissance artists began making them more often as the social position of the painter in Europe rose."},{"term":"Engraving","pron":"","def":"A print made by cutting lines into a copper plate, inking those lines, and pressing paper onto the plate. One plate produces many identical copies."},{"term":"Monogram","pron":"","def":"An artist’s name worked into a small design of combined letters, used as a signature. Renaissance printmakers began using them as prints carried their names across Europe."}],
 clues:[{"id":"self","label":"Self-portrait","def":"The painter’s own face and figure at the center of the panel."},{"id":"alps","label":"Alpine landscape","def":"The mountainous view through the window at right."},{"id":"inscr","label":"Inscription","def":"The gold writing with the AD monogram, upper right."}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.",{head:"Choose two.",body:"Write at least one sentence about the feature. Try to use a Word to Know."}],
 closing:"Dürer paints himself like an Italian gentleman, not a working German craftsman. What do you think he was claiming?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. Self-portrait, Alpine landscape and Inscription are features a detective can carry to the next case.",
 origin:{points:[{"label": "Nuremberg", "sub": "southern Germany", "lat": 49.4521, "lon": 11.0767}],map:"public/maps/RE-29.svg",text:"Dürer painted this self-portrait in Nuremberg, in southern Germany, in 1498. It is now in the Prado in Madrid."},
 sourceNums:[],
 credit:{"word":"Photo","url":"","author":"Albrecht Dürer","license":"Public domain","licenseUrl":"https://creativecommons.org/publicdomain/mark/1.0/"}};
RE29.zones={
 self:[{"x0":22,"y0":5,"x1":80,"y1":98}],
 alps:[{"x0":78,"y0":22,"x1":98,"y1":50}],
 inscr:[{"x0":70,"y0":35,"x1":90,"y1":50}]
};
var RE30={id:"RE-30",kind:"Oil painting",wide:true,title:"A Portrait That Hides a Skull",object:"The Ambassadors",playable:true,
 crumb:"Renaissance Period, circa 1400 C.E. – 1600 C.E.",
 work:"The Ambassadors",date:"1533 C.E.",location:"National Gallery, London",artist:"Hans Holbein the Younger",
 headline:"Look closely at the portrait",
 alt:"A nearly square oil painting of two men standing full-length on either side of a two-tiered shelf of objects. On the left, a bearded man in a black fur-trimmed robe with a pink silk shirt, a gold chain across his chest; on the right, a younger man in a dark brown fur robe resting his elbow on books. On the top shelf: a celestial globe, a polyhedral sundial, and other astronomical instruments. On the bottom shelf: a terrestrial globe, a lute, an open hymnal, a flute case, and books. Across the tiled floor in the foreground, a long, distorted grey shape stretches at an angle — an anamorphic skull.",
 enlarge:"Enlarge image",
 image:"public/images/artworks/Holbein-Ambassadors.jpg",
 imageNote:"Two French ambassadors stand on either side of a shelf crowded with books and instruments. An oil painting on wood panel, about 6 feet 10 inches square (207 × 209 cm) — nearly life-size. Dinteville stands at the left, de Selve at the right, with a two-tiered shelf of objects between them and a stretched form across the tiled floor in the foreground.",
 detail:{image:"public/images/artworks/Holbein-Ambassadors-TopShelf.jpg",alt:"A close view of the top shelf: a celestial globe showing the stars, a polyhedral sundial, and several brass instruments for measuring the heavens, on a red oriental rug.",caption:"Detail: the objects on the top shelf — a celestial globe showing the stars, a polyhedral sundial, and several instruments for measuring the heavens",credit:{"word":"Detail photo","url":"","author":"Hans Holbein the Younger","license":"Public domain","licenseUrl":"https://creativecommons.org/publicdomain/mark/1.0/","changes":"Close crop of the upper shelf."}},
 detail2:{image:"public/images/artworks/Holbein-Ambassadors-Skull.jpg",alt:"A close view of the anamorphic skull as it appears from the right side of the painting at an acute angle — the stretched grey form on the floor resolves into a proper skull.",caption:"Detail: the anamorphic skull as it appears from the right side of the painting at an acute angle — the stretched grey form on the floor resolves into a skull",credit:{"word":"Detail photo","url":"","author":"Hans Holbein the Younger","license":"Public domain","licenseUrl":"https://creativecommons.org/publicdomain/mark/1.0/","changes":"Photographed from the oblique viewing angle."}},
 size:"",
 intro:"Hans Holbein the Younger painted this double portrait in London in 1533 for Jean de Dinteville, the French ambassador to the court of Henry VIII. The other figure is Georges de Selve, the young bishop of Lavaur, who had come to London that year on a diplomatic visit. Holbein was becoming the most sought-after portrait painter of the Tudor court; he died in London of plague in 1543. The painting hung for centuries at Dinteville’s family chateau in Burgundy and was bought by the National Gallery in London in 1890.",
 context:[{"term":"Anamorphosis","pron":"an-uh-MOR-fuh-sis","def":"A distorted image that resolves into a recognizable form only when viewed from a specific angle, usually acute from one side."},{"term":"Vanitas","pron":"VAN-i-tas","def":"A Northern Renaissance and Baroque picture whose objects — skulls, candles, clocks, flowers — remind the viewer that life is brief."},{"term":"Still life","pron":"","def":"A picture of arranged inanimate objects (fruit, flowers, books, musical instruments) rather than of people or landscapes."}],
 clues:[{"id":"amb","label":"The ambassadors","def":"The two men standing on either side of the shelves."},{"id":"still","label":"Still life","def":"The objects arranged on the two shelves between them."},{"id":"skull","label":"Anamorphic skull","def":"The stretched grey form across the tiled floor in the foreground."}],
 steps:["Click a feature box below, then click where you identify the feature on the image. Examine and identify all three features.",{head:"Choose two.",body:"Write at least one sentence about the feature. Try to use a Word to Know."}],
 closing:"Holbein painted the two ambassadors with every instrument of human knowledge between them — and then painted a stretched skull across the floor. What did he want the viewer to think, standing in front of this?",
 bonus:{points:5,prompt:"For 5 bonus points, add any additional observations about the work in general, or question(s) you would like to pursue later.",placeholder:""},
 guide:"Evidence filed. The ambassadors, Still life and Anamorphic skull are features a detective can carry to the next case.",
 origin:{points:[{"label": "London", "sub": "court of Henry VIII", "lat": 51.5072, "lon": -0.1276}],map:"public/maps/RE-30.svg",text:"Holbein painted this double portrait in London in 1533, while the French ambassador was at the court of Henry VIII. It is still in London."},
 sourceNums:[],
 credit:{"word":"Photo","url":"","author":"Hans Holbein the Younger","license":"Public domain","licenseUrl":"https://creativecommons.org/publicdomain/mark/1.0/"}};
RE30.zones={
 amb:[{"x0":5,"y0":15,"x1":95,"y1":90}],
 still:[{"x0":25,"y0":28,"x1":75,"y1":72}],
 skull:[{"x0":15,"y0":78,"x1":85,"y1":98}]
};

window.DECKS[2].vocab=[{id:"VOC-RE-2",after:7,word:"Contrapposto",crumb:"Renaissance Period, circa 1400 C.E. – 1600 C.E.",pron:"kon-truh-POS-toh",def:"A standing pose in which a figure rests its weight on one leg, letting the other leg relax. The hips tilt toward the weight-bearing side and the shoulders tilt the other way, so the body makes a gentle S-curve. Ancient Greek sculptors invented the pose; Italian Renaissance sculptors revived it after a thousand years of stiffer, frontal figures.",look:["Does the figure stand with its weight on one leg, letting the other leg bend or relax?","Do the hips tilt one way and the shoulders tilt the other way, so the body curves gently?","Does the figure look like it could take a step forward, instead of standing stiffly facing front?"],example:{id:"RE-15", "history": "Donatello’s David is generally dated to the late 1430s or 1440s. It was displayed in the Medici palace courtyard by 1469.",points:["The figure’s weight rests on one leg, with the other leg bent at the knee — look how the hip on the weight-bearing side rises higher than the other.","The shoulders tilt in the opposite direction from the hips, so the torso curves softly from one side to the other.","The whole body looks still but ready to move — that is what contrapposto gives a figure that stiff frontal figures from earlier medieval sculpture do not have."]},sourceNums:[],recognize:{prompt:"For 3 bonus points, identify this work. You have seen it before.",points:3,correct:2,options:[{"case":"RE-02"},{"case":"RE-01"},{"case":"RE-15"}]}},{id:"VOC-11",after:15,word:"Perspective",crumb:"Renaissance Period, circa 1400 C.E. – 1600 C.E.",def:"A technique Italian Renaissance artists worked out for showing deep space on a flat surface. Lines along floors, walls and ceilings appear to run toward a single point on the horizon — the vanishing point — and figures and objects farther back are drawn smaller, as the eye sees them.",look:["Do the lines of a floor, wall or ceiling seem to run toward one spot in the picture?","Do figures and objects farther back look smaller than those in front?","Can you find where the running lines meet — the vanishing point?"],example:{id:"RE-08", "history": "Masaccio painted the Holy Trinity in the church of Santa Maria Novella in Florence around 1427.",points:["The square panels of the painted coffered ceiling run back toward one spot inside the chapel — that spot is the vanishing point, placed at the eye level of a standing viewer so the flat wall seems to open into deep space.","The painted columns and round arch build the illusion of a chapel receding into the wall, even though the whole fresco is flat.","God the Father, standing far back inside the chapel, is drawn smaller than the kneeling donors at the front — the eye reads the chapel as a deep real space behind the surface of the wall."]},sourceNums:[],recognize:{prompt:"For 3 bonus points, identify this work. You have seen it before.",points:3,correct:1,options:[{"case":"RE-14"},{"case":"RE-08"},{"case":"RE-21"}]}},{id:"VOC-RE-3",after:22,word:"Sfumato",crumb:"Renaissance Period, circa 1400 C.E. – 1600 C.E.",pron:"sfoo-MAH-toh",def:"An Italian Renaissance painting technique that blends colors and tones so softly that no lines or hard edges remain. Forms seem to emerge from and dissolve into shadow, ‘like smoke’ — the literal meaning of the Italian word sfumato.",look:["Do the edges of faces, lips and eyes fade softly into the surrounding skin and shadow, rather than meeting a hard line?","Does the skin seem modeled in continuous tones, with no outline marking where light meets shadow?","Do the far parts of the picture look softer, almost misty, as if seen through a thin veil of air?"],example:{id:"RE-11", "history": "The sitter is generally identified as Lisa Gherardini. Leonardo worked on the portrait in the early sixteenth century, and it is now in the Louvre.",points:["The corners of her mouth fade into soft shadow without a clear outline. That is why her smile seems to change as you keep looking.","The edges of her eyes dissolve into her brow and cheek shadows — no hard line tells you where one ends and the next begins.","The transition from the light on her forehead and cheek to the shadow at her jaw is continuous, with no visible dividing line between light and dark."]},sourceNums:[],recognize:{prompt:"For 3 bonus points, identify this work. You have seen it before.",points:3,correct:1,options:[{"case":"RE-16"},{"case":"RE-11"},{"case":"RE-21"}]}},{id:"VOC-RE-4",after:30,word:"Classical revival",crumb:"Renaissance Period, circa 1400 C.E. – 1600 C.E.",def:"The deliberate return of Renaissance artists and architects to the forms and ideas of ancient Greece and Rome. Classical columns, round arches, domes, pediments and balanced human figures replace the pointed arches and stylized figures of the Middle Ages. This return is what gives the Renaissance its name — the French word for ‘rebirth.’",look:["Does the building use ancient Greek or Roman forms — columns, round arches, pediments, domes?","Is the composition symmetrical and balanced, with matching elements on both sides of a central axis?","Does the work look as if it belongs to the ancient world, not to the medieval one before it?"],example:{id:"RE-28", "history": "Andrea Palladio designed the Villa Rotonda near Vicenza as a country residence. He published its plan in his Four Books of Architecture, helping his ideas reach later architects.",points:["The plan shows four identical porticos — columned entrances with triangular pediments — radiating out from a central round hall, one on each face of the villa. The porticos quote directly from the fronts of ancient Roman temples.","At the heart of the plan is the round central hall, under a dome whose shape goes back to the Pantheon in Rome, built about 1,400 years earlier.","The plan shows perfect four-way symmetry: from the central hall, the four porticos extend identically in all four directions. A classical ideal of geometric balance."]},sourceNums:[],recognize:{prompt:"For 3 bonus points, identify this work. You have seen it before.",points:3,correct:2,options:[{"case":"RE-07"},{"case":"RE-03"},{"case":"RE-28"}]}}];
window.DECKS[2].cards[0]=RE03;
window.DECKS[2].cards[1]=RE07;
window.DECKS[2].cards[2]=RE12;
window.DECKS[2].cards[3]=RE02;
window.DECKS[2].cards[4]=RE01;
window.DECKS[2].cards[5]=RE15;
window.DECKS[2].cards[6]=RE05;
window.DECKS[2].cards[7]=RE23;
window.DECKS[2].cards[8]=RE21;
window.DECKS[2].cards[9]=RE13;
window.DECKS[2].cards[10]=RE14;
window.DECKS[2].cards[11]=RE08;
window.DECKS[2].cards[12]=RE19;
window.DECKS[2].cards[13]=RE22;
window.DECKS[2].cards[14]=RE16;
window.DECKS[2].cards[15]=RE10;
window.DECKS[2].cards[16]=RE24;
window.DECKS[2].cards[17]=RE11;
window.DECKS[2].cards[18]=RE06;
window.DECKS[2].cards[19]=RE20;
window.DECKS[2].cards[20]=RE28;
window.DECKS[2].cards[21]=RE29;
window.DECKS[2].cards[22]=RE18;
window.DECKS[2].cards[23]=RE04;
window.DECKS[2].cards[24]=RE17;
window.DECKS[2].cards[25]=RE09;
window.DECKS[2].cards[26]=RE25;
window.DECKS[2].cards[27]=RE27;
window.DECKS[2].cards[28]=RE26;
window.DECKS[2].cards[29]=RE30;

// Renaissance observation-first cards: first ten works in deck order.
RE03.context.push({term:'Negative space',pron:'',def:'The open space around and between the main forms in a work of art.'});
RE03.detail.credit.changes='Cropped.';
RE03.backward={scale:{measurement:'The arcade extends along the front of a building made to shelter children.',setting:'The Ospedale degli Innocenti faces a public square in Florence.'},material:{text:'Gray pietra serena stone defines the columns and arches against pale plaster. The blue-and-white roundels are glazed terracotta.'},detail2Caption:'An interior courtyard; the modern sculpture was added later.',synthesis:{subhead:'How can architecture serve a community?',title:'A Hospital for Children',text:['Florence’s silk workers’ guild supported the Ospedale degli Innocenti, an institution established to care for children. Filippo Brunelleschi designed its celebrated arcade in the early fifteenth century.','The repeated arches, columns and measured spaces draw on forms associated with ancient architecture. The foundling roundels were added later in the century.']}};
RE07.backward={scale:{measurement:'The Tempietto is a small circular monument rather than a large church.',setting:'It stands in a courtyard at San Pietro in Montorio in Rome.'},material:{text:'Stone columns surround a round central chamber, with a dome above. A separate floor plan shows the building from above.'},detail2Caption:'Floor plan, seen from above.',synthesis:{subhead:'Why design a building around a circle?',title:'Bramante’s Tempietto',text:['Donato Bramante designed this small monument at a site traditionally associated with Saint Peter’s martyrdom. Its dating is usually placed around 1502, though aspects of the building’s history remain debated.','The circular plan and surrounding columns recall ancient architecture. Compare the photograph with the plan to see how the parts are arranged around a center.']}};
RE12.backward={scale:{measurement:'The dome spans the crossing of Florence Cathedral.',setting:'It rises above Santa Maria del Fiore in Florence.'},material:{text:'Brunelleschi’s structure combines masonry shells, ribs and brickwork. The second detail shows a modern reconstruction, not the cathedral itself.'},detail2Caption:'A modern reconstruction of the dome’s brickwork.',synthesis:{subhead:'How can builders span such a wide space?',title:'Brunelleschi’s Dome',text:['Filippo Brunelleschi directed construction of the cathedral’s dome between 1420 and 1436. Builders faced the challenge of spanning a large opening high above the floor.','The dome uses inner and outer shells, with masonry ribs and brickwork. A herringbone pattern helped stabilize the masonry during construction. The lantern was completed later.']}};
RE02.backward={scale:{measurement:'The marble figure is approximately life-size.',setting:'Originally made for a niche at Orsanmichele in Florence, the original is now at the Bargello museum.'},material:{text:'Donatello carved the figure in marble, shaping the armor, cloak and shield from stone.'},synthesis:{subhead:'How can a figure seem ready to move?',title:'Donatello’s Saint George',text:['Florence’s armorers and sword makers commissioned this figure of Saint George for the outside of Orsanmichele. It stood where people passing through the city could see it.','The saint carries a shield and wears armor suited to his role as a soldier saint. Compare his stance with medieval figures you have examined.']}};
RE01.backward={scale:{measurement:'The competition panel is about 53 by 43 centimeters (21 by 17 inches).',setting:'It is preserved at the Bargello museum in Florence.'},material:{text:'Ghiberti cast the relief in bronze and gilded its surface. The door photograph shows the later commission, not the competition panel.'},detailCaption:'The later North Doors of the Florence Baptistery.',synthesis:{subhead:'What happens when artists compete?',title:'A Panel for a Competition',text:['In 1401–02 artists made panels showing the Sacrifice of Isaac for a competition to design doors for the Florence Baptistery. The surviving entries include works by Lorenzo Ghiberti and Filippo Brunelleschi.','Ghiberti went on to make the Baptistery’s North Doors. The additional image shows those later doors, allowing you to compare a single trial panel with a much larger commission.']}};
RE15.backward={scale:{measurement:'The bronze statue is approximately 158 centimeters (about 5 feet 2 inches) tall.',setting:'The sculpture is now in the Bargello museum in Florence.'},material:{text:'Donatello made the figure in cast bronze. The second detail shows the base of the statue, below the area in the main photograph.'},detail2Caption:'The base of the statue.',synthesis:{subhead:'How can artists show an unexpected hero?',title:'Donatello’s Bronze David',text:['Donatello’s David is generally dated to the late 1430s or 1440s, although its exact date and original commission are uncertain. It was displayed in the Medici palace courtyard by 1469.','The biblical David defeated the giant Goliath. Donatello’s sculpture shows the young victor after the encounter; Goliath’s head appears beneath his foot in the separate detail.']}};
RE05.backward={scale:{measurement:'The sculpture is about 174 centimeters high and 195 centimeters wide.',setting:'It is in Saint Peter’s Basilica in Vatican City.'},material:{text:'Michelangelo carved the group from marble, giving skin and drapery different surface treatments.'},synthesis:{subhead:'How can stone suggest tenderness?',title:'Michelangelo’s Pietà',text:['A French cardinal commissioned the young Michelangelo to make this sculpture for a chapel in Rome. A pietà shows Mary with the body of her son Jesus after his death.','The work brings two figures together in one marble group. Consider how their arrangement and the treatment of the stone shape your response to the scene.']}};
RE23.backward={scale:{measurement:'The sculpture, including its base, is about 5.17 meters (17 feet) tall.',setting:'The original is in Florence’s Galleria dell’Accademia.'},material:{text:'Michelangelo carved the figure from a large block of white marble that other sculptors had begun to work.'},synthesis:{subhead:'How can a figure represent a city?',title:'Michelangelo’s David',text:['Michelangelo worked on David from 1501 to 1504. Although first intended for Florence Cathedral, it was placed outside the city’s seat of government, Palazzo Vecchio.','For Florentines, David could stand for the strength and independence of their city. Compare this figure with Donatello’s earlier bronze David and consider the different moments each artist chose.']}};
RE23.context.push({term:'Canon',pron:'',def:'A group of works or artists widely considered important in a field of study.'});
RE23.backward.synthesis.text.push('Michelangelo’s David has become part of the Western art history canon, though scholars continue to reconsider which works and artists that history includes.');
RE21.backward={scale:{measurement:'The painting measures about 68 by 81 centimeters (27 by 32 inches).',setting:'It is in the Pinacoteca di Brera in Milan.'},material:{text:'Mantegna painted in tempera on canvas. The two details isolate portions of the scene.'},synthesis:{subhead:'How does a viewpoint change a story?',title:'Mantegna’s Lamentation',text:['Andrea Mantegna painted the dead Christ laid out for burial, with mourners gathered at one side. The painting is usually dated to around 1483, though its early history is uncertain.','The body is seen from the direction of the feet. Mantegna adjusted its proportions as he painted, making the unusual viewpoint convincing while keeping the face visible.']}};
RE13.backward={scale:{measurement:'The main image shows one panel from a pair of much larger doors.',setting:'The original doors are preserved at the Museo dell’Opera del Duomo in Florence.'},material:{text:'Ghiberti made the scenes in gilded bronze, varying the depth of the relief to suggest space.'},detailCaption:'The complete doors in the museum.',synthesis:{subhead:'How can a shallow surface suggest deep space?',title:'Ghiberti’s Gates of Paradise',text:['Lorenzo Ghiberti and his workshop created the eastern doors of the Florence Baptistery during the fifteenth century. Ten large panels present stories from the Hebrew Bible.','The panel shown here brings several moments from the story of Isaac and his sons into one architectural setting. The separate photograph shows where the panel belongs within the doors as a whole.']}};
// A single additional pivot requested during review of the first Renaissance batch.
RE14.detail.alt='A close view of Peter handing a coin to a tax collector in front of a building.';
RE14.detail.credit.changes='Close view of the payment scene.';
RE14.detail2={image:'public/images/artworks/Tribute-Money-Apostle-Detail.jpg',alt:'A close view of the painted face of a bearded figure in the central group.',credit:{word:'Additional detail image',url:'https://commons.wikimedia.org/wiki/File:Tribute_money_12.jpg',author:'Masaccio; reproduction from John T. Spike, Masaccio (2002)',license:'Public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/'}};
RE14.context=[{term:'Classical dress',pron:'',def:'Clothing inspired by ancient Greek and Roman styles.'},{term:'Volume',pron:'',def:'The appearance of three-dimensional form and weight.'},{term:'Halo',pron:'',def:'Here, a circle of light that tilts above a holy person’s head, unlike a flat nimbus behind it.'}];
RE14.zones.halos=[{x0:20,y0:33,x1:62,y1:43}];
RE14.backward={scale:{measurement:'This fresco is approximately 247 centimeters high and 597 centimeters wide.',setting:'It is painted on a wall of the Brancacci Chapel in Florence.'},material:{text:'Masaccio painted the scene in fresco, applying pigments to plaster on the chapel wall.'},detailCaption:'Peter pays the tax collector.',synthesis:{subhead:'How can one image tell a story over time?',title:'Masaccio’s Tribute Money',text:['Masaccio painted this biblical story as part of the Brancacci Chapel’s fresco cycle. In the center, a tax collector asks for payment and Jesus directs Peter toward the water.','At the left, Peter retrieves a coin from a fish; at the right, he pays the collector. Showing the same person at different moments in one scene is a way to tell a story across a single image.','Light and shadow help give the figures a sense of volume. Their long robes also recall clothing associated with ancient Greek and Roman art.']}};
RE14.backward.synthesis.text.push('Here the halos appear as flattened rings above the heads. Compare them with the gold disks behind figures’ heads in works you studied earlier.');
RE14.sourceNums=[213,214];
// Renaissance observation-first cards: second group in deck order.
RE08.backward={scale:{measurement:'The fresco is approximately 6.7 meters (22 feet) high.',setting:'It is on a wall of Santa Maria Novella in Florence.'},material:{text:'Masaccio painted on plaster. The painted vault and columns create the illusion of an architectural space in the wall.'},synthesis:{subhead:'How can a flat wall look like a chapel?',title:'Masaccio’s Holy Trinity',text:['Masaccio painted the Holy Trinity in the church of Santa Maria Novella around 1427. The sacred figures appear within a painted architectural setting, while two kneeling donors appear outside it.','The artist used linear perspective to organize the architecture. The ceiling and other lines help create the impression that the space extends beyond the wall.']}};
RE19.backward={scale:{measurement:'The fresco is roughly 3.3 meters high and 5.5 meters wide.',setting:'It is on a wall of the Sistine Chapel in Vatican City.'},material:{text:'Perugino painted the scene in fresco on the chapel wall.'},synthesis:{subhead:'How can a pavement create the illusion of distance?',title:'The Delivery of the Keys',text:['Perugino painted this scene for the Sistine Chapel in the early 1480s. It shows Christ giving the keys of the kingdom of heaven to Saint Peter.','The pavement’s lines lead toward the doorway of the central building. The placement of architecture and figures gives the scene a sense of order and depth.']}};
RE22.detail.alt='A close view of Christ at the center of the table, with his hands extended.';
RE22.detail2.alt='A close view of apostles grouped together at the table.';
RE22.detail.credit.changes='Close view of the central figure.';
RE22.detail2.credit.changes='Close view of a group of apostles.';
RE24.detail.alt='A close view of the Creation of Adam scene, with both figures reaching toward one another.';
RE24.detail2.alt='A close view of Adam’s and God’s hands reaching toward one another across a narrow gap.';
RE24.detail.credit.changes='Close view of the scene.';
RE24.detail2.credit.changes='Close view of the hands.';
RE24.detail={image:'public/images/artworks/Sistine-Chapel-Patrick-Landy.jpg',alt:'A view down the Sistine Chapel, showing the painted ceiling, walls, and altar wall.',credit:{word:'Sistine Chapel photo',url:'https://commons.wikimedia.org/wiki/File:Sistine_chapel.jpg',author:'Patrick Landy (FSU Guy)',license:'CC BY 3.0',licenseUrl:'https://creativecommons.org/licenses/by/3.0/'}};
RE11.detail.image=RE11.image;
RE11.detail.credit=Object.assign({},RE11.credit,{word:'Detail image',changes:'Cropped from the main image.'});
RE19.zones.orthogonals=[{x0:3,y0:45,x1:97,y1:57},{x0:20,y0:85,x1:80,y1:99}];
RE19.detail2={image:'public/images/artworks/Perugino-Keys-Perspective-Louis-Garden.jpg',alt:'A diagram of the painting with lines added across the image to show its perspective.',credit:{word:'Perspective diagram',url:'https://commons.wikimedia.org/wiki/File:ClefsPeruginLignes.jpg',author:'louis-garden',license:'CC BY-SA 3.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/'}};
RE19.backward.detail2Caption='Perspective diagram with lines added to the painting.';
RE22.backward={scale:{measurement:'The wall painting spans the end of a convent dining hall.',setting:'It is in the former refectory of Santa Maria delle Grazie in Milan.'},material:{text:'Leonardo applied paint to a prepared dry wall surface, allowing him to work slowly. The surface began deteriorating soon after the painting was completed and has undergone conservation.'},synthesis:{subhead:'How can a room become part of a painting?',title:'Leonardo’s Last Supper',text:['Leonardo painted the Last Supper for the dining hall of a Dominican convent. It depicts the moment when Jesus announces that one of his followers will betray him.','The figures respond in groups along the table, while the painted architecture extends the room behind them. Leonardo’s dry painting technique gave him time to revise but made the work vulnerable to damage.']}};
RE16.backward={scale:{measurement:'The fresco measures approximately 230 by 321 centimeters.',setting:'It is at the top of a staircase in the former convent of San Marco in Florence.'},material:{text:'Fra Angelico painted the scene in fresco on plaster.'},synthesis:{subhead:'How can a quiet scene invite reflection?',title:'Fra Angelico’s Annunciation',text:['Fra Angelico painted this Annunciation for San Marco, where Dominican friars lived and prayed. The fresco is encountered at the top of a staircase near their rooms.','The scene shows the angel Gabriel announcing to Mary that she will bear a son. The open gallery and enclosed garden form the setting for their encounter.']}};
RE10.backward={scale:{measurement:'The fresco covers a large wall in a Vatican room.',setting:'It is in the Room of the Segnatura, originally used by Pope Julius II as a library and private office.'},material:{text:'Raphael painted the scene as a fresco on plaster. The yellow circle on the second detail was added to the photograph.'},detail2Caption:'The added circle marks a figure traditionally identified as Raphael.',synthesis:{subhead:'How can a painting bring thinkers together?',title:'Raphael’s School of Athens',text:['Raphael painted this gathering of ancient philosophers for the Vatican. Plato and Aristotle stand near the center; other figures study, write, teach, and discuss ideas.','The painted hall uses architecture and perspective to organize the crowd. The painting forms part of a larger program exploring areas of knowledge in the room.']}};
RE24.backward={scale:{measurement:'The Creation of Adam is one scene in the much larger Sistine Chapel ceiling.',setting:'The fresco is in the Sistine Chapel in Vatican City.'},material:{text:'Michelangelo painted the ceiling scenes as frescoes on plaster.'},synthesis:{subhead:'How can a small gap carry a large idea?',title:'The Creation of Adam',text:['Pope Julius II commissioned Michelangelo to paint the Sistine Chapel ceiling. The Creation of Adam is part of a sequence of scenes from the biblical Book of Genesis.','The outstretched hands focus attention on the space between the figures. Compare how Michelangelo gives their bodies weight and movement with sculptures you have studied.']}};
RE24.backward.detailCaption='A view inside the Sistine Chapel.';
RE11.backward={scale:{measurement:'The portrait is approximately 79 by 53 centimeters.',setting:'It is in the Louvre in Paris.'},material:{text:'Leonardo painted the portrait in oil on a wooden panel. Thin layers soften the transitions between light and shadow.'},synthesis:{subhead:'How can soft edges make a portrait feel alive?',title:'Leonardo’s Mona Lisa',text:['The sitter is generally identified as Lisa Gherardini. Leonardo worked on the portrait in the early sixteenth century, and it is now in the Louvre.','The softly blended transitions associated with sfumato shape the face and connect the figure with the hazy landscape behind her.']}};
RE06.backward={scale:{measurement:'The painting measures approximately 207 by 319 centimeters.',setting:'It is in the Uffizi Galleries in Florence.'},material:{text:'Botticelli painted with tempera on a wooden panel.'},synthesis:{subhead:'How can myth and nature share a scene?',title:'Botticelli’s Primavera',text:['Primavera means Spring. Botticelli brought figures from classical mythology together in a flowering grove.','Venus stands near the center; the three Graces dance at the left, while figures associated with the west wind and spring appear at the right. Interpretations of the painting’s larger meaning differ.']}};
RE20.backward={scale:{measurement:'The painting measures approximately 173 by 279 centimeters.',setting:'It is in the Uffizi Galleries in Florence.'},material:{text:'Botticelli painted with tempera on canvas.'},synthesis:{subhead:'How can a painter turn a myth into an image?',title:'Botticelli’s Birth of Venus',text:['The scene shows Venus, the goddess of love and beauty, arriving at the shore after her birth from the sea. Winds carry her toward a figure holding a cloak.','Botticelli drew on classical mythology and ancient sculpture. Compare this painting on canvas with Primavera, which he painted on wood.']}};
RE08.context=[{term:'Fresco',pron:'',def:'A painting made by applying pigment to fresh, wet plaster.'},{term:'Linear perspective',pron:'',def:'A way to suggest depth using lines that appear to recede into space.'},{term:'Donor portrait',pron:'',def:'An image of a person who helped pay for an artwork.'},{term:'Picture plane',pron:'',def:'The flat surface of a picture, even when the image creates an illusion of depth.'}];
RE19.context=[{term:'Vanishing point',pron:'',def:'The point where receding parallel lines appear to meet.'},{term:'Orthogonals',pron:'',def:'Lines that appear to recede toward a vanishing point.'},{term:'Symmetry',pron:'',def:'A balanced arrangement of parts around a center.'}];
RE22.context=[{term:'One-point perspective',pron:'',def:'A way to show depth using a single vanishing point.'},{term:'Refectory',pron:'',def:'A dining hall in a monastery or convent.'},{term:'Composition',pron:'',def:'The arrangement of parts in a work of art.'}];
RE16.context=[{term:'Annunciation',pron:'',def:'The announcement by Gabriel that Mary will bear Jesus.'},{term:'Hortus conclusus',pron:'HOR-tus kon-KLOO-sus',def:'Latin for an enclosed garden.'},{term:'Loggia',pron:'LOH-juh',def:'An open-sided gallery supported by columns or arches.'}];
RE10.context=[{term:'Humanism',pron:'',def:'An approach to learning that values human thought and studies classical texts.'},{term:'Idealization',pron:'',def:'Presenting a person or place according to an ideal.'},{term:'Vanishing point',pron:'',def:'The point where receding parallel lines appear to meet.'}];
RE24.context=[{term:'Imago Dei',pron:'ee-MAH-go DAY-ee',def:'Latin for “image of God.”'},{term:'Christian humanism',pron:'',def:'A tradition combining Christian faith with humanist learning.'},{term:'Fresco cycle',pron:'',def:'A series of related fresco paintings.'}];
RE11.context=[{term:'Sfumato',pron:'sfoo-MAH-toh',def:'A painting technique that softly blends tones and edges.'},{term:'Three-quarter view',pron:'',def:'A view of a person turned partway toward the viewer.'}];
RE06.context=[{term:'Tempera',pron:'',def:'Paint made from pigment mixed with a binder, often egg yolk.'},{term:'Disegno',pron:'dee-ZEN-yo',def:'An approach to art that emphasizes drawing, line, and the design of forms.'},{term:'Iconology',pron:'',def:'The study of what images mean within their historical and cultural context.'}];
RE06.backward.synthesis.text.push('An iconological approach asks how the figures and their relationships might connect to ideas in Renaissance Florence.');
RE20.context=[{term:'Personification',pron:'',def:'Giving human form to an idea or force of nature.'},{term:'Zephyr',pron:'',def:'The west wind, represented in Greek mythology as a god.'}];
RE20.backward.synthesis.text.push('Zephyr is a personification of the west wind: Botticelli gives the wind a human form.');
RE08.sourceNums=[215]; RE19.sourceNums=[216]; RE22.sourceNums=[217,224]; RE16.sourceNums=[218]; RE10.sourceNums=[219]; RE24.sourceNums=[220]; RE11.sourceNums=[221]; RE06.sourceNums=[222,243,244]; RE20.sourceNums=[223];

// Renaissance observation-first cards: final ten works in deck order.
RE28.detail2.alt='A historical page showing the villa’s floor plan above and a cut-through view below.';
RE28.detail2.credit.url='https://www.metmuseum.org/art/collection/search/698054';
RE28.backward={scale:{measurement:'The villa is a country residence with four principal approaches.',setting:'It stands on a hill outside Vicenza, Italy.'},material:{text:'Palladio designed a centrally organized building with columned porticos and a domed hall. The accompanying historical drawings show its plan and section.'},detailCaption:'A section drawing, showing the interior as if cut through.',detail2Caption:'A plan and section published by Palladio in 1570.',synthesis:{subhead:'How can a house be organized around a center?',title:'Palladio’s Villa Rotonda',text:['Andrea Palladio designed the Villa Rotonda near Vicenza in the second half of the sixteenth century. It was a country residence rather than a temple.','A round central hall and four porticos organize the design. Palladio published a plan of the villa in his Four Books of Architecture, helping his ideas reach later architects.']}};
RE29.zones.inscr=[{x0:76,y0:60,x1:95,y1:73}];
RE29.detail.alt='Close view of the inscription and Dürer’s monogram beneath the window.';
RE29.backward={scale:{measurement:'The painted panel is approximately 52 by 41 centimeters.',setting:'It is in the Museo del Prado in Madrid.'},material:{text:'Dürer painted the portrait in oil on a wooden panel.'},synthesis:{subhead:'How does an artist choose to present himself?',title:'Dürer’s Self-Portrait',text:['Albrecht Dürer painted this self-portrait in 1498. The inscription beneath the window says that he was twenty-six.','His clothing, gloves, and the landscape beyond the window are part of the image he chose to present. A self-portrait lets an artist decide how viewers will encounter them.']}};
RE18.backward={scale:{measurement:'An impression of the print measures about 39 by 29 centimeters.',setting:'The woodcut was published in Nuremberg as part of Dürer’s Apocalypse series.'},material:{text:'A woodcut is printed from the raised surface of a carved wooden block, allowing multiple impressions to be made.'},synthesis:{subhead:'How can a print tell a dramatic story?',title:'Dürer’s Four Horsemen',text:['Dürer published his Apocalypse series in 1498. This woodcut draws on the four riders described in the biblical Book of Revelation.','The riders crowd together as they charge across the page. Lines, overlapping forms, and the figures below them contribute to the drama of the scene.']}};
RE04.clues[0].label='Everyday objects';
RE04.zones.symbols.push({x0:35,y0:82,x1:57,y1:99});
RE04.detail.credit.changes='Close view of the mirror.';
RE04.backward={scale:{measurement:'The portrait is a small panel painting, approximately 82 by 60 centimeters.',setting:'It is in the National Gallery in London.'},material:{text:'Van Eyck painted with oil on a wooden panel, building layers of color and carefully rendering surfaces.'},synthesis:{subhead:'What might the objects in a portrait mean?',title:'The Arnolfini Portrait',text:['Jan van Eyck signed and dated the painting in 1434. The man is commonly identified as Giovanni di Nicolao Arnolfini; the woman’s identity is uncertain.','Scholars debate whether objects such as the dog, shoes, and candle carry special meanings or primarily describe a furnished room. Different interpretations use visual evidence and historical records—and the debate is still open.','The convex mirror reflects the room and additional figures near the doorway. Looking closely can raise new questions about who is present and why.']}};
RE17.backward={scale:{measurement:'The painted panel is approximately 205 by 262 centimeters.',setting:'It is in the Museo del Prado in Madrid.'},material:{text:'Van der Weyden painted the large panel in oil, describing faces, fabric and other surfaces in detail.'},synthesis:{subhead:'How can figures communicate shared grief?',title:'The Descent from the Cross',text:['Rogier van der Weyden painted the removal of Christ’s body from the cross. The work was made for an archers’ guild in Leuven and is now in Madrid.','The mourners fill a shallow space. Compare their gestures and expressions, and notice how the artist relates the figures to one another.']}};
RE09.detail.credit.changes='Close view of the mill.'; RE09.detail2.credit.changes='Close view of the fire.';
RE09.backward={scale:{measurement:'The panel measures approximately 117 by 162 centimeters.',setting:'It is in Vienna’s Kunsthistorisches Museum.'},material:{text:'Bruegel painted the scene in oil on an oak panel.'},synthesis:{subhead:'How can a landscape tell many small stories?',title:'Hunters in the Snow',text:['Pieter Bruegel the Elder painted this winter scene in 1565 as part of a series associated with the seasons. Hunters return toward a village while people work and play across the landscape.','The elevated viewpoint allows the eye to travel from nearby figures to a distant valley and mountains. Bruegel brought outdoor work, leisure, and weather into one scene.']}};
RE25.backward={scale:{measurement:'The altarpiece rises approximately 6.9 meters above the altar.',setting:'It is above the main altar of the Frari church in Venice.'},material:{text:'Titian painted the large altarpiece in oil on wood.'},synthesis:{subhead:'How can color and gesture guide the eye?',title:'Titian’s Assumption',text:['Titian’s altarpiece shows the Virgin Mary rising toward heaven, with apostles below and heavenly figures above. It was installed in the Frari church in 1518.','The painting was made for a prominent position above the main altar. Its large figures and vivid colors can be seen across the church.']}};
RE27.backward={scale:{measurement:'The panel measures approximately 217 by 133 centimeters.',setting:'It is in the Uffizi Galleries in Florence.'},material:{text:'Parmigianino painted the work in oil on a wooden panel. Some areas were left unfinished.'},synthesis:{subhead:'Why might an artist stretch a figure’s proportions?',title:'Madonna of the Long Neck',text:['Parmigianino was commissioned to paint this Madonna and Child for a church in Parma. He worked on it between 1534 and 1540, and it remained unfinished at his death.','The painting is associated with Mannerism. Compare its figures and their proportions with the more balanced forms you have seen elsewhere in the deck.']}};
RE26.backward={scale:{measurement:'This large panel was made as an altarpiece for a chapel.',setting:'It remains in the Capponi Chapel of Santa Felicita in Florence.'},material:{text:'Pontormo painted this altarpiece on a wooden panel.'},synthesis:{subhead:'How can a painting leave a story open to questions?',title:'Pontormo’s Altarpiece',text:['Pontormo made this painting for the Capponi family chapel in Florence. It shows figures gathered around Christ’s body, but its precise subject has been debated: it is often called the Deposition or the Entombment.','The arrangement, colors, and twisting poses invite comparison with earlier Renaissance works. Art historians continue to discuss how to interpret the scene.']}};
RE30.backward={scale:{measurement:'The panel measures approximately 207 by 210 centimeters.',setting:'It is in the National Gallery in London.'},material:{text:'Holbein painted the portrait in oil on oak, describing textiles, instruments, and other surfaces in detail.'},detail2Caption:'The skull seen with its distortion reduced.',synthesis:{subhead:'What can objects add to a portrait?',title:'Holbein’s Ambassadors',text:['Hans Holbein painted Jean de Dinteville and Georges de Selve in 1533. The objects between them include instruments, books, and a musical instrument.','The shape stretched across the floor becomes recognizable as a skull when seen from an angle. Scholars interpret it as a reminder of mortality, while the painting as a whole continues to invite discussion.']}};
RE30.detail2.credit.changes='View of the skull with its distortion reduced.';
RE30.backward.synthesis.text.push('The skull is a memento mori, a reminder of mortality amid the objects associated with learning and achievement. Together they invite reflection on vanitas: the passing nature of life and worldly pursuits.');
RE28.context=[{term:'Villa',pron:'',def:'A country residence, often with surrounding land.'},{term:'Portico',pron:'',def:'A roofed entrance porch supported by columns.'},{term:'Central plan',pron:'',def:'A building layout organized around a central point.'}];
RE29.context=[{term:'Self-portrait',pron:'',def:'A portrait an artist makes of themself.'},{term:'Engraving',pron:'',def:'A print made from lines cut into a metal plate.'},{term:'Monogram',pron:'',def:'A design made from combined letters, often used as a signature.'},{term:'Provenance',pron:'PROH-vuh-nahns',def:'The history of an artwork’s ownership and locations.'}];
RE29.backward.synthesis.text.push('The portrait’s provenance includes the collection of King Charles I of England before it entered a collection in Spain.');
RE18.context=[{term:'Woodcut',pron:'',def:'A print made from the raised surface of a carved woodblock.'},{term:'Apocalypse',pron:'',def:'A revelation; also a name for the biblical Book of Revelation.'},{term:'Allegory',pron:'',def:'A story or image whose elements suggest larger ideas.'}];
RE04.context=[{term:'Oil paint',pron:'',def:'Paint made by mixing pigment with oil.'},{term:'Symbol',pron:'',def:'An image or object that can stand for an idea.'},{term:'Panel painting',pron:'',def:'A painting made on a wooden panel.'},{term:'Pentimento',pron:'pen-ti-MEN-toh',def:'A change an artist makes while creating a painting.'}];
RE04.backward.synthesis.text.push('Infrared imaging has revealed changes Van Eyck made to the figures, including the positions of hands and feet. These pentimenti help scholars study how he developed the painting.');
RE17.context=[{term:'Lamentation',pron:'',def:'A scene of mourning over the body of Jesus.'},{term:'Gold ground',pron:'',def:'A background covered in gold.'},{term:'Altarpiece',pron:'',def:'An artwork placed on or behind an altar.'},{term:'Mise-en-scène',pron:'meez-ahn-SEN',def:'The arrangement of figures, objects, and setting to create a scene.'}];
RE17.backward.synthesis.text.push('The mise-en-scène places the mourners close together in a shallow, stage-like setting, drawing attention to their gestures and relationships.');
RE09.context=[{term:'Landscape',pron:'',def:'A work of art focused on a view of land or scenery.'},{term:'Atmospheric perspective',pron:'',def:'Suggesting distance by softening colors and details.'},{term:'Northern Renaissance',pron:'',def:'Renaissance art and culture in northern Europe.'},{term:'Repoussoir',pron:'ruh-poo-SWAHR',def:'A foreground element that helps draw the eye into a picture.'}];
RE09.backward.synthesis.text.push('The foreground tree acts as a repoussoir, helping lead the eye toward the village and distant landscape.');
RE25.context=[{term:'Closed composition',pron:'',def:'An arrangement that draws attention inward toward the center of a work.'},{term:'Colore',pron:'koh-LOH-ray',def:'An approach to painting that emphasizes the use of color and light.'},{term:'Assumption',pron:'',def:'The Christian belief that Mary was taken into heaven.'}];
RE27.context=[{term:'Grazia',pron:'GRAHT-syah',def:'Italian for grace or elegance.'},{term:'Elongation',pron:'',def:'Stretching a shape or figure to make it longer.'},{term:'Madonna',pron:'',def:'A representation of Mary, often with the Christ child.'}];
RE26.context=[{term:'Mannerism',pron:'',def:'A sixteenth-century style known for expressive, often unusual forms.'},{term:'Figura serpentinata',pron:'feh-GOO-rah ser-pen-tee-NAH-tah',def:'A twisting, serpentine pose in a figure.'},{term:'Altarpiece',pron:'',def:'An artwork placed on or behind an altar.'}];
RE30.context=[{term:'Anamorphosis',pron:'',def:'A distorted image that becomes recognizable from a particular viewpoint.'},{term:'Vanitas',pron:'',def:'A theme in art that reflects on the temporary nature of life and worldly achievements.'},{term:'Still life',pron:'',def:'A work of art showing arranged objects.'},{term:'Memento mori',pron:'muh-MEN-toh MOR-ee',def:'An object or image that reminds viewers that life will end.'}];
RE28.sourceNums=[225,226]; RE29.sourceNums=[227,247,248]; RE18.sourceNums=[228]; RE04.sourceNums=[229,237]; RE17.sourceNums=[230]; RE09.sourceNums=[231,241,242]; RE25.sourceNums=[232]; RE27.sourceNums=[233]; RE26.sourceNums=[234]; RE30.sourceNums=[235,245,246];
RE03.sourceNums=[203]; RE07.sourceNums=[204]; RE12.sourceNums=[205]; RE02.sourceNums=[206]; RE01.sourceNums=[207]; RE15.sourceNums=[208]; RE05.sourceNums=[209]; RE23.sourceNums=[210]; RE21.sourceNums=[211]; RE13.sourceNums=[212];
RE03.backward.synthesis.text.push('The negative spaces beneath the arches form a repeating rhythm alongside the columns.');
RE08.backward.synthesis.text.push('Although the chapel appears to recede into the wall, the picture plane itself remains flat.');
RE03.sourceNums.push(238); RE08.sourceNums.push(238); RE17.sourceNums.push(239);
RE23.sourceNums.push(249);
EM20.context.push({term:'Facture',pron:'',def:'The way an artwork is made, including how its materials are shaped and assembled.'});
EM20.backward.synthesis.text.push('The purse lid’s facture can be seen in the careful arrangement of its small pieces of metal and colored inlay.');
EM20.sourceNums.push(240);

// Keep vocabulary brief; artwork-specific context belongs in the story.
var renaissanceQuickDefinitions={
 'RE-03':{'Arcade':'A row of arches supported by columns or piers.','Classical':'From ancient Greek or Roman culture, or inspired by it.','Proportion':'The relationship between the sizes of parts of a work.'},
 'RE-07':{'Doric order':'An ancient Greek architectural style with sturdy columns and simple capitals.','Centrally planned':'Designed around a central point.','High Renaissance':'A period of Italian Renaissance art and architecture around 1495–1520.'},
 'RE-12':{'Drum':'A round or many-sided wall that supports a dome.','Herringbone brickwork':'Bricks laid in a zigzag pattern.','Oculus':'A round window or opening in a wall or dome.'},
 'RE-02':{'Guild':'An association of people who practice the same trade or craft.','Contrapposto':'A pose with weight on one leg, causing the hips and shoulders to tilt.','Niche':'A hollow space in a wall, often made to hold a statue.'},
 'RE-01':{'Renaissance':'A period of art and learning shaped partly by renewed interest in ancient Greece and Rome.','Quatrefoil':'A shape made of four joined lobes, like a four-leaf clover.','Classical revival':'Renewed interest in the art and ideas of ancient Greece and Rome.'},
 'RE-15':{'Freestanding sculpture':'A sculpture that stands on its own and can be viewed from all sides.','Bronze':'A metal alloy made mainly of copper and tin.','Contrapposto':'A pose with weight on one leg, causing the hips and shoulders to tilt.'},
 'RE-05':{'Pietà':'An image of Mary holding the body of Jesus after his death.','Marble':'A stone that can be carved and polished.','Composition':'The arrangement of parts in a work of art.'},
 'RE-23':{'Colossal':'Much larger than life size.','Tension':'A sense of strain or anticipation before an action.','High Renaissance':'A period of Italian Renaissance art around 1495–1520.'},
 'RE-21':{'Foreshortening':'Showing a figure or object as shortened to suggest depth.','Lamentation':'A scene of mourning over the body of Jesus after his death.','Tempera':'A paint made by mixing pigment with a binder, often egg yolk.'},
 'RE-13':{'Schiacciato':'Very shallow relief that makes forms appear to recede into the surface.','Perspective relief':'Relief sculpture that uses perspective to suggest depth.','Gilt bronze':'Bronze coated with a thin layer of gold.'}
};
window.DECKS[2].cards.slice(0,10).forEach(function(card){card.context.forEach(function(word){var concise=renaissanceQuickDefinitions[card.id][word.term];if(concise)word.def=concise})});
RE07.backward.synthesis.text.push('The Tempietto’s circular plan is organized around a central point. Its columns draw on the Doric order, a style used in ancient Greek and Roman architecture.');
RE12.backward.synthesis.text.push('The dome rests on an eight-sided drum. A round window, or oculus, opens in each of its sides.');
RE02.backward.synthesis.text.push('The commission was part of a larger project in which Florence’s craft guilds provided statues for Orsanmichele’s exterior niches.');
RE05.backward.synthesis.text.push('Michelangelo chose marble from the Carrara area of northern Italy for the sculpture.');

// Late Medieval observation-first cards: the final review batch.
LM21.backward={scale:{measurement:'The nave vaults rise about 37 meters (120 feet) above the floor.',setting:'The cathedral stands in Chartres, France, a long-standing pilgrimage destination.'},material:{text:'Stone piers, pointed arches and ribs organize the nave. Stained-glass windows fill much of the wall above.'},detailCaption:'A closer view of a vault and its central boss.',synthesis:{subhead:'How do height and light shape a church?',title:'The Nave at Chartres',text:['After the fire of 1194, builders reconstructed much of Chartres Cathedral. Its nave and choir became influential examples of Gothic architecture.','The vaults, supporting piers and high windows work together in the long interior. The cathedral also preserves an important collection of medieval stained glass.']}};
LM23.backward={scale:{measurement:'The church is a timber building with several tiers of roofs.',setting:'Borgund stands in a Norwegian valley and was built around 1180.'},material:{text:'The structure uses upright wooden posts, or staves. Carved wood and shingles contribute to the building’s appearance.'},synthesis:{subhead:'How can a building carry older traditions?',title:'A Norwegian Stave Church',text:['Borgund is one of Norway’s best-preserved medieval stave churches. Its name describes the upright timber posts used in its construction.','Carved portals and dragon heads decorate the church. These details invite comparison between Christian architecture and older Scandinavian traditions of woodcarving.']}};
LM26.backward={scale:{measurement:'The effigy is a recumbent sculpture, made to be viewed on a tomb.',setting:'It is at Fontevraud Abbey in France, associated with the Plantagenet royal family.'},material:{text:'The figure is carved from pale stone. The surviving surface has been repainted, so its present colors do not necessarily reproduce the original appearance.'},detailCaption:'A closer view of the effigy’s face and book.',synthesis:{subhead:'How can a tomb image shape remembrance?',title:'Eleanor at Fontevraud',text:['Eleanor of Aquitaine was queen of France and later queen of England. Her effigy belongs to the royal tomb ensemble at Fontevraud Abbey.','She is shown with open eyes and a book. Viewers can consider how that choice presents the queen, while remembering that an effigy is a crafted image rather than a portrait photograph.']}};
LM15.backward={scale:{measurement:'The work consists of small enamel scenes arranged in rows.',setting:'It is preserved at Klosterneuburg Abbey near Vienna, Austria.'},material:{text:'Colored enamel was fused onto metal, combining blue fields with gilded surfaces and lines.'},detailCaption:'A closer view of two enamel scenes.',synthesis:{subhead:'How can separate scenes be read together?',title:'The Verdun Altar',text:['Nicholas of Verdun completed the original enamel work in 1181. It was later rearranged as an altarpiece, with additional panels added.','The scenes are organized in rows that connect stories from the Old and New Testaments. Reading the panels together helps reveal relationships intended by their medieval makers.']}};
LM24.backward={scale:{measurement:'The palace occupies a prominent site beside the Venetian lagoon.',setting:'The Doge’s Palace was the seat of government and residence of Venice’s doge.'},material:{text:'Stone columns and arches support upper levels faced with patterned stone. Sculptures decorate the building’s corners.'},detailCaption:'A closer view of sculpture at a palace corner.',detail2Caption:'Porta della Carta: the doge and lion are a nineteenth-century replacement.',synthesis:{subhead:'How can a palace express civic identity?',title:'The Doge’s Palace',text:['Venice began rebuilding the palace wing facing the lagoon around 1340. The building served the government of the Venetian Republic as well as its elected ruler.','Open lower arches, a columned upper walkway and a patterned wall give the façade its distinctive appearance. The palace brings Gothic architecture together with decorative traditions shaped by Venice’s connections.','The winged lion in the detail is the symbol of Saint Mark, one of the four Gospel writers and the patron saint of Venice. The lion also became an emblem of Venice and its republic. The sculpture above the Porta della Carta shows a doge kneeling before the lion; the figures visible today are a nineteenth-century replacement for the original.']}};
LM24.sourceNums.push(201,202);
LM28.backward={scale:{measurement:'The Annunciation is the central scene of a large altarpiece.',setting:'Made for an altar in Siena Cathedral, it is now in the Uffizi Galleries in Florence.'},material:{text:'The painters used tempera on wood and a gold background. The angel’s greeting is raised on the gold surface.'},detailCaption:'A closer view of the angel and the raised inscription.',synthesis:{subhead:'How can a gesture suggest a response?',title:'An Annunciation in Gold',text:['Simone Martini and Lippo Memmi signed and dated this altarpiece in 1333. It was made for the altar of Saint Ansanus in Siena Cathedral.','The inscription carries the angel Gabriel’s greeting across the gold ground toward Mary. Her movement away from the angel gives the encounter a sense of suddenness.']}};
LM22.backward={scale:{measurement:'The choir vault reaches about 47 meters (155 feet).',setting:'The cathedral is in Beauvais, France.'},material:{text:'Stone piers, pointed arches, vaults and external supports form the structure of the choir.'},detailCaption:'A closer view of the paired supports.',synthesis:{subhead:'What happens when builders push height?',title:'The Choir at Beauvais',text:['The builders of Beauvais pursued exceptional height in the cathedral choir. Part of its vault collapsed in 1284 and the structure was rebuilt.','The paired supports visible today belong to a building that has been altered over time. They offer evidence of how builders responded to structural challenges.']}};
LM29.backward={scale:{measurement:'The surviving tapestry was originally part of a hanging about 140 meters (460 feet) long.',setting:'The tapestry is preserved at the Château d’Angers in France.'},material:{text:'Weavers used colored wool to create large scenes from designs prepared for the commission.'},detailCaption:'Another scene from the tapestry.',synthesis:{subhead:'How can a story unfold across a wall?',title:'The Apocalypse Tapestry',text:['Louis I of Anjou commissioned this vast woven cycle in the late fourteenth century. Its scenes draw on the visions in the biblical Book of Revelation.','The hanging once comprised six large pieces. Its repeated arrangement of figures and scenes helped viewers follow a long sequence across the walls.']}};
LM25.backward={scale:{measurement:'The ivory statuette is about 41 centimeters (16 inches) tall.',setting:'It came from the treasury of the Sainte-Chapelle in Paris and is now at the Louvre.'},material:{text:'The figure was carved in ivory and retains traces of color and gilding.'},detailCaption:'A closer view of the figures and surviving decoration.',synthesis:{subhead:'How can a small figure suggest movement?',title:'The Sainte-Chapelle Virgin and Child',text:['This ivory Virgin and Child belonged to the treasury of the Sainte-Chapelle. It was recorded in an early inventory before the end of the thirteenth century.','The small scale encouraged close viewing. The curve of the figure and the exchange between mother and child give the sculpture a sense of movement.']}};
LM30.backward={scale:{measurement:'The panel is about 115 by 104 centimeters (45 by 41 inches).',setting:'It was made for the Chapel of the Holy Cross at Karlštejn Castle in Bohemia.'},material:{text:'Paint and a gold ground were applied to a wooden panel. The companion image shows another panel from the same chapel.'},detailCaption:'Another panel from the Chapel of the Holy Cross.',synthesis:{subhead:'How can light and shadow give a face weight?',title:'Saint Jerome at Karlštejn',text:['Master Theodoric worked for Emperor Charles IV and created paintings for the Chapel of the Holy Cross at Karlštejn Castle. The chapel contains a large series of his panels.','The figure of Saint Jerome is shown with books and a desk, identifying him as a scholar. Compare the treatment of his face and hands with an earlier painted figure in the deck.']}};
LM21.sourceNums.push(195); LM23.sourceNums=LM23.sourceNums.filter(function(n){return n!==123}); LM23.sourceNums.push(196);
LM15.sourceNums.push(197); LM24.sourceNums=LM24.sourceNums.filter(function(n){return n!==125}); LM24.sourceNums.push(198);
LM28.sourceNums=LM28.sourceNums.filter(function(n){return n!==133}); LM29.sourceNums=LM29.sourceNums.filter(function(n){return n!==135}); LM29.sourceNums.push(199);
LM25.sourceNums=LM25.sourceNums.filter(function(n){return n!==127}); LM30.sourceNums=LM30.sourceNums.filter(function(n){return n!==136}); LM30.sourceNums.push(200);

// Observation-first pivots: Late Medieval cards 1–10 in deck order.
LM01.backward={scale:{measurement:'The cathedral and its freestanding bell tower are part of the Piazza del Duomo in Pisa.',setting:'The cathedral was begun in 1064; the bell tower was started more than a century later.'},material:{text:'The cathedral and tower use stone, including marble surfaces arranged in bands and decorative patterns.'},detailCaption:'Inside Pisa Cathedral.',synthesis:{subhead:'How can separate buildings belong together visually?',title:'A Cathedral and Its Bell Tower',text:['Pisa’s cathedral and its separate bell tower stand in a larger cathedral complex that also includes a baptistery and cemetery. Construction began with the cathedral in 1064.','The tower began to lean during construction because of the ground beneath it. Compare the exterior with the interior view to see how builders organized different parts of the complex.']}};
LM04.backward={scale:{measurement:'A large cathedral stands above the River Wear in Durham, England.',setting:'Construction began in 1093 to house the shrine of Saint Cuthbert.'},material:{text:'The building is constructed of stone. Inside, stone ribs cross beneath the vaulted ceiling, as the separate view shows.'},detailCaption:'A view upward inside Durham Cathedral.',synthesis:{subhead:'How can a building show change over time?',title:'Durham’s Cathedral',text:['Durham Cathedral was begun in 1093 under Bishop William of Saint-Calais. Its medieval builders developed an ambitious stone-vaulted interior.','The cathedral is Romanesque, though later builders also altered and added to it. Compare the exterior in the main image with the rib vault in the interior view.']}};
LM08.backward={scale:{measurement:'The two towers of Notre-Dame’s west front rise about 69 meters (226 feet).',setting:'The cathedral stands in Paris, France; the west front faces the public square.'},material:{text:'Builders and sculptors used stone for the facade, doorways, and figures. The circular window incorporates glass and stonework.'},detailCaption:'A closer view of one doorway.',synthesis:{subhead:'How can a facade organize many parts?',title:'Notre-Dame’s West Front',text:['Notre-Dame de Paris was begun in the twelfth century. Its west front developed over time, with its towers completed in the thirteenth century.','The facade brings together doorways, sculpture, a rose window, and towers. Some sculptures visible today are nineteenth-century replacements, reminding us that the building has changed over time.']}};
LM02.context=LM02.context.map(function(w){return w.term==='Patron'?Object.assign({},w,{def:'A person or group who pays for a work of art and may influence what it shows. Many historians believe Bishop Odo commissioned the Bayeux embroidery.'}):w});
LM02.backward={scale:{measurement:'The surviving embroidery is approximately 69 meters (225 feet) long.',setting:'It is associated with Bayeux, France; the image shows one part of its long narrative.'},material:{text:'The images were stitched with colored wool thread onto woven linen. Although traditionally called a tapestry, it is an embroidery.'},detailCaption:'A closer view from another section of the embroidery.',synthesis:{subhead:'Whose version of a story survives?',title:'The Bayeux Embroidery',text:['The Bayeux Tapestry tells a story of the Norman conquest of England, including the Battle of Hastings in 1066. Many historians believe Bishop Odo, William’s half-brother, commissioned it, but the makers are not known for certain.','Because the work presents events from a particular perspective, viewers can ask whose actions it emphasizes. Its long sequence combines scenes, writing, and borders.']}};
LM06.backward={scale:{measurement:'The painted apse was created for the curved end of a church; the surviving ensemble is now displayed in a museum.',setting:'The painting came from Sant Climent de Taüll in Catalonia and is now in the Museu Nacional d’Art de Catalunya in Barcelona.'},material:{text:'The image was originally painted as a fresco on a church interior. The museum records the surviving work as fresco transferred to canvas, with traces of tin leaf.'},detail2Caption:'Detail of a reproduction formerly displayed in the church.',synthesis:{subhead:'How can a church image address its viewers?',title:'Christ in Majesty at Taüll',text:['This painting comes from Sant Climent de Taüll, a church consecrated in 1123. Its maker is known by the name Master of Taüll; the artist’s personal name is unknown.','Christ occupies the center of an ensemble that includes other figures and symbols. Parts of the original decoration remain in the church, while this painting is displayed in Barcelona.']}};
LM03.backward={scale:{measurement:'The mosaic occupies the upper part of the apse above the altar of Monreale Cathedral.',setting:'The cathedral stands at Monreale, near Palermo, on the island of Sicily.'},material:{text:'Mosaic artists set small pieces of colored material into the surface to make the image; gold-colored tesserae create a luminous background.'},synthesis:{subhead:'How can different traditions meet in one building?',title:'A Mosaic at Monreale',text:['Monreale Cathedral was founded under the Norman king William II in the late twelfth century. The figure of Christ Pantocrator dominates the cathedral’s apse.','The cathedral is part of a group of Sicilian monuments shaped by Western, Byzantine, and Islamic artistic traditions. Compare this mosaic with the earlier Byzantine images encountered in the Early Medieval deck.']}};
LM20.backward={scale:{measurement:'The painted scenes extend across the long barrel vault of the nave.',setting:'The abbey church of Saint-Savin-sur-Gartempe stands in France.'},material:{text:'Painters applied pigments to the plastered surface of the vault. Centuries of age and restoration affect what survives today.'},detailCaption:'A closer view of a painted scene showing Noah’s ark.',synthesis:{subhead:'How can a ceiling tell a story?',title:'Stories Across a Vault',text:['The nave vault of Saint-Savin carries a sequence of biblical scenes. The church preserves wall paintings in several different spaces, each with its own subjects.','The long, curved ceiling gives the paintings a setting very different from a manuscript page. Viewers must look upward and follow the scenes along the length of the church.']}};
LM07.clues[0].label='Patterned panel';
LM07.backward={scale:{measurement:'The scene is part of a handwritten book intended for close viewing.',setting:'The Luttrell Psalter was made for Sir Geoffrey Luttrell in England and is held by the British Library.'},material:{text:'Artists painted and wrote on prepared animal skin. The illustration appears alongside the text and decoration of a manuscript.'},synthesis:{subhead:'What can a margin add to a book?',title:'A Meal in the Luttrell Psalter',text:['The Luttrell Psalter is a book of prayers made for Geoffrey Luttrell in the fourteenth century. Its pages include many images in the margins as well as religious text.','This scene depicts a meal and people serving it. The figures and objects give historians clues about how an artist represented a wealthy household, though an image is not a complete record of everyday life.']}};
LM09.backward={scale:{measurement:'The upper chapel has fifteen tall stained-glass windows; the nave windows rise about 15 meters (49 feet).',setting:'Sainte-Chapelle stands within the former royal palace complex in Paris.'},material:{text:'Colored glass pieces are joined with lead. Stone supports and vault ribs help shape the chapel around the windows.'},detailCaption:'Looking upward toward the chapel’s ceiling.',synthesis:{subhead:'How can light help shape a space?',title:'The Upper Chapel of Sainte-Chapelle',text:['King Louis IX had Sainte-Chapelle built to house precious Christian relics. Its upper chapel was intended for the king and distinguished guests.','The windows contain many scenes from biblical history and the history of the relics. The chapel has also undergone damage and restoration, so what visitors see today reflects several periods.']}};
LM18.backward={scale:{measurement:'The tympanum fills the space above the cathedral’s main doorway.',setting:'It is part of the Cathedral of Saint-Lazare in Autun, France.'},material:{text:'Sculptors carved figures and inscriptions in stone above and around the entrance.'},synthesis:{subhead:'What can an image above a doorway communicate?',title:'The Last Judgment at Autun',text:['The sculpture presents the Christian subject of the Last Judgment at the entrance to Saint-Lazare Cathedral. Its placement made it part of the experience of entering the church.','An inscription names Gislebertus, but scholars disagree about whether that person was a sculptor or someone else associated with the work. The identity of the maker is therefore uncertain.']}};
LM02.sourceNums.push(184);
LM06.sourceNums.push(185);
LM20.sourceNums.push(186);
LM09.sourceNums.push(187);
LM04.sourceNums.push(188);

// Observation-first pivots: Late Medieval cards 11–20 in deck order.
LM19.detail.image='public/images/artworks/Uta-Face-Collar-Detail.jpg';
LM19.detail.alt='A close view of Uta’s painted face, gold-colored crown, raised collar and upper cloak. Traces of color and worn patches are visible.';
LM19.detail.credit.changes='Cropped.';
LM19.context=LM19.context.map(function(w){return w.term==='Polychrome'?Object.assign({},w,{def:'Painted in multiple colors. Some coloring remains on Uta, including later repainting.'}):w});
LM19.backward={scale:{measurement:'Uta is one of twelve approximately life-size founder figures in the cathedral’s west choir.',setting:'The figure stands in Naumburg Cathedral in Germany.'},material:{text:'The sculpture is carved stone. The founder figures were painted, and some color remains; they were also repainted later.'},synthesis:{subhead:'Can a sculpture look individual without being a likeness?',title:'Remembering Uta',text:['The Naumburg Master and workshop created founder figures for the cathedral in the thirteenth century. Uta and her husband Ekkehard II had lived generations before the sculptures were made.','The artist gave the figure individual features and a gesture, but we do not know what Uta actually looked like. Her clothing reflects the time when the sculpture was made.']}};
LM27.clues[0].label='Crown';
LM27.sourceNums=LM27.sourceNums.filter(function(n){return n!==131});
LM27.backward={scale:{measurement:'The rider and horse are approximately life-size and stand high on a support inside the cathedral.',setting:'The sculpture is attached to a pier in Bamberg Cathedral, Germany.'},material:{text:'The sculptor carved the rider and horse in stone as part of the cathedral’s architecture.'},synthesis:{subhead:'What can a sculpture tell us—and leave unanswered?',title:'The Bamberg Rider',text:['The Bamberg Rider was made in the thirteenth century for Bamberg Cathedral. Its crowned rider sits on a horse beneath a carved canopy.','Scholars have proposed several identities for the rider, including Saint Stephen of Hungary, but no identification is certain. His position inside a church invites questions about how medieval viewers understood the figure.']}};
LM05.backward={scale:{measurement:'The relief is set high within the abbey church; the detail photograph offers a closer view.',setting:'It is in the Abbey Church of Sainte-Foy at Conques, France.'},material:{text:'The figures and their architectural setting are carved in relief on stone.'},detail2Caption:'Another view inside the abbey church.',synthesis:{subhead:'How can a small relief fit into a large church?',title:'An Annunciation at Conques',text:['The relief shows the Annunciation, when the angel Gabriel tells Mary that she will bear Christ. It forms part of the sculpture of Sainte-Foy at Conques.','The close view helps us study the figures, while the wider photograph shows their setting in the church. Sainte-Foy was an important destination for pilgrims.']}};
LM10.detail.credit=Object.assign({},LM10.credit,{word:'Detail photo',changes:'Cropped from the main image.'});
LM10.backward={scale:{measurement:'These near life-size figures stand beside a doorway on the cathedral’s west front.',setting:'Reims Cathedral stands in Reims, France.'},material:{text:'Sculptors carved figures and architectural details in stone for the cathedral’s portals.'},synthesis:{subhead:'How can figures relate to the building around them?',title:'Figures at Reims',text:['The sculpted figures on Reims Cathedral’s west front were made by different artists and workshops during a long building campaign. The cathedral was an important setting for French royal coronations.','Compare the figures’ poses and drapery with the earlier sculptures in the deck. Their relationship to the columns and to nearby figures offers another way to look at Gothic sculpture.']}};
LM11.backward={scale:{measurement:'This raised pulpit has a six-sided plan and stands inside the baptistery.',setting:'It is in the Baptistery of Pisa, Italy.'},material:{text:'Nicola Pisano and his workshop carved the pulpit’s scenes and figures in marble, supported by columns and arches.'},synthesis:{subhead:'How can older art influence a new work?',title:'Nicola Pisano’s Pulpit',text:['An inscription names Nicola Pisano and dates this pulpit to 1260. A pulpit is a raised place from which a speaker can address a congregation.','The sculpture combines Christian subjects with forms that recall ancient Roman reliefs. Compare its carved figures and narrative panels with the Sarcophagus of Junius Bassus studied in the Early Medieval deck.']}};
LM12.backward={scale:{measurement:'The panel is about 384 cm high by 223 cm wide (roughly 12 feet 7 inches by 7 feet 4 inches).',setting:'Made for Santa Trinita in Florence, it is now in the Uffizi Galleries.'},material:{text:'Cimabue painted with tempera on a wooden panel and used gold for the background.'},synthesis:{subhead:'How can an artist draw on more than one tradition?',title:'Cimabue’s Santa Trinita Maestà',text:['Cimabue made this large image of Mary and the Christ child enthroned for the church of Santa Trinita in Florence. Angels flank the throne and prophets appear below.','The Uffizi connects the image to Byzantine models while also discussing the artist’s treatment of space and faces. Compare it with an earlier image of a holy figure in the deck.']}};
LM13.backward={scale:{measurement:'The painting is part of a larger cycle covering the walls of the Scrovegni Chapel.',setting:'The chapel stands in Padua, Italy, and was commissioned by Enrico Scrovegni.'},material:{text:'Giotto and his workshop painted the chapel’s scenes as frescoes on plastered walls.'},synthesis:{subhead:'How can a painting make grief visible?',title:'Giotto’s Lamentation',text:['The Lamentation shows mourners gathered around the body of Christ. It is one scene in the Scrovegni Chapel’s much larger cycle of religious paintings.','Giotto arranged figures, gestures, and landscape within the scene. Compare his treatment of the mourners with another image of a religious subject you have studied.']}};
LM17.backward={scale:{measurement:'The carved figure of Christ is approximately life-size.',setting:'The Gero Cross is in Cologne Cathedral, Germany.'},material:{text:'The figure was carved from oak and painted; the cross and its setting have undergone changes over time.'},synthesis:{subhead:'How can a carved figure communicate suffering?',title:'The Gero Cross',text:['The Gero Cross is associated with Archbishop Gero of Cologne and dates to the tenth century. It is among the best-known surviving early large crucifixes in western Europe.','The work presents the crucified Christ as dead. Its carving invites viewers to consider the figure’s physical weight and suffering.']}};
LM16.backward={scale:{measurement:'Two small hinged panels make a work that can be closed and carried.',setting:'The Wilton Diptych is in the National Gallery in London.'},material:{text:'The painting combines tempera on wooden panels with gold leaf and blue pigment.'},synthesis:{subhead:'What can a patron’s image tell us about power?',title:'The Wilton Diptych',text:['The diptych was made for Richard II of England in the late fourteenth century. Richard kneels on one panel before the Virgin and Child, accompanied by saints.','The angels wear badges bearing the white hart, Richard’s personal emblem. The small scale and hinged panels are consistent with a work made for private use.']}};
LM14.backward={scale:{measurement:'The scene is one part of a large cycle painted across the walls of a civic meeting room.',setting:'It is in the Palazzo Pubblico in Siena, Italy.'},material:{text:'Ambrogio Lorenzetti painted the cycle as wall paintings in the room used by Siena’s governing council.'},synthesis:{subhead:'How can a city picture make an argument?',title:'Good Government in Siena',text:['Siena’s Council of Nine commissioned Ambrogio Lorenzetti to paint a cycle about good and bad government in the room where the council met. This section shows effects of good government in the city.','The scene joins streets, buildings, work, and leisure. It is both a picture of urban life and part of a larger argument about how government affects a community.']}};
LM19.sourceNums.push(189);
LM10.sourceNums.push(190);
LM16.sourceNums.push(191);
// Pronunciation guides are reserved for less familiar foreign-language terms.
var familiarEnglishPronunciations=['Porphyry','Tetrarch','Sarcophagus','Clerestory','Pendentive','Hieratic','Encaustic','Niche','Carolingian','Zoomorphic','Romanesque','Psalter','Marginalia','Tympanum','Attribute','Jamb figure','Trefoil arch','Diptych','Finial','Renaissance','Colossal','Foreshortening','Lamentation','Orthogonals','Refectory','Annunciation','Zephyr','Portico','Apocalypse','Allegory','Anamorphosis'];
window.DECKS.forEach(function(deck){(deck.cards||[]).forEach(function(card){(card.context||[]).forEach(function(word){if(familiarEnglishPronunciations.indexOf(word.term)!==-1)word.pron=''})})});
window.DECKS[2].review={"id":"REV-RE","capstone":true,"crumb":"Renaissance Period, circa 1400 C.E. – 1600 C.E.","title":"Renaissance Case File","banner":{"eyebrow":"CASE FILE REVIEW · NOVICE · 30 CASES","closed":"CLOSED · CIRCA 1400 – 1600 C.E.","sealCount":30},"intro":["You have reached the end of the Renaissance Case File. Across thirty cases you have met the artists, patrons and ideas that led European art from the gold-ground panels of the late Middle Ages to the dense symbolism of Holbein’s Ambassadors.","This final case uses a single painting — Raphael’s School of Athens, finished in 1511 for the pope’s private library — to review the three ideas that run through every case you have played. Many of them stand together in this one picture."],"image":"public/images/artworks/School.jpg","alt":"Raphael’s fresco The School of Athens: a vast vaulted hall with round arches and coffered ceilings, a vanishing point behind the central figures. Dozens of ancient philosophers gather in groups across the marble floor, talking, reading, writing. Plato and Aristotle walk together at the center, framed by the arches receding into deep space.","caption":"Raphael, The School of Athens, 1509–1511; fresco on the wall of the Stanza della Segnatura, Vatican. About 25 feet wide and 16 feet tall.","credit":{"word":"Photo","url":"","author":"Raphael","license":"Public domain","licenseUrl":"https://creativecommons.org/publicdomain/mark/1.0/"},"words":[{"term":"Renaissance","def":"The European cultural movement from about 1400 to 1600 that returned to the forms and ideas of ancient Greece and Rome, after a thousand years of mostly religious medieval art."},{"term":"Humanism","def":"The Renaissance idea that human beings — their bodies, their minds, their stories and achievements — are worthy subjects of art and study in their own right."},{"term":"Classical revival","def":"The deliberate return to the columns, round arches, domes, pediments and balanced human figures of ancient Greek and Roman art."}],"traitsHead":"Find the three Renaissance traits in this fresco","traitsSub":"Click a trait to begin, then mark it on the painting above. For each, think back to another case where you saw the same trait.","traits":[{"id":"humanist","label":"Humanist subject","hint":"The gathering of ancient philosophers — a subject from the classical world, not the Bible.","color":"teal","cases":[]},{"id":"perspective","label":"Perspective","hint":"The lines of the floor and ceiling arches running toward a single vanishing point.","color":"rust","cases":[]},{"id":"classical","label":"Classical architecture","hint":"The great hall with its columns, round arches and vaulted ceiling.","color":"violet","cases":[]}],"bonus":{"points":5,"prompt":"Name one Renaissance artist or idea from the deck that is not on this card, and say briefly why it mattered."},"closeBtn":"CLOSE THE RENAISSANCE CASE FILE","outro":"Renaissance closed. The Baroque file opens next.","sourceNums":[]};

// Use the same case-file review structure as the medieval decks.
var renaissanceReview=window.DECKS[2].review;
renaissanceReview.capstone=false;
renaissanceReview.title='The Case File';
renaissanceReview.lead='Thirty Renaissance cases are closed. Across this file, you have seen artists look closely at the world, revisit ancient ideas, and find new ways to make images. Here is what your evidence adds up to.';
renaissanceReview.traitsHead='What the evidence shows';
renaissanceReview.traits=[
 {id:'classical',claim:'The ancient world becomes a source of new ideas',note:'Artists and architects studied ancient Greek and Roman forms and adapted them for new buildings, sculptures, and stories.',cases:['RE-03','RE-07','RE-15','RE-06','RE-20','RE-28']},
 {id:'perspective',claim:'Pictures open into measured space',note:'Painters used converging lines and changes in scale to suggest depth on a flat surface. Compare the different spaces they created.',cases:['RE-14','RE-08','RE-19','RE-22','RE-10']},
 {id:'bodies',claim:'Bodies carry weight and express feeling',note:'Figures stand, turn, reach, and respond to one another. Artists made different choices about anatomy, balance, and expression.',cases:['RE-02','RE-15','RE-05','RE-23','RE-17','RE-24']},
 {id:'looking',claim:'Close looking brings surfaces and people into focus',note:'Painters attended to faces, objects, landscapes, and the effects of light. Their choices invite us to ask what details contribute to a work.',cases:['RE-11','RE-29','RE-04','RE-09','RE-30']},
 {id:'choices',claim:'Artists test the limits of balance',note:'Some later works stretch proportions or arrange figures in surprising ways. Compare these decisions with other approaches in the file.',cases:['RE-25','RE-27','RE-26']}
];
renaissanceReview.work={head:'One last look',kicker:'You have seen this work before.',lede:'Return to Raphael’s fresco The School of Athens. Look closely again and consider what you recognize from across the Renaissance file.',image:renaissanceReview.image,alt:renaissanceReview.alt,caption:renaissanceReview.caption,credit:renaissanceReview.credit,placeholder:'I recognize…',revealBtn:'Show what an art historian would say',reveal:[
 'Raphael brings ancient thinkers together in a grand architectural setting. The Vatican Museums identify the central figures as Plato and Aristotle; the fresco represents philosophy in a room originally used as Pope Julius II’s library and private study.',
 'The receding architecture and floor help create a sense of depth. Compare this space with the painted architecture in the cases you studied by Masaccio and Perugino.',
 'The round arches, columns, and coffered vault draw on classical forms. Renaissance artists and patrons returned to ancient ideas in many ways: through architecture, sculpture, mythological subjects, and the study of human thought.'
],closing:'A case file is not just a list of works. It is evidence you can use to make connections and ask new questions.'};
renaissanceReview.sourceNums=[219,236];

// Three late-Renaissance cases introduce Catholic reform before the Baroque.
var CR_PD={license:'Public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/'};
var RE31={id:'RE-31',kind:'Architecture',title:'A Church for a New Mission',work:'Church of Il Gesù',date:'begun 1568; consecrated 1584 C.E.',location:'Rome',artist:'Giacomo Barozzi da Vignola and Giacomo della Porta',playable:true,crumb:'Renaissance Period, circa 1400 C.E. – 1600 C.E.',image:'public/images/artworks/RE-Gesu-Interior.jpg',alt:'Interior of Il Gesù looking toward the altar, with a broad central space, side chapels, tall decorative supports and painted vaults.',
 credit:{word:'Photo',url:'https://commons.wikimedia.org/wiki/File:Rom,_Kirche_Il_Ges%C3%BA,_Innenansicht.JPG',author:'Dguendel',license:'CC BY 3.0',licenseUrl:'https://creativecommons.org/licenses/by/3.0/'},
 detail:{image:'public/images/artworks/RE-Gesu-Exterior.jpg',alt:'An exterior view of the church of Il Gesù in Rome.',credit:{word:'Detail photo',url:'https://commons.wikimedia.org/wiki/File:%C3%89glise_Ges%C3%B9_-_Rome_(IT62)_-_2021-08-30_-_2.jpg',author:'Chabe01',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'}},
 detail2:{image:'public/images/artworks/RE-Gesu-Chapel.jpg',alt:'The altar and icon in the Madonna della Strada chapel inside Il Gesù.',credit:{word:'Detail photo',url:'https://commons.wikimedia.org/wiki/File:Il_Ges%C3%B9_002.JPG',author:'Georges Jansoone (JoJan)',license:'CC BY 3.0',licenseUrl:'https://creativecommons.org/licenses/by/3.0/'}},
 context:[{term:'Counter-Reformation',pron:'',def:'Catholic reform and response to the Protestant Reformation.'},{term:'Jesuits',pron:'',def:'Members of the Society of Jesus, a Catholic religious order.'},{term:'Pilaster',pron:'',def:'A shallow, rectangular column-like feature attached to a wall.'}],
 clues:[{id:"altar",label:"Altar",def:"The main altar at the far end of the church, where the broad central space leads."},{id:"pilasters",label:"Pilaster columns",def:"The flat, column-like shapes set against the walls, running along both sides."},{id:"chapel",label:"Side chapel",def:"One of the smaller rooms opening off the side of the main space."}],zones:{altar:[{x0:60,y0:57,x1:77,y1:84}],pilasters:[{x0:14,y0:15,x1:33,y1:87},{x0:36,y0:20,x1:47,y1:85},{x0:86,y0:10,x1:98,y1:85}],chapel:[{x0:0,y0:20,x1:14,y1:85}]},imageNote:"The inside of a large church in Rome, looking down a broad central space toward the main altar.",
 closing:"Think back to the long, aisled churches of earlier decks. Why might the Jesuits build one broad, open space that draws every eye to the altar?",
 origin:{points:[{"label": "Rome", "sub": "Church of Il Gesù", "lat": 41.896, "lon": 12.4799}],map:"public/maps/RE-31.svg",text:"Il Gesù was begun in 1568 in the center of Rome as the main church of the Jesuits, and it still stands there."},
 sourceNums:[250,252],
 backward:{scale:{measurement:'Il Gesù is a large church designed around a broad central nave.',setting:'It stands in Rome and is the mother church of the Society of Jesus.'},material:{text:'The church combines masonry, architectural ornament and later painted decoration.'},detail2Caption:'The Madonna della Strada chapel inside the church.',synthesis:{subhead:'How can a church guide a congregation’s attention?',title:'Il Gesù and Catholic Reform',text:['The Jesuits established Il Gesù as their mother church in Rome. Construction began in 1568, after the Council of Trent, during a period of Catholic reform and response to the Protestant Reformation.','The broad nave and side chapels direct attention toward the altar while providing spaces for devotion. Compare the church’s arrangement with the earlier basilicas in your case files.','The pilasters along the walls draw on classical architectural forms, connecting this church to earlier Renaissance design.','The interior has changed over time. The elaborate ceiling fresco was painted by Giovanni Battista Gaulli in 1672–1685, well after the sixteenth-century church was built.']}}};
var RE32={id:'RE-32',kind:'Oil painting',title:'A Moment for Reflection',work:'The Lamentation',date:'1593 C.E.',location:'The Metropolitan Museum of Art, New York',artist:'Scipione Pulzone',playable:true,crumb:'Renaissance Period, circa 1400 C.E. – 1600 C.E.',image:'public/images/artworks/RE-Pulzone-Lamentation.jpg',alt:'A group of mourners surrounds the body of Christ. Mary in blue clasps her hands; another mourner leans near his feet while a man supports his upper body.',
 credit:Object.assign({word:'Photo',url:'https://commons.wikimedia.org/wiki/File:The_Lamentation_by_Scipione_Pulzone_-_1590s_-_WGA18531.jpg',author:'Scipione Pulzone; reproduction from Web Gallery of Art'},CR_PD),
 detail:{image:'public/images/artworks/RE-Pulzone-Lamentation.jpg',alt:'A closer view of Mary and the figures near Christ.',crop:{x:52,y:50,scale:2},credit:Object.assign({word:'Detail photo',url:'https://commons.wikimedia.org/wiki/File:The_Lamentation_by_Scipione_Pulzone_-_1590s_-_WGA18531.jpg',author:'Scipione Pulzone; reproduction from Web Gallery of Art',changes:'Cropped from the main image.'},CR_PD)},
 context:[{term:'Devotion',pron:'',def:'Religious dedication expressed through worship, prayer, or contemplation.'},{term:'Altarpiece',pron:'',def:'An artwork placed on or behind an altar.'},{term:'Catholic Reformation',pron:'',def:'A movement to renew and reform the Catholic Church in the sixteenth century.'}],
 clues:[{id:"landscape",label:"Distant landscape",def:"The hills and sky seen far behind the mourners, at the top of the painting."},{id:"body",label:"Christ’s body",def:"The pale body of Christ lying across the lower part of the picture."},{id:"mourners",label:"Mourners",def:"The grieving figures gathered close around Christ on both sides."}],zones:{landscape:[{x0:27,y0:16,x1:71,y1:40}],body:[{x0:17,y0:51,x1:94,y1:96}],mourners:[{x0:0,y0:25,x1:32,y1:68},{x0:62,y0:32,x1:99,y1:65}]},imageNote:"Mourners gather around the body of Christ after he has been taken down from the cross.",
 closing:"Review Giotto’s Lamentation, crowded with grief. Why might Pulzone keep his figures so calm and clear, for worshippers to study at an altar?",
 closingRefs:[{link:"Giotto’s Lamentation",id:"LM-13"}],
 origin:{points:[{"label": "Rome", "sub": "Church of Il Gesù", "lat": 41.896, "lon": 12.4799}],map:"public/maps/RE-32.svg",text:"Pulzone painted this altarpiece for a chapel in the Jesuit church of Il Gesù in Rome. It is now in New York."},
 sourceNums:[251,252],
 backward:{scale:{measurement:'The painting measures approximately 290 by 173 centimeters.',setting:'Made for a chapel in Il Gesù, Rome; now at the Metropolitan Museum of Art in New York.'},material:{text:'Pulzone painted the altarpiece in oil on canvas.'},synthesis:{subhead:'How can a painting invite contemplation?',title:'Pulzone’s Lamentation',text:['Scipione Pulzone made this altarpiece for the Passion chapel in the Jesuit church of Il Gesù. The painting’s clear figures and details invite sustained contemplation of Christ’s death.','During the Catholic Reformation, religious images remained important to devotion. The Council of Trent reaffirmed their value while addressing how sacred images should be used.','The landscape recedes behind the mourners. As you encounter later works, including Neoclassical paintings, compare how artists use distant landscapes to create a sense of space.','Compare Pulzone’s mourners with the figures in the earlier lamentations you studied. How do their gestures and expressions shape your response?']}}};
var RE33={id:'RE-33',kind:'Oil painting',title:'A Banquet Under Scrutiny',work:'Feast in the House of Levi',date:'1573 C.E.',location:'Gallerie dell’Accademia, Venice',artist:'Paolo Veronese',playable:true,crumb:'Renaissance Period, circa 1400 C.E. – 1600 C.E.',image:'public/images/artworks/RE-Veronese-Levi.jpg',alt:'A very wide banquet scene beneath three great arches. Groups of figures, servants and animals fill the foreground and gather around a long table.',
 credit:Object.assign({word:'Photo',url:'https://commons.wikimedia.org/wiki/File:The_Feast_in_the_House_of_Levi_(edited).jpg',author:'Oakenchips; light correction and resize by Paolo Villa',changes:'Light correction and resizing by Paolo Villa.'},CR_PD),
 detail:{image:'public/images/artworks/RE-Veronese-Levi-Detail.jpg',alt:'A detail from Veronese’s Feast in the House of Levi.',credit:Object.assign({word:'Detail photo',url:'https://commons.wikimedia.org/wiki/File:Paolo_Veronese_-_Feast_in_the_House_of_Levi_(detail)_-_WGA24885.jpg',author:'Paolo Veronese; reproduction from Web Gallery of Art'},CR_PD)},
 detail2:{image:'public/images/artworks/RE-Veronese-Levi-Jester.jpg',alt:'A detail showing a jester with a parrot and a figure at the table.',credit:Object.assign({word:'Detail photo',url:'https://commons.wikimedia.org/wiki/File:Convito_casa_di_Levi_Veronese_Accademia_Cat203_n02.jpg',author:'Marie-Lan Nguyen'},CR_PD)},
 context:[{term:'Inquisition',pron:'',def:'A church tribunal that investigated suspected religious offenses.'},{term:'Decorum',pron:'',def:'Behavior or presentation considered appropriate to a subject or setting.'},{term:'Refectory',pron:'',def:'A dining room in a monastery or religious community.'}],
 clues:[{id:"arches",label:"Arches",def:"The three great arches that frame the banquet like a stage set."},{id:"table",label:"Banquet table",def:"The long table where the main guests sit, running across the middle."},{id:"figures",label:"Foreground figures",def:"The servants, guests and animals crowded along the front edge of the scene."}],zones:{arches:[{x0:7,y0:0,x1:94,y1:42}],table:[{x0:38,y0:68,x1:63,y1:95}],figures:[{x0:3,y0:55,x1:97,y1:99}]},imageNote:"A great feast fills a hall of arches, with Christ at the center of a long, crowded table.",
 closing:"Review Leonardo’s Last Supper, with Christ at its still center. Why might church officials have worried about a sacred meal this crowded and busy?",
 closingRefs:[{link:"Leonardo’s Last Supper",id:"RE-22"}],
 origin:{points:[{"label": "Venice", "sub": "Santi Giovanni e Paolo", "lat": 45.44, "lon": 12.342}],map:"public/maps/RE-33.svg",text:"Veronese painted this banquet for the dining hall of the monastery of Santi Giovanni e Paolo in Venice. It is now in the Accademia Gallery, also in Venice."},
 sourceNums:[253,254],
 backward:{scale:{measurement:'The canvas is approximately 5.6 meters high and 13 meters wide.',setting:'Made for a Dominican monastery refectory in Venice; now in the Gallerie dell’Accademia.'},material:{text:'Veronese painted the large work in oil on canvas.'},synthesis:{subhead:'Who decides what belongs in a religious scene?',title:'Veronese and the Inquisition',text:['Veronese painted this vast banquet for a monastery dining room. In 1573, the Venetian Inquisition questioned him about figures included in what he described as a Last Supper.','During the Counter-Reformation, religious authorities debated the appropriate treatment of sacred subjects. The surviving questioning records reveal a discussion about artistic choice and decorum.','The painting came to be known as Feast in the House of Levi, another biblical meal. Compare its crowded setting with Leonardo’s Last Supper and consider how each artist arranges the figures.']}}};
window.DECKS[2].cards.push(RE31,RE32,RE33);
renaissanceReview.lead='Thirty-three Renaissance cases are closed. Across this file, you have seen artists look closely at the world, revisit ancient ideas, and find new ways to make images. Here is what your evidence adds up to.';
renaissanceReview.traits.push({id:'reform',claim:'Religious art becomes a subject of debate',note:'In the Catholic Reformation, the uses and appropriate appearance of sacred images drew renewed attention. Buildings and paintings reveal different ways artists and patrons approached devotion.',cases:['RE-31','RE-32','RE-33']});

// The Sistine Chapel altar wall connects the Renaissance file to later debates about sacred images.
var RE34={id:'RE-34',kind:'Fresco',title:'A Judgment Under Debate',work:'The Last Judgment',date:'1536–1541 C.E.',location:'Sistine Chapel, Vatican City',artist:'Michelangelo',playable:true,crumb:'Renaissance Period, circa 1400 C.E. – 1600 C.E.',image:'public/images/artworks/RE-Michelangelo-Last-Judgment.jpg',alt:'Michelangelo’s crowded fresco of the Last Judgment, with Christ near the center and groups of figures filling the altar wall.',
 credit:Object.assign({word:'Image',url:'https://commons.wikimedia.org/wiki/File:Last_Judgement_(Michelangelo).jpg',author:'Michelangelo'},CR_PD),
 detail:{image:'public/images/artworks/RE-Michelangelo-Last-Judgment-Damned.jpg',alt:'A close view of a descending figure and surrounding figures in the Last Judgment.',credit:Object.assign({word:'Detail image',url:'https://commons.wikimedia.org/wiki/File:Michelangelo_Buonarroti_-_The_Last_Judgment_-_detail_010.jpg',author:'Michelangelo; reproduction from The Yorck Project'},CR_PD)},
 detail2:{image:'public/images/artworks/RE-Michelangelo-Last-Judgment-Detail.jpg',alt:'A closer view of Christ and Mary in Michelangelo’s Last Judgment.',credit:Object.assign({word:'Detail image',url:'https://commons.wikimedia.org/wiki/File:Michelangelo_Buonarroti_004.jpg',author:'Michelangelo; reproduction from The Yorck Project'},CR_PD)},
 context:[{term:'Last Judgment',pron:'',def:'In Christian belief, Christ’s judgment of humanity at the end of time.'},{term:'Resurrection',pron:'',def:'A return from death to life.'},{term:'Censorship',pron:'',def:'The restriction or alteration of expression considered objectionable.'}],
 clues:[{id:"christ",label:"Christ",def:"The central figure of Christ, raising his arm above the crowd around him."},{id:"rising",label:"Rising figures",def:"The figures at the lower left lifting from the earth toward the sky."},{id:"descending",label:"Descending figures",def:"The figures at the lower right sinking or dragged downward away from Christ."}],zones:{christ:[{x0:42,y0:30,x1:57,y1:49}],rising:[{x0:5,y0:55,x1:43,y1:86}],descending:[{x0:57,y0:55,x1:95,y1:88}]},imageNote:"At the end of time, Christ judges all people: some rise toward heaven while others fall.",
 closing:"Review the Last Judgment carved over the doorway at Autun. How does Michelangelo’s version feel different?",
 closingRefs:[{link:"Autun",id:"LM-18"}],
 origin:{points:[{"label": "Rome", "sub": "Sistine Chapel, Vatican", "lat": 41.9029, "lon": 12.4545}],map:"public/maps/RE-34.svg",text:"Michelangelo painted the Last Judgment on the altar wall of the Sistine Chapel in the Vatican, in Rome, where it remains."},
 sourceNums:[255,256,252],
 backward:{scale:{measurement:'The fresco covers the altar wall of the Sistine Chapel.',setting:'It is in the Sistine Chapel in Vatican City.'},material:{text:'Michelangelo painted the scene in fresco on plaster.'},synthesis:{subhead:'Who decides what is appropriate in a sacred image?',title:'Michelangelo’s Last Judgment',text:['Michelangelo painted the Last Judgment on the Sistine Chapel’s altar wall from 1536 to 1541. Christ appears at the center as the dead rise and others descend.','The fresco was completed before the Council of Trent began in 1545, but controversy over its nude figures arose soon after it was unveiled. During the Catholic Reformation, questions about how sacred subjects should be represented gained renewed attention.','In 1564, Church authorities decided that some figures should be covered. Daniele da Volterra painted draperies over some bodies; other coverings were added later. These changes are an example of censorship applied to an existing work.','Compare this debate with the questions asked of Veronese about his Feast in the House of Levi. How might artists and religious authorities have understood the purpose of sacred art differently?']}}};
window.DECKS[2].cards.push(RE34);
renaissanceReview.lead='Thirty-four Renaissance cases are closed. Across this file, you have seen artists look closely at the world, revisit ancient ideas, and find new ways to make images. Here is what your evidence adds up to.';
renaissanceReview.traits.filter(function(trait){return trait.id==='reform'})[0].cases.push('RE-34');

var RE35={id:'RE-35',kind:'Oil painting',title:'A Supper in Glowing Light',work:'The Last Supper',date:'1592–1594 C.E.',location:'Basilica di San Giorgio Maggiore, Venice',artist:'Jacopo Tintoretto (Jacopo Robusti)',playable:true,crumb:'Renaissance Period, circa 1400 C.E. – 1600 C.E.',image:'public/images/artworks/RE-Tintoretto-Last-Supper.jpg',alt:'A crowded room with a long table receding into the distance. A glowing figure gives bread to a man at the table, while people work in the foreground and ghostly figures appear overhead.',
 credit:Object.assign({word:'Image',url:'https://commons.wikimedia.org/wiki/File:Jacopo_Tintoretto_-_The_Last_Supper_-_WGA22649.jpg',author:'Jacopo Tintoretto; reproduction from Web Gallery of Art'},CR_PD),
 detail:{image:'public/images/artworks/RE-Tintoretto-Last-Supper-Cat.jpg',alt:'A cat reaches into a basket beside a servant.',credit:{word:'Detail photo',url:'https://commons.wikimedia.org/wiki/File:Tintoretto,_ultima_cena,_1594,_09_gatto.jpg',author:'Sailko',license:'CC BY 3.0',licenseUrl:'https://creativecommons.org/licenses/by/3.0/'}},
 detail2:{image:'public/images/artworks/RE-Tintoretto-Last-Supper-Detail.jpg',alt:'A close view of figures at the table and a servant behind them.',credit:{word:'Detail photo',url:'https://commons.wikimedia.org/wiki/File:Tintoretto,_ultima_cena,_1594,_10.jpg',author:'Sailko',license:'CC BY 3.0',licenseUrl:'https://creativecommons.org/licenses/by/3.0/'}},
 context:[{term:'Aura',pron:'AW-ruh',def:'A glow or radiance surrounding a figure or object.'},{term:'Mannerism',pron:'MAN-uh-riz-um',def:'A style of art that often uses unusual arrangements, poses, or proportions for expressive effect.'},{term:'Receding diagonal',pron:'',def:'A slanting line that appears to move away from the viewer, creating a sense of depth.'}],
 clues:[{id:'table',label:'The long table',def:'The table around which the diners gather.'},{id:'lamp',label:'The hanging lamp',def:'The lamp near the upper left of the painting.'},{id:'cat',label:'The cat and basket',def:'The cat reaching into a basket near the bottom of the painting.'}],
 zones:{table:[{x0:25,y0:55,x1:47,y1:72},{x0:43,y0:47,x1:58,y1:66},{x0:57,y0:41,x1:70,y1:57}],lamp:[{x0:16,y0:9,x1:27,y1:21}],cat:[{x0:42,y0:75,x1:63,y1:99}]},
 closing:'Review Leonardo’s Last Supper. How do the light and the arrangement of Tintoretto’s figures shape your experience of this scene?',closingRefs:[{link:'Leonardo’s Last Supper',id:'RE-22'}],
 origin:{points:[{label:'Venice',sub:'San Giorgio Maggiore',lat:45.4299,lon:12.3434}],map:'public/maps/RE-35.svg',text:'Tintoretto painted this work for the church of San Giorgio Maggiore in Venice, where it remains.'},sourceNums:[310],
 backward:{scale:{measurement:'The painting measures about 3.65 meters high and 5.68 meters wide.',setting:'It hangs in the Basilica di San Giorgio Maggiore in Venice.'},material:{text:'Tintoretto painted the scene in oil on canvas.'},detailCaption:'Detail: the cat and basket.',detail2Caption:'Detail: figures at the table and a servant.',synthesis:{subhead:'A sacred meal in a busy room',title:'Tintoretto’s Last Supper',text:['Tintoretto painted this Last Supper near the end of his life for San Giorgio Maggiore in Venice. It shows Jesus sharing a final meal with his followers.','A hanging lamp lights the room, while a brilliant aura surrounds Christ and smaller halos mark his followers. Faint, angelic figures appear in the shadows overhead.','As you encounter other works by Tintoretto, look for a glow that often outlines his figures. Think of it as a “Tintoretto aura,” a clue that can help you recognize his paintings.','Tintoretto worked in the late Renaissance, when some artists explored the unusual arrangements and dramatic effects associated with Mannerism. His treatment of light and movement also anticipates qualities found in some Baroque works.']}}};
window.DECKS[2].cards.push(RE35);
renaissanceReview.lead='Thirty-five Renaissance cases are closed. Across this file, you have seen artists look closely at the world, revisit ancient ideas, and find new ways to make images. Here is what your evidence adds up to.';

var EM31={id:'EM-31',kind:'Mosaic',wide:true,title:'An Emperor Among His Attendants',work:'Emperor Justinian and His Attendants',object:'Emperor Justinian and His Attendants',date:'circa 547 C.E.',location:'Basilica of San Vitale, Ravenna, Italy',artist:'Artists unknown',playable:true,crumb:'Early Medieval Period, circa 300 C.E. – 900 C.E.',
 image:'public/images/artworks/EM-Justinian-Main.jpg',alt:'A mosaic of Emperor Justinian holding a golden bowl, surrounded by attendants, soldiers and clergy against a gold background.',
 credit:{word:'Photo',url:'https://commons.wikimedia.org/wiki/File:The_mosaic_of_Emperor_Justinian_and_his_retinue.jpg',author:'Carole Raddato',license:'CC BY-SA 2.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/2.0/',changes:'Resized.'},
 detail:{image:'public/images/artworks/EM-Justinian-Theodora.jpg',alt:'The accompanying mosaic of Empress Theodora and her attendants.',credit:{word:'Photo',url:'https://commons.wikimedia.org/wiki/File:The_Empress_Theodora_and_her_retinue,_Basilica_of_San_Vitale,_Ravenna,_Italy_-_23745620143.jpg',author:'Carole Raddato',license:'CC BY-SA 2.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/2.0/',changes:'Resized.'}},
 context:[{term:'Imperial purple',pron:'',def:'A purple color associated with emperors and imperial authority.'},{term:'Clergy',pron:'KLER-jee',def:'People who serve in official roles in a religious community.'},{term:'Caesaropapism',pron:'see-zuh-roh-PAY-piz-um',def:'A term for a ruler’s strong influence over the affairs of the Church.'}],
 clues:[{id:'robe',label:'Justinian’s purple robe',def:'The dark purple robe worn by the central figure.'},{id:'bowl',label:'The golden bowl',def:'The bowl held by Justinian.'},{id:'shield',label:'The symbol on the shield',def:'The large symbol on the soldiers’ shield at the left.'}],
 zones:{robe:[{x0:40,y0:45,x1:60,y1:63},{x0:42,y0:53,x1:59,y1:73},{x0:47,y0:27,x1:53,y1:35}],bowl:[{x0:46,y0:34,x1:58,y1:44}],shield:[{x0:3,y0:38,x1:21,y1:72}]},
 closing:'Review the apse mosaic at San Vitale. How do the objects and people around Justinian communicate his authority in this mosaic?',closingRefs:[{link:'the apse mosaic at San Vitale',id:'EM-02'}],
 origin:{points:[{label:'Ravenna',sub:'Basilica of San Vitale',lat:44.4205,lon:12.1965}],map:'public/maps/EM-02.svg',text:'The mosaic was made for San Vitale in Ravenna, Italy, where it remains.'},sourceNums:[2,311],
 backward:{scale:{measurement:'The mosaic occupies a wall beside the apse.',setting:'It is in the Basilica of San Vitale in Ravenna, Italy.'},material:{text:'Artists formed the images from small pieces of colored stone and glass, including gold glass.'},detailCaption:'The accompanying mosaic: Empress Theodora and her attendants.',synthesis:{subhead:'An emperor in a church',title:'Justinian and His Attendants',text:['This mosaic shows Justinian, emperor of the Byzantine Empire, with members of his court, soldiers, and clergy. The bishop Maximian is named above the figure holding a cross.','Justinian carries a bowl for the bread used in the Eucharist, a Christian ritual. On the opposite wall, the accompanying mosaic shows Empress Theodora carrying a vessel for the wine.','Byzantine emperors exercised authority in government and considerable influence in church affairs. Historians use the term caesaropapism to describe a ruler’s strong influence over the Church.']}}};
window.DECKS[0].cards.push(EM31);
window.DECKS[0].review.lead='These Early Medieval cases are closed. Together, the works reveal choices artists made across the period. Here is what your evidence adds up to.';

var EM32={id:'EM-32',kind:'Wall painting',title:'A Shepherd in a Burial Chamber',work:'The Good Shepherd, Catacomb of Priscilla',object:'The Good Shepherd, Catacomb of Priscilla',date:'second half of the 3rd century C.E.',tl:{year:null,label:'2nd half of 3rd century · before 300'},location:'Catacomb of Priscilla, Rome, Italy',artist:'Artist unknown',playable:true,crumb:'Early Medieval Period, circa 300 C.E. – 900 C.E.',
 image:'public/images/artworks/EM-Good-Shepherd-Main.jpg',alt:'A circular ceiling painting shows a standing shepherd with a sheep across his shoulders, two sheep on the ground, and birds in trees.',
 credit:{word:'Image',url:'https://commons.wikimedia.org/wiki/File:Good_shepherd_01_small.jpg',author:'Unknown artist; reproduction from Joseph Wilpert’s Die Malereien der Katakomben Roms',license:'Public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/'},
 detail:{image:'public/images/artworks/EM-Good-Shepherd-Detail.jpg',alt:'A second Good Shepherd painting shows a shepherd carrying a sheep and a vessel, with two sheep at his feet.',credit:{word:'Image',url:'https://commons.wikimedia.org/wiki/File:The_Good_Shepherd,_Priscilla_Catacomb,from_the_1903_book_Die_Malereien_der_Katakomben_Roms_(Tafeln)_by_Wilpert,_Joseph.jpg',author:'Unknown artist; reproduction from Joseph Wilpert’s Die Malereien der Katakomben Roms',license:'Public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/'}},
 context:[{term:'Catacomb',pron:'KAT-uh-kohm',def:'An underground burial place made up of passages and chambers.'},{term:'Pastoral',pron:'PAS-tuh-rul',def:'Related to shepherds, flocks, or life in the countryside.'},{term:'Roundel',pron:'ROWN-dul',def:'A circular image or a circular frame around an image.'}],
 clues:[{id:'shepherd',label:'The figure carrying a sheep',def:'The standing figure in the center.'},{id:'sheep',label:'The sheep on the ground',def:'The sheep standing on either side of the central figure.'},{id:'birds',label:'The birds in the trees',def:'The birds near the upper part of the round image.'}],
 zones:{shepherd:[{x0:38,y0:25,x1:60,y1:54}],sheep:[{x0:21,y0:52,x1:44,y1:72},{x0:59,y0:50,x1:76,y1:73}],birds:[{x0:24,y0:20,x1:42,y1:34},{x0:54,y0:20,x1:72,y1:34}]},
 closing:'Review the apse mosaic at San Vitale. What choices did the artist make to represent the central figure in this burial chamber?',closingRefs:[{link:'the apse mosaic at San Vitale',id:'EM-02'}],
 origin:{points:[{label:'Rome',sub:'Catacomb of Priscilla',lat:41.9277,lon:12.5056}],map:'public/maps/EM-32.svg',text:'The main painting is in the Catacomb of Priscilla, an underground burial place in Rome.'},sourceNums:[312,313,314],
 backward:{scale:{measurement:'The painting forms the center of a ceiling in an underground burial chamber.',setting:'It is in the Catacomb of Priscilla in Rome.'},material:{text:'The figure and surrounding scene were painted on plaster.'},detailCaption:'Another Good Shepherd, from the Crypt of Lucina in the Catacomb of Callixtus, Rome.',synthesis:{subhead:'An image above a place of burial',title:'The Good Shepherd',text:['This painting is on the ceiling of a burial chamber in the Catacomb of Priscilla, an underground burial place in Rome. It was made in the second half of the third century, before the beginning of the period shown on this deck’s timeline.','Early Christians used the image of a shepherd carrying a sheep to suggest Christ’s care for his followers. The shepherd was also a familiar image in earlier Greek and Roman art. A second Good Shepherd appears in another Roman burial place, the Crypt of Lucina.','The painting belongs to a burial chamber known as the Cubicle of the Veiled Woman. Other paintings in the chamber show a woman at different moments in her life.']}}};
// The Good Shepherd now appears in the Classical Primer.

// Higher-resolution versions of the same photographs used in the Late Medieval Case Review.
var lateReviewWork=window.DECKS[1].review.work;
lateReviewWork.image='public/images/artworks/Stefaneschi-Peter-highres.jpg';
lateReviewWork.detail.image='public/images/artworks/Stefaneschi-Model-highres.jpg';
lateReviewWork.detail.credit.changes='Resized from the original photograph.';
lateReviewWork.detail2.image='public/images/artworks/Stefaneschi-Christ-highres.jpg';
lateReviewWork.credit.url='https://commons.wikimedia.org/wiki/File:Giotto._The_Stefaneschi_Triptych_(verso)_c.1330_220x245cm._Pinacoteca,_Vatican..jpg';
lateReviewWork.detail2.credit.url='https://commons.wikimedia.org/wiki/File:Giotto._The_Stefaneschi_Triptych_(recto)_c.1330_220x245cm._Pinacoteca,_Vatican..jpg';

window.DECKS[3].review={id:'REVIEW-BA',title:'The Case File',crumb:'Baroque Period, circa 1600 C.E. – 1750 C.E.',lead:'Thirty Baroque cases are closed. Across this file, you have seen artists create dramatic movement, explore light, and look closely at the world. Here is what your evidence adds up to.',traitsHead:'What the evidence shows',traits:[
 {id:'movement',claim:'Movement can make a moment feel alive',note:'Artists used turning bodies, gestures, and sweeping arrangements to suggest action and energy.',cases:['BA-03','BA-13','BA-14','BA-28']},
 {id:'light',claim:'Light guides attention',note:'Some artists used strong contrasts; others explored the quieter effects of light on everyday scenes.',cases:['BA-01','BA-07','BA-11','BA-15']},
 {id:'story',claim:'A work can draw viewers into a story',note:'Artists brought religious stories and other subjects close to viewers through expressions, gestures, and familiar details.',cases:['BA-08','BA-11','BA-13','BA-28']},
 {id:'looking',claim:'Close looking can reveal the everyday world',note:'Artists observed people, food, flowers, fabrics, and landscapes as subjects worthy of attention.',cases:['BA-01','BA-04','BA-05','BA-07','BA-08']},
 {id:'choices',claim:'Baroque artists made different choices',note:'A dramatic religious painting, a carefully observed portrait, and a quiet landscape can all belong to the same broad period.',cases:['BA-02','BA-05','BA-13','BA-20','BA-30']}
 ],work:{head:'One last work',kicker:'You have not seen this work before.',lede:'Peter Paul Rubens painted The Assumption of the Virgin for the high altar of Antwerp Cathedral in 1625–1626. Look closely and consider what you recognize from across the Baroque file.',image:'public/images/artworks/Rubens-Assumption-BA-Review.png',alt:'Mary rises amid angels and clouds as figures gather around her tomb below.',caption:'Peter Paul Rubens, The Assumption of the Virgin, 1625–1626; oil on panel; Cathedral of Our Lady, Antwerp.',credit:{url:'https://commons.wikimedia.org/wiki/File:Baroque_Rubens_Assumption-of-Virgin-3.png',author:'Peter Paul Rubens',license:'public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/'},
 detail:{image:'public/images/artworks/Rubens-Assumption-BA-Review-Detail1.jpg',alt:'Figures gesture and look around the tomb.',caption:'Detail: figures gathered below.',credit:{url:'https://commons.wikimedia.org/wiki/File:Peter_Paul_Rubens_-_Assumption_of_the_Virgin_(detail)_-_WGA20223.jpg',author:'Peter Paul Rubens',license:'public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/'}},
 detail2:{image:'public/images/artworks/Rubens-Assumption-BA-Review-Detail2.jpg',alt:'Mary and an angel in the upper part of the painting.',caption:'Detail: Mary and an angel above.',credit:{url:'https://commons.wikimedia.org/wiki/File:Peter_Paul_Rubens_-_Assumption_of_the_Virgin_(detail)_-_WGA20222.jpg',author:'Peter Paul Rubens',license:'public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/'}},
 placeholder:'I recognize…',revealBtn:'Show what an art historian would say',reveal:['Rubens painted this large altarpiece for Antwerp Cathedral. It represents the Assumption of Mary: figures gather around her tomb as she rises toward heaven.','Look at how the gestures, turning figures, clouds, and light carry the eye upward. Compare the sense of movement with Rubens’s Elevation of the Cross and Bernini’s David.','The figures respond in different ways, while the angel-filled sky invites comparison with other religious images in the file. Baroque artists also made quieter works: compare the storytelling and light here with Vermeer’s The Milkmaid.'],closing:'A case file is not just a list of works. It is evidence you can use to make connections and ask new questions.'},sourceNums:[302]};

// Baroque vocabulary cards: one follows each group of six artwork cards.
window.DECKS[3].vocab=[
 {id:'VOC-BA-1',after:5,word:'Torsion',pron:'TOR-shun',def:'A twisting movement or position of the body, or of part of the body.',
  look:['Does the body turn in more than one direction?','How do the shoulders and hips relate to each other?','What feeling of movement or tension does the twist create?'],
  example:{id:'BA-03', "history": "Gian Lorenzo Bernini carved David in 1623–1624 for Cardinal Scipione Borghese. Contemporary accounts say Bernini used his own features for David’s face.",points:['Look at the turn through the torso and the direction of the shoulders and hips.','The twisting pose helps suggest a figure in the middle of an action.']},
  recognize:{prompt:'For 3 bonus points, identify this work. You have seen it before.',points:3,correct:1,options:[{case:'BA-01'},{case:'BA-03'},{case:'BA-02'}]}},
 {id:'VOC-BA-2',after:11,word:'Tenebrism',pron:'TEN-uh-briz-um',def:'A painting approach that uses deep darkness and strongly lit areas to create dramatic contrast.',
  look:['Where does the brightest light fall?','How much of the scene is in deep shadow?','How does the contrast draw your attention?'],
  example:{id:'BA-11', "history": "Caravaggio painted this work for the Contarelli Chapel in Rome in 1599–1600.",points:['Notice how the light picks out faces and hands around the table.','The surrounding darkness makes the illuminated forms stand out.']},
  recognize:{prompt:'For 3 bonus points, identify this work. You have seen it before.',points:3,correct:2,options:[{case:'BA-07'},{case:'BA-08'},{case:'BA-11'}]}},
 {id:'VOC-BA-3',after:17,word:'Anachronism',pron:'uh-NAK-ruh-niz-um',def:'Something shown in a time period where it does not historically belong.',
  look:['What story or event does the work refer to?','Do any details look familiar to people who lived in the artist’s time?','How might bringing different times together change how viewers understand a story?'],
  example:{id:'BA-08', "history": "Velázquez painted this kitchen scene early in his career, in Seville.",points:['A kitchen scene familiar to the artist’s time appears alongside a much older biblical story.','The relationship between the women in the kitchen and the scene in the background is open to interpretation.']},
  recognize:{prompt:'For 3 bonus points, identify this work. You have seen it before.',points:3,correct:0,options:[{case:'BA-08'},{case:'BA-04'},{case:'BA-15'}]}},
 {id:'VOC-BA-4',after:23,word:'Entablature',pron:'en-TAB-luh-chur',def:'A horizontal structure supported by columns or pilasters, usually made up of an architrave, a frieze, and a cornice.',
  look:['Can you find a horizontal band resting above columns?','Does it run across more than one column?','Can you see separate horizontal layers within it?'],
  example:{id:'BA-17', "history": "After the Great Fire of London destroyed the old St. Paul’s in 1666, Sir Christopher Wren designed a new cathedral. Construction began in 1675.",points:['Look above the columns for the horizontal structure they support.','The entablature consists of several horizontal parts, including an architrave, frieze, and cornice.']},
  recognize:{prompt:'For 3 bonus points, identify this building. You have seen it before.',points:3,correct:1,options:[{case:'BA-06'},{case:'BA-17'},{case:'BA-21'}]}},
 {id:'VOC-BA-5',after:29,word:'Painterly / Linear',def:'Painterly painting emphasizes brushwork, color, and changing edges. Linear painting emphasizes clear outlines and defined forms. These are ways to describe visual qualities; a painting can combine both.',
  look:['Are the edges of forms sharply defined or softer and more varied?','Can you see brushstrokes or changes of color that help describe a form?','Which approach seems more prominent in each work?'],
  example:{id:'BA-30', "history": "Poussin shows shepherds in Arcadia, an imagined land of peaceful country life. The balanced arrangement reflects his interest in the art of ancient Greece and Rome.",points:['In this painting, many figures have clearly defined shapes and edges, a feature associated with a linear approach.']},
  comparison:{heading:'Compare the approaches',items:[{id:'BA-30',label:'Linear: Poussin, Et in Arcadia Ego',note:'Look at the clearly defined figures and their edges.'},{id:'BA-02',label:'Painterly: Hals, The Laughing Cavalier',note:'Look at the visible brushwork and varied edges in the clothing.'}]},
  recognize:{prompt:'For 3 bonus points, which description best fits a painterly approach?',points:3,correct:1,options:[{label:'Forms defined mainly by crisp outlines'},{label:'Visible brushwork and varied edges'},{label:'A building supported by columns'}]}}
];
var NR01={id:'NR-01',kind:'Architecture',title:'A Temple Front in Paris',object:'Panthéon',playable:true,
 crumb:'Neoclassical/Romantic Period, circa 1750 C.E. – 1870 C.E.',work:'The Panthéon (Church of Sainte-Geneviève)',date:'1757–1790 C.E.',location:'Paris, France',artist:'Jacques-Germain Soufflot',headline:'Look closely at the building',
 alt:'A large pale stone building seen from one front corner. A deep porch of tall columns with leafy tops holds up a carved triangle. Behind it, a square body with smooth, nearly windowless walls rises to a tall dome ringed by columns and topped by a small lantern, against a blue sky.',
 image:'public/images/artworks/Soufflot-Pantheon-NR0.jpg',
 detail:{image:'public/images/artworks/Soufflot-Pantheon-NR1.jpg',alt:'A black-and-white floor plan of the church seen from above, shaped like a plus sign with four equal arms, rows of columns inside, a large circle at the center and the columned porch at the bottom.',caption:'Detail: a floor plan of the church, seen from above, with the porch at the bottom.',
  credit:{word:'Detail drawing',url:'https://commons.wikimedia.org/wiki/File:Panth%C3%A9on_de_Paris,_Les_architectes_%C3%A9l%C3%A8ves_de_l%E2%80%99Ecole_des_beaux-arts,_1793-1907,_page_406.jpg',author:'Julien Guadet, after Jacques-Germain Soufflot, in Les architectes élèves de l’École des beaux-arts, 1793–1907 (Paris, 1907), page 406',license:'Public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/',changes:'Shown at original size.'}},
 detail2:{image:'public/images/artworks/Soufflot-Pantheon-NR2.jpg',alt:'A close view of the carved triangle over the porch, crowded with figures around a central standing woman, with a line of large carved letters beneath it and the leafy tops of columns below.',caption:'Detail: the carved triangle over the porch and the words cut beneath it. The carving was added in the 1830s.',
  credit:{word:'Detail photo',url:'https://commons.wikimedia.org/wiki/File:Paris,_Panth%C3%A9on_--_2014_--_1676.jpg',author:'Dietmar Rabich',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/',changes:'Resized to 1600 pixels wide.'}},
 intro:'King Louis XV vowed to rebuild the church of Sainte-Geneviève, patron saint of Paris, and chose Jacques-Germain Soufflot as its architect.',
 context:[
  {term:'Neoclassical',pron:'',def:'A style of art and architecture, beginning in the mid-1700s, that revived the clear forms and calm order of ancient Greek and Roman art.'},
  {term:'Portico',pron:'',def:'A roofed entrance porch supported by columns.'},
  {term:'Drum',pron:'',def:'A round or many-sided wall that supports a dome.'}
 ],
 clues:[
  {id:'portico',label:'The portico',def:'The deep porch across the front, where rows of tall columns carry a carved triangle.'},
  {id:'drum',label:'Columns around the drum',def:'The ring of columns wrapped around the drum, echoing the columns of the porch far below.'},
  {id:'walls',label:'Blank walls',def:'The long stretches of smooth stone wall between the porch and the dome, with almost no windows.'}
 ],
 backward:{
  scale:{measurement:'About 110 m (361 ft) long and 82 m (269 ft) wide, with the dome rising about 83 m (272 ft) — roughly as long as an American football field, end zone to end zone.',
   setting:'The church stands at the top of the Montagne Sainte-Geneviève, a hill on the Left Bank of the Seine in Paris, on the site of the old abbey church it replaced. The carving in the triangle over the porch was added in the 1830s, and the lower windows were filled in after 1791.'},
  material:{text:'Cut stone. Behind the classical columns, Soufflot used lighter stone vaults and hidden supports borrowed from Gothic building, so the inside could feel open and bright.'},
  detailCaption:'Detail: a floor plan of the church, seen from above, with the porch at the bottom.',
  detail2Caption:'Detail: the carved triangle over the porch and the words cut beneath it. The carving was added in the 1830s.',
  synthesis:{subhead:'A church that became a monument',title:'A Temple for Paris',text:[
   'In 1744, King Louis XV fell gravely ill and vowed that, if he recovered, he would rebuild the old abbey church of Sainte-Geneviève, the patron saint of Paris. He chose the architect Jacques-Germain Soufflot, and building began about 1757. Soufflot died in 1780, and the dome was finished in 1790.',
   'Soufflot wanted to join the purity of ancient Greek and Roman architecture with the lightness of Gothic building. The front borrows the columned porch of an ancient temple, and the plan forms a Greek cross: four arms of equal length meeting under the dome. Inside, rows of slender columns stood in a bright hall lit by many windows.',
   'The building was finished just as the French Revolution began. In 1791 the new government turned the church into a resting place for the nation’s great men and renamed it the Panthéon. Workers filled in the lower windows, turning the outer walls into blank stone and darkening the inside. The words cut above the columns read “To great men, the grateful homeland.”'
  ]}
 },
 imageNote:'The Panthéon’s columned porch and dome, seen from one front corner.',
 closing:'Review Wren’s St. Paul’s Cathedral. Why might Soufflot give his church the front of an ancient temple?',
 closingRefs:[{link:'Wren’s St. Paul’s Cathedral',id:'BA-17'}],
 origin:{points:[{label:'Paris',sub:'Montagne Sainte-Geneviève',lat:48.8462,lon:2.3464}],map:'public/maps/NR-01.svg',text:'Soufflot’s church was built in Paris, on the Montagne Sainte-Geneviève, where it still stands.'},
 sourceNums:[303,304,305,306,307],
 credit:{word:'Photo',url:'https://commons.wikimedia.org/wiki/File:Pantheon_of_Paris_007.JPG',author:'Moonik',license:'CC BY-SA 3.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/',changes:'Resized to 1600 pixels wide.'}};
NR01.zones={"portico": [{"x0": 5, "y0": 30, "x1": 50, "y1": 92}, {"x0": 47, "y0": 39, "x1": 60, "y1": 92}, {"x0": 60, "y0": 50, "x1": 64, "y1": 92}], "drum": [{"x0": 50, "y0": 28, "x1": 74, "y1": 39}, {"x0": 60, "y0": 39, "x1": 74, "y1": 50}, {"x0": 64, "y0": 50, "x1": 74, "y1": 54}], "walls": [{"x0": 64, "y0": 54, "x1": 95, "y1": 92}]};
window.DECKS[4].cards[0]=NR01;

var NR03={id:'NR-03',kind:'Architecture',title:'A Museum for the Public',object:'Altes Museum',playable:true,
 crumb:'Neoclassical/Romantic Period, circa 1750 C.E. – 1870 C.E.',work:'Altes Museum',date:'1825–1830 C.E.',location:'Berlin, Germany',artist:'Karl Friedrich Schinkel',headline:'Look closely at the building',
 alt:'A long museum building with a row of tall columns across the front and a broad central staircase.',image:'public/images/artworks/Schinkel-Altes-Museum-NR03-main.jpg',
 detail:{image:'public/images/artworks/Schinkel-Altes-Museum-NR03-detail1.jpg',alt:'A covered portico with a ceiling of recessed panels, a wall on one side and columns on the other.',caption:'Detail 1: the ceiling above the portico.',credit:{word:'Detail photo',url:'https://commons.wikimedia.org/wiki/File:Altes_Museum_(Berlin)_(6339765435).jpg',author:'Jean-Pierre Dalbéra',license:'CC BY 2.0',licenseUrl:'https://creativecommons.org/licenses/by/2.0/'}},
 detail2:{image:'public/images/artworks/Schinkel-Altes-Museum-NR03-detail2.jpg',alt:'Part of a circular room with statues, columns, a curved balcony and decorated recessed panels above.',caption:'Detail 2: the museum’s rotunda.',credit:{word:'Detail photo',url:'https://commons.wikimedia.org/wiki/File:Altes_Museum_(Berlin)_(6340516194).jpg',author:'Jean-Pierre Dalbéra',license:'CC BY 2.0',licenseUrl:'https://creativecommons.org/licenses/by/2.0/'}},
 intro:'A long, columned building in Berlin welcomes visitors up a broad flight of steps.',
 context:[{term:'Coffered ceiling',def:'A ceiling divided into a pattern of recessed panels.'},{term:'Rotunda',def:'A circular room or building, often covered by a dome.'},{term:'Ionic order',def:'A classical architectural style whose columns have capitals with spiral-shaped ornaments.'}],
 clues:[{id:'columns',label:'The colonnade'},{id:'steps',label:'The broad staircase'},{id:'statues',label:'The sculptures beside the staircase'}],
 zones:{columns:[{x0:12,x1:86,y0:41,y1:69}],steps:[{x0:33,x1:69,y0:67,y1:80}],statues:[{x0:33,x1:39,y0:51,y1:68},{x0:62,x1:69,y0:51,y1:68}]},
 backward:{scale:{measurement:'A long, broad museum building with eighteen columns across its front.',setting:'The Altes Museum faces the Lustgarten in Berlin, Germany.'},material:{text:'The museum combines masonry construction with a columned portico and decorated ceilings.'},synthesis:{subhead:'A home for ancient art',title:'An Ancient Design for a New Museum',text:[
  'King Frederick William III of Prussia commissioned a museum in Berlin to display art and antiquities. Designed by Karl Friedrich Schinkel, the building opened in 1830. It is now known as the Altes Museum, or Old Museum.',
  'Schinkel looked to ancient Greek and Roman architecture for inspiration. A row of eighteen Ionic columns stretches across the front. Behind them, the first detail shows the recessed panels of a coffered ceiling above the portico.',
  'Inside, a circular room called a rotunda rises beneath a dome. Inspired by the Pantheon in Rome, it was designed as a place to encounter ancient sculpture. The second detail shows part of this room and its coffered dome.'
 ]}},
 closing:'Review the Pantheon in Rome, built more than 1,600 years before the Altes Museum. How might the shape and decoration of the Altes Museum’s rotunda affect a visitor’s experience?',
 closingRefs:[{link:'the Pantheon in Rome',path:'public/classical/CL-14-pantheon.html'}],
 origin:{points:[{label:'Berlin',sub:'Altes Museum',lat:52.5194,lon:13.3989}],map:'public/maps/NR-03.svg',text:'The Altes Museum was built in Berlin, Germany, where it still stands.'},
 sourceNums:[308,309],credit:{word:'Photo',url:'https://commons.wikimedia.org/wiki/File:Exterior_views_of_the_Altes_Museum_Berlin.jpg',author:'Yair Haklai',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/',changes:'Resized.'}};
window.DECKS[4].cards[2]=NR03;

var EM33={id:'EM-33',kind:'Architectural drawing',title:'A Community on Parchment',work:'The Plan of Saint Gall',object:'The Plan of Saint Gall',date:'circa 820–830 C.E.',location:'Abbey Library of Saint Gall, Switzerland',artist:'Artists unknown',playable:true,crumb:'Early Medieval Period, circa 300 C.E. – 900 C.E.',
 image:'public/images/artworks/EM-Saint-Gall-Plan.jpg',alt:'A medieval monastery plan drawn in red lines on parchment, showing a long church, a square cloister, and many other buildings.',
 credit:{word:'Image',url:'https://commons.wikimedia.org/wiki/File:Codex_Sangallensis_1092_recto.jpg',author:'Unknown artists',license:'Public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/'},
 detail:{image:'public/images/artworks/EM-Saint-Gall-Abbots-House.jpg',alt:'Close view of the abbot’s house drawn on the medieval plan.',credit:{word:'Image',url:'https://commons.wikimedia.org/wiki/File:Plan_of_Saint_Gall_Abbot%27s_house.jpg',author:'Unknown artists',license:'Public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/'}},
 detail2:{image:'public/images/artworks/EM-Saint-Gall-Diagram.png',alt:'A later black-and-white diagram interpreting the monastery plan.',credit:{word:'Image',url:'https://commons.wikimedia.org/wiki/File:Saint_Gall_planta.PNG',author:'After Encyclopædia Britannica, ninth edition; modified',license:'Public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/'}},
 context:[{term:'Monastery',def:'A community where monks or nuns live, work, and practice their faith.'},{term:'Cloister',pron:'KLOY-ster',def:'A covered walkway around an open courtyard, often in a monastery.'},{term:'Scriptorium',pron:'skrip-TOR-ee-um',def:'A room set aside for writing and copying manuscripts.'}],
 clues:[{id:'church',label:'The long church'},{id:'cloister',label:'The square cloister beside the church'},{id:'towers',label:'The two round towers'}],
 zones:{church:[{x0:23,y0:26,x1:44,y1:69}],cloister:[{x0:46,y0:39,x1:63,y1:52}],towers:[{x0:19,y0:70,x1:27,y1:76},{x0:42,y0:70,x1:51,y1:76}]},
 closing:'Review Charlemagne’s Palatine Chapel at Aachen. What does this plan suggest about the activities a monastic community needed space for?',closingRefs:[{link:'Charlemagne’s Palatine Chapel at Aachen',id:'EM-27'}],
 origin:{points:[{label:'Saint Gall',sub:'Abbey Library, Switzerland',lat:47.4233,lon:9.374}],map:'public/maps/EM-33.svg',text:'The plan is preserved at the Abbey Library of Saint Gall, Switzerland. It may have been made on the island of Reichenau, in present-day Germany.'},
 sourceNums:[315,316],
 backward:{scale:{measurement:'The original drawing was made on five pieces of parchment sewn together.',setting:'It is preserved in the Abbey Library of Saint Gall, Switzerland.'},material:{text:'The buildings, paths, and inscriptions were drawn in red and brown ink on parchment.'},detailCaption:'Detail: the abbot’s house on the original plan.',detail2Caption:'A later diagram based on the plan (not the original manuscript).',synthesis:{subhead:'A monastery imagined on parchment',title:'A Plan for a Community',text:['Around 820–830 C.E., someone drew this plan for a monastery: a place where a religious community would live and worship. The drawing is preserved at the Abbey Library of Saint Gall in Switzerland.','The plan includes a church and cloister as well as spaces for preparing food, caring for the sick, welcoming guests, and other work. Monasteries also helped preserve learning through the copying and study of manuscripts. Many followed the Rule of Saint Benedict, which gave guidance for communal life.','This is a proposed plan, not a map proving that a monastery was built exactly as drawn. The black-and-white image is a later diagram based on the medieval drawing.']}}};
window.DECKS[0].cards.push(EM33);


var LM31={id:'LM-31',kind:'Reliquary sculpture',title:'A Saint Adorned with Gifts',work:'Reliquary Statue of Sainte-Foy',object:'Reliquary Statue of Sainte-Foy',date:'9th–11th centuries C.E., with later additions',location:'Treasury of the Abbey Church of Sainte-Foy, Conques, France',artist:'Artists unknown',playable:true,crumb:'Late Medieval Period, circa 900 C.E. – 1400 C.E.',image:'public/images/artworks/LM31-Sainte-Foy-Main.jpg',alt:'A seated golden statue wearing a crown and jewels, with flowers in her hands.',credit:{word:'Photo',url:'https://commons.wikimedia.org/wiki/File:Statue_reliquaire_de_sainte_Foy-649.jpg',author:'ZiYouXunLu; edited by MenkinAlRire',license:'CC BY-SA 3.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/'},
 detail:{image:'public/images/artworks/LM31-Sainte-Foy-Detail.jpg',alt:'A closer view of the statue’s face, crown, hands, and upper body.',credit:{word:'Detail photo',url:'https://commons.wikimedia.org/wiki/File:Statue_reliquaire_de_Sainte_Foy_de_Conques_(cropped).jpg',author:'ZiYouXunLu',license:'CC BY-SA 3.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/'}},
 detail2:{image:'public/images/artworks/LM31-Sainte-Foy-Panel.png',alt:'A close view of the four-lobed panel on the statue’s chest.',credit:{word:'Detail',url:'https://commons.wikimedia.org/wiki/File:Statue_reliquaire_de_Sainte_Foy_de_Conques_(cropped).jpg',author:'ZiYouXunLu; close-up supplied for review',license:'CC BY-SA 3.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/'}},
 context:[{term:'Reliquary',pron:'REL-ih-kwair-ee',def:'A container made to hold and honor a relic.'},{term:'Relic',pron:'REL-ik',def:'An object or bodily remain associated with a holy person.'},{term:'Spolia',pron:'SPOH-lee-uh',def:'Materials or objects reused in a new work of art or architecture.'}],
 clues:[{id:'face',label:'The face'},{id:'panel',label:'The panel on the chest'},{id:'jewels',label:'The gemstones on the robe'}],zones:{face:[{x0:48,y0:10,x1:73,y1:29}],panel:[{x0:42,y0:32,x1:62,y1:51}],jewels:[{x0:26,y0:52,x1:70,y1:82}]},
 closing:'Review the Annunciation relief at Sainte-Foy. What choices in this statue might have made it a memorable object for pilgrims visiting the abbey?',closingRefs:[{link:'the Annunciation relief at Sainte-Foy',id:'LM-05'}],
 origin:{points:[{label:'Conques',sub:'Abbey of Sainte-Foy',lat:44.5994,lon:2.3977}],map:'public/maps/LM-05.svg',text:'The reliquary is kept in the treasury of the abbey church at Conques, in southern France.'},
 sourceNums:[317,318],
 backward:{scale:{measurement:'The seated figure is approximately 85 centimeters tall.',setting:'The reliquary is kept in the abbey treasury at Conques.'},material:{text:'Gold and other precious materials cover a wooden core; the statue contains materials added over time.'},detailCaption:'Detail: the face and upper body.',detail2Caption:'Detail: the panel on the chest.',synthesis:{subhead:'A saint and her visitors',title:'The Reliquary of Sainte-Foy',text:['The seated figure represents Sainte-Foy, or Saint Faith, an early Christian martyr. A reliquary is made to hold a relic: this one contains a part of the saint’s skull. Pilgrims traveled to Conques to honor her relics.','The statue has a wooden core covered with gold and decorated with gemstones and other precious objects. Visitors donated treasures over centuries, and the reliquary was changed over time. Some of its ornaments are ancient carved gems.','The head appears to have been reused from an ancient Roman bust. This reuse of an earlier object in a later work is called spolia. The statue brings together parts made at different times.']}}};
window.DECKS[1].cards.push(LM31);

var LM32={id:'LM-32',kind:'Bronze relief',title:'Stories Across Two Doors',work:'Bronze Doors of Bishop Bernward',object:'Bernward Doors',date:'1015 C.E.',location:'Hildesheim Cathedral, Germany',artist:'Artists unknown; commissioned by Bishop Bernward',playable:true,crumb:'Late Medieval Period, circa 900 C.E. – 1400 C.E.',
 image:'public/images/artworks/LM32-Bernward-Doors.jpg',alt:'A pair of tall bronze doors with eight panels of figures on each door and two lion-head handles.',credit:{word:'Photo',url:'https://commons.wikimedia.org/wiki/File:Bernwardst%C3%BCr.jpg',author:'Bischöfliche Pressestelle Hildesheim (bph)',license:'Attribution',licenseUrl:'https://commons.wikimedia.org/wiki/File:Bernwardst%C3%BCr.jpg'},
 detail:{image:'public/images/artworks/LM32-Expulsion.jpg',alt:'A bronze relief shows an angel, Adam, and Eve near a gateway.',credit:{word:'Detail photo',url:'https://commons.wikimedia.org/wiki/File:Hildesheim,_Dom,_die_Bernwardst%C3%BCr,_Vertreibung_aus_dem_Paradies.JPG',author:'Dguendel',license:'CC BY 4.0',licenseUrl:'https://creativecommons.org/licenses/by/4.0/'}},
 detail2:{image:'public/images/artworks/LM32-Magi.jpg',alt:'A close view of figures in the Adoration of the Magi on a bronze panel.',credit:{word:'Detail photo',url:'https://commons.wikimedia.org/wiki/File:Hildesheim-Dom-Bernwardst%C3%BCr-Detail-Magier.jpg',author:'Hildesia',license:'Public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/'}},
 context:[{term:'Relief',def:'Sculpture in which figures or shapes project from a flat background.'},{term:'Bronze',def:'A metal made by combining copper with other metals, usually tin.'},{term:'Typology',pron:'ty-POL-uh-jee',def:'A way of interpreting an earlier story or figure as connected to a later one.'}],
 clues:[{id:'tree',label:'Adam and Eve beside a tree'},{id:'cross',label:'The figure on the cross'},{id:'handles',label:'The lion-head door handles'}],zones:{tree:[{x0:5,y0:27,x1:46,y1:39}],cross:[{x0:52,y0:27,x1:95,y1:39}],handles:[{x0:18,y0:65,x1:35,y1:77},{x0:64,y0:65,x1:81,y1:77}]},
 closing:'Review the Gero Cross. How do the figures and their gestures help tell a story on Bernward’s doors?',closingRefs:[{link:'the Gero Cross',id:'LM-17'}],
 origin:{points:[{label:'Hildesheim',sub:'Hildesheim Cathedral',lat:52.1508,lon:9.9511}],map:'public/maps/LM-32.svg',text:'The doors are now in Hildesheim Cathedral, Germany. Scholars have proposed both the cathedral and the church of Saint Michael as their original setting.'},
 sourceNums:[319,320],
 backward:{scale:{measurement:'The doors stand about 4.7 meters (more than 15 feet) high.',setting:'The doors are now in Hildesheim Cathedral, Germany.'},material:{text:'Each door leaf was cast in bronze as a single piece.'},detailCaption:'Detail: the expulsion of Adam and Eve.',detail2Caption:'Detail: the Adoration of the Magi.',synthesis:{subhead:'Stories cast in bronze',title:'The Bernward Doors',text:['Bishop Bernward commissioned these bronze doors in 1015. They are now in Hildesheim Cathedral in Germany. Each door was cast in a single piece, with its figures and scenes raised from the surface.','The left door tells stories from Genesis, beginning at the top and moving downward. The right door shows episodes from the life of Christ, beginning at the bottom and moving upward.','Medieval viewers could also connect scenes across the two doors. This way of linking an earlier biblical story to a later one is called typology. Here the paired stories invite viewers to consider Christian ideas about sin and salvation.']}}};
window.DECKS[1].cards.push(LM32);

var LM33={id:'LM-33',kind:'Architecture',title:'A Walk in Colored Light',work:'Ambulatory and Chevet of Saint-Denis',object:'Abbey Church of Saint-Denis, ambulatory and chevet',date:'1140–1144 C.E.; later alterations',location:'Saint-Denis, France',artist:'Builders unknown; commissioned by Abbot Suger',playable:true,crumb:'Late Medieval Period, circa 900 C.E. – 1400 C.E.',image:'public/images/artworks/LM33-Saint-Denis-Ambulatory.jpg',alt:'Stone arches and columns frame stained-glass windows in chapels beside an ambulatory.',credit:{word:'Photo',url:'https://commons.wikimedia.org/wiki/File:Saint-Denis_(93),_basilique_Saint-Denis,_d%C3%A9ambulatoire_1.jpg',author:'Pierre Poschadel',license:'CC BY-SA 3.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/3.0/'},
 detail:{image:'public/images/artworks/LM33-Saint-Denis-Nave.jpg',alt:'A view along the high, vaulted nave of Saint-Denis.',credit:{word:'Detail photo',url:'https://commons.wikimedia.org/wiki/File:Basilica_of_Saint_Denis,_Saint_Denis,_France.jpg',author:'Ninaras',license:'CC BY-SA 4.0',licenseUrl:'https://creativecommons.org/licenses/by-sa/4.0/'}},detail2:{image:'public/images/artworks/LM33-Saint-Denis-Exterior.jpg',alt:'The western exterior of the Basilica of Saint-Denis.',credit:{word:'Detail photo',url:'https://commons.wikimedia.org/wiki/File:Basilica_of_Saint_Denis,_Paris,_France.JPG',author:'Ninaras',license:'CC BY 4.0',licenseUrl:'https://creativecommons.org/licenses/by/4.0/'}},
 context:[{term:'Ambulatory',pron:'AM-byuh-luh-tor-ee',def:'A passage that curves around the eastern end of a church.'},{term:'Chevet',pron:'shuh-VAY',def:'The eastern end of a church, including the area around the choir.'},{term:'Radiating chapels',def:'Chapels arranged around the curved eastern end of a church.'}],clues:[{id:'arches',label:'The pointed arches'},{id:'column',label:'The central column'},{id:'windows',label:'The stained-glass windows'}],zones:{arches:[{x0:6,y0:4,x1:95,y1:39}],column:[{x0:47,y0:29,x1:62,y1:89}],windows:[{x0:17,y0:42,x1:33,y1:71},{x0:56,y0:40,x1:68,y1:72},{x0:71,y0:43,x1:79,y1:71}]},
 closing:'Review Durham Cathedral. How do the windows and stone supports shape your experience of the ambulatory at Saint-Denis?',closingRefs:[{link:'Durham Cathedral',id:'LM-04'}],origin:{points:[{label:'Saint-Denis',sub:'Near Paris, France',lat:48.9362,lon:2.3598}],map:'public/maps/LM-33.svg',text:'The abbey church stands in Saint-Denis, just north of Paris, France.'},
 sourceNums:[321,322],
 backward:{scale:{measurement:'The ambulatory curves around the eastern end of the church.',setting:'The former abbey church stands in Saint-Denis, north of Paris.'},material:{text:'The ambulatory is built of stone and contains stained-glass windows; the church was altered over time.'},detailCaption:'The later nave of Saint-Denis.',detail2Caption:'The church’s western exterior.',synthesis:{subhead:'A new way to shape a church',title:'The Ambulatory at Saint-Denis',text:['Abbot Suger directed the rebuilding of the eastern end of the abbey church at Saint-Denis. Its new chevet was consecrated in 1144 and became an influential early example of Gothic architecture.','An ambulatory allowed visitors to move around the choir and reach the chapels at the eastern end. Suger connected the chapels to one another and valued the light that entered through their windows.','Pointed arches and ribbed vaults helped shape this space. The church continued to change after Suger’s time: the nave shown in the first detail was rebuilt later, during the thirteenth century.']}}};
window.DECKS[1].cards.push(LM33);

var LM34={id:'LM-34',kind:'Panel painting',title:'A Majesty for Siena',work:'Maestà (Virgin and Child Enthroned in Majesty)',object:'Maestà',date:'1308–1311 C.E.',location:'Museo dell’Opera del Duomo, Siena, Italy; other panels elsewhere',artist:'Duccio di Buoninsegna and workshop',playable:true,crumb:'Late Medieval Period, circa 900 C.E. – 1400 C.E.',
 mainCaption:'Virtual reconstruction of the front of the altarpiece.',
 image:'public/images/artworks/LM34-Duccio-Maesta-Reconstruction.jpg',alt:'A virtual reconstruction of an altarpiece showing Mary and the Christ child surrounded by saints and angels, with smaller scenes above and below.',credit:{word:'Image',url:'https://commons.wikimedia.org/wiki/File:Maest_0_duccio_1308-11_siena_duomo.jpg',author:'Duccio di Buoninsegna and workshop; virtual reconstruction',license:'Public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/'},
 detail:{image:'public/images/artworks/LM34-Duccio-Saints.jpg',alt:'A close view of saints and angels grouped beside the throne.',credit:{word:'Detail image',url:'https://commons.wikimedia.org/wiki/File:Duccio_di_Buoninsegna_-_Maest%C3%A0_(detail)_-_WGA06745.jpg',author:'Duccio di Buoninsegna and workshop; Web Gallery of Art',license:'Public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/'}},detail2:{image:'public/images/artworks/LM34-Duccio-Mary-Child.jpg',alt:'A close view of Mary, the Christ child, and an angel.',credit:{word:'Detail image',url:'https://commons.wikimedia.org/wiki/File:Duccio_di_Buoninsegna_-_Maest%C3%A0_(detail)_-_WGA06744.jpg',author:'Duccio di Buoninsegna and workshop; Web Gallery of Art',license:'Public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/'}},
 context:[{term:'Predella panel',pron:'prih-DEL-uh',def:'A painted panel in the lower section of an altarpiece, often part of a series.'},{term:'Maestà',pron:'my-eh-STAH',def:'An image of Mary and the Christ child enthroned in majesty.'},{term:'Pinnacle',pron:'PIN-uh-kul',def:'A small, pointed ornament used on a building or the frame of an altarpiece.'}],
 clues:[{id:'mary',label:'Mary and the Christ child'},{id:'kneeling',label:'The kneeling figures beside the throne'},{id:'predella',label:'The predella panels'}],zones:{mary:[{x0:42,y0:40,x1:58,y1:66}],kneeling:[{x0:15,y0:58,x1:37,y1:79},{x0:61,y0:58,x1:81,y1:79}],predella:[{x0:3,y0:83,x1:97,y1:94}]},
 closing:'Review Cimabue’s Santa Trinita Maestà. How does Duccio arrange the figures around Mary and the child in this altarpiece?',closingRefs:[{link:'Cimabue’s Santa Trinita Maestà',id:'LM-12'}],origin:{points:[{label:'Siena',sub:'Tuscany, Italy',lat:43.3171,lon:11.3298}],map:'public/maps/LM-34.svg',text:'The altarpiece was made for Siena Cathedral. Its main panel is now in Siena’s cathedral museum, while some other panels are in collections elsewhere.'},
 sourceNums:[323,324],
 backward:{scale:{measurement:'The original double-sided altarpiece was a large work made for the cathedral’s high altar.',setting:'The main panel is in Siena’s Museo dell’Opera del Duomo; other panels are elsewhere.'},material:{text:'Duccio and his workshop used tempera and gold on wood.'},detailCaption:'Detail: figures to the left of the throne.',detail2Caption:'Detail: Mary and the Christ child.',synthesis:{subhead:'An altarpiece for a city',title:'Duccio’s Maestà',text:['Duccio and his workshop made the Maestà for the high altar of Siena Cathedral between 1308 and 1311. When it was finished, people carried it through the city to the cathedral in a procession.','The altarpiece was painted on both sides. On the front, Mary and the Christ child are surrounded by saints and angels. Smaller painted scenes formed part of the predella along the base.','The altarpiece was later taken apart, and some panels are now in different collections. The main image is a virtual reconstruction that brings the sections together to suggest how the front may have looked.']}}};
window.DECKS[1].cards.push(LM34);


var RE36={id:'RE-36',kind:'Oil painting on panel',title:'Twelve Panels That Fold Into Two Worlds',work:'The Ghent Altarpiece (Adoration of the Mystic Lamb)',object:'The Ghent Altarpiece',date:'completed 1432 C.E.',location:'Saint Bavo’s Cathedral, Ghent, Belgium',artist:'Hubert and Jan van Eyck',playable:true,crumb:'Renaissance Period, circa 1400 C.E. – 1600 C.E.',
 image:'public/images/artworks/RE36-Ghent-Overview.jpg',mainCaption:'The central open view is shown together with images of the outer panels on either side.',alt:'An overview places the opened altarpiece, with its figures and landscape, between views of its outer panels.',credit:{word:'Image',url:'https://commons.wikimedia.org/wiki/File:Ghent_Altarpiece_by_Jan_van_Eyck_ALL.jpg',author:'Hubert and Jan van Eyck',license:'Public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/'},
 detail:{image:'public/images/artworks/RE36-Ghent-Central.jpg',alt:'The upper central figure wears a jeweled crown and raises one hand.',credit:{word:'Detail image',url:'https://commons.wikimedia.org/wiki/File:Ghent_Altarpiece_C_-_God_-_Jesus.jpg',author:'Jan van Eyck',license:'Public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/'}},detail2:{image:'public/images/artworks/RE36-Ghent-Clergy.jpg',alt:'A group of clergy in blue and gold garments, some wearing tall pointed headwear.',credit:{word:'Detail image',url:'https://commons.wikimedia.org/wiki/File:Ghent_Altarpiece_D_-_Clergy_-_detail.jpg',author:'Jan van Eyck',license:'Public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/'}},
 context:[{term:'Polyptych',pron:'POL-ip-tik',def:'A work of art made of several panels, often joined together.'},{term:'Grisaille',pron:'grih-ZYE',def:'Painting in shades of gray, sometimes made to resemble sculpture.'},{term:'Mitre',pron:'MY-ter',def:'A tall, pointed ceremonial headdress worn by a bishop.'}],
 clues:[{id:'central',label:'The red-robed figure in the upper center'},{id:'fountain',label:'The fountain in the lower center'},{id:'statue',label:'A grisaille figure on a lower panel'}],zones:{central:[{x0:45,y0:14,x1:55,y1:58}],fountain:[{x0:47,y0:77,x1:54,y1:93}],statue:[{x0:10,y0:60,x1:17,y1:94},{x0:85,y0:60,x1:92,y1:94}]},
 closing:'Review Jan van Eyck’s Arnolfini Portrait. What details in the Ghent Altarpiece invite you to look closely at the people and objects?',closingRefs:[{link:'Jan van Eyck’s Arnolfini Portrait',id:'RE-04'}],origin:{points:[{label:'Ghent',sub:'Saint Bavo’s Cathedral',lat:51.052,lon:3.7262}],map:'public/maps/RE-36.svg',text:'The altarpiece was made for a chapel in the church now known as Saint Bavo’s Cathedral in Ghent, Belgium.'},
 sourceNums:[325,326],
 backward:{scale:{measurement:'When open, the altarpiece is more than five meters (about seventeen feet) wide.',setting:'It is displayed at Saint Bavo’s Cathedral in Ghent, Belgium.'},material:{text:'The artists painted in oil on wooden panels; the wings can be opened and closed.'},detailCaption:'Detail: the upper central figure.',detail2Caption:'Detail: clergy in the lower central scene.',synthesis:{subhead:'An altarpiece with two views',title:'The Ghent Altarpiece',text:['The Ghent Altarpiece was completed in 1432 for a chapel in the church now called Saint Bavo’s Cathedral. An inscription says Hubert van Eyck began the work and his brother Jan completed it. Joos Vijd and Elisabeth Borluut commissioned it.','When the wings close, paintings on their outer surfaces come together. When they open, a different group of images appears. In this overview, the outer panels are placed beside the open interior so both can be seen at once.','Among the many figures in the lower central scene are members of the clergy. The artists used oil paint to render surfaces and details throughout the work.']}}};
window.DECKS[2].cards.push(RE36);

var RE37={id:'RE-37',kind:'Oil painting on panel',title:'A Triptych That Turns Paradise Upside Down',work:'The Garden of Earthly Delights',object:'The Garden of Earthly Delights',date:'circa 1490–1510 C.E.',location:'Museo del Prado, Madrid, Spain',artist:'Hieronymus Bosch',playable:true,crumb:'Renaissance Period, circa 1400 C.E. – 1600 C.E.',image:'public/images/artworks/RE37-Bosch-Garden.jpg',alt:'An opened three-panel painting shows a garden at left, a crowded landscape at center, and a dark scene filled with figures and oversized objects at right.',credit:{word:'Image',url:'https://commons.wikimedia.org/wiki/File:The_Garden_of_Earthly_Delights_by_BoschFXD.jpg',author:'Hieronymus Bosch',license:'Public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/'},
 detail:{rotation:{degrees:-90,width:2114,height:1560},image:'public/images/artworks/RE37-Bosch-Creatures.jpg',alt:'Creatures gather beside the water in the left panel.',credit:{word:'Detail image',url:'https://commons.wikimedia.org/wiki/File:Bosch,_Hieronymus_-_The_Garden_of_Earthly_Delights,_left_panel_-_Detail_Amphibia_and_fish.jpg',author:'Hieronymus Bosch',license:'Public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/',changes:'Rotated for the correct orientation.'}},detail2:{image:'public/images/artworks/RE37-Bosch-Structures.jpg',alt:'A close view of a blue sphere, water, and colorful structures in the central panel.',credit:{word:'Detail image',url:'https://commons.wikimedia.org/wiki/File:Hieronymus_Bosch_-_Triptych_of_Garden_of_Earthly_Delights_(detail)_-_WGA2509.jpg',author:'Hieronymus Bosch; Web Gallery of Art',license:'Public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/'}},
 context:[{term:'Triptych',pron:'TRIP-tik',def:'A work of art made of three panels, often hinged together.'},{term:'Fantastical imagery',def:'Images drawn from imagination that show impossible or unusual things.'},{term:'Hybrid creature',pron:'HY-brid',def:'An imagined creature that combines features from different beings.'}],clues:[{id:'pink',label:'The pink fountain in the left panel'},{id:'fruit',label:'The large strawberry in the center panel'},{id:'instruments',label:'The musical instruments in the right panel'}],zones:{pink:[{x0:8,y0:17,x1:16,y1:48}],fruit:[{x0:33,y0:76,x1:38,y1:88}],instruments:[{x0:79,y0:49,x1:91,y1:77}]},
 closing:'Review Bruegel’s Hunters in the Snow. What details make Bosch’s landscape feel like an imagined world?',closingRefs:[{link:'Bruegel’s Hunters in the Snow',id:'RE-09'}],origin:{points:[{label:'’s-Hertogenbosch',sub:'Present-day Netherlands',lat:51.6978,lon:5.3037}],map:'public/maps/RE-37.svg',text:'Bosch lived and worked in ’s-Hertogenbosch, in the present-day Netherlands. The painting is now in Madrid, Spain.'},
 sourceNums:[327,328],
 backward:{scale:{measurement:'The open triptych is a large painting made on three hinged panels.',setting:'The painting is now in the Museo del Prado in Madrid.'},material:{text:'Bosch painted with oil on wooden panels.'},detailCaption:'Detail: creatures near the water in the left panel.',detail2Caption:'Detail: structures in the central panel.',synthesis:{subhead:'Three panels and many questions',title:'Bosch’s Garden of Earthly Delights',text:['Hieronymus Bosch painted this triptych around the turn of the sixteenth century. Its three panels can be folded shut; the main image shows them open. The painting is now in the Museo del Prado in Madrid.','The left panel shows the Garden of Eden. The center is filled with people, animals, plants, water, and unexpected objects. The right panel presents a dark vision of hell.','The painting contains fantastical imagery and creatures that combine different forms. Some viewers understand it as a warning about human behavior, but scholars continue to debate the meaning of its many details.']}}};
window.DECKS[2].cards.push(RE37);

var RE38={id:'RE-38',kind:'Oil painting on canvas',title:'Two Worlds Stacked Above a Funeral',work:'The Burial of the Count of Orgaz',object:'The Burial of the Count of Orgaz',date:'1586–1588 C.E.',location:'Church of Santo Tomé, Toledo, Spain',artist:'El Greco',playable:true,crumb:'Renaissance Period, circa 1400 C.E. – 1600 C.E.',image:'public/images/artworks/RE38-El-Greco-Orgaz.jpg',alt:'An arched painting in its church setting shows figures among clouds above a funeral attended by a crowd.',credit:{word:'Photo',url:'https://commons.wikimedia.org/wiki/File:The_Burial_of_the_Count_of_Orgaz_is_located_within_the_Church_of_Santo_Tom%C3%A9_in_Toledo,_Spain.jpg',author:'Stch2022',license:'CC0',licenseUrl:'https://creativecommons.org/publicdomain/zero/1.0/'},
 detail:{image:'public/images/artworks/RE38-El-Greco-Burial.jpg',alt:'A close view of the funeral, including a bishop, the man being buried, and mourners.',credit:{word:'Detail image',url:'https://commons.wikimedia.org/wiki/File:El_Greco_-_The_Burial_of_the_Count_of_Orgaz_(detail)_-_WGA10492.jpg',author:'El Greco; Web Gallery of Art',license:'Public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/'}},detail2:{image:'public/images/artworks/RE38-El-Greco-Mourner.jpg',alt:'A close view of the face of a dark-haired man with a white collar.',credit:{word:'Detail image',url:'https://commons.wikimedia.org/wiki/File:El_Greco_-_The_Burial_of_the_Count_of_Orgaz_(detail)_-_WGA10493.jpg',author:'El Greco; Web Gallery of Art',license:'Public domain',licenseUrl:'https://creativecommons.org/publicdomain/mark/1.0/'}},
 context:[{term:'Attenuated',pron:'uh-TEN-yoo-ay-ted',def:'Stretched out or made unusually long and slender.'},{term:'Anachronism',pron:'uh-NAK-ruh-niz-um',def:'Something shown in a time period where it does not historically belong.'},{term:'Vestment',pron:'VEST-muhnt',def:'A garment worn by a member of the clergy during a religious ceremony.'}],clues:[{id:'angel',label:'The angel above the mourners'},{id:'saints',label:'The two figures lowering the body'},{id:'boy',label:'The boy at the lower left'}],zones:{angel:[{x0:27,y0:40,x1:59,y1:62}],saints:[{x0:24,y0:66,x1:67,y1:96}],boy:[{x0:14,y0:75,x1:28,y1:96}]},
 closing:'Review Pontormo’s Deposition from the Cross. How do El Greco’s figures and their arrangement shape the story in this painting?',closingRefs:[{link:'Pontormo’s Deposition from the Cross',id:'RE-26'}],origin:{points:[{label:'Toledo',sub:'Church of Santo Tomé',lat:39.8574,lon:-4.0283}],map:'public/maps/RE-38.svg',text:'El Greco painted the work for the Church of Santo Tomé in Toledo, Spain, where it remains.'},
 sourceNums:[329,330],
 backward:{scale:{measurement:'The painting is approximately 4.8 meters high and 3.6 meters wide.',setting:'It remains in the Church of Santo Tomé in Toledo, Spain.'},material:{text:'El Greco painted the work in oil on canvas.'},detailCaption:'Detail: figures at the burial.',detail2Caption:'Detail: a face among the mourners.',synthesis:{subhead:'A funeral and a vision',title:'The Burial of the Count of Orgaz',text:['El Greco painted this work between 1586 and 1588 for the Church of Santo Tomé in Toledo. It tells a local story about the burial of Gonzalo Ruiz, lord of Orgaz, who had supported the church.','According to the story, Saints Stephen and Augustine appeared at the funeral to help bury him. El Greco placed the fourteenth-century burial among mourners dressed in clothing familiar to his own time. This is an example of anachronism: placing something in a time period where it does not historically belong.','Above them, the painting presents a vision of heaven. Born in Crete, El Greco worked in Venice and Rome before settling in Toledo. His art draws on several traditions and is often discussed in connection with Mannerism. El Greco typically painted the human form as long and slender, or attenuated. This Mannerist styling helps identify his art from across the room.']}}};
window.DECKS[2].cards.push(RE38);

renaissanceReview.lead='Thirty-eight Renaissance cases are closed. Across this file, you have seen artists look closely at the world, revisit ancient ideas, and find new ways to make images. Here is what your evidence adds up to.';

// Approved additions to the Baroque deck. Stable IDs are retained when the play order changes.
var BA31={
  "id": "BA-31",
  "kind": "Oil painting on canvas",
  "title": "A Room Full of Gazes",
  "work": "Las Meninas (The Maids of Honor)",
  "object": "Las Meninas",
  "date": "1656 C.E.",
  "location": "Museo del Prado, Madrid, Spain",
  "artist": "Diego Velázquez",
  "playable": true,
  "crumb": "Baroque Period, circa 1600 C.E. – 1750 C.E.",
  "image": "public/images/artworks/BA31-Main.jpg",
  "alt": "A painter stands at a large canvas near a young girl and her attendants. A dog rests in the foreground, while a doorway and a mirror appear at the back of the room.",
  "credit": {
    "word": "Image",
    "url": "https://commons.wikimedia.org/wiki/File:Las_Meninas_(1656),_by_Velazquez.jpg",
    "author": "Diego Velázquez",
    "license": "Public domain",
    "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"
  },
  "detail": {
    "image": "public/images/artworks/BA31-Detail1.png",
    "alt": "A detail of the painter beside a large canvas.",
    "credit": {
      "word": "Detail image",
      "url": "https://commons.wikimedia.org/wiki/File:Las_Meninas_(detail)_by_Diego_Vel%C3%A1zquez.png",
      "author": "Diego Velázquez",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"
    }
  },
  "detail2": {
    "image": "public/images/artworks/BA31-Detail2.jpg",
    "alt": "A detail of the young princess and an attendant.",
    "credit": {
      "word": "Detail image",
      "url": "https://commons.wikimedia.org/wiki/File:Diego_Vel%C3%A1zquez_-_Las_Meninas_(detail)_-_WGA24451.jpg",
      "author": "Diego Velázquez; Web Gallery of Art",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"
    }
  },
  "context": [
    {
      "term": "Self-portrait",
      "def": "A portrait an artist makes of themselves."
    },
    {
      "term": "Infanta",
      "pron": "in-FAN-tah",
      "def": "A title for a daughter of the Spanish royal family."
    },
    {
      "term": "Viewpoint",
      "def": "The position from which a scene is seen."
    }
  ],
  "clues": [
    {
      "id": "painter",
      "label": "The painter beside the canvas"
    },
    {
      "id": "mirror",
      "label": "The mirror on the back wall"
    },
    {
      "id": "doorway",
      "label": "The figure in the open doorway"
    }
  ],
  "zones": {
    "painter": [
      {
        "x0": 16,
        "y0": 48,
        "x1": 31,
        "y1": 77
      }
    ],
    "mirror": [
      {
        "x0": 37,
        "y0": 49,
        "x1": 47,
        "y1": 63
      }
    ],
    "doorway": [
      {
        "x0": 54,
        "y0": 50,
        "x1": 63,
        "y1": 72
      }
    ]
  },
  "closing": "Review Velázquez’s Christ in the House of Martha and Mary. How do the mirror and the figures’ gazes shape your sense of where you are standing in Las Meninas?",
  "closingRefs": [
    {
      "link": "Velázquez’s Christ in the House of Martha and Mary",
      "id": "BA-08"
    }
  ],
  "origin": {
    "points": [
      {
        "label": "Madrid",
        "sub": "Spanish royal court",
        "lat": 40.4168,
        "lon": -3.7038
      }
    ],
    "map": "public/maps/BA-31.svg",
    "text": "Velázquez painted Las Meninas while working at the Spanish royal court in Madrid. The painting is now in the Museo del Prado in Madrid."
  },
  "backward": {
    "scale": {
      "measurement": "The painting measures approximately 318 by 276 centimeters (10 feet 5 inches by 9 feet 1 inch).",
      "setting": "It is in the Museo del Prado, Madrid."
    },
    "material": {
      "text": "Velázquez painted the work in oil on canvas."
    },
    "detailCaption": "Detail: Velázquez beside the canvas.",
    "detail2Caption": "Detail: the Infanta Margarita and an attendant.",
    "synthesis": {
      "subhead": "A royal room and a painter",
      "title": "Las Meninas",
      "text": [
        "Diego Velázquez painted Las Meninas in 1656 while he was a painter at the Spanish court. The young girl near the center is the Infanta Margarita, daughter of King Philip IV and Queen Mariana. Her attendants are known as meninas.",
        "Velázquez included himself at work beside a large canvas. In the mirror on the back wall appear the king and queen. Scholars have proposed different explanations for what the mirror reflects and what Velázquez is painting.",
        "The work was made for the royal palace in Madrid and is now in the Museo del Prado."
      ]
    }
  },
  "sourceNums": [
    331,
    332
  ]
};
var BA32={
  "id": "BA-32",
  "kind": "Ceiling painting",
  "title": "A Gallery on the Ceiling",
  "work": "The Loves of the Gods, Farnese Gallery ceiling",
  "object": "The Loves of the Gods",
  "date": "1597–1601 C.E.",
  "location": "Palazzo Farnese, Rome, Italy",
  "artist": "Annibale Carracci and workshop",
  "playable": true,
  "crumb": "Baroque Period, circa 1600 C.E. – 1750 C.E.",
  "image": "public/images/artworks/BA32-Main.jpg",
  "alt": "An overhead view of an elaborately decorated ceiling, with colorful mythological scenes surrounded by painted frames and figures.",
  "credit": {
    "word": "Image",
    "url": "https://commons.wikimedia.org/wiki/File:Volta_della_Galleria_Farnese_dopo_il_restauro_del_2015.jpg",
    "author": "Annibale Carracci and workshop; photograph from the French Embassy in Italy",
    "license": "Public domain mark",
    "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"
  },
  "detail": {
    "image": "public/images/artworks/BA32-Detail1.jpg",
    "alt": "A closer view of the central procession with figures, chariots, and animals.",
    "credit": {
      "word": "Detail image",
      "url": "https://commons.wikimedia.org/wiki/File:Rome_Palazzo_Farnese_ceiling_Carracci_frescos_04.jpg",
      "author": "Annibale Carracci; Web Gallery of Art",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"
    }
  },
  "context": [
    {
      "term": "Quadro riportato",
      "pron": "KWAH-droh ree-por-TAH-toh",
      "def": "A scene painted on a ceiling or wall to look like a separate framed picture."
    },
    {
      "term": "Dynamism",
      "def": "A sense of energy and movement in a work of art."
    },
    {
      "term": "Illusionism",
      "def": "The use of artistic techniques to create an appearance of three-dimensional space or objects."
    }
  ],
  "clues": [
    {
      "id": "center",
      "label": "The large scene in the center"
    },
    {
      "id": "frame",
      "label": "The gold-colored frame around the scene on the left"
    },
    {
      "id": "medallion",
      "label": "A green circular medallion"
    }
  ],
  "zones": {
    "center": [
      {
        "x0": 33,
        "y0": 31,
        "x1": 66,
        "y1": 69
      }
    ],
    "frame": [
      {
        "x0": 16,
        "y0": 26,
        "x1": 30,
        "y1": 72
      }
    ],
    "medallion": [
      {
        "x0": 9,
        "y0": 5,
        "x1": 17,
        "y1": 24
      },
      {
        "x0": 80,
        "y0": 5,
        "x1": 89,
        "y1": 24
      },
      {
        "x0": 9,
        "y0": 75,
        "x1": 17,
        "y1": 94
      },
      {
        "x0": 80,
        "y0": 75,
        "x1": 89,
        "y1": 94
      }
    ]
  },
  "closing": "Review Michelangelo’s Creation of Adam. How does Carracci’s arrangement of scenes and frames shape your experience of this ceiling?",
  "closingRefs": [
    {
      "link": "Michelangelo’s Creation of Adam",
      "id": "RE-24"
    }
  ],
  "origin": {
    "points": [
      {
        "label": "Rome",
        "sub": "Palazzo Farnese",
        "lat": 41.8956,
        "lon": 12.4723
      }
    ],
    "map": "public/maps/BA-32.svg",
    "text": "Carracci and his workshop decorated the Farnese Gallery in Palazzo Farnese in Rome, Italy."
  },
  "backward": {
    "scale": {
      "measurement": "The frescoes cover the long vaulted ceiling of the Farnese Gallery.",
      "setting": "The ceiling is in Palazzo Farnese, Rome."
    },
    "material": {
      "text": "Carracci and his workshop decorated the ceiling primarily in fresco, with some work on dry plaster."
    },
    "detailCaption": "Detail: the central procession.",
    "synthesis": {
      "subhead": "Stories on a ceiling",
      "title": "The Loves of the Gods",
      "text": [
        "Cardinal Odoardo Farnese commissioned Annibale Carracci to decorate a gallery in his family’s palace in Rome. Carracci worked with his brother Agostino and other artists on the decoration.",
        "The scenes draw on stories about ancient Greek and Roman gods. The large central picture shows the triumphal procession of Bacchus and Ariadne.",
        "Carracci arranged scenes within painted frames on the curved ceiling. This approach is called quadro riportato: a painted scene presented as if it were a separate framed picture. Look closely at the frames and the figures around them. Which parts appear to project into the room?"
      ]
    },
    "detail2Caption": "Detail: a framed scene and the surrounding figures."
  },
  "detail2": {
    "image": "public/images/artworks/BA32-Detail2.jpg",
    "alt": "A framed ceiling scene with figures, surrounded by decorative painted figures and smaller scenes.",
    "credit": {
      "word": "Detail photo",
      "url": "https://commons.wikimedia.org/wiki/File:Annibale_Carracci,_Farnese_Ceiling_fragment.jpg",
      "author": "Aleksandr Sur",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
    }
  },
  "sourceNums": [
    333,
    334
  ],
  "timelineBounds": {
    "start": 1590
  }
};
var BA33={
  "id": "BA-33",
  "kind": "Oil painting on canvas",
  "title": "A Swing in a Secret Garden",
  "work": "The Swing",
  "object": "The Swing (Les Hasards heureux de l’escarpolette)",
  "date": "circa 1767–1768 C.E.",
  "location": "The Wallace Collection, London, England",
  "artist": "Jean-Honoré Fragonard",
  "playable": true,
  "crumb": "Baroque Period, circa 1600 C.E. – 1750 C.E.",
  "image": "public/images/artworks/BA33-Main.jpg",
  "alt": "A woman in a pink dress swings in a garden. A man reclines among the plants at left, and another holds ropes in the shadows at right.",
  "credit": {
    "word": "Image",
    "url": "https://commons.wikimedia.org/wiki/File:Jean_Honore_Fragonard_The_Swing.jpg",
    "author": "Jean-Honoré Fragonard",
    "license": "Public domain",
    "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"
  },
  "detail": {
    "image": "public/images/artworks/BA33-Detail1.jpg",
    "alt": "A close view of a man reclining among foliage beneath the swing.",
    "credit": {
      "word": "Detail image",
      "url": "https://commons.wikimedia.org/wiki/File:Fragonard,_The_Swing-detail_voyeur.jpg",
      "author": "Jean-Honoré Fragonard",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"
    }
  },
  "context": [
    {
      "term": "Rococo",
      "def": "An eighteenth-century style often associated with playful subjects, delicate colors, and elaborate decoration."
    },
    {
      "term": "Pastel colors",
      "def": "Soft, pale colors made by mixing a color with white."
    },
    {
      "term": "Cupid",
      "def": "In Roman mythology, the god of love, often shown as a winged child."
    }
  ],
  "clues": [
    {
      "id": "shoe",
      "label": "The flying shoe"
    },
    {
      "id": "man",
      "label": "The man among the plants"
    },
    {
      "id": "cupid",
      "label": "The stone Cupid at the left"
    }
  ],
  "zones": {
    "shoe": [
      {
        "x0": 17,
        "y0": 50,
        "x1": 25,
        "y1": 60
      }
    ],
    "man": [
      {
        "x0": 3,
        "y0": 73,
        "x1": 31,
        "y1": 94
      }
    ],
    "cupid": [
      {
        "x0": 0,
        "y0": 45,
        "x1": 11,
        "y1": 67
      }
    ]
  },
  "closing": "Review Watteau’s Pilgrimage to the Isle of Cythera. How do the setting and the figures’ gestures shape the mood of Fragonard’s garden scene?",
  "closingRefs": [
    {
      "link": "Watteau’s Pilgrimage to the Isle of Cythera",
      "id": "BA-24"
    }
  ],
  "origin": {
    "points": [
      {
        "label": "Paris",
        "sub": "where the painting was made",
        "lat": 48.8566,
        "lon": 2.3522
      },
      {
        "label": "London",
        "sub": "Wallace Collection",
        "lat": 51.5178,
        "lon": -0.1526
      }
    ],
    "map": "public/maps/BA-33.svg",
    "text": "Fragonard painted The Swing in France. It is now in the Wallace Collection in London, England."
  },
  "backward": {
    "scale": {
      "measurement": "The painting measures approximately 81 by 64.2 centimeters (about 32 by 25 inches).",
      "setting": "The painting is in the Wallace Collection, London."
    },
    "material": {
      "text": "Fragonard painted the work in oil on canvas."
    },
    "detailCaption": "Detail: the man among the plants.",
    "synthesis": {
      "subhead": "A playful garden scene",
      "title": "The Swing",
      "text": [
        "Jean-Honoré Fragonard painted The Swing in France around 1767–1768. It is a celebrated example of Rococo, a style associated with elegance, pleasure, and playful scenes.",
        "A contemporary account describes a court gentleman’s request for a painting of a woman on a swing and a man watching from below. In Fragonard’s finished painting, another man holds the swing’s ropes from the shadows. The people’s identities and relationships are not certain.",
        "The stone figure at the left represents Cupid, the Roman god of love. Fragonard included small details throughout the garden that invite viewers to look again."
      ]
    }
  },
  "sourceNums": [
    335,
    336
  ],
  "timelineBounds": {
    "end": 1770
  }
};
var BA34={
  "id": "BA-34",
  "kind": "Folding screen",
  "title": "A Hunt on a Folding Screen",
  "work": "Screen with the Siege of Belgrade and Hunting Scene",
  "object": "Screen with the Siege of Belgrade and Hunting Scene",
  "date": "circa 1697–1701 C.E.",
  "location": "Brooklyn Museum, New York",
  "artist": "Circle of the González family",
  "playable": true,
  "crumb": "Baroque Period, circa 1600 C.E. – 1750 C.E.",
  "image": "public/images/artworks/BA34-Main.jpg",
  "alt": "Six painted folding-screen panels show riders, dogs, trees, and flowers in a hunting landscape.",
  "credit": {
    "word": "Image",
    "url": "https://commons.wikimedia.org/wiki/File:Gonz%C3%A1lez_Family_biombo_enconchado_of_Hunting_Scene_(with_Siege_of_Belgrade_on_reverse)_c._1697-1701.jpg",
    "author": "Brooklyn Museum, Gift of Lilla Brown in memory of John W. Milliken",
    "license": "No known copyright restrictions",
    "licenseUrl": "https://www.brooklynmuseum.org/opencollection/objects/207337"
  },
  "detail": {
    "image": "public/images/artworks/BA34-Detail1.jpg",
    "alt": "The reverse of the six panels shows a battle and a fortified city.",
    "credit": {
      "word": "Reverse image",
      "url": "https://commons.wikimedia.org/wiki/File:Gonz%C3%A1lez_Family_biombo_enconchado_of_Siege_of_Belgrade_(with_Hunting_Scene_on_reverse)_c._1697-1701.jpg",
      "author": "Brooklyn Museum, Gift of Lilla Brown in memory of John W. Milliken",
      "license": "No known copyright restrictions",
      "licenseUrl": "https://www.brooklynmuseum.org/opencollection/objects/207337"
    }
  },
  "context": [
    {
      "term": "Biombo",
      "pron": "bee-OM-boh",
      "def": "A folding screen; the Spanish word comes from a Japanese word for a wind screen."
    },
    {
      "term": "Enconchado",
      "pron": "en-kohn-CHAH-doh",
      "def": "A painting technique that combines painted images with pieces of mother-of-pearl shell."
    },
    {
      "term": "Inlay",
      "def": "A material set into the surface of another material to create a design."
    }
  ],
  "clues": [
    {
      "id": "riders",
      "label": "The riders on the right"
    },
    {
      "id": "hinges",
      "label": "The hinges between the panels"
    },
    {
      "id": "flowers",
      "label": "The flowered border"
    }
  ],
  "zones": {
    "riders": [
      {
        "x0": 64,
        "y0": 42,
        "x1": 78,
        "y1": 54
      },
      {
        "x0": 64,
        "y0": 54,
        "x1": 79,
        "y1": 71
      }
    ],
    "hinges": [
      {
        "x0": 20,
        "y0": 14,
        "x1": 25,
        "y1": 55
      },
      {
        "x0": 34,
        "y0": 14,
        "x1": 38,
        "y1": 55
      },
      {
        "x0": 48,
        "y0": 14,
        "x1": 52,
        "y1": 55
      },
      {
        "x0": 62,
        "y0": 14,
        "x1": 66,
        "y1": 55
      },
      {
        "x0": 76,
        "y0": 14,
        "x1": 80,
        "y1": 55
      }
    ],
    "flowers": [
      {
        "x0": 7,
        "y0": 7,
        "x1": 92,
        "y1": 16
      },
      {
        "x0": 7,
        "y0": 81,
        "x1": 92,
        "y1": 87
      }
    ]
  },
  "closing": "Review the Reliquary Statue of Sainte-Foy. How do the materials and painted details on this screen invite you to look closely at the hunting scene?",
  "closingRefs": [
    {
      "link": "the Reliquary Statue of Sainte-Foy",
      "id": "LM-31"
    }
  ],
  "origin": {
    "points": [
      {
        "label": "Mexico City",
        "sub": "where the screen was made",
        "lat": 19.4326,
        "lon": -99.1332
      },
      {
        "label": "Brooklyn",
        "sub": "Brooklyn Museum",
        "lat": 40.6712,
        "lon": -73.9636
      }
    ],
    "map": "public/maps/BA-34.svg",
    "text": "Artists working in the circle of the González family made the screen in Mexico City, in the Viceroyalty of New Spain. Six panels are now at the Brooklyn Museum; the other six survive in Mexico."
  },
  "backward": {
    "scale": {
      "measurement": "The six Brooklyn panels measure approximately 230 by 276 centimeters (about 7½ by 9 feet) when open.",
      "setting": "The six panels shown here are in the Brooklyn Museum, New York."
    },
    "material": {
      "text": "The artists used oil paint on wood and inlaid mother-of-pearl shell."
    },
    "detailCaption": "The reverse: the Siege of Belgrade.",
    "synthesis": {
      "subhead": "A screen with two sides",
      "title": "A Screen Made in New Spain",
      "text": [
        "Around 1697–1701, artists in the circle of the González family made this folding screen in Mexico City, then the capital of New Spain. Six of its original twelve panels are now in Brooklyn; the other six survive in Mexico.",
        "One side shows a hunt in a landscape. Turn the screen around and a very different subject appears: a battle at Belgrade, a city in southeastern Europe.",
        "The screen brings together ideas and materials from different places. Its folding form is related to Japanese screens, its scenes draw on European prints, and its makers worked in Mexico using enconchado: painted images combined with shimmering pieces of mother-of-pearl."
      ]
    }
  },
  "sourceNums": [
    337,
    338
  ]
};
window.DECKS[3].cards.push(BA31,BA32,BA34);
var baBoucherPosition=window.DECKS[3].cards.findIndex(function(c){return c.id==='BA-25'});
if(baBoucherPosition<0)throw new Error('Boucher card not found');
window.DECKS[3].cards.splice(baBoucherPosition+1,0,BA33);
window.DECKS[3].review.lead='These Baroque cases are closed. Across this file, you have seen artists create dramatic movement, explore light, and look closely at the world. Here is what your evidence adds up to.';

// Approved Neoclassical/Romantic cases; unfinished slots remain placeholders.
var NR02={
  "id": "NR-02",
  "kind": "Architecture",
  "title": "A Gateway to Berlin",
  "work": "Brandenburg Gate",
  "object": "Brandenburg Gate",
  "date": "1788–1791 C.E.",
  "location": "Berlin, Germany",
  "artist": "Carl Gotthard Langhans",
  "playable": true,
  "crumb": "Neoclassical/Romantic Period, circa 1750 C.E. – 1870 C.E.",
  "image": "public/images/artworks/NR02-Main.jpg",
  "alt": "The Brandenburg Gate viewed from the west, with columns, passageways, and a chariot sculpture above.",
  "credit": {
    "word": "Photo",
    "url": "https://commons.wikimedia.org/wiki/File:Brandenburg_Gate_seen_from_the_west,_Berlin.jpg",
    "author": "Christian David",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "changes": "Resized."
  },
  "detail": {
    "image": "public/images/artworks/NR02-Detail1.jpg",
    "alt": "A closer view of the four-horse chariot from the other side of the gate.",
    "credit": {
      "word": "Detail photo",
      "url": "https://commons.wikimedia.org/wiki/File:Berlin,_Brandenburger_Tor_--_2019_--_6335.jpg",
      "author": "Dietmar Rabich",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "changes": "Resized."
    }
  },
  "context": [
    {
      "term": "Quadriga",
      "pron": "KWOD-rih-guh",
      "def": "A chariot drawn by four horses side by side."
    },
    {
      "term": "Doric order",
      "def": "A classical architectural style known for columns with simple capitals."
    },
    {
      "term": "Triglyph",
      "pron": "TRY-glif",
      "def": "A decorative block with vertical grooves in a Doric frieze."
    }
  ],
  "clues": [
    {
      "id": "columns",
      "label": "The columns"
    },
    {
      "id": "passages",
      "label": "The passageways"
    },
    {
      "id": "quadriga",
      "label": "The quadriga"
    }
  ],
  "zones": {
    "columns": [
      {
        "x0": 15,
        "x1": 85,
        "y0": 50,
        "y1": 85
      }
    ],
    "passages": [
      {
        "x0": 20,
        "x1": 82,
        "y0": 50,
        "y1": 85
      }
    ],
    "quadriga": [
      {
        "x0": 40,
        "x1": 60,
        "y0": 10,
        "y1": 33
      }
    ]
  },
  "closing": "Review Soufflot’s Panthéon, a Paris monument begun before the Brandenburg Gate. How do the columns shape your impression of this gateway?",
  "closingRefs": [
    {
      "link": "Soufflot’s Panthéon",
      "id": "NR-01"
    }
  ],
  "origin": {
    "points": [
      {
        "label": "Berlin",
        "sub": "Brandenburg Gate",
        "lat": 52.5163,
        "lon": 13.3777
      }
    ],
    "text": "The Brandenburg Gate stands in Berlin, Germany.",
    "map": "public/maps/NR-02.svg"
  },
  "backward": {
    "scale": {
      "measurement": "The gate is approximately 26 meters (85 feet) high.",
      "setting": "Berlin, Germany"
    },
    "material": {
      "text": "The gateway was constructed from sandstone."
    },
    "detailCaption": "Detail: another view of the quadriga.",
    "synthesis": {
      "subhead": "A gateway through history",
      "title": "The Brandenburg Gate",
      "text": [
        "King Frederick William II of Prussia commissioned the Brandenburg Gate as a monumental entrance to Berlin. Carl Gotthard Langhans designed it, drawing inspiration from the gateway to the Acropolis in Athens. Construction took place from 1788 to 1791.",
        "In 1793, a chariot sculpture designed by Johann Gottfried Schadow was placed above the gate. Napoleon’s forces took it to Paris in 1806; it returned to Berlin in 1814. The detail photograph shows the chariot from another side of the monument.",
        "The gate has taken on new meanings over time. During the division of Berlin, it stood beside the Berlin Wall. After the wall opened in 1989, it became a symbol of German reunification."
      ]
    },
    "detail2Caption": "Detail: the columns and passageways from below."
  },
  "detail2": {
    "image": "public/images/artworks/NR02-Detail2.jpg",
    "alt": "The columns and passages viewed from below.",
    "credit": {
      "word": "Detail photo",
      "url": "https://commons.wikimedia.org/wiki/File:Brandenburg_Gate_202309_(8).jpg",
      "author": "Rəcəb Yaxşı",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "changes": "Resized."
    }
  },
  "sourceNums": [
    339,
    340
  ]
};
var NR04={
  "id": "NR-04",
  "kind": "Architecture",
  "title": "A Gothic Palace for Parliament",
  "work": "Palace of Westminster",
  "object": "Palace of Westminster",
  "date": "1840–1870 C.E.",
  "location": "London, England",
  "artist": "Charles Barry and Augustus Welby Northmore Pugin",
  "playable": true,
  "crumb": "Neoclassical/Romantic Period, circa 1750 C.E. – 1870 C.E.",
  "image": "public/images/artworks/NR04-Main.jpg",
  "alt": "The Palace of Westminster in London, with tall windows, towers, and an equestrian statue in front.",
  "credit": {
    "word": "Photo",
    "url": "https://commons.wikimedia.org/wiki/File:London_-_Old_Palace_Yard_-_Palace_of_Westminster_1840-70_by_Gothic_Revival_Architects_Sir_Charles_Barry_%26_Augustus_Welby_Northmore_Pugin_-_Equestrian_Statue_of_King_Richard_I_of_England_1856_by_Baron_Carlo_Marochetti.jpg",
    "author": "Txllxt TxllxT",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "changes": "Resized."
  },
  "detail": {
    "image": "public/images/artworks/NR04-Detail1.jpg",
    "alt": "A wide-angle view of Westminster’s Victoria Tower and surrounding stonework.",
    "credit": {
      "word": "Detail photo",
      "url": "https://commons.wikimedia.org/wiki/File:London_-_Old_Palace_Yard_-_Abingdon_Street_-_Fisheye_panorama_of_Palace_of_Westminster_1840-70_%26_Victoria_Tower_1860_by_Gothic_Revival_Architects_Sir_Charles_Barry_%26_Augustus_Welby_Northmore_Pugin_07.jpg",
      "author": "Txllxt TxllxT",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "changes": "Resized."
    }
  },
  "context": [
    {
      "term": "Gothic Revival",
      "def": "A movement in which artists and architects drew inspiration from medieval Gothic styles."
    },
    {
      "term": "Perpendicular Gothic",
      "def": "A late medieval English Gothic style known for strong vertical lines and large windows divided by stone bars."
    },
    {
      "term": "Pinnacle",
      "def": "A small, pointed ornament that rises above a building."
    }
  ],
  "clues": [
    {
      "id": "window",
      "label": "The large pointed window"
    },
    {
      "id": "pinnacles",
      "label": "The pinnacles"
    },
    {
      "id": "windows",
      "label": "The rows of tall windows"
    }
  ],
  "zones": {
    "window": [
      {
        "x0": 25,
        "x1": 35,
        "y0": 36,
        "y1": 60
      }
    ],
    "pinnacles": [
      {
        "x0": 7,
        "x1": 95,
        "y0": 12,
        "y1": 42
      }
    ],
    "windows": [
      {
        "x0": 41,
        "x1": 92,
        "y0": 42,
        "y1": 63
      }
    ]
  },
  "closing": "Review Notre-Dame de Paris, a medieval Gothic cathedral. Why might Parliament have chosen a medieval-inspired style for its new building?",
  "closingRefs": [
    {
      "link": "Notre-Dame de Paris",
      "id": "LM-08"
    }
  ],
  "origin": {
    "points": [
      {
        "label": "London",
        "sub": "Palace of Westminster",
        "lat": 51.4995,
        "lon": -0.1248
      }
    ],
    "map": "public/maps/NR-04.svg",
    "text": "The Palace of Westminster was rebuilt beside the River Thames in London, England."
  },
  "backward": {
    "scale": {
      "measurement": "The palace stretches along the River Thames in London.",
      "setting": "London, England"
    },
    "material": {
      "text": "The building uses stone, brick, and iron."
    },
    "detailCaption": "Detail: Victoria Tower and the stonework.",
    "synthesis": {
      "subhead": "A new palace in an old style",
      "title": "A Medieval Style Reimagined",
      "text": [
        "The Palace of Westminster is home to the United Kingdom’s Parliament. After fire destroyed much of the old palace in 1834, a competition called for a new building in a Gothic or Elizabethan style. Charles Barry won the competition, and construction began in 1840.",
        "Barry planned the new palace as a whole. Augustus Welby Northmore Pugin contributed designs for its Gothic architectural details and interiors. They drew on medieval English architecture, including the style called Perpendicular Gothic.",
        "The palace’s rebuilding was completed in 1870. The wide-angle detail photograph shows Victoria Tower and a closer view of the stonework. In front of the palace stands a bronze statue of King Richard I on horseback, made by Carlo Marochetti."
      ]
    }
  },
  "sourceNums": [
    341,
    342
  ]
};
var NR05={
  "id": "NR-05",
  "kind": "Architecture",
  "title": "A Palace by the Sea",
  "work": "Royal Pavilion (Nash’s remodeling)",
  "object": "Royal Pavilion (Nash’s remodeling)",
  "date": "1815–1823 C.E.",
  "location": "Brighton, England",
  "artist": "John Nash",
  "playable": true,
  "crumb": "Neoclassical/Romantic Period, circa 1750 C.E. – 1870 C.E.",
  "image": "public/images/artworks/NR05-Main.jpg",
  "alt": "Brighton’s Royal Pavilion, with domes, towers, and arches.",
  "credit": {
    "word": "Photo",
    "url": "https://commons.wikimedia.org/wiki/File:Brighton_royal_pavilion_Qmin.jpg",
    "author": "Qmin",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "changes": "Resized."
  },
  "detail": {
    "image": "public/images/artworks/NR05-Detail1.jpg",
    "alt": "A closer view of the Pavilion’s arches and latticework.",
    "credit": {
      "word": "Detail photo",
      "url": "https://commons.wikimedia.org/wiki/File:Brighton_-_Royal_Pavilion_1823_John_Nash_-_View_SSW.jpg",
      "author": "Txllxt TxllxT",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "changes": "Resized."
    }
  },
  "context": [
    {
      "term": "Minaret",
      "pron": "MIN-uh-ret",
      "def": "A tall tower associated with a mosque, sometimes used for the call to prayer."
    },
    {
      "term": "Onion dome",
      "def": "A dome that curves outward and narrows to a point at the top."
    },
    {
      "term": "Latticework",
      "def": "An open pattern formed by crossing strips or bars."
    }
  ],
  "clues": [
    {
      "id": "dome",
      "label": "The central onion dome"
    },
    {
      "id": "towers",
      "label": "The slender towers"
    },
    {
      "id": "arches",
      "label": "The scalloped arches"
    }
  ],
  "zones": {
    "dome": [
      {
        "x0": 39,
        "x1": 63,
        "y0": 15,
        "y1": 65
      }
    ],
    "towers": [
      {
        "x0": 35,
        "x1": 40,
        "y0": 20,
        "y1": 63
      },
      {
        "x0": 63,
        "x1": 67,
        "y0": 20,
        "y1": 63
      }
    ],
    "arches": [
      {
        "x0": 35,
        "x1": 64,
        "y0": 69,
        "y1": 94
      }
    ]
  },
  "closing": "Review the Puerta de San Esteban at the Great Mosque of Córdoba, where arches shape an entrance. What impression might the Royal Pavilion’s domes, towers, and arches create for a visitor?",
  "closingRefs": [
    {
      "link": "the Puerta de San Esteban at the Great Mosque of Córdoba",
      "id": "EM-21"
    }
  ],
  "origin": {
    "points": [
      {
        "label": "Brighton",
        "sub": "Royal Pavilion",
        "lat": 50.822,
        "lon": -0.1372
      }
    ],
    "map": "public/maps/NR-05.svg",
    "text": "The Royal Pavilion was remodeled in Brighton, on England’s south coast."
  },
  "backward": {
    "scale": {
      "measurement": "The Royal Pavilion was a royal seaside residence in Brighton.",
      "setting": "Brighton, England"
    },
    "material": {
      "text": "Nash remodeled and enlarged the earlier building."
    },
    "detailCaption": "Detail 1: arches and latticework.",
    "synthesis": {
      "subhead": "A royal retreat in Brighton",
      "title": "A Seaside Palace with Global Influences",
      "text": [
        "The Royal Pavilion began as a seaside retreat for the Prince of Wales, who later became King George IV. Architect John Nash transformed and enlarged the earlier building between 1815 and 1823.",
        "Nash drew on Indian architecture for the exterior, combining onion domes, slender towers, and patterned arches. Some of the towers resemble minarets, a form associated with mosques; at the Pavilion, some minaret-like features serve as chimneys.",
        "The royal residence was designed for entertaining and display. Its interiors also included designs inspired by Chinese art. The two detail photographs show the exterior’s patterned arches and towers from closer viewpoints."
      ]
    },
    "detail2Caption": "Detail 2: two minaret-like towers."
  },
  "detail2": {
    "image": "public/images/artworks/NR05-Detail2.jpg",
    "alt": "A closer view of two minaret-like towers.",
    "credit": {
      "word": "Detail photo",
      "url": "https://commons.wikimedia.org/wiki/File:Brighton_-_Royal_Pavilion_1815-1832_John_Nash_-_View_WNW.jpg",
      "author": "Txllxt TxllxT",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "changes": "Resized."
    }
  },
  "sourceNums": [
    343,
    344
  ]
};
var NR07={
  "id": "NR-07",
  "kind": "Marble sculpture",
  "title": "Two Sisters in Stone",
  "work": "Princesses Louise and Frederica",
  "object": "Princesses Louise and Frederica",
  "date": "1795–1797 C.E.",
  "location": "Alte Nationalgalerie, Berlin, Germany",
  "artist": "Johann Gottfried Schadow",
  "playable": true,
  "crumb": "Neoclassical/Romantic Period, circa 1750 C.E. – 1870 C.E.",
  "image": "public/images/artworks/NR07-Main.jpg",
  "alt": "A marble sculpture shows two women standing close together on a pedestal, one with her arm around the other’s shoulder.",
  "credit": {
    "word": "Photo",
    "url": "https://commons.wikimedia.org/wiki/File:Alte_Nationalgalerie-Schadow-Prinzessinnengruppe_DSC8124.jpg",
    "author": "Wuselig",
    "license": "CC0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
  },
  "detail": {
    "image": "public/images/artworks/NR07-Detail1.jpg",
    "alt": "Close view of the right figure’s face and the hands on her shoulder.",
    "credit": {
      "word": "Detail photo",
      "url": "https://commons.wikimedia.org/wiki/File:Prinzessinnengruppe_Alte_Nationalgalerie_Friederike.jpg",
      "author": "Museumsinsulaner",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"
    }
  },
  "context": [
    {
      "term": "Double portrait",
      "def": "A work of art that portrays two people together."
    },
    {
      "term": "Pedestal",
      "def": "A base or support on which a sculpture stands."
    },
    {
      "term": "Idealization",
      "def": "Presenting a person or place according to an ideal."
    }
  ],
  "clues": [
    {
      "id": "hands",
      "label": "The hands on the shoulder"
    },
    {
      "id": "folds",
      "label": "The folds of the dress on the left"
    },
    {
      "id": "wreath",
      "label": "A wreath on the pedestal"
    }
  ],
  "zones": {
    "hands": [
      {
        "x0": 61,
        "y0": 24,
        "x1": 72,
        "y1": 34
      }
    ],
    "folds": [
      {
        "x0": 31,
        "y0": 34,
        "x1": 49,
        "y1": 69
      }
    ],
    "wreath": [
      {
        "x0": 28,
        "y0": 73,
        "x1": 49,
        "y1": 88
      },
      {
        "x0": 51,
        "y0": 73,
        "x1": 70,
        "y1": 88
      }
    ]
  },
  "closing": "Review Michelangelo’s Pietà. How do the gestures and poses in Schadow’s sculpture shape your sense of the relationship between the two figures?",
  "closingRefs": [
    {
      "link": "Michelangelo’s Pietà",
      "id": "RE-05"
    }
  ],
  "origin": {
    "points": [
      {
        "label": "Berlin",
        "sub": "Alte Nationalgalerie",
        "lat": 52.5209,
        "lon": 13.3983
      }
    ],
    "map": "public/maps/NR-07.svg",
    "text": "Schadow worked in Berlin, where the marble sculpture is now in the Alte Nationalgalerie."
  },
  "backward": {
    "scale": {
      "measurement": "The marble sculpture is approximately life-size.",
      "setting": "The marble version is in the Alte Nationalgalerie, Berlin."
    },
    "material": {
      "text": "Schadow modeled the sculpture in plaster before a marble version was made."
    },
    "detailCaption": "Detail: Frederica’s face and the hands on her shoulder.",
    "synthesis": {
      "subhead": "A portrait of two sisters",
      "title": "Princesses Louise and Frederica",
      "text": [
        "Johann Gottfried Schadow portrayed the sisters Louise and Frederica of Mecklenburg-Strelitz, who married into the Prussian royal family. He first made a full-size plaster model in 1795; the marble version was completed in 1797.",
        "Schadow worked in Berlin at a time when artists were studying the art of ancient Greece and Rome. His sculpture brings classical inspiration together with a portrait of two people from his own time. Schadow’s style mixes idealization with a close look at real life, so the sisters are true portraits that still have the calm grace of classical statues.",
        "The marble sculpture is now in Berlin’s Alte Nationalgalerie. The original plaster model also survives."
      ]
    }
  },
  "sourceNums": [
    345,
    346,
    407,
    408
  ]
};
var NR08={
  "id": "NR-08",
  "kind": "Rock-cut sculpture",
  "title": "A Lion Carved in Stone",
  "work": "Lion Monument (Lion of Lucerne)",
  "object": "Lion Monument",
  "date": "1820–1821 C.E.",
  "location": "Lucerne, Switzerland",
  "artist": "Bertel Thorvaldsen (design); Lukas Ahorn and Urs Pankraz Eggenschwiler (carving)",
  "playable": true,
  "crumb": "Neoclassical/Romantic Period, circa 1750 C.E. – 1870 C.E.",
  "image": "public/images/artworks/NR08-Main.jpg",
  "alt": "A stone lion lies in a recess carved into a rock face. A broken spear projects from its back, and its paw rests on a shield.",
  "credit": {
    "word": "Photo",
    "url": "https://commons.wikimedia.org/wiki/File:L%C3%B6wendenkmal_-_The_Lion_Monument_(Lucerne)_02.jpg",
    "author": "Andrew Shiva / Wikipedia",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "detail": {
    "image": "public/images/artworks/NR08-Detail1.jpg",
    "alt": "A close view of the lion’s face and paw resting on a shield.",
    "credit": {
      "word": "Detail photo",
      "url": "https://commons.wikimedia.org/wiki/File:Switzerland-03298_-_Lion_Monument_Detail_(23214235574).jpg",
      "author": "Dennis G. Jarvis",
      "license": "CC BY-SA 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/"
    }
  },
  "context": [
    {
      "term": "Memorial",
      "def": "A work or place created to remember a person, group, or event."
    },
    {
      "term": "Niche",
      "def": "A recessed space in a wall or rock face."
    },
    {
      "term": "Fleur-de-lis",
      "pron": "flur duh LEE",
      "def": "A stylized flower used as a decorative or symbolic emblem."
    }
  ],
  "clues": [
    {
      "id": "spear",
      "label": "The broken spear in the lion’s back"
    },
    {
      "id": "shield",
      "label": "The shield beneath the lion’s paw"
    },
    {
      "id": "leg",
      "label": "The outstretched foreleg"
    }
  ],
  "zones": {
    "spear": [
      {
        "x0": 51,
        "y0": 38,
        "x1": 59,
        "y1": 53
      }
    ],
    "shield": [
      {
        "x0": 14,
        "y0": 58,
        "x1": 37,
        "y1": 77
      }
    ],
    "leg": [
      {
        "x0": 28,
        "y0": 59,
        "x1": 46,
        "y1": 88
      }
    ]
  },
  "closing": "Review Bernini’s David. How do the lion’s pose and the surrounding rock shape your response to this monument?",
  "closingRefs": [
    {
      "link": "Bernini’s David",
      "id": "BA-03"
    }
  ],
  "origin": {
    "points": [
      {
        "label": "Lucerne",
        "sub": "Lion Monument",
        "lat": 47.0584,
        "lon": 8.3111
      },
      {
        "label": "Paris",
        "sub": "Tuileries Palace",
        "lat": 48.8635,
        "lon": 2.3271
      }
    ],
    "map": "public/maps/NR-08.svg",
    "text": "The monument stands in Lucerne, Switzerland. It commemorates Swiss Guards killed in Paris during the French Revolution."
  },
  "backward": {
    "scale": {
      "measurement": "The monument is approximately 10 meters wide and 6 meters high (about 33 by 20 feet).",
      "setting": "It is carved into a former sandstone quarry in Lucerne, Switzerland."
    },
    "material": {
      "text": "The sculpture was carved directly into the sandstone rock face."
    },
    "detailCaption": "Detail: the lion’s face and the shield beneath its paw.",
    "synthesis": {
      "subhead": "Remembering the Swiss Guards",
      "title": "The Lion Monument",
      "text": [
        "The Lion Monument commemorates Swiss Guards who died in Paris during the French Revolution. In 1792, revolutionary forces attacked the Tuileries Palace, where the guards were serving King Louis XVI.",
        "The Danish sculptor Bertel Thorvaldsen designed the monument. Urs Pankraz Eggenschwiler began carving the rock; after his death, Lukas Ahorn continued the work. The monument was inaugurated in Lucerne in 1821.",
        "The shield beneath the lion bears a fleur-de-lis, an emblem associated with the French monarchy. Another shield bears a Swiss cross."
      ]
    }
  },
  "sourceNums": [
    347,
    348
  ]
};
var NR09={
  "id": "NR-09",
  "kind": "Bronze sculpture",
  "title": "A Struggle in Bronze",
  "work": "Lion Crushing a Serpent",
  "object": "Lion Crushing a Serpent",
  "date": "model 1838; cast by 1873",
  "location": "National Gallery of Art, Washington, D.C.",
  "artist": "Antoine-Louis Barye",
  "playable": true,
  "crumb": "Neoclassical/Romantic Period, circa 1750 C.E. – 1870 C.E.",
  "tl": {
    "year": 1838,
    "label": "1838 model"
  },
  "image": "public/images/artworks/NR09-Main.jpg",
  "alt": "A bronze sculpture shows a crouching lion over a coiled serpent.",
  "credit": {
    "word": "Image",
    "url": "https://commons.wikimedia.org/wiki/File:Antoine-Louis_Barye,_Lion_Crushing_a_Serpent,_model_1838,_cast_by_1873,_NGA_177975.jpg",
    "author": "National Gallery of Art, Washington",
    "license": "CC0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
  },
  "detail": {
    "image": "public/images/artworks/NR09-Detail1.jpg",
    "alt": "The lion’s claw and the sculptor’s inscription on an earlier plaster version of the work.",
    "credit": {
      "word": "Detail photo",
      "url": "https://commons.wikimedia.org/wiki/File:Antoine-Louis_Barye_-_Lion_au_serpent_-_inscription,_1832,_pl%C3%A2tre,_H_2457.jpg",
      "author": "Romainbehar",
      "license": "CC0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
    }
  },
  "context": [
    {
      "term": "Animalier",
      "pron": "ah-nee-mah-LYAY",
      "def": "An artist who specializes in depicting animals."
    },
    {
      "term": "Bronze cast",
      "def": "A sculpture made by pouring molten bronze into a mold."
    },
    {
      "term": "Romanticism",
      "def": "A movement in art and literature that valued imagination, feeling, and the power of nature."
    }
  ],
  "clues": [
    {
      "id": "mane",
      "label": "The lion’s mane"
    },
    {
      "id": "snake",
      "label": "The coiled serpent"
    },
    {
      "id": "haunch",
      "label": "The lion’s bent hind leg"
    }
  ],
  "zones": {
    "mane": [
      {
        "x0": 29,
        "y0": 18,
        "x1": 54,
        "y1": 55
      }
    ],
    "snake": [
      {
        "x0": 28,
        "y0": 52,
        "x1": 44,
        "y1": 69
      }
    ],
    "haunch": [
      {
        "x0": 55,
        "y0": 42,
        "x1": 78,
        "y1": 68
      }
    ]
  },
  "closing": "Review Thorvaldsen’s Lion Monument. How do the lion’s pose and its interaction with the serpent shape your response to Barye’s sculpture?",
  "closingRefs": [
    {
      "link": "Thorvaldsen’s Lion Monument",
      "id": "NR-08"
    }
  ],
  "origin": {
    "points": [
      {
        "label": "Paris",
        "sub": "Barye’s studio",
        "lat": 48.8566,
        "lon": 2.3522
      },
      {
        "label": "Washington, D.C.",
        "sub": "National Gallery of Art",
        "lat": 38.8913,
        "lon": -77.0199
      }
    ],
    "map": "public/maps/NR-09.svg",
    "text": "Barye worked in Paris, France. This bronze cast is now in the National Gallery of Art in Washington, D.C."
  },
  "backward": {
    "scale": {
      "measurement": "The bronze is approximately 25.1 cm high, 35.9 cm wide, and 18.4 cm deep (about 9⅞ by 14⅛ by 7¼ inches).",
      "setting": "This bronze is in the National Gallery of Art, Washington, D.C."
    },
    "material": {
      "text": "This version was cast in bronze. The detail photo shows the artist’s inscription on an earlier plaster version."
    },
    "detailCaption": "Detail: the claw and Barye’s inscription on an earlier plaster version, 1832.",
    "synthesis": {
      "subhead": "A sculptor studies animals",
      "title": "Lion Crushing a Serpent",
      "text": [
        "Antoine-Louis Barye was a French sculptor known for depicting animals. He studied them at the natural history museum’s menagerie in Paris and made drawings to examine their forms.",
        "Barye first exhibited a plaster version of a lion and serpent in 1833. The work became well known, and he made smaller versions for bronze casts. The bronze shown here was modeled in 1838 and cast by 1873.",
        "The detail shows Barye’s inscription on an earlier plaster version of the subject, now in Lyon."
      ]
    }
  },
  "sourceNums": [
    349,
    350
  ]
};
var NR06={
  "id": "NR-06",
  "kind": "Sculpture",
  "title": "A Figure With Open Arms",
  "work": "Christus",
  "object": "Christus (Christ)",
  "date": "1821–1822 (plaster model)",
  "location": "Thorvaldsens Museum, Copenhagen, Denmark",
  "artist": "Bertel Thorvaldsen",
  "playable": true,
  "crumb": "Neoclassical/Romantic Period, circa 1750 C.E. – 1870 C.E.",
  "tl": {
    "year": 1821,
    "label": "1821–1822"
  },
  "image": "public/images/artworks/NR06-Main.jpg",
  "alt": "A standing figure of Christ extends both arms outward.",
  "credit": {
    "word": "Image",
    "url": "https://commons.wikimedia.org/wiki/File:Bertel_Thorvaldsen,_Kristus,_1821,_A82,_Thorvaldsensmuseum.png",
    "author": "Thorvaldsens Museum",
    "license": "CC0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
  },
  "detail": {
    "image": "public/images/artworks/NR06-Detail1.jpg",
    "alt": "An outdoor copy of Thorvaldsen’s Christus on the Isle of Bute, Scotland.",
    "credit": {
      "word": "Detail photo",
      "url": "https://commons.wikimedia.org/wiki/File:Thorvaldsen,_Christ,_Isle_of_Bute3.jpg",
      "author": "Thorvaldsensarkiv",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
    }
  },
  "context": [
    {
      "term": "Plaster model",
      "def": "A form made in plaster to develop or reproduce a sculpture."
    },
    {
      "term": "Gesture",
      "def": "A movement or position of the body that can suggest an idea or feeling."
    },
    {
      "term": "Frontal pose",
      "def": "A position in which a figure faces toward the viewer."
    }
  ],
  "clues": [
    {
      "id": "hands",
      "label": "The open hands"
    },
    {
      "id": "head",
      "label": "The lowered head"
    },
    {
      "id": "feet",
      "label": "The forward foot"
    }
  ],
  "zones": {
    "hands": [
      {
        "x0": 4,
        "y0": 33,
        "x1": 23,
        "y1": 44
      },
      {
        "x0": 75,
        "y0": 33,
        "x1": 96,
        "y1": 44
      }
    ],
    "head": [
      {
        "x0": 40,
        "y0": 7,
        "x1": 59,
        "y1": 23
      }
    ],
    "feet": [
      {
        "x0": 25,
        "y0": 79,
        "x1": 48,
        "y1": 89
      }
    ]
  },
  "closing": "Review Bernini’s David. How do the pose and gesture of Thorvaldsen’s figure shape your response to it?",
  "closingRefs": [
    {
      "link": "Bernini’s David",
      "id": "BA-03"
    }
  ],
  "origin": {
    "points": [
      {
        "label": "Copenhagen",
        "sub": "Thorvaldsens Museum",
        "lat": 55.6768,
        "lon": 12.5772
      }
    ],
    "map": "public/maps/NR-06.svg",
    "text": "The plaster model is in Thorvaldsens Museum in Copenhagen, Denmark."
  },
  "backward": {
    "scale": {
      "measurement": "This is the full-size plaster model for Thorvaldsen’s Christus.",
      "setting": "The model is held at Thorvaldsens Museum, Copenhagen."
    },
    "material": {
      "text": "The main image shows a plaster model. The detail shows an outdoor copy on the Isle of Bute, Scotland."
    },
    "detailCaption": "Detail: an outdoor copy on the Isle of Bute, Scotland.",
    "synthesis": {
      "subhead": "A sculpture for a church",
      "title": "Christus",
      "text": [
        "The Danish sculptor Bertel Thorvaldsen created this figure of the risen Christ for the Church of Our Lady in Copenhagen. The main image shows a plaster model made around 1821–1822; a later marble version was placed in the church.",
        "The marks on Christ’s hands and feet refer to his crucifixion. Copies of the statue have appeared in many places, including the outdoor version shown in the detail photograph."
      ]
    }
  },
  "sourceNums": [
    351,
    352
  ]
};
window.DECKS[4].cards[1]=NR02;
window.DECKS[4].cards[3]=NR04;
window.DECKS[4].cards[4]=NR05;
window.DECKS[4].cards[5]=NR06;
window.DECKS[4].cards[6]=NR07;
window.DECKS[4].cards[7]=NR08;
window.DECKS[4].cards[8]=NR09;

// NR-10 to NR-22, wired in 2026-12-02
var NR10={
  "id": "NR-10",
  "kind": "Marble sculpture",
  "title": "A Citizen-Soldier in Marble",
  "work": "George Washington",
  "object": "George Washington",
  "date": "1785–1792 C.E.",
  "location": "Virginia State Capitol, Richmond, Virginia, USA",
  "artist": "Jean-Antoine Houdon",
  "playable": true,
  "crumb": "Neoclassical/Romantic Period, circa 1750 C.E. – 1870 C.E.",
  "headline": "Look closely at the statue",
  "image": "public/images/artworks/NR10-Main.jpg",
  "alt": "A life-size white marble statue of George Washington in a long military coat, vest, breeches and tall boots, seen from below. His right hand rests on a walking cane; his left hand rests on a cloak draped over a tall bundle of rods, with a sword hanging at its side. The statue stands on an inscribed pedestal in a domed room with yellow walls.",
  "credit": {
    "word": "Photo",
    "url": "https://commons.wikimedia.org/wiki/File:Jean-Antoine_Houdon%27s_George_Washington.jpg",
    "author": "SuperShadowP1ay",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "changes": "Resized to 1600 pixels high."
  },
  "detail": {
    "image": "public/images/artworks/NR10-Detail1.jpg",
    "alt": "A close view of the marble head of George Washington, looking slightly upward, with his hair tied back and a high, folded collar.",
    "caption": "Detail: the head, with hair tied back and a high collar.",
    "credit": {
      "word": "Detail photo",
      "url": "https://commons.wikimedia.org/wiki/File:Statue_of_George_Washington_-_Virginia_State_House_-_Richmond_-_Virginia_-_USA_(47003340824).jpg",
      "author": "Adam Jones",
      "license": "CC BY-SA 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/",
      "changes": "Cropped to the head and resized."
    }
  },
  "detail2": {
    "image": "public/images/artworks/NR10-Detail2.jpg",
    "alt": "A closer view of the left side of the statue: a hand resting on a draped cloak, a tall bundle of rods bound with a strap, and a sword hanging beside it.",
    "caption": "Detail: the left side of the statue, under Washington’s hand.",
    "credit": {
      "word": "Detail photo",
      "url": "https://commons.wikimedia.org/wiki/File:Jean-Antoine_Houdon%27s_George_Washington.jpg",
      "author": "SuperShadowP1ay",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "changes": "Cropped from the main image."
    }
  },
  "intro": "In 1784 Virginia’s General Assembly commissioned a marble statue of George Washington, and Thomas Jefferson engaged the French sculptor Jean-Antoine Houdon to make it.",
  "context": [
    {
      "term": "Contrapposto",
      "pron": "kon-truh-POH-stoh",
      "def": "A pose with weight on one leg, causing the hips and shoulders to tilt."
    },
    {
      "term": "Fasces",
      "pron": "FAS-eez",
      "def": "A bundle of rods tied together, carried in ancient Rome as a sign of a leader’s authority."
    },
    {
      "term": "Attribute",
      "pron": "",
      "def": "An object a figure holds or wears that identifies who they are, such as keys for Saint Peter or a sword for a knight."
    }
  ],
  "clues": [
    {
      "id": "contrapposto",
      "label": "Contrapposto",
      "def": "The relaxed stance, with the weight on one leg and the other knee slightly bent."
    },
    {
      "id": "fasces",
      "label": "Fasces",
      "def": "The tall bundle of rods under his left hand, bound together with straps."
    },
    {
      "id": "attributes",
      "label": "Attributes",
      "def": "The walking cane in his right hand and the sword hung up beside the rods."
    }
  ],
  "zones": {
    "contrapposto": [
      {
        "x0": 41,
        "y0": 40,
        "x1": 54,
        "y1": 69
      }
    ],
    "fasces": [
      {
        "x0": 54,
        "y0": 33,
        "x1": 62,
        "y1": 68
      }
    ],
    "attributes": [
      {
        "x0": 29,
        "y0": 37,
        "x1": 41,
        "y1": 68
      },
      {
        "x0": 62,
        "y0": 32,
        "x1": 67,
        "y1": 52
      }
    ]
  },
  "closing": "Review Michelangelo’s David. Why might Houdon show Washington in the uniform he really wore?",
  "closingRefs": [
    {
      "link": "Michelangelo’s David",
      "id": "RE-23"
    }
  ],
  "origin": {
    "points": [
      {
        "label": "Paris",
        "sub": "Houdon’s studio",
        "lat": 48.8566,
        "lon": 2.3522
      }
    ],
    "map": "public/maps/NR-10.svg",
    "text": "Houdon carved the statue in Paris. It was shipped to Richmond, Virginia, in 1796, where it still stands."
  },
  "backward": {
    "scale": {
      "measurement": "About 1.88 m (6 ft 2 in) high: life-size, the height of a tall man.",
      "setting": "The statue stands at the center of the Rotunda of the Virginia State Capitol in Richmond, beneath the dome. The words on the pedestal were placed there by Virginia’s General Assembly as a monument of affection and gratitude to Washington."
    },
    "material": {
      "text": "Carrara marble, a fine white marble from Italy. Houdon carved it in his Paris studio, working from the face mask, body measurements and clay bust he made at Mount Vernon."
    },
    "detailCaption": "Detail: the head, with hair tied back and a high collar.",
    "detail2Caption": "Detail: the left side of the statue, under Washington’s hand.",
    "synthesis": {
      "subhead": "A general who gave up power",
      "title": "Washington as Citizen and Soldier",
      "text": [
        "In 1784 Virginia’s General Assembly ordered a statue of George Washington “of the finest marble and best workmanship.” Thomas Jefferson, then in Paris, engaged the French sculptor Jean-Antoine Houdon. In October 1785 Houdon spent two weeks at Washington’s home, Mount Vernon, where he made a plaster mask of Washington’s face, measured his body and modeled a clay bust.",
        "Back in Paris, Houdon carved the statue in white marble. Washington asked to be shown in the clothes of his own day rather than an ancient toga, so Houdon dressed him in his general’s uniform. Houdon dated the statue 1788 but finished it about four years later, and it reached Richmond in 1796.",
        "The objects around Washington tell his story. The fasces, an ancient Roman sign of authority, has thirteen rods for the thirteen states. His sword hangs on the rods instead of in his hand, he leans on a walking cane, and a plow stands behind him. Together they recall Cincinnatus, a Roman general who gave up power and went home to his farm, as Washington did after the Revolutionary War."
      ]
    }
  },
  "imageNote": "The marble statue of George Washington in the Rotunda of the Virginia State Capitol, seen from below.",
  "sourceNums": [
    353,
    354,
    355
  ]
};
window.DECKS[4].cards[9]=NR10;
var NR11={
  "id": "NR-11",
  "kind": "Marble sculpture",
  "title": "A Father in Despair",
  "work": "Ugolino and His Sons",
  "object": "Ugolino and His Sons",
  "date": "1865–1867 C.E.",
  "location": "The Metropolitan Museum of Art, New York, USA",
  "artist": "Jean-Baptiste Carpeaux",
  "playable": true,
  "crumb": "Neoclassical/Romantic Period, circa 1750 C.E. – 1870 C.E.",
  "headline": "Look closely at the sculpture",
  "image": "public/images/artworks/NR11-Main.jpg",
  "alt": "A white marble group of five figures on a rocky base. A muscular older man sits at the top, pressing his fingers to his mouth and staring ahead. Four boys crowd around his legs and lap, one looking up at his face and one curled at his feet.",
  "credit": {
    "word": "Photo",
    "url": "https://commons.wikimedia.org/wiki/File:Ugolino_and_His_Sons_MET_DP247545.jpg",
    "author": "The Metropolitan Museum of Art",
    "license": "CC0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "changes": "Resized."
  },
  "detail": {
    "image": "public/images/artworks/NR11-Detail1.jpg",
    "alt": "A close view of the older man’s face, with furrowed brow and staring eyes, as he presses the fingers of both hands against his mouth.",
    "caption": "Detail: Ugolino’s head and hands.",
    "credit": {
      "word": "Detail photo",
      "url": "https://commons.wikimedia.org/wiki/File:Ugolino_and_His_Sons_MET_DP247541.jpg",
      "author": "The Metropolitan Museum of Art",
      "license": "CC0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "changes": "Resized."
    }
  },
  "detail2": {
    "image": "public/images/artworks/NR11-Detail2.jpg",
    "alt": "A close view of a bare foot on a rock, its toes curled tightly over one another, with tense tendons along the top of the foot.",
    "caption": "Detail: Ugolino’s foot on the rock.",
    "credit": {
      "word": "Detail photo",
      "url": "https://commons.wikimedia.org/wiki/File:Ugolino_and_His_Sons_MET_DP244579.jpg",
      "author": "The Metropolitan Museum of Art",
      "license": "CC0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "changes": "Resized."
    }
  },
  "intro": "Jean-Baptiste Carpeaux modeled this group in Rome as a prize-winning student, and this marble version was carved in Paris in 1865–1867.",
  "context": [
    {
      "term": "Pathos",
      "pron": "",
      "def": "A quality in art that stirs strong feelings of pity, sorrow or suffering in the viewer."
    },
    {
      "term": "Anatomy",
      "pron": "",
      "def": "The structure of the human body, including its bones, muscles and tendons."
    },
    {
      "term": "Pyramidal composition",
      "pron": "",
      "def": "An arrangement of figures into a triangle shape, wide at the base and rising to a point at the top."
    }
  ],
  "clues": [
    {
      "id": "hands",
      "label": "Hands at his mouth",
      "def": "Ugolino’s fingers pressed against his mouth, below his staring eyes."
    },
    {
      "id": "toes",
      "label": "Clenched toes",
      "def": "Ugolino’s toes curled tightly over the rock beneath him."
    },
    {
      "id": "children",
      "label": "The children",
      "def": "The four boys pressed around their father, each in a different pose."
    }
  ],
  "zones": {
    "hands": [
      {
        "x0": 52,
        "y0": 12,
        "x1": 73,
        "y1": 31
      }
    ],
    "toes": [
      {
        "x0": 48,
        "y0": 64,
        "x1": 62,
        "y1": 76
      }
    ],
    "children": [
      {
        "x0": 23,
        "y0": 37,
        "x1": 48,
        "y1": 81
      },
      {
        "x0": 62,
        "y0": 32,
        "x1": 81,
        "y1": 82
      }
    ]
  },
  "closing": "Review Thorvaldsen’s Christus. How does Carpeaux’s crowded, twisting group make you feel?",
  "closingRefs": [
    {
      "link": "Thorvaldsen’s Christus",
      "id": "NR-06"
    }
  ],
  "origin": {
    "points": [
      {
        "label": "Rome",
        "sub": "Modeled at the Villa Medici, 1857–1861",
        "lat": 41.9097,
        "lon": 12.4823
      },
      {
        "label": "Paris",
        "sub": "Carved in marble, 1865–1867",
        "lat": 48.8566,
        "lon": 2.3522
      }
    ],
    "map": "public/maps/NR-11.svg",
    "text": "Carpeaux modeled the group in Rome while studying at the French Academy at the Villa Medici. This marble version was carved in Paris in 1865–1867."
  },
  "backward": {
    "scale": {
      "measurement": "197.5 cm high, 149.9 cm wide and 110.5 cm deep (6 ft 5¾ in × 4 ft 11 in × 3 ft 7½ in). The marble weighs about 2,248 kg (4,955 lb), about as much as a large pickup truck.",
      "setting": "This marble version is in the European sculpture galleries of The Metropolitan Museum of Art in New York. A bronze cast of the group, ordered by the French state in 1862, is in the Musée d’Orsay in Paris."
    },
    "material": {
      "text": "Saint-Béat marble, a white marble from the Pyrenees mountains of southern France. Carpeaux worked from living models to get every muscle and tendon right."
    },
    "detailCaption": "Detail: Ugolino’s head and hands.",
    "detail2Caption": "Detail: Ugolino’s foot on the rock.",
    "synthesis": {
      "subhead": "A father’s despair",
      "title": "Ugolino and His Sons",
      "text": [
        "In 1854 Jean-Baptiste Carpeaux won the Prix de Rome, a prize that sent young French artists to study in Rome. There he spent years on this group, finishing it in 1861. His subject came from Dante’s Inferno, a long poem from the 1300s: Count Ugolino of Pisa was locked in a tower with his sons and grandsons in 1288 and left to starve.",
        "Carpeaux shows Ugolino biting his fingers in despair while the children cling to him. He studied Michelangelo’s figures in the Sistine Chapel and the ancient Laocoön group, and he worked from living models, including a Roman family he housed and fed at his own expense. The French state ordered a bronze cast in 1862, and this marble was carved in Paris a few years later.",
        "Neoclassical sculptors aimed for calm, balanced figures. Carpeaux packed his group into a twisting pyramid of straining muscles and raw feeling, showing the Romantic love of strong emotion in stone."
      ]
    }
  },
  "imageNote": "Carpeaux’s marble group of Ugolino and his sons in The Metropolitan Museum of Art.",
  "sourceNums": [
    356,
    357,
    358
  ]
};
window.DECKS[4].cards[10]=NR11;
var NR12={
  "id": "NR-12",
  "kind": "Oil painting",
  "title": "Three Brothers Make a Promise",
  "work": "Oath of the Horatii",
  "object": "Oath of the Horatii",
  "date": "1784 C.E.",
  "location": "Musée du Louvre, Paris, France",
  "artist": "Jacques-Louis David",
  "playable": true,
  "crumb": "Neoclassical/Romantic Period, circa 1750 C.E. – 1870 C.E.",
  "headline": "Look closely at the painting",
  "image": "public/images/artworks/NR12-Main.jpg",
  "alt": "A large painting of a courtyard with three stone arches. On the left, three young men in helmets and armor stand close together, stretching their right arms toward three swords. In the center an older man in a red cloak raises the swords. On the right, women in soft robes sit slumped together, with two small children behind them.",
  "credit": {
    "word": "Image",
    "url": "https://commons.wikimedia.org/wiki/File:Jacques-Louis_David_020.jpg",
    "author": "The Yorck Project",
    "license": "Public domain",
    "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
    "changes": "Resized."
  },
  "detail": {
    "image": "public/images/artworks/NR12-Detail1.jpg",
    "alt": "A close view of two women leaning against each other, eyes closed and heads bowed, with an older woman holding two small children behind them.",
    "caption": "Detail: the women on the right.",
    "credit": {
      "word": "Detail image",
      "url": "https://commons.wikimedia.org/wiki/File:Jacques-Louis_David_-_The_Oath_of_the_Horatii_(detail)_-_WGA6055.jpg",
      "author": "Web Gallery of Art",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "changes": "Shown at original size."
    }
  },
  "detail2": {
    "image": "public/images/artworks/NR12-Detail2.jpg",
    "alt": "A close view of three young men in crested helmets, their faces in profile and their bare arms stretched forward.",
    "caption": "Detail: the brothers’ helmets and outstretched arms.",
    "credit": {
      "word": "Detail photo",
      "url": "https://commons.wikimedia.org/wiki/File:Louis_david,_il_giuramento_degli_orazi,_1784,_04.jpg",
      "author": "Sailko",
      "license": "CC BY 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/3.0/",
      "changes": "Resized."
    }
  },
  "intro": "Jacques-Louis David painted this canvas in Rome in 1784 as his first commission for King Louis XVI and showed it at the Paris Salon of 1785.",
  "context": [
    {
      "term": "History painting",
      "pron": "",
      "def": "A painting that tells a story from history, the Bible, myth or literature, often on a large scale."
    },
    {
      "term": "Crest",
      "pron": "",
      "def": "A ridge or plume of feathers or horsehair along the top of a helmet."
    },
    {
      "term": "Arcade",
      "pron": "",
      "def": "A series of arches supported by columns or piers."
    }
  ],
  "clues": [
    {
      "id": "oath",
      "label": "The oath salute",
      "def": "The three brothers’ right arms stretched straight out toward the swords."
    },
    {
      "id": "swords",
      "label": "The swords",
      "def": "The three swords their father holds up in the center."
    },
    {
      "id": "women",
      "label": "The grieving women",
      "def": "The women on the right, slumped together in soft, curving poses."
    }
  ],
  "zones": {
    "oath": [
      {
        "x0": 22,
        "y0": 40,
        "x1": 43,
        "y1": 52
      }
    ],
    "swords": [
      {
        "x0": 43,
        "y0": 29,
        "x1": 52,
        "y1": 55
      },
      {
        "x0": 40,
        "y0": 52,
        "x1": 47,
        "y1": 63
      }
    ],
    "women": [
      {
        "x0": 63,
        "y0": 56,
        "x1": 99,
        "y1": 95
      }
    ]
  },
  "closing": "Review Poussin’s Et in Arcadia Ego. How do the straight lines and firm poses in David’s painting make the oath feel?",
  "closingRefs": [
    {
      "link": "Poussin’s Et in Arcadia Ego",
      "id": "BA-30"
    }
  ],
  "origin": {
    "points": [
      {
        "label": "Rome",
        "sub": "Where David painted it, 1784",
        "lat": 41.9028,
        "lon": 12.4964
      }
    ],
    "map": "public/maps/NR-12.svg",
    "text": "David painted the canvas in Rome in 1784 and sent it to Paris for the Salon of 1785."
  },
  "backward": {
    "scale": {
      "measurement": "330 × 425 cm (10 ft 10 in × 13 ft 11 in): taller than a basketball hoop, which stands 10 ft (3.05 m) off the floor.",
      "setting": "The painting was made for King Louis XVI and hangs today in the Louvre in Paris. David signed it in Latin at the lower left, saying he made it in Rome in 1784."
    },
    "material": {
      "text": "Oil paint on canvas. David used sharp outlines and smooth, even surfaces, so the figures look as solid as carved stone."
    },
    "detailCaption": "Detail: the women on the right.",
    "detail2Caption": "Detail: the brothers’ helmets and outstretched arms.",
    "synthesis": {
      "subhead": "A promise to Rome",
      "title": "The Oath of the Horatii",
      "text": [
        "In 1784 the government of King Louis XVI gave Jacques-Louis David his first royal commission. David went to Rome to paint it, signed the canvas there in 1784, and showed it at the Paris Salon of 1785, where visitors were amazed by it.",
        "The story comes from the Roman historian Livy. Rome and the nearby city of Alba agreed to settle their war with a fight between three brothers from each side. Livy never describes an oath; David invented this moment, when the three Horatii brothers swear to their father that they will win or die for Rome.",
        "The two families were joined by marriage, so the women on the right know they will lose someone whatever happens. One is married to a Horatius but is a sister of the enemy brothers, and Camilla is engaged to one of them. David said he owed his subject to the playwright Corneille but his painting to the French artist Poussin."
      ]
    }
  },
  "imageNote": "David’s Oath of the Horatii, set in a courtyard framed by three arches.",
  "sourceNums": [
    359,
    360
  ]
};
window.DECKS[4].cards[11]=NR12;
var NR13={
  "id": "NR-13",
  "kind": "Oil painting",
  "title": "A Mother’s Greatest Treasures",
  "work": "Cornelia, Mother of the Gracchi, Pointing to Her Children as Her Treasures",
  "object": "Cornelia, Mother of the Gracchi",
  "date": "circa 1785 C.E.",
  "location": "Virginia Museum of Fine Arts, Richmond, Virginia, USA",
  "artist": "Angelica Kauffman",
  "playable": true,
  "crumb": "Neoclassical/Romantic Period, circa 1750 C.E. – 1870 C.E.",
  "headline": "Look closely at the painting",
  "image": "public/images/artworks/NR13-Main.jpg",
  "alt": "A painting of a room with tall stone columns and a view of hills and sky. In the center a woman in a white dress and yellow mantle holds a little girl’s hand and holds out her other hand toward two boys on the left. On the right a seated woman in red holds up a long gold chain above a box of jewels in her lap.",
  "credit": {
    "word": "Image",
    "url": "https://commons.wikimedia.org/wiki/File:Kauffmann_Cornelia_mater_Gracchorum.jpg",
    "author": "Virginia Museum of Fine Arts",
    "license": "Public domain",
    "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
    "changes": "Shown at original size."
  },
  "detail": {
    "image": "public/images/artworks/NR13-Detail1.jpg",
    "alt": "A close view of the woman in white holding her small daughter’s hand, while the little girl reaches into a box of jewels on the lap of a seated woman in red who holds up a gold chain.",
    "caption": "Detail: Cornelia, her daughter and the visitor’s jewels.",
    "credit": {
      "word": "Detail image",
      "url": "https://commons.wikimedia.org/wiki/File:Kauffmann_Cornelia_mater_Gracchorum.jpg",
      "author": "Virginia Museum of Fine Arts",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "changes": "Cropped from the main image."
    }
  },
  "intro": "Angelica Kauffman painted this scene from ancient Roman history in Naples in 1785 for the English collector George Bowles.",
  "context": [
    {
      "term": "Exemplum virtutis",
      "pron": "ig-ZEM-plum vir-TOO-tis",
      "def": "A work of art that tells the story of a person whose good conduct is held up as an example to follow."
    },
    {
      "term": "Casket",
      "pron": "",
      "def": "A small, often decorated box for holding jewels or other valuables."
    },
    {
      "term": "Contrast",
      "pron": "",
      "def": "A strong difference between parts of a work of art, such as light and dark, or plain and rich colors."
    }
  ],
  "clues": [
    {
      "id": "hand",
      "label": "The open hand",
      "def": "Cornelia’s hand, held out palm up toward her two sons."
    },
    {
      "id": "jewels",
      "label": "The jewels",
      "def": "The gold chain the visitor holds up and the casket of jewels in her lap."
    },
    {
      "id": "sons",
      "label": "The two sons",
      "def": "Tiberius and Gaius, the boys Cornelia points to as her treasures."
    }
  ],
  "zones": {
    "hand": [
      {
        "x0": 35,
        "y0": 42,
        "x1": 43,
        "y1": 54
      }
    ],
    "jewels": [
      {
        "x0": 63,
        "y0": 38,
        "x1": 84,
        "y1": 58
      },
      {
        "x0": 69,
        "y0": 58,
        "x1": 80,
        "y1": 69
      }
    ],
    "sons": [
      {
        "x0": 2,
        "y0": 30,
        "x1": 34,
        "y1": 86
      }
    ]
  },
  "closing": "Review Boucher’s The Breakfast. Does Cornelia’s simple dress make her look more important to you than her richly dressed visitor, or less?",
  "closingRefs": [
    {
      "link": "Boucher’s The Breakfast",
      "id": "BA-25"
    }
  ],
  "origin": {
    "points": [
      {
        "label": "Naples",
        "sub": "Where Kauffman painted it, 1785",
        "lat": 40.8518,
        "lon": 14.2681
      }
    ],
    "map": "public/maps/NR-13.svg",
    "text": "Kauffman painted the canvas in Naples in 1785. It was shown in London at the Royal Academy the next year."
  },
  "backward": {
    "scale": {
      "measurement": "101.6 × 127 cm (40 × 50 in): a little taller than a kitchen counter, which stands about 36 in (91 cm) off the floor.",
      "setting": "The painting was made for the English collector George Bowles and belongs today to the Virginia Museum of Fine Arts in Richmond. Kauffman signed it on the base of the column at the right."
    },
    "material": {
      "text": "Oil paint on canvas. Kauffman used smooth brushwork and clear, bright colors, setting Cornelia’s plain white dress against the visitor’s rich red and gold."
    },
    "detailCaption": "Detail: Cornelia, her daughter and the visitor’s jewels.",
    "synthesis": {
      "subhead": "Children as treasures",
      "title": "Cornelia, Mother of the Gracchi",
      "text": [
        "The story comes from the ancient Roman writer Valerius Maximus. A wealthy visitor showed Cornelia, a Roman widow from a noble family, her fine jewels and asked to see Cornelia’s jewels in return. Cornelia brought forward her children and said that they were her only jewels. The painting is an exemplum virtutis, a picture that holds Cornelia up as a model of virtue.",
        "Cornelia stands at the center, holding the hand of her daughter, Sempronia, who looks down at the casket of jewels in the visitor’s lap. With her other hand Cornelia points to her sons. The older boy, Tiberius, leads his younger brother, Gaius, by the hand. Both boys grew up to become famous leaders in Rome.",
        "Kauffman sets up a contrast between Cornelia’s simple clothes and her visitor’s rich red dress. The calm, simple style of the painting was part of a turn away from the playful luxury of the Rococo, the style that had been fashionable earlier in the century.",
        "Kauffman painted the picture in Naples in 1785 for George Bowles, her most important British patron, and it was shown at the Royal Academy in London in 1786. Kauffman was one of the most celebrated artists of her day: in 1768 she and the flower painter Mary Moser were the only two women among the founding members of the Royal Academy of Arts."
      ]
    }
  },
  "imageNote": "Kauffman’s Cornelia, Mother of the Gracchi, set in a room framed by tall stone columns.",
  "sourceNums": [
    361,
    362,
    363,
    364,
    406
  ]
};
window.DECKS[4].cards[12]=NR13;
var NR14={
  "id": "NR-14",
  "kind": "Oil painting",
  "title": "A Fallen Hero of the Revolution",
  "work": "The Death of Marat",
  "object": "The Death of Marat",
  "date": "1793 C.E.",
  "location": "Royal Museums of Fine Arts of Belgium, Brussels, Belgium",
  "artist": "Jacques-Louis David",
  "playable": true,
  "crumb": "Neoclassical/Romantic Period, circa 1750 C.E. – 1870 C.E.",
  "headline": "Look closely at the painting",
  "image": "public/images/artworks/NR14-Main.jpg",
  "alt": "A painting of a man slumped dead in a bathtub draped with a white sheet, his head wrapped in a white cloth and a wound on his chest. His right arm hangs down to the floor, still holding a quill pen, and a knife lies on the floor. His left hand holds a letter above a board covered in green cloth. A plain wooden crate stands at the right, and the whole top half of the painting is an empty, dark wall.",
  "credit": {
    "word": "Image",
    "url": "https://commons.wikimedia.org/wiki/File:Death_of_Marat_by_David.jpg",
    "author": "Royal Museums of Fine Arts of Belgium",
    "license": "Public domain",
    "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
    "changes": "Resized."
  },
  "detail": {
    "image": "public/images/artworks/NR14-Detail1.jpg",
    "alt": "A close view of Marat’s head, wrapped in a white cloth and resting on his shoulder, with his eyes closed and a wound below his collarbone.",
    "caption": "Detail: Marat’s head and the wound.",
    "credit": {
      "word": "Detail photo",
      "url": "https://commons.wikimedia.org/wiki/File:Jacques-louis_david,_la_morte_di_marat,_1793,_03.jpg",
      "author": "Sailko",
      "license": "CC BY 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/3.0/",
      "changes": "Resized."
    }
  },
  "detail2": {
    "image": "public/images/artworks/NR14-Detail2.jpg",
    "alt": "A close view of Marat’s hand holding a handwritten letter with smudges of blood, above an inkwell, a quill and a small note on a wooden crate.",
    "caption": "Detail: Corday’s letter in Marat’s hand.",
    "credit": {
      "word": "Detail photo",
      "url": "https://commons.wikimedia.org/wiki/File:Jacques-louis_david,_la_morte_di_marat,_1793,_05_lettera.jpg",
      "author": "Sailko",
      "license": "CC BY 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/3.0/",
      "changes": "Resized."
    }
  },
  "intro": "Jacques-Louis David painted his murdered friend, the French revolutionary Jean-Paul Marat, in 1793, at the request of the National Convention.",
  "context": [
    {
      "term": "Propaganda",
      "pron": "",
      "def": "Art or information made to spread a political idea and win people over to it."
    },
    {
      "term": "Martyr",
      "pron": "",
      "def": "A person who dies because of their beliefs."
    },
    {
      "term": "Negative space",
      "pron": "",
      "def": "The open space around and between the main forms in a work of art."
    }
  ],
  "clues": [
    {
      "id": "wall",
      "label": "The empty wall",
      "def": "The dark, bare wall that fills the top half of the painting."
    },
    {
      "id": "letter",
      "label": "The letter and the knife",
      "def": "The bloodstained letter in Marat’s left hand and the knife on the floor."
    },
    {
      "id": "arm",
      "label": "The hanging arm",
      "def": "Marat’s right arm, hanging limp toward the floor with the pen still in his hand."
    }
  ],
  "zones": {
    "wall": [
      {
        "x0": 3,
        "y0": 2,
        "x1": 97,
        "y1": 38
      }
    ],
    "letter": [
      {
        "x0": 67,
        "y0": 50,
        "x1": 85,
        "y1": 62
      },
      {
        "x0": 6,
        "y0": 94,
        "x1": 31,
        "y1": 100
      }
    ],
    "arm": [
      {
        "x0": 15,
        "y0": 62,
        "x1": 36,
        "y1": 93
      },
      {
        "x0": 36,
        "y0": 84,
        "x1": 55,
        "y1": 99
      }
    ]
  },
  "closing": "Review Michelangelo’s Pietà. Does the placement of Marat’s arms and torso give you an actual sense he is already dead?",
  "closingRefs": [
    {
      "link": "Michelangelo’s Pietà",
      "id": "RE-05"
    }
  ],
  "origin": {
    "points": [
      {
        "label": "Paris",
        "sub": "Where David painted it, 1793",
        "lat": 48.8566,
        "lon": 2.3522
      }
    ],
    "map": "public/maps/NR-14.svg",
    "text": "David painted the canvas in Paris in 1793. After 1815 he took it with him into exile in Brussels, where it remains today."
  },
  "backward": {
    "scale": {
      "measurement": "165 × 128 cm (5 ft 5 in × 4 ft 2 in): about four-fifths the height of a classroom door, which stands about 6 ft 8 in (203 cm) tall.",
      "setting": "The painting belongs to the Royal Museums of Fine Arts of Belgium in Brussels, which have owned it since 1893. David signed it on the wooden crate with the words “À MARAT, DAVID” (To Marat, David)."
    },
    "material": {
      "text": "Oil paint on canvas. David used only a few quiet colors and placed Marat, the letter, the pen and the knife in a band of light close to the front of the picture."
    },
    "detailCaption": "Detail: Marat’s head and the wound.",
    "detail2Caption": "Detail: Corday’s letter in Marat’s hand.",
    "synthesis": {
      "subhead": "A martyr for the Revolution",
      "title": "The Death of Marat",
      "text": [
        "Jean-Paul Marat was a doctor and journalist whose newspaper, The Friend of the People, backed the most radical side of the French Revolution. A painful skin disease led him to work in a medicinal bath. On July 13, 1793, Charlotte Corday, a young woman who opposed his politics, was let in to see him and stabbed him in the chest.",
        "The National Convention, the Revolution’s governing assembly, asked David to paint the scene. David was Marat’s close friend and a fellow Jacobin. He left out the killer, the room and every sign of the date, keeping only the bath, the letter Corday used to get in, the pen and the bloodstained knife, so that Marat looks like a hero who gave his life for his ideals.",
        "David made Marat look young and calm, with smooth skin and a single small wound, and gave him the limp, hanging arm of the dead Christ in works such as Michelangelo’s Pietà and Caravaggio’s Entombment. The painting turned a political leader into a martyr. When the Revolution turned against Marat in 1794, David hid the painting, and after 1815 he took it with him into exile in Brussels."
      ]
    }
  },
  "imageNote": "David’s The Death of Marat, with an empty dark wall above the bathtub.",
  "sourceNums": [
    365,
    366,
    367,
    368,
    369
  ]
};
window.DECKS[4].cards[13]=NR14;
var NR15={
  "id": "NR-15",
  "kind": "Architecture",
  "title": "Three Stories Disguised as One",
  "work": "Monticello",
  "object": "Monticello",
  "date": "1768–1809 C.E.",
  "location": "Charlottesville, Virginia, USA",
  "artist": "Thomas Jefferson",
  "playable": true,
  "crumb": "Neoclassical/Romantic Period, circa 1750 C.E. – 1870 C.E.",
  "headline": "Look closely at the building",
  "image": "public/images/artworks/NR15-Main.jpg",
  "alt": "A red brick house seen across a wide green lawn. At the center, four white columns hold up a white triangular pediment, and a low white dome rises behind it. White trim and a white railing run along the roofline, and tall windows with dark green shutters line the brick walls on either side.",
  "credit": {
    "word": "Image",
    "url": "https://commons.wikimedia.org/wiki/File:Monticello_2010-10-29.jpg",
    "author": "YF12s",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "changes": "Resized."
  },
  "detail": {
    "image": "public/images/artworks/NR15-Detail1.jpg",
    "alt": "A measured architectural drawing of the house’s first floor plan, with a columned porch at the top and bottom, a large entrance hall and parlor in the center, and rooms with angled, many-sided walls on either side.",
    "caption": "Detail: a measured drawing of the first floor plan.",
    "credit": {
      "word": "Detail image",
      "url": "https://commons.wikimedia.org/wiki/File:Monticello,_State_Route_53_vicinity,_Charlottesville,_Charlottesville,_VA_HABS_VA,2-CHAR.V,1-_(sheet_3_of_32).tif",
      "author": "Historic American Buildings Survey",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "changes": "Cropped and resized."
    }
  },
  "detail2": {
    "image": "public/images/artworks/NR15-Detail2.jpg",
    "alt": "A measured drawing that slices through the house from end to end, showing the cellar, the tall first-floor rooms, and the dome room with round windows above the roofline.",
    "caption": "Detail: a measured drawing that cuts through the house from end to end.",
    "credit": {
      "word": "Detail image",
      "url": "https://commons.wikimedia.org/wiki/File:Monticello,_State_Route_53_vicinity,_Charlottesville,_Charlottesville,_VA_HABS_VA,2-CHAR.V,1-_(sheet_21_of_32).tif",
      "author": "Historic American Buildings Survey",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "changes": "Cropped and resized."
    }
  },
  "intro": "Thomas Jefferson designed Monticello as his own home and kept rebuilding it for more than forty years, from 1768 to 1809.",
  "context": [
    {
      "term": "Palladian",
      "pron": "puh-LAY-dee-un",
      "def": "In the style of the Italian architect Andrea Palladio, who based his buildings on the columns, temple fronts and balanced plans of ancient Rome."
    },
    {
      "term": "Portico",
      "pron": "",
      "def": "A roofed entrance porch supported by columns."
    },
    {
      "term": "Balustrade",
      "pron": "BAL-uh-strayd",
      "def": "A railing made of a row of small supports topped by a horizontal rail."
    }
  ],
  "clues": [
    {
      "id": "dome",
      "label": "The dome",
      "def": "The low, eight-sided dome that rises above the center of the house."
    },
    {
      "id": "portico",
      "label": "The portico",
      "def": "The white columns and triangular pediment at the center of the front."
    },
    {
      "id": "balustrade",
      "label": "The balustrade",
      "def": "The white railing that runs along the edge of the roof on both sides."
    }
  ],
  "zones": {
    "dome": [
      {
        "x0": 39,
        "y0": 19,
        "x1": 61,
        "y1": 32.5
      }
    ],
    "portico": [
      {
        "x0": 39,
        "y0": 33,
        "x1": 61,
        "y1": 63
      }
    ],
    "balustrade": [
      {
        "x0": 13,
        "y0": 30,
        "x1": 38.5,
        "y1": 42
      },
      {
        "x0": 61.5,
        "y0": 30,
        "x1": 86,
        "y1": 42
      }
    ]
  },
  "closing": "Review Palladio’s Villa Rotonda. Does Monticello look to you like a house with only one story?",
  "closingRefs": [
    {
      "link": "Palladio’s Villa Rotonda",
      "id": "RE-28"
    }
  ],
  "origin": {
    "points": [
      {
        "label": "Charlottesville",
        "sub": "Monticello, on its mountaintop",
        "lat": 38.0086,
        "lon": -78.4532
      }
    ],
    "map": "public/maps/NR-15.svg",
    "text": "Monticello was built on a leveled mountaintop just outside Charlottesville, Virginia, where it still stands."
  },
  "backward": {
    "scale": {
      "measurement": "110 ft (33.5 m) long and 44 ft 7 in (13.6 m) high at the top of the dome: a little longer than a basketball court, which measures 94 ft (28.7 m).",
      "setting": "The house stands alone on a hilltop rather than beside a river, as most large Virginia plantation houses of the time did. Its west front, shown here, is the view on the back of the U.S. nickel."
    },
    "material": {
      "text": "Red brick, made on the site by enslaved workers and laid with limestone mortar, set off by white-painted trim and a wooden balustrade along the roofline."
    },
    "detailCaption": "Detail: a measured drawing of the first floor plan.",
    "detail2Caption": "Detail: a measured drawing that cuts through the house from end to end.",
    "synthesis": {
      "subhead": "A Roman house for a new republic",
      "title": "Monticello",
      "text": [
        "Thomas Jefferson, the author of the Declaration of Independence and the third president of the United States, never trained as an architect. He taught himself from books, beginning with an English edition of the Italian architect Andrea Palladio. In 1768 his enslaved workers began leveling a hilltop near Charlottesville for his house, which he named Monticello, Italian for “little mountain.”",
        "From 1784 to 1789 Jefferson lived in Paris as the American minister to France and admired its new Neoclassical buildings. In 1796 he tore down the upper story and rebuilt the house, finishing in 1809. Following the Hôtel de Salm in Paris, he made the three-story house look as if it had only one story: the second-floor windows start at floor level so they look like part of the windows below, and the third floor is lit by skylights that cannot be seen from the ground. The dome, based on Palladio’s drawing of an ancient Roman temple, was the first on an American house.",
        "Jefferson used the forms of ancient Roman architecture to stand for the ideals of the classical past, such as democracy, education and civic responsibility. Yet Monticello was built in part by the enslaved people he owned, more than 600 men, women and children over his lifetime, who were denied those same ideals."
      ]
    }
  },
  "imageNote": "Jefferson’s Monticello, seen from the west lawn.",
  "sourceNums": [
    370,
    371,
    372,
    373
  ]
};
window.DECKS[4].cards[14]=NR15;
var NR16={
  "id": "NR-16",
  "kind": "Architecture",
  "title": "A Bank Lit from Above",
  "work": "Bank of England",
  "object": "Bank of England",
  "date": "1788–1833 C.E.",
  "location": "Threadneedle Street, London, England",
  "artist": "Sir John Soane",
  "playable": true,
  "crumb": "Neoclassical/Romantic Period, circa 1750 C.E. – 1870 C.E.",
  "headline": "Look closely at the painting",
  "image": "public/images/artworks/NR16-Main.jpg",
  "alt": "A watercolor painting of a huge, low building seen from high above. Its roofs are gone and many walls are broken away like an ancient ruin, so the rooms, courtyards and curved halls inside can be seen. At the lower left one corner is still whole, with a long wall of columns and glass-topped domes on the roof. Beams of light shine down from the sky.",
  "credit": {
    "word": "Image",
    "url": "https://commons.wikimedia.org/wiki/File:Aerial_cutaway_view_of_Soane%27s_Bank_of_England_by_JM_Gandy_1830.jpg",
    "author": "Joseph Michael Gandy",
    "license": "Public domain",
    "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
    "changes": "Resized."
  },
  "detail": {
    "image": "public/images/artworks/NR16-Detail1.jpg",
    "alt": "A close view of the corner of the Bank that the painter left whole: a long stone wall lined with columns, and above it a flat roof with a round glass-sided dome and a smaller glass dome.",
    "caption": "Detail: the corner Gandy left whole, with glass lanterns on the roof.",
    "credit": {
      "word": "Detail image",
      "url": "https://commons.wikimedia.org/wiki/File:Aerial_cutaway_view_of_Soane%27s_Bank_of_England_by_JM_Gandy_1830.jpg",
      "author": "Joseph Michael Gandy",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "changes": "Cropped from the main image."
    }
  },
  "detail2": {
    "image": "public/images/artworks/NR16-Detail2.jpg",
    "alt": "A photograph of a tall, windowless stone wall with carved columns curving along a city street, with a newer, taller building rising behind it and a man standing at its foot.",
    "caption": "Detail: Soane’s outer wall as it stands today.",
    "credit": {
      "word": "Detail photo",
      "url": "https://commons.wikimedia.org/wiki/File:EH1079134_Bank_of_England_03.JPG",
      "author": "Katie Chan",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "changes": "Resized."
    }
  },
  "intro": "Sir John Soane was architect to the Bank of England from 1788 to 1833. In 1830 his painter, Joseph Gandy, pictured the whole Bank from above as if it were an ancient ruin.",
  "context": [
    {
      "term": "Lantern",
      "pron": "",
      "def": "A small structure at the top of a dome or tower, often with openings that admit light."
    },
    {
      "term": "Cutaway",
      "pron": "",
      "def": "A drawing or painting with parts removed so that you can see inside."
    },
    {
      "term": "Capriccio",
      "pron": "kuh-PREE-chee-oh",
      "def": "A painting or drawing that shows real or imagined buildings in an invented scene, such as a building pictured as a ruin."
    }
  ],
  "clues": [
    {
      "id": "lanterns",
      "label": "The glass lanterns",
      "def": "The glass-sided domes on the roof that let daylight down into the halls below."
    },
    {
      "id": "wall",
      "label": "The outer wall",
      "def": "The long stone wall lined with columns that wraps around the Bank, with no windows to the street."
    },
    {
      "id": "halls",
      "label": "The open halls",
      "def": "The roofless rooms in the middle, where you can look down into curved walls, arches and vaults."
    }
  ],
  "zones": {
    "lanterns": [
      {
        "x0": 5,
        "y0": 49,
        "x1": 13,
        "y1": 57.5
      },
      {
        "x0": 22,
        "y0": 55,
        "x1": 28,
        "y1": 62
      }
    ],
    "wall": [
      {
        "x0": 0.5,
        "y0": 63,
        "x1": 41,
        "y1": 82
      }
    ],
    "halls": [
      {
        "x0": 46,
        "y0": 24,
        "x1": 80,
        "y1": 56
      }
    ]
  },
  "closing": "Review the Pantheon in Rome. Does Gandy’s painting make the Bank look like an ancient Roman ruin to you?",
  "closingRefs": [
    {
      "link": "the Pantheon in Rome",
      "path": "public/classical/CL-14-pantheon.html"
    }
  ],
  "origin": {
    "points": [
      {
        "label": "London",
        "sub": "Threadneedle Street, City of London",
        "lat": 51.5142,
        "lon": -0.0885
      }
    ],
    "map": "public/maps/NR-16.svg",
    "text": "Soane’s Bank stood on Threadneedle Street in the City of London. Only its outer wall still stands there today."
  },
  "backward": {
    "scale": {
      "measurement": "About 3½ acres (1.4 hectares): more than two and a half American football fields, end zones included. The outer wall is more than 2.5 m (8 ft) thick.",
      "setting": "The Bank fills a whole block in the City of London, the city’s financial district. Today Soane’s windowless outer wall wraps around the taller bank that Herbert Baker built inside it between 1925 and 1939."
    },
    "material": {
      "text": "Stone, brick and terracotta. Soane built his domes from light, hollow clay “cones” and avoided wood, so the halls would be hard to burn."
    },
    "detailCaption": "Detail: the corner Gandy left whole, with glass lanterns on the roof.",
    "detail2Caption": "Detail: Soane’s outer wall as it stands today.",
    "synthesis": {
      "subhead": "Daylight from the roof",
      "title": "The Bank of England",
      "text": [
        "Sir John Soane was architect to the Bank of England for 45 years, from 1788 to 1833. Hall by hall he rebuilt and enlarged it until it filled a whole city block, and he wrapped the site in a solid stone wall with no windows to protect the money inside.",
        "Because the rooms inside were only one story high, Soane could light them from above. Glass lanterns and skylights crowned shallow domes and vaults, so daylight poured down into the banking halls instead of coming through windows in the walls.",
        "In 1830 Soane had his painter, Joseph Gandy, show the finished Bank from above as if it were an ancient ruin, with its roofs torn away so you can see inside. It was first shown at the Royal Academy that year, and Soane hung it in his own house. About a century later the Bank really was torn down: between 1925 and 1939 the architect Herbert Baker rebuilt it, keeping only Soane’s outer wall."
      ]
    }
  },
  "imageNote": "Gandy’s 1830 bird’s-eye view of Soane’s Bank of England, painted as if it were a ruin.",
  "sourceNums": [
    374,
    375,
    376,
    377,
    378
  ]
};
window.DECKS[4].cards[15]=NR16;
var NR17={
  "id": "NR-17",
  "kind": "Oil painting",
  "title": "One Lantern in the Dark",
  "work": "The 3rd of May 1808 in Madrid (The Executions)",
  "object": "The Third of May 1808",
  "date": "1814 C.E.",
  "location": "Museo Nacional del Prado, Madrid, Spain",
  "artist": "Francisco de Goya",
  "playable": true,
  "crumb": "Neoclassical/Romantic Period, circa 1750 C.E. – 1870 C.E.",
  "headline": "Look closely at the painting",
  "image": "public/images/artworks/NR17-Main.jpg",
  "alt": "A large painting of a night execution. On the right, a tight row of soldiers in long grey coats and tall hats aims rifles from the shadows. On the left, a man in a white shirt and yellow trousers kneels with his arms raised, lit by a square lantern on the ground. Men around him hide their faces or pray, and bodies lie on the ground in front of him. A dark hill and a town with a church tower rise behind.",
  "credit": {
    "word": "Image",
    "url": "https://commons.wikimedia.org/wiki/File:El_Tres_de_Mayo,_by_Francisco_de_Goya,_from_Prado_in_Google_Earth.jpg",
    "author": "Museo Nacional del Prado",
    "license": "Public domain",
    "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
    "changes": "Resized."
  },
  "detail": {
    "image": "public/images/artworks/NR17-Detail1.jpg",
    "alt": "A close view of the man in the white shirt with both arms raised and his eyes wide, beside other men who clench their fists or stare in fear.",
    "caption": "Detail: the man in white and the men beside him.",
    "credit": {
      "word": "Detail image",
      "url": "https://commons.wikimedia.org/wiki/File:Goya_3may_men.jpg",
      "author": "Museo Nacional del Prado",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "changes": "Resized."
    }
  },
  "detail2": {
    "image": "public/images/artworks/NR17-Detail2.jpg",
    "alt": "A close view of a kneeling monk in a grey robe, his head bowed and his hands clasped in prayer.",
    "caption": "Detail: a monk praying with clasped hands.",
    "credit": {
      "word": "Detail image",
      "url": "https://commons.wikimedia.org/wiki/File:Goya_3may_monk.jpg",
      "author": "Museo Nacional del Prado",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "changes": "Resized."
    }
  },
  "intro": "Francisco de Goya painted this scene in 1814, six years after French soldiers executed rebels on the edge of Madrid.",
  "context": [
    {
      "term": "Painterly",
      "pron": "",
      "def": "An approach to painting that emphasizes the effects of brushwork, color, and changing edges."
    },
    {
      "term": "Focal point",
      "pron": "",
      "def": "The part of a work of art that draws the viewer’s eye first."
    },
    {
      "term": "Pendant",
      "pron": "",
      "def": "One of a pair of works of art made to be shown together, also called a companion piece."
    }
  ],
  "clues": [
    {
      "id": "man",
      "label": "The man in white",
      "def": "The man in the white shirt and yellow trousers, with his arms flung wide."
    },
    {
      "id": "lantern",
      "label": "The lantern",
      "def": "The square lantern on the ground, the only light in the scene."
    },
    {
      "id": "squad",
      "label": "The firing squad",
      "def": "The row of soldiers on the right, leaning into their rifles with their faces turned away from us."
    }
  ],
  "zones": {
    "man": [
      {
        "x0": 21,
        "y0": 37,
        "x1": 42,
        "y1": 72
      }
    ],
    "lantern": [
      {
        "x0": 56,
        "y0": 66,
        "x1": 64,
        "y1": 82
      }
    ],
    "squad": [
      {
        "x0": 64.5,
        "y0": 38,
        "x1": 99,
        "y1": 92
      },
      {
        "x0": 43,
        "y0": 45,
        "x1": 64,
        "y1": 56
      }
    ]
  },
  "closing": "Review David’s Oath of the Horatii. Which figure does your eye land on first in Goya’s painting?",
  "closingRefs": [
    {
      "link": "David’s Oath of the Horatii",
      "id": "NR-12"
    }
  ],
  "origin": {
    "points": [
      {
        "label": "Madrid",
        "sub": "Where Goya painted it, 1814",
        "lat": 40.4168,
        "lon": -3.7038
      }
    ],
    "map": "public/maps/NR-17.svg",
    "text": "Goya painted the canvas in Madrid in 1814. It hangs today in the Museo del Prado in Madrid."
  },
  "backward": {
    "scale": {
      "measurement": "268 × 347 cm (8 ft 10 in × 11 ft 5 in): wider than a one-car garage door, which is about 9 ft (2.7 m) wide.",
      "setting": "The painting hangs in the Museo del Prado in Madrid. In 1938, during the Spanish Civil War, it was damaged when the truck carrying it had an accident; the Prado restored it in 2008."
    },
    "material": {
      "text": "Oil paint on canvas. Goya worked quickly with loose, visible brushstrokes, and used the lantern’s glow to light the people being shot while the soldiers stay in shadow."
    },
    "detailCaption": "Detail: the man in white and the men beside him.",
    "detail2Caption": "Detail: a monk praying with clasped hands.",
    "synthesis": {
      "subhead": "War without heroes",
      "title": "The Third of May 1808",
      "text": [
        "In 1807 Napoleon sent French troops into Spain and soon made his brother Joseph king. On May 2, 1808, the people of Madrid rose up against the French. Starting that same afternoon, French soldiers rounded up rebels and shot them, and the executions went on into the night of May 3.",
        "In 1814, as the war ended, Spain’s Regency Council asked Goya to paint the uprising. He made two huge canvases as pendants, a pair meant to be seen together: The 2nd of May shows the street fighting, and this one shows the executions that followed, on a rainy night outside Madrid.",
        "Battle paintings had usually shown brave heroes and bloodless deaths. Goya instead showed a poor laborer facing a row of soldiers whose faces we cannot see, lit by a single lantern on the ground. His raised arms recall Christ on the cross, and his right hand bears a mark like Christ’s wounds. The painting has even been called the world’s first modern painting."
      ]
    }
  },
  "imageNote": "Goya’s The Third of May 1808, with a single lantern lighting the scene.",
  "sourceNums": [
    379,
    380,
    381
  ]
};
window.DECKS[4].cards[16]=NR17;
var NR18={
  "id": "NR-18",
  "kind": "Oil painting",
  "title": "Waving at a Ship Far Away",
  "work": "The Raft of the Medusa",
  "object": "The Raft of the Medusa",
  "date": "1818–1819 C.E.",
  "location": "Musée du Louvre, Paris, France",
  "artist": "Théodore Géricault",
  "playable": true,
  "crumb": "Neoclassical/Romantic Period, circa 1750 C.E. – 1870 C.E.",
  "headline": "Look closely at the painting",
  "image": "public/images/artworks/NR18-Main.jpg",
  "alt": "A huge painting of a crowded wooden raft tossing on a dark, stormy sea under a torn sail. Men climb over one another toward the right, where a man at the top waves a cloth at the horizon. Along the front edge lie men who are dead or dying, and an older man in a red cloth sits holding a young man’s body.",
  "credit": {
    "word": "Image",
    "url": "https://commons.wikimedia.org/wiki/File:JEAN_LOUIS_TH%C3%89ODORE_G%C3%89RICAULT_-_La_Balsa_de_la_Medusa_(Museo_del_Louvre,_1818-19).jpg",
    "author": "Unknown photographer",
    "license": "Public domain",
    "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
    "changes": "Resized."
  },
  "detail": {
    "image": "public/images/artworks/NR18-Detail1.jpg",
    "alt": "A close view of a pale man lying on his back at the front of the raft, his head tipped back and his eyes closed, with waves splashing over the boards.",
    "caption": "Detail: a man lying back at the front edge of the raft.",
    "credit": {
      "word": "Detail photo",
      "url": "https://commons.wikimedia.org/wiki/File:Th%C3%A9odore_g%C3%A9ricault,_la_zattera_della_medusa,_1819,_03.jpg",
      "author": "Sailko",
      "license": "CC BY 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/3.0/",
      "changes": "Resized."
    }
  },
  "detail2": {
    "image": "public/images/artworks/NR18-Detail2.jpg",
    "alt": "A close view of a grey-haired man in a red head cloth resting his head on his hand, with one arm across the body of a pale young man lying in front of him.",
    "caption": "Detail: the father holding his son.",
    "credit": {
      "word": "Detail photo",
      "url": "https://commons.wikimedia.org/wiki/File:Th%C3%A9odore_g%C3%A9ricault,_la_zattera_della_medusa,_1819,_04.jpg",
      "author": "Sailko",
      "license": "CC BY 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/3.0/",
      "changes": "Resized."
    }
  },
  "intro": "Théodore Géricault painted the survivors of a real French shipwreck and showed the huge canvas at the Paris Salon of 1819.",
  "context": [
    {
      "term": "Preparatory study",
      "pron": "",
      "def": "A drawing or painting an artist makes to work out ideas, poses or details before starting the finished work."
    },
    {
      "term": "Monumental",
      "pron": "",
      "def": "Very large in size, or grand and important in effect."
    },
    {
      "term": "Salon",
      "pron": "",
      "def": "The official art exhibition held in Paris, where artists showed their newest work to the public and the critics."
    }
  ],
  "clues": [
    {
      "id": "cloth",
      "label": "The waving cloth",
      "def": "The man at the top of the group, waving a red and white cloth toward the horizon."
    },
    {
      "id": "bodies",
      "label": "The bodies in front",
      "def": "The dead and dying men sprawled along the front edge of the raft."
    },
    {
      "id": "sail",
      "label": "The sail",
      "def": "The torn sail and mast leaning back to the left, away from the men reaching up on the right."
    }
  ],
  "zones": {
    "cloth": [
      {
        "x0": 64,
        "y0": 5,
        "x1": 77,
        "y1": 40
      }
    ],
    "bodies": [
      {
        "x0": 8,
        "y0": 64,
        "x1": 42,
        "y1": 97
      },
      {
        "x0": 58,
        "y0": 78,
        "x1": 95,
        "y1": 97
      }
    ],
    "sail": [
      {
        "x0": 12,
        "y0": 5,
        "x1": 44,
        "y1": 50
      }
    ]
  },
  "closing": "Review Michelangelo’s The Last Judgment. Do the men on Géricault’s raft look to you like starving castaways or like strong heroes?",
  "closingRefs": [
    {
      "link": "Michelangelo’s The Last Judgment",
      "id": "RE-34"
    }
  ],
  "origin": {
    "points": [
      {
        "label": "Paris",
        "sub": "Where Géricault painted it, 1818–1819",
        "lat": 48.8566,
        "lon": 2.3522
      }
    ],
    "map": "public/maps/NR-18.svg",
    "text": "Géricault painted the canvas in Paris, in a studio he rented because it was big enough to hold it. It hangs today in the Louvre."
  },
  "backward": {
    "scale": {
      "measurement": "491 × 716 cm (16 ft 1 in × 23 ft 6 in): about as tall as a giraffe, which stands 14 to 18 ft (4.3 to 5.5 m) high.",
      "setting": "Géricault showed the painting at the Paris Salon of 1819. It hangs today in the Louvre in Paris."
    },
    "material": {
      "text": "Oil paint on canvas. Géricault used murky browns and greens with strong contrasts of light and dark, and drew the living and the dead to get every body right."
    },
    "detailCaption": "Detail: a man lying back at the front edge of the raft.",
    "detail2Caption": "Detail: the father holding his son.",
    "synthesis": {
      "subhead": "A scandal at sea",
      "title": "The Raft of the Medusa",
      "text": [
        "On July 2, 1816, the French navy ship Medusa, carrying officials to the colony of Senegal, ran aground off the coast of West Africa. Its captain had been given his command through royal favor. The most important passengers took the lifeboats, and 150 others were crowded onto a raft that was then cut loose. Only 15 were still alive when the ship Argus found them.",
        "Géricault read the survivors’ accounts and interviewed them, got a small model of the raft from the ship’s carpenter, and made more than 100 preparatory studies. He chose the moment when the men first saw the Argus, a tiny speck on the horizon. The man waving the cloth at the top was modeled by Joseph, a well-known model of Haitian descent.",
        "Monumental canvases like this one were meant for heroes from history, the Bible and myth. Géricault used that grand size for ordinary people caught in a recent disaster that had become a political scandal, and the painting shocked visitors to the Salon. He had just spent a year in Italy, where he became fascinated with Michelangelo, and he gave even the dying men strong, muscular bodies."
      ]
    }
  },
  "imageNote": "Géricault’s The Raft of the Medusa, with the survivors signaling a distant ship.",
  "sourceNums": [
    382,
    383,
    402,
    403
  ]
};
window.DECKS[4].cards[17]=NR18;
var NR19={
  "id": "NR-19",
  "kind": "Oil painting",
  "title": "A Flag Over the Barricade",
  "work": "Liberty Leading the People (July 28, 1830)",
  "object": "Liberty Leading the People",
  "date": "1830 C.E.",
  "location": "Musée du Louvre, Paris, France",
  "artist": "Eugène Delacroix",
  "playable": true,
  "crumb": "Neoclassical/Romantic Period, circa 1750 C.E. – 1870 C.E.",
  "headline": "Look closely at the painting",
  "image": "public/images/artworks/NR19-Main.jpg",
  "alt": "A large painting of a street battle. At the center a woman representing Liberty, her yellow dress fallen from her shoulders like an ancient statue, strides over a heap of rubble and bodies, holding up the red, white and blue French flag and a musket. Beside her a man in a top hat carries a gun, a worker raises a sword and a boy waves two pistols. Smoke fills the sky, and the towers of a cathedral appear at the right.",
  "credit": {
    "word": "Image",
    "url": "https://commons.wikimedia.org/wiki/File:Eug%C3%A8ne_Delacroix_-_La_libert%C3%A9_guidant_le_peuple.jpg",
    "author": "Unknown photographer",
    "license": "Public domain",
    "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
    "changes": "Resized."
  },
  "detail": {
    "image": "public/images/artworks/NR19-Detail1.jpg",
    "alt": "A close view of two men side by side: on the left a worker in a white shirt with a strap across his chest, raising a curved sword, and on the right a man in a black top hat and coat holding a hunting gun.",
    "caption": "Detail: a worker with a sword and a man in a top hat.",
    "credit": {
      "word": "Detail image",
      "url": "https://commons.wikimedia.org/wiki/File:Eug%C3%A8ne_Delacroix_-_La_libert%C3%A9_guidant_le_peuple.jpg",
      "author": "Unknown photographer",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "changes": "Cropped from the main image."
    }
  },
  "detail2": {
    "image": "public/images/artworks/NR19-Detail2.jpg",
    "alt": "A close view of a fallen soldier lying in the rubble in the lower right of the painting, his uniform with gold shoulder decorations, beneath the feet of the fighters.",
    "caption": "Detail: a fallen soldier in the rubble.",
    "credit": {
      "word": "Detail photo",
      "url": "https://commons.wikimedia.org/wiki/File:Louvre-Lens_-_Galerie_du_Temps_(2013)_-_203_-_RF_129_(H)_(J%C3%84NNICK_J%C3%A9r%C3%A9my).JPG",
      "author": "Jérémy-Günther-Heinz Jähnick",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "changes": "Resized."
    }
  },
  "intro": "Eugène Delacroix painted this scene in the autumn of 1830, only months after the street fighting in Paris that it shows.",
  "context": [
    {
      "term": "Phrygian cap",
      "pron": "FRIJ-ee-un",
      "def": "A soft, cone-shaped cap that, since ancient times, has stood for freedom."
    },
    {
      "term": "Barricade",
      "pron": "",
      "def": "A barrier quickly piled up across a street to block an enemy’s way."
    },
    {
      "term": "Colore",
      "pron": "koh-LOH-ray",
      "def": "An approach to painting that emphasizes the use of color and light."
    }
  ],
  "clues": [
    {
      "id": "flag",
      "label": "The flag",
      "def": "The red, white and blue flag of France, raised high at the top of the painting."
    },
    {
      "id": "liberty",
      "label": "Liberty",
      "def": "The woman striding over the barricade in a soft red cap, carrying the flag and a musket."
    },
    {
      "id": "fighters",
      "label": "The fighters",
      "def": "The people charging with her: a man in a top hat, a worker with a sword and a boy waving two pistols."
    }
  ],
  "zones": {
    "flag": [
      {
        "x0": 32,
        "y0": 0,
        "x1": 62,
        "y1": 20
      }
    ],
    "liberty": [
      {
        "x0": 46,
        "y0": 20.5,
        "x1": 70,
        "y1": 68
      }
    ],
    "fighters": [
      {
        "x0": 18,
        "y0": 23,
        "x1": 34,
        "y1": 62
      },
      {
        "x0": 1,
        "y0": 22,
        "x1": 17,
        "y1": 60
      },
      {
        "x0": 70.5,
        "y0": 29,
        "x1": 85,
        "y1": 62
      }
    ]
  },
  "closing": "Review Artemisia Gentileschi’s Self-Portrait as the Allegory of Painting. Does Delacroix’s Liberty look to you more like an idea come to life or like a real woman fighting in the street?",
  "closingRefs": [
    {
      "link": "Artemisia Gentileschi’s Self-Portrait as the Allegory of Painting",
      "id": "BA-18"
    }
  ],
  "origin": {
    "points": [
      {
        "label": "Paris",
        "sub": "Where Delacroix painted it, 1830",
        "lat": 48.8566,
        "lon": 2.3522
      }
    ],
    "map": "public/maps/NR-19.svg",
    "text": "Delacroix painted the canvas in Paris in 1830, the city where the fighting took place. It hangs today in the Louvre."
  },
  "backward": {
    "scale": {
      "measurement": "260 × 325 cm (8 ft 6 in × 10 ft 8 in): a little wider than a ping-pong table is long, which is 9 ft (2.74 m).",
      "setting": "The painting hangs in the Louvre in Paris. In 2023 and 2024 the museum cleaned away eight layers of yellowed varnish, bringing back Delacroix’s bright colors."
    },
    "material": {
      "text": "Oil paint on canvas. Delacroix built the scene with color and free, open brushwork, and repeated the flag’s red, white and blue in the clothes of the man looking up at Liberty."
    },
    "detailCaption": "Detail: a worker with a sword and a man in a top hat.",
    "detail2Caption": "Detail: a fallen soldier in the rubble.",
    "synthesis": {
      "subhead": "Three days of revolution",
      "title": "Liberty Leading the People",
      "text": [
        "In July 1830 the people of Paris rose up against King Charles X. After three days of street fighting, remembered as the Three Glorious Days, the king gave up his throne and was replaced by Louis-Philippe, the so-called Citizen King.",
        "The woman at the center is not a real person but an allegory of Liberty. Even so, Delacroix gave her the sturdy look of a working woman of Paris. She wears a Phrygian cap, the kind given to freed slaves in ancient Rome, and looks back to make sure her followers are coming. Around her are a factory worker with a sword, a well-dressed man in a top hat with a hunting gun and a boy waving two pistols, showing that the revolution belonged to everyone.",
        "Delacroix was a leader of the painters who valued color and loose brushwork over careful outline drawing. In October 1830 he wrote to his brother that although he might not have fought for his country, at least he would paint for her. The painting was shown at the Salon of 1831, where critics argued over whether it was heroic or distasteful, and the French government bought it."
      ]
    }
  },
  "imageNote": "Delacroix’s Liberty Leading the People, with Liberty raising the French flag over a barricade.",
  "sourceNums": [
    384,
    385,
    404,
    405
  ]
};
window.DECKS[4].cards[18]=NR19;
var NR20={
  "id": "NR-20",
  "kind": "Oil painting",
  "title": "A Man Above the Clouds",
  "work": "Wanderer above the Sea of Fog",
  "object": "Wanderer above the Sea of Fog",
  "date": "circa 1817 C.E.",
  "location": "Hamburger Kunsthalle, Hamburg, Germany",
  "artist": "Caspar David Friedrich",
  "playable": true,
  "crumb": "Neoclassical/Romantic Period, circa 1750 C.E. – 1870 C.E.",
  "headline": "Look closely at the painting",
  "image": "public/images/artworks/NR20-Main.jpg",
  "alt": "A painting of a man in a dark green coat seen from behind, standing on a dark, jagged rock high above a sea of white fog. He leans on a walking stick and looks out over misty valleys where rocky peaks poke through. Far off, pale blue mountains and a tall, flat-topped rock rise under a cloudy sky.",
  "credit": {
    "word": "Image",
    "url": "https://commons.wikimedia.org/wiki/File:Ueber-die-sammlung-19-jahrhundert-caspar-david-friedrich-wanderer-ueber-dem-nebelmeer.jpg",
    "author": "Hamburger Kunsthalle",
    "license": "Public domain",
    "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
    "changes": "Resized."
  },
  "detail": {
    "image": "public/images/artworks/NR20-Detail1.jpg",
    "alt": "A very close view of the back of the man’s head: wind-blown reddish-blond hair and the top of his coat collar, with fine cracks running across the old paint.",
    "caption": "Detail: the back of the wanderer’s head, up close.",
    "credit": {
      "word": "Detail photo",
      "url": "https://commons.wikimedia.org/wiki/File:CDF_Der_Wanderer_ueber_dem_Nebelmeer_Hinterkopf_zoom_Kunsthalle_Hamburg_2015.jpg",
      "author": "Bildforyou7",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "changes": "Resized."
    }
  },
  "detail2": {
    "image": "public/images/artworks/NR20-Detail2.jpg",
    "alt": "A close view of the right side of the painting: a tall, flat-topped rock standing alone above a dark ridge, and below it a rocky hill with small trees rising out of thick white fog.",
    "caption": "Detail: the distant rock and the peaks in the fog.",
    "credit": {
      "word": "Detail image",
      "url": "https://commons.wikimedia.org/wiki/File:Ueber-die-sammlung-19-jahrhundert-caspar-david-friedrich-wanderer-ueber-dem-nebelmeer.jpg",
      "author": "Hamburger Kunsthalle",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "changes": "Cropped from the main image."
    }
  },
  "intro": "Caspar David Friedrich painted this lone hiker around 1817. It has become one of the best-known images of German Romanticism.",
  "context": [
    {
      "term": "Rückenfigur",
      "pron": "ROOK-en-fih-goor",
      "def": "A figure shown from behind, so that the viewer looks out at the scene along with them."
    },
    {
      "term": "Sublime",
      "pron": "",
      "def": "A feeling of awe, and even fear, caused by something vast or powerful, such as towering mountains or a stormy sea."
    },
    {
      "term": "Vantage point",
      "pron": "",
      "def": "The position, real or imagined, where an artist places the viewer in relation to a scene. Whether high or low, near or far, it controls how much we see and how we relate to what is shown."
    }
  ],
  "clues": [
    {
      "id": "wanderer",
      "label": "The wanderer",
      "def": "The man in a dark green coat, seen from behind, resting on a walking stick."
    },
    {
      "id": "crag",
      "label": "The rocky crag",
      "def": "The dark, jagged rocks he stands on at the bottom of the painting."
    },
    {
      "id": "fog",
      "label": "The sea of fog",
      "def": "The mist that fills the valleys below, with rocky peaks poking through."
    }
  ],
  "zones": {
    "wanderer": [
      {
        "x0": 40,
        "y0": 33,
        "x1": 60,
        "y1": 71
      }
    ],
    "crag": [
      {
        "x0": 15,
        "y0": 72,
        "x1": 90,
        "y1": 100
      }
    ],
    "fog": [
      {
        "x0": 0,
        "y0": 40,
        "x1": 38,
        "y1": 70
      },
      {
        "x0": 62,
        "y0": 30,
        "x1": 100,
        "y1": 70
      }
    ]
  },
  "closing": "Review Bruegel’s Hunters in the Snow. What do you think the artist’s intent was by placing the viewer behind the wanderer?",
  "closingRefs": [
    {
      "link": "Bruegel’s Hunters in the Snow",
      "id": "RE-09"
    }
  ],
  "origin": {
    "points": [
      {
        "label": "Dresden",
        "sub": "Where Friedrich lived and painted",
        "lat": 51.0504,
        "lon": 13.7373
      }
    ],
    "map": "public/maps/NR-20.svg",
    "text": "Friedrich painted the canvas in Dresden, near the sandstone mountains he sketched. It hangs today in the Hamburger Kunsthalle in Hamburg."
  },
  "backward": {
    "scale": {
      "measurement": "94.8 × 74.8 cm (37⅓ × 29½ in): a little shorter than an acoustic guitar, which is about 40 in (100 cm) long.",
      "setting": "The painting belongs to the Hamburger Kunsthalle in Hamburg, Germany, which acquired it in 1970."
    },
    "material": {
      "text": "Oil paint on canvas. Friedrich set the dark figure and rocks against a pale, misty background, so the man stands out sharply while the far mountains fade away."
    },
    "detailCaption": "Detail: the back of the wanderer’s head, up close.",
    "detail2Caption": "Detail: the distant rock and the peaks in the fog.",
    "synthesis": {
      "subhead": "Alone with nature",
      "title": "Wanderer above the Sea of Fog",
      "text": [
        "Caspar David Friedrich, a German painter, walked and sketched in the sandstone mountains along the Elbe River in Saxony. This painting is not one real view. Friedrich put it together in his studio from sketches of different places: the rocks under the wanderer’s feet come from a hill called the Kaiserkrone, the flat-topped rock far off on the right is the Zirkelstein, and the peak on the left may be the Rosenberg.",
        "We see the man only from behind, a kind of figure called a Rückenfigur that Friedrich used again and again. Because we cannot see his face, we stand with him and look out over the fog through his eyes.",
        "Romantic artists and writers called the awe people feel before vast, wild nature the sublime. Next to the endless sea of fog and the faraway peaks, the wanderer looks small and alone. The painting is now seen as one of the most important works of German Romanticism."
      ]
    }
  },
  "imageNote": "Friedrich’s Wanderer above the Sea of Fog, a lone figure seen from behind on a rocky peak.",
  "sourceNums": [
    386,
    387,
    388,
    389
  ]
};
window.DECKS[4].cards[19]=NR20;
var NR21={
  "id": "NR-21",
  "kind": "Oil painting",
  "title": "Storm over a Slave Ship",
  "work": "Slave Ship (Slavers Throwing Overboard the Dead and Dying, Typhoon Coming On)",
  "object": "Slave Ship",
  "date": "1840 C.E.",
  "location": "Museum of Fine Arts, Boston, Massachusetts, USA",
  "artist": "Joseph Mallord William Turner",
  "playable": true,
  "crumb": "Neoclassical/Romantic Period, circa 1750 C.E. – 1870 C.E.",
  "headline": "Look closely at the painting",
  "image": "public/images/artworks/NR21-Main.jpg",
  "alt": "A painting of a stormy sea under a blazing sky. A glowing yellow sun sits low over the water in the center, with red, orange, and pale clouds swirling around it. On the left, a dark sailing ship with bare, leaning masts plunges through white waves. In the foreground, iron chains, raised hands, and a chained leg sink into the brownish-gold water among fish, gulls, and strange sea creatures.",
  "credit": {
    "word": "Image",
    "url": "https://commons.wikimedia.org/wiki/File:Slave-ship.jpg",
    "author": "Museum of Fine Arts, Boston",
    "license": "Public domain",
    "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
    "changes": "Resized."
  },
  "detail": {
    "image": "public/images/artworks/NR21-Detail1.jpg",
    "alt": "A close view of the ship: two tall, bare masts lean in the wind as white waves crash against the hull, set against a sky of red, orange, and gold.",
    "caption": "Detail: the ship heading into the storm.",
    "credit": {
      "word": "Detail image",
      "url": "https://commons.wikimedia.org/wiki/File:Slave-ship.jpg",
      "author": "Museum of Fine Arts, Boston",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "changes": "Cropped from the main image."
    }
  },
  "detail2": {
    "image": "public/images/artworks/NR21-Detail2.jpg",
    "alt": "A close view of the lower right corner: a dark leg with an iron shackle sinks into the water, surrounded by open-mouthed fish, sea creatures, and white gulls.",
    "caption": "Detail: a chained leg among the fish and sea creatures.",
    "credit": {
      "word": "Detail image",
      "url": "https://commons.wikimedia.org/wiki/File:Slave-ship.jpg",
      "author": "Museum of Fine Arts, Boston",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "changes": "Cropped from the main image."
    }
  },
  "intro": "Joseph Mallord William Turner painted this stormy sea in 1840. Behind its blazing colors lies the story of a real crime from the days of the slave trade.",
  "context": [
    {
      "term": "Impasto",
      "pron": "im-PAH-stoh",
      "def": "Paint applied thickly enough to create a textured surface."
    },
    {
      "term": "Abolition",
      "pron": "",
      "def": "The movement to end slavery and the trade in enslaved people."
    },
    {
      "term": "Abstraction",
      "pron": "",
      "def": "An approach to art that moves away from showing things as they look in real life, letting color, shape, and brushwork carry the meaning."
    }
  ],
  "clues": [
    {
      "id": "ship",
      "label": "The slave ship",
      "def": "The dark sailing ship on the left, its bare masts leaning as it heads into the storm."
    },
    {
      "id": "sun",
      "label": "The blazing sun",
      "def": "The glowing yellow sun low over the water in the center, with fiery clouds swirling around it."
    },
    {
      "id": "chains",
      "label": "The shackled limbs",
      "def": "Chains, raised hands, and a chained leg sinking into the waves in the foreground, with fish and sea creatures crowding around them."
    }
  ],
  "zones": {
    "ship": [
      {
        "x0": 19,
        "y0": 37,
        "x1": 45,
        "y1": 62
      }
    ],
    "sun": [
      {
        "x0": 47,
        "y0": 38,
        "x1": 63,
        "y1": 66
      }
    ],
    "chains": [
      {
        "x0": 66,
        "y0": 76,
        "x1": 92,
        "y1": 100
      },
      {
        "x0": 34,
        "y0": 77,
        "x1": 50,
        "y1": 96
      }
    ]
  },
  "closing": "Review Géricault’s The Raft of the Medusa. Does the storm in Turner’s painting feel hot or cold to you?",
  "closingRefs": [
    {
      "link": "Géricault’s The Raft of the Medusa",
      "id": "NR-18"
    }
  ],
  "origin": {
    "points": [
      {
        "label": "London",
        "sub": "Where Turner showed it, 1840",
        "lat": 51.5074,
        "lon": -0.1278
      }
    ],
    "map": "public/maps/NR-21.svg",
    "text": "Turner showed the painting at the Royal Academy in London in 1840. It hangs today in the Museum of Fine Arts, Boston."
  },
  "backward": {
    "scale": {
      "measurement": "90.8 × 122.6 cm (35¾ × 48¼ in): about as wide as a 55-inch television, but taller.",
      "setting": "The painting belongs to the Museum of Fine Arts, Boston, which bought it in 1899."
    },
    "material": {
      "text": "Oil paint on canvas. Turner swept hot reds, oranges, and yellows across the canvas until sea and sky seem to melt into each other."
    },
    "detailCaption": "Detail: the ship heading into the storm.",
    "detail2Caption": "Detail: a chained leg among the fish and sea creatures.",
    "synthesis": {
      "subhead": "A crime at sea",
      "title": "Slave Ship",
      "text": [
        "Joseph Mallord William Turner, an English painter famous for his seas and storms, based this painting on a real crime. In 1781 the crew of the British slave ship Zong, sailing from West Africa to Jamaica, threw around 130 enslaved Africans into the sea. The owners then claimed insurance money for the people who had been drowned, as if they were lost cargo. No one was ever tried for the murders.",
        "Turner showed the painting at the Royal Academy in London in 1840. In the exhibition catalogue he printed lines from his own poem, which tell the crew to “throw overboard / The dead and dying – ne’er heed their chains.” That June, a great convention met in London to call for an end to slavery everywhere. Britain had already outlawed its own slave trade in 1807 and freed enslaved people across its empire in 1833.",
        "Most of the canvas is a blaze of sun, cloud, and churning water, with the ship pushed off to the left as the typhoon closes in. Only by looking closely at the lower right do we find a leg still in chains, sinking among fish and strange sea creatures. Turner lets hot color and light, more than clear outlines, carry the scene, a step toward abstraction.",
        "Critics in 1840 mocked the painting’s fierce colors, and it did not sell. The young critic John Ruskin received it from his father as a New Year’s present in 1844 and called it Turner’s noblest work. He later found its grim subject hard to live with and sold it to an American buyer in 1872."
      ]
    }
  },
  "imageNote": "Turner’s Slave Ship, a ship heading into a storm under a blazing sun, with chained figures sinking in the waves.",
  "sourceNums": [
    390,
    391,
    392,
    393,
    394
  ]
};
window.DECKS[4].cards[20]=NR21;
var NR22={
  "id": "NR-22",
  "kind": "Oil painting",
  "title": "Noon by the Millpond",
  "work": "The Hay Wain",
  "object": "The Hay Wain",
  "date": "1821 C.E.",
  "location": "The National Gallery, London, England",
  "artist": "John Constable",
  "playable": true,
  "crumb": "Neoclassical/Romantic Period, circa 1750 C.E. – 1870 C.E.",
  "headline": "Look closely at the painting",
  "image": "public/images/artworks/NR22-Main.jpg",
  "alt": "A painting of a sunny summer landscape under a sky full of white and gray clouds. On the left, a red-roofed cottage stands among tall, dark trees beside a millpond. In the shallow water, a team of horses pulls an empty wooden hay wagon toward a bright green meadow on the right. A small black-and-white dog stands on the near bank, watching.",
  "credit": {
    "word": "Image",
    "url": "https://commons.wikimedia.org/wiki/File:John_Constable_The_Hay_Wain.jpg",
    "author": "John Constable",
    "license": "Public domain",
    "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
    "changes": "Resized."
  },
  "detail": {
    "image": "public/images/artworks/NR22-Detail1.jpg",
    "alt": "A close view of the cottage: whitewashed walls, red tiled roofs and brick chimneys, with dark trees crowding behind it and the millstream running past below.",
    "caption": "Detail: Willy Lott’s house beside the millstream.",
    "credit": {
      "word": "Detail photo",
      "url": "https://commons.wikimedia.org/wiki/File:John_constable,_il_carro_di_fieno,_1821,_02.jpg",
      "author": "Sailko",
      "license": "CC BY 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/3.0/",
      "changes": "Resized."
    }
  },
  "detail2": {
    "image": "public/images/artworks/NR22-Detail2.jpg",
    "alt": "A close view of the hay wain in the river: horses with red harness splash through the water, pulling an empty wooden wagon with large spoked wheels and two men aboard, while flecks of white paint make the water glint.",
    "caption": "Detail: the hay wain crossing the shallow water.",
    "credit": {
      "word": "Detail photo",
      "url": "https://commons.wikimedia.org/wiki/File:John_constable,_il_carro_di_fieno,_1821,_04.jpg",
      "author": "Sailko",
      "license": "CC BY 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/3.0/",
      "changes": "Resized."
    }
  },
  "intro": "John Constable painted this quiet river scene in 1821. It shows the Suffolk countryside where he grew up, and it has become one of the most popular paintings in England.",
  "context": [
    {
      "term": "Naturalism",
      "pron": "",
      "def": "The representation of subjects with close attention to their appearance in the natural world."
    },
    {
      "term": "Plein air",
      "pron": "plen AIR",
      "def": "Painting outdoors, directly in front of the subject, rather than in a studio. The words are French for “open air.”"
    },
    {
      "term": "Constable’s snow",
      "pron": "",
      "def": "The tiny flecks of white paint Constable dabbed onto his landscapes to show sunlight sparkling on leaves and water."
    }
  ],
  "clues": [
    {
      "id": "wain",
      "label": "The hay wain",
      "def": "The empty wooden wagon in the middle of the river, pulled by horses through the shallow water."
    },
    {
      "id": "house",
      "label": "Willy Lott’s house",
      "def": "The red-roofed cottage on the left, half hidden by trees, where a tenant farmer named Willy Lott lived."
    },
    {
      "id": "sky",
      "label": "The cloudy sky",
      "def": "The big sky of puffy white and gray clouds drifting over the trees and the sunlit meadow."
    }
  ],
  "zones": {
    "wain": [
      {
        "x0": 48,
        "y0": 70,
        "x1": 76,
        "y1": 90
      }
    ],
    "house": [
      {
        "x0": 0,
        "y0": 28,
        "x1": 21,
        "y1": 70
      }
    ],
    "sky": [
      {
        "x0": 50,
        "y0": 0,
        "x1": 100,
        "y1": 48
      },
      {
        "x0": 0,
        "y0": 0,
        "x1": 50,
        "y1": 17
      }
    ]
  },
  "closing": "Review Ruisdael’s The Windmill at Wijk bij Duurstede. Does Constable’s sky feel as important to you as the hay wain the painting is named after?",
  "closingRefs": [
    {
      "link": "Ruisdael’s The Windmill at Wijk bij Duurstede",
      "id": "BA-05"
    }
  ],
  "origin": {
    "points": [
      {
        "label": "London",
        "sub": "His studio, 1820–1821",
        "lat": 51.5074,
        "lon": -0.1278,
        "side": "left"
      },
      {
        "label": "Flatford",
        "sub": "The scene he painted",
        "lat": 51.9561,
        "lon": 1.0201,
        "side": "right"
      }
    ],
    "map": "public/maps/NR-22.svg",
    "text": "Constable painted the picture in his London studio, working from sketches of Flatford in Suffolk, about a mile from where he was born. It hangs today in the National Gallery, London."
  },
  "backward": {
    "scale": {
      "measurement": "130.2 × 185.4 cm (51¼ × 73 in): about as wide as a twin bed is long.",
      "setting": "The painting belongs to the National Gallery in London, which received it as a gift from the collector Henry Vaughan in 1886."
    },
    "material": {
      "text": "Oil paint on canvas. Constable mixed many shades of green for the trees and meadows, then dabbed on flecks of white and yellow to make the sunlight sparkle."
    },
    "detailCaption": "Detail: Willy Lott’s house beside the millstream.",
    "detail2Caption": "Detail: the hay wain crossing the shallow water.",
    "synthesis": {
      "subhead": "The countryside of his boyhood",
      "title": "The Hay Wain",
      "text": [
        "John Constable painted the countryside where he grew up, along the River Stour in Suffolk, in eastern England. This is the millpond at Flatford, beside a watermill the Constable family ran for nearly a hundred years, about a mile from the village where he was born. The red-roofed house on the left belonged to a tenant farmer, Willy Lott. The empty hay wain is splashing across the shallow water toward the meadow beyond, where haymakers are at work.",
        "Although it looks as if it were painted on the spot, Constable made the picture in his London studio over about five months. He worked from open-air sketches made over several years, and he even painted a full-size practice version first. He also learned from older painters, especially the Dutch artist Jacob van Ruisdael, whose landscapes he copied many times. He showed it at the Royal Academy in 1821 under the title Landscape: Noon. Reviewers praised it, but it did not sell.",
        "In 1824 an art dealer took the painting to the Salon in Paris, where it caused a stir, and the French king, Charles X, awarded Constable a gold medal. Eugène Delacroix recalled that Théodore Géricault, the painter of The Raft of the Medusa, had come home from England deeply impressed by it.",
        "Constable lived through the Industrial Revolution, when factories and fast-growing towns were changing Britain, yet none of that appears here. Instead he shows the calm countryside of his childhood under sun and shifting clouds. To make leaves and water sparkle, he dabbed on tiny flecks of white paint, which critics nicknamed “Constable’s snow.”"
      ]
    }
  },
  "imageNote": "Constable’s The Hay Wain, a hay wagon crossing a millpond beside a cottage under a cloudy summer sky.",
  "sourceNums": [
    395,
    396,
    397,
    398,
    399,
    400,
    401
  ]
};
window.DECKS[4].cards[21]=NR22;

// NR-23 and NR-24, wired in 2026-12-02
var NR23={
  "id": "NR-23",
  "kind": "Oil painting",
  "title": "Hard Work by the Roadside",
  "work": "The Stone Breakers",
  "object": "The Stone Breakers",
  "date": "1849 C.E.",
  "location": "Destroyed in 1945 (formerly in Dresden, Germany)",
  "artist": "Gustave Courbet",
  "playable": true,
  "crumb": "Neoclassical/Romantic Period, circa 1750 C.E. – 1870 C.E.",
  "headline": "Look closely at the painting",
  "image": "public/images/artworks/NR23-Main.jpg",
  "alt": "A painting of two poor workers breaking stones beside a country road. On the left, a boy in a torn shirt and patched trousers carries a heavy basket of stones, his back turned to us. On the right, an old man in a straw hat kneels on a pad of straw and raises a hammer over a heap of broken stones. A dark hillside fills almost the whole background, leaving only a small patch of blue sky at the upper right. A cooking pot sits on the ground at the far right.",
  "credit": {
    "word": "Image",
    "url": "https://commons.wikimedia.org/wiki/File:Gustave_Courbet_-_The_Stonebreakers_-_WGA05457.jpg",
    "author": "Gustave Courbet",
    "license": "Public domain",
    "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
    "changes": "Downloaded at original size."
  },
  "detail": {
    "image": "public/images/artworks/NR23-Detail1.jpg",
    "alt": "A close view of the old man. A wide straw hat hides his face as he kneels on straw and lifts his hammer over a heap of broken stones. His patched trousers, worn wooden clogs and a metal cooking pot beside him show how poor he is.",
    "caption": "Detail: the old man raising his hammer, with the workers’ cooking pot beside him.",
    "credit": {
      "word": "Detail image",
      "url": "https://commons.wikimedia.org/wiki/File:Gustave_Courbet_-_The_Stonebreakers_-_WGA05457.jpg",
      "author": "Gustave Courbet",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "changes": "Cropped from the main image."
    }
  },
  "intro": "Gustave Courbet painted these two road workers in 1849. When the picture went on show in Paris, it shocked many viewers and helped launch a new movement called Realism.",
  "context": [
    {
      "term": "Realism",
      "pron": "",
      "def": "An art movement of the mid-1800s that showed ordinary, everyday life truthfully, without making it look noble or heroic."
    },
    {
      "term": "History painting",
      "pron": "",
      "def": "A painting that tells a story from history, the Bible, myth or literature, often on a large scale."
    },
    {
      "term": "Hierarchy of genres",
      "pron": "",
      "def": "The ranking of the types of painting set by the French Royal Academy in the 1600s, with history painting at the top and still life at the bottom."
    }
  ],
  "clues": [
    {
      "id": "boy",
      "label": "The boy with the basket",
      "def": "The young worker on the left carries a heavy basket of broken stones. His shirt is torn, and his trousers are held up by a single strap."
    },
    {
      "id": "oldman",
      "label": "The old man with the hammer",
      "def": "The older worker kneels on a pad of straw and raises his hammer over the stones. His straw hat shades his face."
    },
    {
      "id": "hill",
      "label": "The dark hillside",
      "def": "A shadowy hill fills the background and blocks out almost all of the sky, leaving only a small patch of blue in the upper right corner."
    }
  ],
  "zones": {
    "boy": [
      {
        "x0": 16,
        "y0": 6,
        "x1": 41.5,
        "y1": 94
      }
    ],
    "oldman": [
      {
        "x0": 54,
        "y0": 19,
        "x1": 93,
        "y1": 97
      },
      {
        "x0": 41.5,
        "y0": 70,
        "x1": 54,
        "y1": 88
      }
    ],
    "hill": [
      {
        "x0": 0,
        "y0": 0,
        "x1": 100,
        "y1": 6
      },
      {
        "x0": 41.5,
        "y0": 6,
        "x1": 100,
        "y1": 19
      },
      {
        "x0": 0,
        "y0": 6,
        "x1": 16,
        "y1": 32
      }
    ]
  },
  "closing": "Courbet painted two road workers nearly life-size, on the kind of large canvas usually saved for heroes. What do you think he wanted visitors to feel about these two men?",
  "closingRefs": [],
  "origin": {
    "points": [
      {
        "label": "Ornans",
        "sub": "Where he painted it, 1849",
        "lat": 47.1056,
        "lon": 6.1447,
        "side": "right"
      },
      {
        "label": "Dresden",
        "sub": "Lost in the war, 1945",
        "lat": 51.0504,
        "lon": 13.7373,
        "side": "right"
      }
    ],
    "map": "public/maps/NR-23.svg",
    "text": "Courbet painted the picture in Ornans, his hometown in eastern France, near the road where he had seen the two workers. It was destroyed near Dresden, Germany, in 1945, during the Second World War."
  },
  "backward": {
    "scale": {
      "measurement": "165 × 257 cm (65 × 101 in): nearly as long as a ping-pong table.",
      "setting": "Until 1945 the painting belonged to the picture gallery in Dresden, Germany. Because it was destroyed, we know it today only from photographs."
    },
    "material": {
      "text": "Oil paint on canvas. Courbet kept to earthy browns, grays and dull greens, and his brushwork is rough, like the stones themselves."
    },
    "detailCaption": "Detail: the old man raising his hammer, with the workers’ cooking pot beside him.",
    "synthesis": {
      "subhead": "Two workers by the road",
      "title": "The Stone Breakers",
      "text": [
        "In November 1849, Gustave Courbet was on his way to paint a landscape near his hometown of Ornans, in eastern France, when he stopped to watch two men breaking stones on the road. He told a friend that he had rarely seen misery so complete, and that the idea for a painting came to him on the spot.",
        "Courbet described an old man of seventy, kneeling with his hammer raised and his face shaded by a straw hat, and a boy of about fifteen carrying a basket of broken stones, his shirt torn and his shoes full of holes. One seems too old for such back-breaking work, and the other seems too young. Neither turns to show us his face. Behind them a dark hill fills the canvas, leaving only a small patch of blue sky in the upper right corner, so the two workers seem trapped.",
        "Since the 1600s, the French Royal Academy had ranked the types of painting in a hierarchy of genres. At the top was history painting, which showed heroes from history, the Bible or myth on large canvases. Scenes of everyday life ranked much lower and were usually small. Courbet ignored the rule. He painted two poor road workers nearly life-size, on a canvas big enough for a history painting.",
        "When the painting was shown at the Paris Salon of 1850–51, many critics complained that Courbet’s figures were ugly. Courbet believed an artist should paint only real things that he could see. He became the leader of Realism, which showed ordinary life truthfully, without the perfect heroes of Neoclassical art or the dramatic storms and battles of Romantic art. The Stone Breakers later belonged to a museum in Dresden, Germany. It was destroyed in February 1945, near the end of the Second World War, when a truck carrying it and other paintings was bombed."
      ]
    }
  },
  "imageNote": "Courbet’s The Stone Breakers, an old man and a boy in ragged clothes breaking stones beside a road under a dark hillside.",
  "sourceNums": [
    412,
    413,
    414,
    415,
    416,
    417,
    418,
    419,
    420
  ]
};
window.DECKS[4].cards[22]=NR23;
var NR24={
  "id": "NR-24",
  "kind": "Interior decoration",
  "title": "A Dining Room Made by Hand",
  "work": "The Green Dining Room (now the Morris Room)",
  "object": "The Green Dining Room (now the Morris Room)",
  "date": "1866–1867 C.E.",
  "location": "Victoria and Albert Museum, London, England",
  "artist": "Morris, Marshall, Faulkner & Co. (William Morris, Philip Webb and Edward Burne-Jones)",
  "playable": true,
  "crumb": "Neoclassical/Romantic Period, circa 1750 C.E. – 1870 C.E.",
  "headline": "Look closely at the room",
  "image": "public/images/artworks/NR24-Main.jpg",
  "alt": "A view up into a richly decorated room. The pale ceiling is covered with orange and gold flower patterns and sunburst circles. Just below it, a band of red, blue and gold runs around the walls, with small animals racing along it. The green walls are covered with raised branches of olive leaves dotted with small red flowers. A tall window in the middle is filled with round panes of glass and two stained-glass figures of women in white, and another tall window glows on the right. Along the lower wall, a row of gold panels is painted with dark leaves and fruit. Two modern chandeliers hang from the ceiling.",
  "credit": {
    "word": "Photo",
    "url": "https://commons.wikimedia.org/wiki/File:Victoria_and_Albert_Museum_the_Morris_Room.jpg",
    "author": "Pierre Tribhou",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "changes": "Resized."
  },
  "detail": {
    "image": "public/images/artworks/NR24-Detail1.jpg",
    "alt": "A close view of the lower wall. Green wooden panelling frames gold panels painted with dark leaves, pomegranates and cherries, and one panel shows a woman in a long red dress. Above the panelling, the plaster wall is raised in a pattern of olive branches with small red flowers.",
    "caption": "Detail: painted panels of fruit, leaves and a woman, below the olive-branch plaster.",
    "credit": {
      "word": "Detail photo",
      "url": "https://commons.wikimedia.org/wiki/File:Victoria_and_Albert_Museum_the_Morris_Room_02.jpg",
      "author": "Pierre Tribhou",
      "license": "CC0 1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "changes": "Resized."
    }
  },
  "intro": "In 1866 a young design firm led by William Morris began decorating this dining room for a museum in London. Its patterns were drawn, carved and painted by hand, and the firm’s work helped launch the Arts and Crafts movement.",
  "context": [
    {
      "term": "Arts and Crafts",
      "pron": "",
      "def": "A design movement begun by William Morris in 1861 that valued beautiful, handmade objects over cheap, machine-made goods."
    },
    {
      "term": "Frieze",
      "pron": "",
      "def": "A horizontal band of carved or painted decoration, usually running along the top of a wall."
    },
    {
      "term": "Dado",
      "pron": "DAY-doh",
      "def": "The lower part of a wall, often covered with wooden panels and finished differently from the wall above."
    }
  ],
  "clues": [
    {
      "id": "frieze",
      "label": "The hounds and hares",
      "def": "A band of red, blue and gold runs around the top of the walls. Along it, hounds chase hares in a race that never ends."
    },
    {
      "id": "olive",
      "label": "The olive branches",
      "def": "Raised plaster branches of olive leaves, dotted with small red flowers, climb across the green walls."
    },
    {
      "id": "glass",
      "label": "The stained-glass window",
      "def": "Above rows of round glass panes, two women in white robes gather flowers."
    }
  ],
  "zones": {
    "frieze": [
      {
        "x0": 0,
        "y0": 41,
        "x1": 28,
        "y1": 58
      },
      {
        "x0": 28,
        "y0": 43,
        "x1": 59.5,
        "y1": 51.5
      },
      {
        "x0": 59.5,
        "y0": 25,
        "x1": 79,
        "y1": 41
      }
    ],
    "olive": [
      {
        "x0": 42,
        "y0": 55,
        "x1": 59.5,
        "y1": 87
      },
      {
        "x0": 59.5,
        "y0": 42,
        "x1": 81,
        "y1": 83
      },
      {
        "x0": 0,
        "y0": 59,
        "x1": 27,
        "y1": 86
      }
    ],
    "glass": [
      {
        "x0": 28.5,
        "y0": 52,
        "x1": 41.5,
        "y1": 99
      },
      {
        "x0": 86,
        "y0": 0,
        "x1": 100,
        "y1": 96
      }
    ]
  },
  "closing": "Review the Sainte-Chapelle. Morris and his friends covered almost every surface of this dining room with pattern and color. Does all that pattern make the room feel calm or busy to you?",
  "closingRefs": [
    {
      "link": "the Sainte-Chapelle",
      "id": "LM-09"
    }
  ],
  "origin": {
    "points": [
      {
        "label": "London",
        "sub": "The room, 1866–67",
        "lat": 51.4966,
        "lon": -0.1722,
        "side": "right"
      }
    ],
    "map": "public/maps/NR-24.svg",
    "text": "Morris, Marshall, Faulkner & Co. decorated the room in 1866–67 for the South Kensington Museum in London. The museum is now the Victoria and Albert Museum, and the room is still there."
  },
  "backward": {
    "scale": {
      "measurement": "A single room on the museum’s ground floor, decorated on every surface from the dado up to the ceiling.",
      "setting": "It was one of three refreshment rooms the museum added in the 1860s. The other two were decorated by James Gamble and Edward Poynter."
    },
    "material": {
      "text": "Painted plaster with touches of gold on the ceiling and frieze, raised plaster on the walls, painted wooden panelling, and stained glass set among round panes of “bullseye” glass. The panelling, now forest green, was first meant to be blue."
    },
    "detailCaption": "Detail: painted panels of fruit, leaves and a woman, below the olive-branch plaster.",
    "synthesis": {
      "subhead": "A museum restaurant made by hand",
      "title": "The Green Dining Room",
      "text": [
        "The South Kensington Museum in London, today the Victoria and Albert Museum, was the first museum in the world to have a restaurant. In 1865 its director, Henry Cole, asked a young and little-known firm, Morris, Marshall, Faulkner & Co., to decorate one of three new dining rooms. William Morris was only 31.",
        "Morris shared the work with two friends, the architect Philip Webb and the painter Edward Burne-Jones. Webb designed the ceiling and much of the walls, including a plaster frieze of hounds chasing hares, inspired by the same scene carved on the stone font, or baptism basin, in Newcastle Cathedral. Raised plaster olive branches wind across the green walls. Around the dado, painted panels of fruit and leaves sit beside Burne-Jones’s figures for the signs of the zodiac and the months, and his stained-glass windows show girls gathering flowers.",
        "Morris lived in an age of steam-powered factories, but he refused to use mass production. As a teenager in 1851, he even refused to go inside the Great Exhibition, a famous show of machine-age goods, saying it was a matter of taste. Like the craftsmen of the Middle Ages, his firm made everything by hand. Even the ceiling patterns were pricked straight into the wet plaster.",
        "The room was a success, and artists such as James McNeill Whistler met there for meals. Morris’s firm, founded in 1861, is seen as the start of the Arts and Crafts movement, and this room was one of its first big public commissions. Today it is called the Morris Room."
      ]
    }
  },
  "imageNote": "The Green Dining Room at the Victoria and Albert Museum, with olive-branch walls, a painted ceiling and stained-glass windows.",
  "sourceNums": [
    421,
    422,
    423,
    424,
    425,
    426,
    427,
    428,
    429
  ]
};
window.DECKS[4].cards[23]=NR24;

// NR-25, wired in 2026-12-03
var NR25={
  "id": "NR-25",
  "kind": "Oil painting",
  "title": "Storm Over the River Bend",
  "work": "View from Mount Holyoke, Northampton, Massachusetts, after a Thunderstorm (The Oxbow)",
  "object": "View from Mount Holyoke, Northampton, Massachusetts, after a Thunderstorm (The Oxbow)",
  "date": "1836 C.E.",
  "location": "The Metropolitan Museum of Art, New York, United States",
  "artist": "Thomas Cole",
  "playable": true,
  "crumb": "Neoclassical/Romantic Period, circa 1750 C.E. – 1870 C.E.",
  "headline": "Look closely at the painting",
  "image": "public/images/artworks/NR25-Main.jpg",
  "alt": "A wide landscape seen from a high, rocky hilltop. On the left, dark gray storm clouds and slanting streaks of rain fill the sky above a thick green forest, and a twisted, broken tree leans out over the edge. On the right, the sky clears to white clouds and pale blue, and sunlight falls on a broad valley of yellow and green farm fields. A wide river curves through the valley in a long loop, almost circling a piece of farmland. Far hills fade into blue haze. On the rocks at the bottom center, a tiny figure sits beside an easel and a white umbrella.",
  "credit": {
    "word": "Image",
    "url": "https://commons.wikimedia.org/wiki/File:Cole_Thomas_The_Oxbow_(The_Connecticut_River_near_Northampton_1836).jpg",
    "author": "The Metropolitan Museum of Art",
    "license": "Public domain",
    "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
    "changes": "Resized."
  },
  "detail": {
    "image": "public/images/artworks/NR25-Detail1.jpg",
    "alt": "A close view of the upper left of the painting: a tall tree with a twisted trunk, split and broken branches and a few clumps of leaves stands against a dark gray sky streaked with rain. A small flock of birds flies through the rain above the treetops of the forest below.",
    "caption": "Detail: the storm-broken tree against the slanting rain.",
    "credit": {
      "word": "Detail photo",
      "url": "https://commons.wikimedia.org/wiki/File:View_from_Mount_Holyoke,_Northampton,_Massachusetts,_after_a_Thunderstorm%E2%80%94The_Oxbow_MET_DP-12550-011.jpg",
      "author": "The Metropolitan Museum of Art",
      "license": "CC0 1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "changes": "Resized; picture frame edge cropped."
    }
  },
  "detail2": {
    "image": "public/images/artworks/NR25-Detail2.jpg",
    "alt": "A close view of the lower center of the painting: on a rocky ledge above the river, a tiny painter in a hat sits at a folding easel, turned to look back toward the viewer. Beside him, a white umbrella is propped up on a pole. Below, the river curves around a loop of farm fields dotted with trees, and a small sailboat floats on the water.",
    "caption": "Detail: the painter at his easel on the rocks, above the river bend.",
    "credit": {
      "word": "Detail photo",
      "url": "https://commons.wikimedia.org/wiki/File:View_from_Mount_Holyoke,_Northampton,_Massachusetts,_after_a_Thunderstorm%E2%80%94The_Oxbow_MET_DP-12550-005.jpg",
      "author": "The Metropolitan Museum of Art",
      "license": "CC0 1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "changes": "Resized; picture frame edge cropped."
    }
  },
  "intro": "Thomas Cole was born in England in 1801 and became one of America’s leading landscape painters. In 1836 he took a break from a long series of paintings for his supporter Luman Reed to paint this view for the spring exhibition of the National Academy of Design in New York. It shows the Connecticut River from Mount Holyoke, near Northampton, Massachusetts.",
  "context": [
    {
      "term": "Hudson River School",
      "pron": "",
      "def": "A group of American landscape painters, working from about 1825 to the 1870s, who painted the wild mountains, rivers and forests of the Hudson River valley and other parts of America."
    },
    {
      "term": "Panorama",
      "pron": "",
      "def": "A wide, sweeping view of a large area, usually seen from a high place, that lets the eye travel across many miles of land at once."
    },
    {
      "term": "Picturesque",
      "pron": "",
      "def": "A kind of landscape between the frightening and the simply pretty: varied, uneven scenery that is pleasing to look at, as if it were made to be painted."
    }
  ],
  "clues": [
    {
      "id": "storm",
      "label": "The passing storm",
      "def": "Dark clouds and slanting rain sweep away across the sky on the left side of the painting."
    },
    {
      "id": "tree",
      "label": "The blasted tree",
      "def": "A storm-broken tree clings to the rocky hilltop, its trunk twisted and its branches snapped."
    },
    {
      "id": "fields",
      "label": "The cultivated valley",
      "def": "Farm fields in neat patches spread out in the sunlight around a wide bend in the river."
    }
  ],
  "zones": {
    "storm": [
      { "x0": 24, "y0": 0, "x1": 62, "y1": 52 },
      { "x0": 0, "y0": 0, "x1": 24, "y1": 10 }
    ],
    "tree": [
      { "x0": 0, "y0": 10, "x1": 26, "y1": 98 },
      { "x0": 26, "y0": 68, "x1": 37, "y1": 92 }
    ],
    "fields": [
      { "x0": 45, "y0": 55, "x1": 100, "y1": 92 },
      { "x0": 62, "y0": 52, "x1": 100, "y1": 60 }
    ]
  },
  "closing": "Review Friedrich’s Wanderer above the Sea of Fog. Does Cole’s sharp split between storm and sunshine look to you like a choice the painter made, rather than the way the weather really looked that day?",
  "closingRefs": [
    {
      "link": "Wanderer above the Sea of Fog",
      "id": "NR-20"
    }
  ],
  "origin": {
    "points": [
      { "label": "Mount Holyoke", "sub": "The view", "lat": 42.2995, "lon": -72.5873, "side": "right" },
      { "label": "New York", "sub": "First shown, 1836", "lat": 40.7128, "lon": -74.006, "side": "left" }
    ],
    "map": "public/maps/NR-25.svg",
    "text": "Cole painted the view from Mount Holyoke, above the Connecticut River in Massachusetts, and first showed the painting in New York in 1836. It is now in the Metropolitan Museum of Art in New York."
  },
  "backward": {
    "scale": {
      "measurement": "130.8 × 193 cm (51½ × 76 in): wider than a tall adult is tall.",
      "setting": "The painting has belonged to the Metropolitan Museum of Art in New York since 1908, a gift of Mrs. Russell Sage."
    },
    "material": {
      "text": "Oil paint on canvas. Cole painted the storm side in dark grays and deep greens, and the sunlit valley in warm yellows and soft blues."
    },
    "detailCaption": "Detail: the storm-broken tree against the slanting rain.",
    "detail2Caption": "Detail: the painter at his easel on the rocks, above the river bend.",
    "synthesis": {
      "subhead": "Wild land and farmland",
      "title": "The Oxbow",
      "text": [
        "Thomas Cole came to the United States from England as a young man and taught himself to paint landscapes. By the 1830s he was famous for his pictures of America’s mountains and forests. The painters who followed his lead came to be called the Hudson River School, after the valley where many of them worked, and Cole is remembered as its founder.",
        "Early in 1836, Cole was tired from working on The Course of Empire, a five-painting series for the New York merchant Luman Reed. Reed suggested he paint something for that spring’s exhibition at the National Academy of Design. Cole chose a real view, writing that views sold more easily and took less time than imagined scenes. He picked the famous panorama from Mount Holyoke, where the Connecticut River bends in a long loop known as the Oxbow.",
        "Cole split the view in two. On the left, the storm and the broken tree show the wilderness as wild and dangerous. On the right, sunlit farms make the valley calm and picturesque. That same January, Cole had published an “Essay on American Scenery,” praising America’s wild places and worrying that they were being cut down. Some art historians even see Hebrew letters cut into the forest on the far hill, spelling “Noah,” or “Shaddai” (the Almighty) when read upside down.",
        "Cole also painted himself into the scene. Near the bottom of the picture, a tiny artist sits at his easel on the rocks and turns to look back at us. The painting was a success at the exhibition, and since 1908 it has hung in the Metropolitan Museum of Art in New York."
      ]
    }
  },
  "imageNote": "Thomas Cole’s view of the Connecticut River from Mount Holyoke, with a storm on the left and sunlit farmland on the right.",
  "sourceNums": [430, 431, 432, 433, 434, 435]
};
window.DECKS[4].cards[24]=NR25;

// NR-26, wired in 2026-12-03
var NR26={
  "id": "NR-26",
  "kind": "Oil painting",
  "title": "A Look That Stares Back",
  "work": "Olympia (detail of the head)",
  "object": "Olympia",
  "date": "1863 C.E.",
  "location": "Musée d’Orsay, Paris, France",
  "artist": "Édouard Manet",
  "playable": true,
  "crumb": "Neoclassical/Romantic Period, circa 1750 C.E. – 1870 C.E.",
  "headline": "Look closely at the face",
  "image": "public/images/artworks/NR26-Main.jpg",
  "alt": "A close view of a young woman’s head and neck, set against a dark brown background. She rests against a white pillow on the left. Her reddish-brown hair is pulled back, with a large pink flower tucked behind one ear and pearl earrings in her ears. Her pale face is lit evenly, with almost no shadow, and thin dark lines mark the edges of her face, nose and lips. She looks straight out at the viewer with a calm, steady expression. A thin black ribbon is tied around her neck.",
  "credit": {
    "word": "Image",
    "url": "https://commons.wikimedia.org/wiki/File:Edouard_Manet_-_Olympia_-_Google_Art_Project.jpg",
    "author": "Musée d’Orsay (Google Art Project)",
    "license": "Public domain",
    "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
    "changes": "Cropped to the head."
  },
  "detail": {
    "image": "public/images/artworks/NR26-Detail1.jpg",
    "alt": "A close view of a Black woman in a loose pink dress with a white ruffled collar, a patterned scarf wrapped around her hair and a red earring. She turns to her right, holding open a large bouquet of red, blue and white flowers wrapped in white paper, against a dark green curtain.",
    "caption": "Detail: the maid, painted from a model named Laure, brings a bouquet of flowers.",
    "credit": {
      "word": "Detail image",
      "url": "https://commons.wikimedia.org/wiki/File:Edouard_Manet_-_Olympia_-_Google_Art_ProjectFXD_(cropped).jpg",
      "author": "Musée d’Orsay (Google Art Project)",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "changes": "Cropped."
    }
  },
  "intro": "Édouard Manet painted Olympia in Paris in 1863, but he did not show it until the Salon of 1865, the city’s great yearly art exhibition. His model was Victorine Meurent, who had also posed for his painting Luncheon on the Grass. When Olympia went on view, it caused a scandal.",
  "context": [
    {
      "term": "Modeling",
      "pron": "",
      "def": "The use of light and shadow to make a painted figure or object look rounded and three-dimensional."
    },
    {
      "term": "Contour line",
      "pron": "",
      "def": "A line that traces the outer edge of a shape and separates it from what is around it."
    },
    {
      "term": "Direct address",
      "pron": "",
      "def": "When a figure in a painting looks straight out at the viewer, as if aware of being watched."
    }
  ],
  "clues": [
    {
      "id": "gaze",
      "label": "The direct gaze",
      "def": "Her eyes look straight out of the painting and meet the viewer’s eyes."
    },
    {
      "id": "light",
      "label": "The flat light",
      "def": "Bright, even light falls across her forehead and cheeks, with almost no shadow."
    },
    {
      "id": "lines",
      "label": "The dark outlines",
      "def": "Thin dark lines mark the edge of her face and chin, and a black ribbon circles her neck."
    }
  ],
  "zones": {
    "gaze": [
      { "x0": 22, "y0": 40, "x1": 56, "y1": 58 }
    ],
    "light": [
      { "x0": 22, "y0": 22, "x1": 58, "y1": 40 },
      { "x0": 27, "y0": 58, "x1": 54, "y1": 74 }
    ],
    "lines": [
      { "x0": 18, "y0": 74, "x1": 62, "y1": 100 },
      { "x0": 14, "y0": 40, "x1": 22, "y1": 74 },
      { "x0": 56, "y0": 40, "x1": 62, "y1": 74 }
    ]
  },
  "closing": "Review Frans Hals’s The Laughing Cavalier. Does Manet’s flat, almost shadowless light make Olympia’s face seem to push forward, out of the painting, toward you?",
  "closingRefs": [
    {
      "link": "The Laughing Cavalier",
      "id": "BA-02"
    }
  ],
  "origin": {
    "points": [
      { "label": "Paris", "sub": "Painted 1863; shown 1865", "lat": 48.8566, "lon": 2.3522, "side": "right" }
    ],
    "map": "public/maps/NR-26.svg",
    "text": "Manet painted Olympia in his studio in Paris in 1863 and first showed it at the Paris Salon of 1865. It is now in the Musée d’Orsay, also in Paris."
  },
  "backward": {
    "scale": {
      "measurement": "130.5 × 191 cm (51⅜ × 75¼ in) for the whole painting: about as wide as a sofa.",
      "setting": "The painting entered France’s national collection in 1890 and has hung in the Musée d’Orsay in Paris since 1986."
    },
    "material": {
      "text": "Oil paint on canvas. Manet laid on the pale skin in broad, flat areas, with very little gray shading between the light parts and the dark."
    },
    "detailCaption": "Detail: the maid, painted from a model named Laure, brings a bouquet of flowers.",
    "synthesis": {
      "subhead": "A modern woman, not a goddess",
      "title": "Olympia",
      "text": [
        "This card shows only Olympia’s head. The full painting, about six feet wide, shows a young woman reclining on a bed without clothes. It belongs to a long tradition of the reclining nude that goes back to ancient Greek and Roman art. Manet based the pose on Titian’s Venus of Urbino of 1538, a painting he had copied in Florence.",
        "Painters of the nude usually turned the woman into a goddess such as Venus, and used soft modeling to make her skin look smooth and rounded. Manet refused. He lit Olympia’s face with flat, bright light, traced her features with a dark contour line, and painted a real Parisian woman of his own day. Her direct address, staring straight back at the viewer, made visitors uncomfortable.",
        "Critics attacked the painting, and Manet wrote to his friend, the poet Charles Baudelaire, that insults were raining down on him. Younger artists saw it differently. In 1890, after Manet’s death, the painter Claude Monet raised money to buy Olympia and give it to France. Today it hangs in the Musée d’Orsay in Paris.",
        "The second woman in the painting, shown in the detail, is a maid bringing a bouquet. She was painted from a Black woman named Laure, who lived in Paris and posed for Manet in at least two other paintings. For many years writers overlooked her, but in 2018 the art historian Denise Murrell placed her at the center of an exhibition about Black models in modern art."
      ]
    }
  },
  "imageNote": "The head of Olympia, from Édouard Manet’s painting of 1863.",
  "sourceNums": [436, 437, 438, 439]
};
window.DECKS[4].cards[25]=NR26;

// NR-27, wired in 2026-12-03
var NR27={
  "id": "NR-27",
  "kind": "Oil painting",
  "title": "A Visitor in the Night",
  "work": "The Nightmare",
  "object": "The Nightmare",
  "date": "1781 C.E.",
  "location": "Detroit Institute of Arts, Detroit, United States",
  "artist": "Henry Fuseli",
  "playable": true,
  "crumb": "Neoclassical/Romantic Period, circa 1750 C.E. – 1870 C.E.",
  "headline": "Look closely at the painting",
  "image": "public/images/artworks/NR27-Main.jpg",
  "alt": "A dark bedroom hung with heavy red curtains. A young woman in a long white gown lies asleep on her back across a bed, her head and one arm hanging down over the edge. A small, dark, hairy creature with a grimacing face squats on top of her, staring out of the painting. Behind it, the pale head of a horse with blank white eyes pushes through a gap in the curtains. On a small table at the left stand a bottle and a mirror.",
  "credit": {
    "word": "Image",
    "url": "https://commons.wikimedia.org/wiki/File:Johann_Heinrich_F%C3%BCssli_-_The_Nightmare_55.5.A-d1-2019-04-15.jpg",
    "author": "Detroit Institute of Arts",
    "license": "Public domain",
    "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
    "changes": "Resized."
  },
  "detail": {
    "image": "public/images/artworks/NR27-Detail1.jpg",
    "alt": "A close view of a pale gray horse’s head emerging from the darkness between red curtains. Its ears are pricked, its nostrils flared, and its eyes are blank white with no pupils.",
    "caption": "Detail: the horse’s head, with blank white eyes, between the curtains.",
    "credit": {
      "word": "Detail image",
      "url": "https://commons.wikimedia.org/wiki/File:Johann_Heinrich_F%C3%BCssli_-_The_Nightmare_55.5.A-d1-2019-04-15.jpg",
      "author": "Detroit Institute of Arts",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "changes": "Cropped from the main image."
    }
  },
  "detail2": {
    "image": "public/images/artworks/NR27-Detail2.jpg",
    "alt": "A close view of the sleeping woman’s face, seen upside down as her head hangs over the edge of the bed. Her eyes are closed, her cheeks are flushed, and her curly hair falls down toward the floor beside her bare arm.",
    "caption": "Detail: the sleeper’s face, upside down over the edge of the bed.",
    "credit": {
      "word": "Detail image",
      "url": "https://commons.wikimedia.org/wiki/File:Johann_Heinrich_F%C3%BCssli_-_The_Nightmare_55.5.A-d1-2019-04-15.jpg",
      "author": "Detroit Institute of Arts",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "changes": "Cropped from the main image."
    }
  },
  "intro": "Henry Fuseli was born in Zurich, Switzerland, in 1741 and made his career as a painter in London. He painted The Nightmare in 1781 and showed it the next year at the annual exhibition of the Royal Academy of Arts in London, where it became a sensation.",
  "context": [
    {
      "term": "Incubus",
      "pron": "IN-kyuh-bus",
      "def": "In old European folklore, an evil spirit believed to sit on the chest of a sleeping person and bring bad dreams."
    },
    {
      "term": "Tenebrism",
      "pron": "TEN-uh-briz-um",
      "def": "A painting approach using deep darkness and strong light to create dramatic contrast."
    },
    {
      "term": "Visionary",
      "pron": "",
      "def": "Art that shows dreams, visions or imagined worlds, rather than people and places the artist has actually seen."
    }
  ],
  "clues": [
    {
      "id": "horse",
      "label": "The staring horse",
      "def": "A pale horse’s head pushes through the curtains, its eyes blank and white."
    },
    {
      "id": "demon",
      "label": "The crouching demon",
      "def": "A small, hairy creature squats on top of the sleeper and stares straight out of the painting."
    },
    {
      "id": "sleeper",
      "label": "The fallen sleeper",
      "def": "The woman lies thrown back across the bed, her head and one arm hanging over the edge."
    }
  ],
  "zones": {
    "horse": [
      { "x0": 16, "y0": 6, "x1": 38, "y1": 37 }
    ],
    "demon": [
      { "x0": 55, "y0": 6, "x1": 79, "y1": 44 }
    ],
    "sleeper": [
      { "x0": 70, "y0": 44, "x1": 99, "y1": 98 },
      { "x0": 8, "y0": 44, "x1": 70, "y1": 64 }
    ]
  },
  "closing": "Review David’s The Death of Marat. What does Fuseli’s choice to let the woman’s head and arm fall over the edge of the bed do to the mood of the painting?",
  "closingRefs": [
    {
      "link": "The Death of Marat",
      "id": "NR-14"
    }
  ],
  "origin": {
    "points": [
      { "label": "London", "sub": "Painted 1781; shown 1782", "lat": 51.5074, "lon": -0.1278, "side": "right" }
    ],
    "map": "public/maps/NR-27.svg",
    "text": "Fuseli painted The Nightmare in London in 1781 and first showed it at the Royal Academy there in 1782. It is now in the Detroit Institute of Arts in the United States."
  },
  "backward": {
    "scale": {
      "measurement": "101.7 × 127.1 cm (40 × 50 in): a little narrower than an adult’s outstretched arms.",
      "setting": "The painting belongs to the Detroit Institute of Arts, which bought it in 1955."
    },
    "material": {
      "text": "Oil paint on canvas. Fuseli set the pale woman and her white gown against a very dark room, so the light falls only where he wants the eye to go."
    },
    "detailCaption": "Detail: the horse’s head, with blank white eyes, between the curtains.",
    "detail2Caption": "Detail: the sleeper’s face, upside down over the edge of the bed.",
    "synthesis": {
      "subhead": "A painting made from a bad dream",
      "title": "The Nightmare",
      "text": [
        "In 1782 most paintings at the Royal Academy told stories from history, the Bible or famous books, and many taught a lesson. The Nightmare did neither. It showed a scene that came only from Fuseli’s imagination, and visitors were shocked, thrilled and frightened all at once. It is one of the first great visionary paintings of the Romantic age, made while the calm, orderly style of Neoclassicism was still the fashion.",
        "Fuseli built the picture from old beliefs about bad dreams. In European folklore, an incubus was a spirit that sat on a sleeper’s chest and pressed the breath out of them, and a “mare” was a goblin that brought bad dreams. Fuseli painted both: the crouching incubus on the woman, and a horse, a play on the word “mare,” peering through the curtains.",
        "The lighting adds to the fear. Using tenebrism, Fuseli lit the sleeping woman so brightly that her white gown almost glows, while the demon, the horse and the rest of the room sink into darkness. The Detroit Institute of Arts describes the painting as showing how the woman feels in the grip of her dream, not what she sees.",
        "The painting made Fuseli famous. In 1783 the engraver Thomas Burke made an inexpensive print of it, and copies sold widely. More than a century later, a print of The Nightmare hung in the Vienna apartment of Sigmund Freud, the doctor who studied the meaning of dreams."
      ]
    }
  },
  "imageNote": "Henry Fuseli’s The Nightmare, with a demon crouching on a sleeping woman and a horse looking in through the curtains.",
  "sourceNums": [440, 441, 442]
};
window.DECKS[4].cards[26]=NR27;

// NR-28, wired in 2026-12-03
var NR28={
  "id": "NR-28",
  "kind": "Oil painting",
  "title": "Bending for What Was Left Behind",
  "work": "The Gleaners (Des glaneuses)",
  "object": "The Gleaners",
  "date": "1857 C.E.",
  "location": "Musée d’Orsay, Paris, France",
  "artist": "Jean-François Millet",
  "playable": true,
  "crumb": "Neoclassical/Romantic Period, circa 1750 C.E. – 1870 C.E.",
  "headline": "Look closely at the painting",
  "image": "public/images/artworks/NR28-Main.jpg",
  "alt": "Three women in plain work clothes and head scarves bend low over a flat, golden field of cut wheat stubble in the foreground. Two stoop almost to the ground to pick up stray stalks, and the third, holding a bundle of stalks behind her back, bends over to look for more. Far behind them, under a pale, hazy sky, huge haystacks rise beside a loaded cart and a crowd of harvest workers, and a single man on horseback watches from the right.",
  "credit": {
    "word": "Image",
    "url": "https://commons.wikimedia.org/wiki/File:Jean-Fran%C3%A7ois_Millet_-_Gleaners_-_Google_Art_Project_2.jpg",
    "author": "Musée d’Orsay (Google Art Project)",
    "license": "Public domain",
    "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
    "changes": "Resized."
  },
  "detail": {
    "image": "public/images/artworks/NR28-Detail1.jpg",
    "alt": "A close view of the far distance: a man on a dark horse sits watching the field, in front of farm buildings, trees, sheaves of wheat and small figures of harvest workers in the pale haze.",
    "caption": "Detail: the man on horseback watching over the harvest.",
    "credit": {
      "word": "Detail image",
      "url": "https://commons.wikimedia.org/wiki/File:Jean-Fran%C3%A7ois_Millet_-_Gleaners_-_Google_Art_Project_2.jpg",
      "author": "Musée d’Orsay (Google Art Project)",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "changes": "Cropped from the main image."
    }
  },
  "detail2": {
    "image": "public/images/artworks/NR28-Detail2.jpg",
    "alt": "A close view of the gleaners’ hands: a stooping woman with a red scarf reaches one rough, tanned hand to the ground for a stalk while holding a small bunch of wheat in the other, and beside her another woman grips a larger bundle of stalks.",
    "caption": "Detail: hands reaching for single stalks, and the small bundles they have gathered.",
    "credit": {
      "word": "Detail image",
      "url": "https://commons.wikimedia.org/wiki/File:Jean-Fran%C3%A7ois_Millet_-_Gleaners_-_Google_Art_Project_2.jpg",
      "author": "Musée d’Orsay (Google Art Project)",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "changes": "Cropped from the main image."
    }
  },
  "intro": "Jean-François Millet grew up on a farm in Normandy and later settled in the village of Barbizon, near Paris, where he painted the lives of country people. He showed The Gleaners at the Paris Salon of 1857. It was the result of about ten years of work on the same subject.",
  "context": [
    {
      "term": "Gleaning",
      "pron": "",
      "def": "Gathering the stray stalks of grain left behind in a field after the harvest."
    },
    {
      "term": "Barbizon School",
      "pron": "bar-bee-ZOHN",
      "def": "A group of French painters who worked around the village of Barbizon, near Paris, from about the 1830s to the 1870s, painting the countryside and country life."
    },
    {
      "term": "Genre painting",
      "pron": "",
      "def": "A picture of ordinary people and activities from everyday life."
    }
  ],
  "clues": [
    {
      "id": "backs",
      "label": "The bent backs",
      "def": "Three women stoop low over the field, their backs curved as they reach for the ground."
    },
    {
      "id": "harvest",
      "label": "The distant harvest",
      "def": "Far behind them, huge haystacks and a loaded cart stand among a crowd of harvest workers."
    },
    {
      "id": "stubble",
      "label": "The bare stubble",
      "def": "Short, cut stalks of wheat cover the ground where the reapers have already passed."
    }
  ],
  "zones": {
    "backs": [
      { "x0": 18, "y0": 28, "x1": 88, "y1": 80 }
    ],
    "harvest": [
      { "x0": 10, "y0": 17, "x1": 62, "y1": 37 },
      { "x0": 62, "y0": 24, "x1": 96, "y1": 33 }
    ],
    "stubble": [
      { "x0": 0, "y0": 80, "x1": 100, "y1": 100 },
      { "x0": 0, "y0": 37, "x1": 18, "y1": 80 },
      { "x0": 88, "y0": 37, "x1": 100, "y1": 80 }
    ]
  },
  "closing": "Review Courbet’s The Stone Breakers. How does placing the three gleaners so close to us, and the rich harvest so small and far away, affect the way you see these women?",
  "closingRefs": [
    {
      "link": "The Stone Breakers",
      "id": "NR-23"
    }
  ],
  "origin": {
    "points": [
      { "label": "Barbizon", "sub": "Painted 1857", "lat": 48.4446, "lon": 2.6005, "side": "right" }
    ],
    "map": "public/maps/NR-28.svg",
    "text": "Millet painted The Gleaners at his home in Barbizon, south of Paris, and showed it at the Paris Salon of 1857. It is now in the Musée d’Orsay in Paris."
  },
  "backward": {
    "scale": {
      "measurement": "83.5 × 110 cm (33 × 43 in): a little wider than a standard doorway.",
      "setting": "The painting was given to the French state in 1890 by Madame Pommery, entered the Louvre, and has hung in the Musée d’Orsay since 1986."
    },
    "material": {
      "text": "Oil paint on canvas. Low, slanting sunlight picks out the women’s hands, necks, shoulders and backs, while the distant harvest fades into a soft golden haze."
    },
    "detailCaption": "Detail: the man on horseback watching over the harvest.",
    "detail2Caption": "Detail: hands reaching for single stalks, and the small bundles they have gathered.",
    "synthesis": {
      "subhead": "Dignity in hard work",
      "title": "The Gleaners",
      "text": [
        "After a harvest in nineteenth-century France, the poorest families of the countryside were allowed to walk the cut fields and pick up the stray stalks the harvesters had missed. This was called gleaning, and it was slow, back-breaking work, done mostly by women.",
        "Millet belonged to the Barbizon School, painters who lived in a small village near Paris and studied the countryside around them. He had grown up on a farm, and he painted farm workers again and again. In The Gleaners he made three of them nearly as large as the heroes of a history painting, even though a scene of ordinary work like this was usually treated as a small genre painting.",
        "Millet did not make the women look pitiful, and he did not tell a story about them. He simply showed their work, steadily and with respect. Together with Courbet’s The Stone Breakers, The Gleaners helped bring the lives of ordinary working people into serious painting."
      ]
    }
  },
  "imageNote": "Jean-François Millet’s The Gleaners: three women gathering stray stalks of wheat after the harvest.",
  "sourceNums": [443, 444]
};
window.DECKS[4].cards[27]=NR28;

// NR-29, wired in 2026-12-03
var NR29={
  "id": "NR-29",
  "kind": "Oil painting",
  "title": "A Man Who Owned the News",
  "work": "Portrait of Monsieur Bertin (Louis-François Bertin)",
  "object": "Portrait of Monsieur Bertin",
  "date": "1832 C.E.",
  "location": "Musée du Louvre, Paris, France",
  "artist": "Jean-Auguste-Dominique Ingres",
  "playable": true,
  "crumb": "Neoclassical/Romantic Period, circa 1750 C.E. – 1870 C.E.",
  "headline": "Look closely at the painting",
  "image": "public/images/artworks/NR29-Main.jpg",
  "alt": "A portrait of a heavy-set older man with untidy gray hair, seated and leaning slightly forward in a wooden armchair against a plain brown background. He wears a black coat, a dark patterned waistcoat with a watch chain, and a white shirt collar and neckcloth. He looks straight out at the viewer with a firm, unsmiling expression, and his hands rest on his knees with the fingers spread. The words J. INGRES PINXIT 1832 are painted at the upper left and L.F. BERTIN at the upper right.",
  "credit": {
    "word": "Image",
    "url": "https://commons.wikimedia.org/wiki/File:Louis-Francois_Bertin.jpg",
    "author": "Jean-Auguste-Dominique Ingres (Musée du Louvre)",
    "license": "Public domain",
    "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
    "changes": ""
  },
  "detail": {
    "image": "public/images/artworks/NR29-Detail1.jpg",
    "alt": "A close view of the bottom of the painting: the man’s two pale hands rest on his black trousers, the fingers spread and slightly bent like claws, with white shirt cuffs showing at the wrists.",
    "caption": "Detail: Monsieur Bertin’s hands resting on his knees.",
    "credit": {
      "word": "Detail image",
      "url": "https://commons.wikimedia.org/wiki/File:Louis-Francois_Bertin.jpg",
      "author": "Jean-Auguste-Dominique Ingres (Musée du Louvre)",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "changes": "Cropped from the main image."
    }
  },
  "detail2": {
    "image": "public/images/artworks/NR29-Detail2.jpg",
    "alt": "A pencil drawing on pale paper of an open right hand seen from above, its fingers spread and bent, with a smaller sketch of the thumb at the lower right and handwriting along the bottom.",
    "caption": "Detail: Ingres’s pencil study for Monsieur Bertin’s right hand, 1832 (Harvard Art Museums).",
    "credit": {
      "word": "Detail image",
      "url": "https://commons.wikimedia.org/wiki/File:Ingres_-_Study_for_the_Right_Hand_of_Monsieur_Louis_Bertin,_1943.853.jpg",
      "author": "Harvard Art Museums",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "changes": ""
    }
  },
  "intro": "Jean-Auguste-Dominique Ingres painted this portrait of Louis-François Bertin in Paris in 1832, when Bertin was 66. Bertin ran the Journal des débats, one of the most powerful newspapers in France. Ingres showed the portrait at the Paris Salon of 1833, where it won praise from critics and the public alike.",
  "context": [
    {
      "term": "Bourgeoisie",
      "pron": "boor-zhwah-ZEE",
      "def": "The middle class of business owners, bankers, lawyers and merchants, who gained wealth and power in Europe in the 1800s."
    },
    {
      "term": "Preparatory study",
      "pron": "",
      "def": "A drawing or painting an artist makes to work out ideas, poses or details before starting the finished work."
    },
    {
      "term": "Linear",
      "pron": "",
      "def": "An approach to art that emphasizes clear outlines and defined forms."
    }
  ],
  "clues": [
    {
      "id": "stare",
      "label": "The steady stare",
      "def": "Under heavy eyelids, his eyes look straight out at the viewer."
    },
    {
      "id": "hands",
      "label": "The spread hands",
      "def": "His hands press down on his knees, the fingers spread wide."
    },
    {
      "id": "chair",
      "label": "The polished chair",
      "def": "A small spot of light shines on the curved wooden arm of his chair."
    }
  ],
  "zones": {
    "stare": [
      { "x0": 38, "y0": 26, "x1": 64, "y1": 40 }
    ],
    "hands": [
      { "x0": 0, "y0": 80, "x1": 22, "y1": 98 },
      { "x0": 40, "y0": 84, "x1": 66, "y1": 100 }
    ],
    "chair": [
      { "x0": 70, "y0": 63, "x1": 100, "y1": 92 }
    ]
  },
  "closing": "Review Rigaud’s Portrait of Louis XIV. What does Ingres’s plain, empty background do to the way you see Monsieur Bertin?",
  "closingRefs": [
    {
      "link": "Portrait of Louis XIV",
      "id": "BA-12"
    }
  ],
  "origin": {
    "points": [
      { "label": "Paris", "sub": "Painted 1832; shown 1833", "lat": 48.8566, "lon": 2.3522, "side": "right" }
    ],
    "map": "public/maps/NR-29.svg",
    "text": "Ingres painted the portrait in Paris in 1832 and showed it at the Paris Salon of 1833. It is now in the Musée du Louvre, also in Paris."
  },
  "backward": {
    "scale": {
      "measurement": "116 × 95 cm (45¾ × 37½ in): close to life size from the knees up.",
      "setting": "The portrait stayed with Bertin’s descendants until the Musée du Louvre bought it in 1897."
    },
    "material": {
      "text": "Oil paint on canvas, worked so smoothly that brushstrokes are almost impossible to see."
    },
    "detailCaption": "Detail: Monsieur Bertin’s hands resting on his knees.",
    "detail2Caption": "Detail: Ingres’s pencil study for Monsieur Bertin’s right hand, 1832 (Harvard Art Museums).",
    "synthesis": {
      "subhead": "The face of a new kind of power",
      "title": "Portrait of Monsieur Bertin",
      "text": [
        "Louis-François Bertin was not a king or a general. He was a newspaper man. His Journal des débats shaped what educated people in France read and believed, and after the revolution of 1830 it supported the new king, Louis-Philippe. To many people, Bertin stood for the bourgeoisie, the business class that was taking power in France.",
        "Ingres had trained with Jacques-Louis David and was the leading Neoclassical painter of his day. He thought of himself first as a painter of great history scenes, but it was his portraits that made him famous. His sitters came from every corner of Parisian society, and he became known as the painter of “Tout-Paris,” meaning everyone who mattered in the city.",
        "Ingres worked slowly and carefully. Before he began the painting, he drew Bertin again and again. The pencil drawing in the second detail is one such preparatory study, made to get the right hand exactly right. His linear style, with crisp outlines and sharply defined forms, came from his years of training in classical drawing.",
        "When the portrait was shown at the Salon of 1833, both critics and the public admired it, and it remains one of the most famous portraits Ingres ever painted."
      ]
    }
  },
  "imageNote": "Ingres’s portrait of the newspaper owner Louis-François Bertin, painted in 1832.",
  "sourceNums": [445, 446, 447, 448, 449]
};
window.DECKS[4].cards[28]=NR29;

// NR-30, wired in 2026-12-03
var NR30={
  "id": "NR-30",
  "kind": "Oil painting",
  "title": "Thunder at the Market",
  "work": "The Horse Fair",
  "object": "The Horse Fair",
  "date": "1852–1855 C.E.",
  "location": "The Metropolitan Museum of Art, New York, United States",
  "artist": "Rosa Bonheur",
  "playable": true,
  "crumb": "Neoclassical/Romantic Period, circa 1750 C.E. – 1870 C.E.",
  "headline": "Look closely at the painting",
  "image": "public/images/artworks/NR30-Main.jpg",
  "alt": "A very wide painting of a crowd of powerful horses being led and ridden past the viewer along a dusty, tree-lined road. Black, brown, chestnut and dappled white horses toss their heads and lift their hooves, while men in shirtsleeves and blue smocks grip their halters and try to hold them back. At the center a dark horse rears up on its hind legs. Clouds of dust rise from the road, a stormy blue sky fills the upper left, and far off at the left the pale dome of a large building shows above the trees.",
  "credit": {
    "word": "Image",
    "url": "https://commons.wikimedia.org/wiki/File:Rosa_bonheur_horse_fair_1835_55FXD.jpg",
    "author": "Rosa Bonheur (The Metropolitan Museum of Art)",
    "license": "Public domain",
    "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
    "changes": "Resized."
  },
  "detail": {
    "image": "public/images/artworks/NR30-Detail1.jpg",
    "alt": "A close view of the center of the painting: a white horse with a flowing mane rears and twists, a dappled gray horse with a knotted tail plunges forward, and men in white shirts pull hard on their halters amid the dust.",
    "caption": "Detail: the white and dappled gray horses at the center of the crowd.",
    "credit": {
      "word": "Detail photo",
      "url": "https://commons.wikimedia.org/wiki/File:WLA_metmuseum_Rosa_Bonheur_The_Horse_Fair_detail.jpg",
      "author": "Wikipedia Loves Art participant",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "changes": "Resized."
    }
  },
  "detail2": {
    "image": "public/images/artworks/NR30-Detail2.jpg",
    "alt": "A close view of a dark horse rearing, its ears back, eyes rolling and mouth open against the bit, while a man in a blue smock clings to its halter and leans away.",
    "caption": "Detail: the head of the rearing dark horse and the handler holding on.",
    "credit": {
      "word": "Detail image",
      "url": "https://commons.wikimedia.org/wiki/File:Rosa_bonheur_horse_fair_1835_55FXD.jpg",
      "author": "Rosa Bonheur (The Metropolitan Museum of Art)",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "changes": "Cropped from the main image."
    }
  },
  "intro": "Rosa Bonheur was born in France in 1822 and became one of the most celebrated painters of her time. She painted The Horse Fair in Paris between 1852 and 1855 and first showed it at the Paris Salon of 1853, where it was widely praised.",
  "context": [
    {
      "term": "Animalier",
      "pron": "ah-nee-mah-LYAY",
      "def": "An artist who specializes in depicting animals."
    },
    {
      "term": "Dynamism",
      "pron": "",
      "def": "A sense of energy and movement in a work of art."
    },
    {
      "term": "Study from life",
      "pron": "",
      "def": "A drawing or painting made by looking directly at a real person, animal or place, rather than working from memory or imagination."
    }
  ],
  "clues": [
    {
      "id": "rearing",
      "label": "The rearing horse",
      "def": "At the center, a dark horse rises up on its hind legs while a handler hangs on."
    },
    {
      "id": "gray",
      "label": "The dappled gray",
      "def": "A spotted gray horse, seen from behind at a sharp angle, plunges forward into the crowd."
    },
    {
      "id": "dome",
      "label": "The distant dome",
      "def": "Far off at the left, a pale dome rises above the trees."
    }
  ],
  "zones": {
    "rearing": [
      { "x0": 33, "y0": 26, "x1": 51, "y1": 62 }
    ],
    "gray": [
      { "x0": 55, "y0": 42, "x1": 81, "y1": 88 }
    ],
    "dome": [
      { "x0": 0, "y0": 20, "x1": 15, "y1": 48 }
    ]
  },
  "closing": "Review the Brandenburg Gate. What does Bonheur’s choice to fill the road with crowding horses and rising dust do to the sense of movement in her painting?",
  "closingRefs": [
    {
      "link": "the Brandenburg Gate",
      "id": "NR-02"
    }
  ],
  "origin": {
    "points": [
      { "label": "Paris", "sub": "Painted 1852–55; shown 1853", "lat": 48.8366, "lon": 2.36, "side": "right" }
    ],
    "map": "public/maps/NR-30.svg",
    "text": "Bonheur sketched at the horse market on the Boulevard de l’Hôpital in Paris, painted the picture in her Paris studio, and first showed it at the Paris Salon of 1853. It is now in the Metropolitan Museum of Art in New York."
  },
  "backward": {
    "scale": {
      "measurement": "244.5 × 506.7 cm (8 × 16⅝ ft): longer than a family car.",
      "setting": "Cornelius Vanderbilt bought the painting and gave it to the Metropolitan Museum of Art in New York in 1887. It has been one of the museum’s most popular paintings ever since."
    },
    "material": {
      "text": "Oil paint on canvas. Bonheur went back to the painting in 1855 and retouched it, which is why the date beside her signature ends in a “5.”"
    },
    "detailCaption": "Detail: the white and dappled gray horses at the center of the crowd.",
    "detail2Caption": "Detail: the head of the rearing dark horse and the handler holding on.",
    "synthesis": {
      "subhead": "A painter who went to the market",
      "title": "The Horse Fair",
      "text": [
        "Rosa Bonheur was trained by her father, a painter, and by her twenties she was already well known as an animalier. The Horse Fair, her largest painting, made her famous across Europe and America.",
        "To get the horses right, Bonheur went to the horse market on the Boulevard de l’Hôpital in Paris twice a week for about a year and a half, sketching the animals as they were bought and sold. A woman with a sketchbook in that crowd would have drawn stares, so she dressed in men’s clothes, with permission from the Paris police.",
        "Bonheur learned from the English horse painter George Stubbs, from the Romantic painters Théodore Géricault and Eugène Delacroix, and from ancient Greek sculpture. She called The Horse Fair her own “Parthenon frieze,” after the parade of horsemen carved on the great temple in Athens. Her painting joins the dynamism the Romantics loved to careful study from life.",
        "After the Salon, a British art dealer bought the painting and showed it around England, and Queen Victoria reportedly asked to see it at Buckingham Palace. In 1887 the American businessman Cornelius Vanderbilt bought it for the Metropolitan Museum of Art."
      ]
    }
  },
  "imageNote": "Rosa Bonheur’s The Horse Fair: a crowd of horses being led to market along a tree-lined road in Paris.",
  "sourceNums": [450, 451]
};
window.DECKS[4].cards[29]=NR30;

// NR-31, wired in 2026-12-03 (extends the NR deck past 30 cases)
var NR31={
  "id": "NR-31",
  "kind": "Stone relief sculpture",
  "title": "A Call to Arms in Stone",
  "work": "The Departure of the Volunteers of 1792 (La Marseillaise)",
  "object": "The Departure of the Volunteers of 1792 (La Marseillaise)",
  "date": "1833–1836 C.E.",
  "location": "Arc de Triomphe, Paris, France",
  "artist": "François Rude",
  "playable": true,
  "crumb": "Neoclassical/Romantic Period, circa 1750 C.E. – 1870 C.E.",
  "headline": "Look closely at the sculpture",
  "image": "public/images/artworks/NR31-Main.jpg",
  "alt": "A huge pale stone sculpture carved onto the wall of a monument, below a carved band of repeating square-hook patterns. At the top, a winged woman in armor and a flowing cloak flies forward, one arm thrown up, sword pointing ahead, mouth open in a shout. Below her, the upper bodies of a crowd of warriors in ancient-style armor and helmets surge forward: a bearded older man raises his arm, and others beside him carry shields, spears and a bow.",
  "credit": {
    "word": "Photo",
    "url": "https://commons.wikimedia.org/wiki/File:La_Marseillaise_by_Fran%C3%A7ois_Rude,_Arc_de_Triomphe,_Paris_6_March_2015.jpg",
    "author": "Ana Paula Hirama",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/",
    "changes": "Resized; cropped."
  },
  "detail": {
    "image": "public/images/artworks/NR31-Detail1.jpg",
    "alt": "A close view, from below, of the winged woman’s head: her face is twisted in a shout, her hair flies back under a helmet, and her open hand reaches up against a blue sky.",
    "caption": "Detail: the shouting head of the winged figure of Liberty.",
    "credit": {
      "word": "Detail photo",
      "url": "https://commons.wikimedia.org/wiki/File:La_Marseillaise_(4)_Arc_de_l%27Etoile_Paris.jpg",
      "author": "Siren-Com",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "changes": "Resized."
    }
  },
  "detail2": {
    "image": "public/images/artworks/NR31-Detail2.jpg",
    "alt": "A view looking up at one corner of the Arc de Triomphe: the sculpture fills the lower part of a massive stone pillar, beside the great arched opening, with names carved into the inner walls.",
    "caption": "Detail: the sculpture in place on a pillar of the Arc de Triomphe.",
    "credit": {
      "word": "Detail photo",
      "url": "https://commons.wikimedia.org/wiki/File:La_Marseillaise,_Arc_de_Triomphe,_Paris_9_September_2015.jpg",
      "author": "VarockAndRoll",
      "license": "CC BY-SA 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/",
      "changes": "Resized; cropped."
    }
  },
  "intro": "François Rude carved this huge stone sculpture for the Arc de Triomphe in Paris between 1833 and 1836. It honors the volunteers who rushed to defend France in 1792. People soon called it La Marseillaise, after the marching song of 1792 that became France’s national anthem.",
  "context": [
    {
      "term": "High relief",
      "pron": "",
      "def": "Sculpture carved so deeply that the figures stand far out from the background, almost like freestanding statues."
    },
    {
      "term": "Personification",
      "pron": "",
      "def": "The representation of an idea as a person."
    },
    {
      "term": "Triumphal arch",
      "pron": "",
      "def": "A freestanding arch built to honor a ruler or celebrate a military victory, often decorated with carved scenes."
    }
  ],
  "clues": [
    {
      "id": "liberty",
      "label": "The winged figure",
      "def": "A winged woman in armor sweeps forward above the crowd, sword pointing the way."
    },
    {
      "id": "leader",
      "label": "The bearded leader",
      "def": "An older bearded warrior raises his arm to call the others forward."
    },
    {
      "id": "key",
      "label": "The key pattern",
      "def": "A carved band of repeating square hooks runs across the top of the wall."
    }
  ],
  "zones": {
    "liberty": [
      { "x0": 12, "y0": 12, "x1": 92, "y1": 62 }
    ],
    "leader": [
      { "x0": 32, "y0": 62, "x1": 62, "y1": 100 }
    ],
    "key": [
      { "x0": 0, "y0": 0, "x1": 100, "y1": 11 }
    ]
  },
  "closing": "Review Delacroix’s Liberty Leading the People. How does Rude’s choice to place the shouting winged figure high above the warriors affect the way the whole group seems to move?",
  "closingRefs": [
    {
      "link": "Liberty Leading the People",
      "id": "NR-19"
    }
  ],
  "origin": {
    "points": [
      { "label": "Paris", "sub": "Arc de Triomphe, 1833–36", "lat": 48.8738, "lon": 2.295, "side": "right" }
    ],
    "map": "public/maps/NR-31.svg",
    "text": "Rude carved the sculpture in place on the Arc de Triomphe in Paris, where it still stands on the side of the arch facing the Champs-Élysées."
  },
  "backward": {
    "scale": {
      "measurement": "About 12.8 m (42 ft) high: taller than a four-story building.",
      "setting": "It fills the lower part of one of the four great pillars of the Arc de Triomphe, on the side facing the Champs-Élysées. The sculpture was restored in 1989."
    },
    "material": {
      "text": "Limestone, carved in place on the monument. Rude first worked out the design in small clay and plaster models, one of which is now in the Musée du Louvre."
    },
    "detailCaption": "Detail: the shouting head of the winged figure of Liberty.",
    "detail2Caption": "Detail: the sculpture in place on a pillar of the Arc de Triomphe.",
    "synthesis": {
      "subhead": "A nation called to defend itself",
      "title": "La Marseillaise",
      "text": [
        "Napoleon ordered the Arc de Triomphe in 1806 to celebrate the victories of his armies, but it was still unfinished when he fell from power. The government of King Louis-Philippe finished the triumphal arch in the 1830s, and in July 1833 it commissioned François Rude, a sculptor from Dijon, to carve one of its four large scenes.",
        "Rude chose the moment in 1792 when the young French Republic, threatened by foreign armies, called on its citizens to volunteer. Rude added a personification of Liberty, calling the nation to war. Rude borrowed the heroic language of Greek and Roman sculpture, but the burst of emotion he gave it is fully Romantic.",
        "Most carvings on buildings are shallow, but Rude cut his deep into the stone in high relief. Of all the sculptures on the arch, his became the most famous, and Parisians named it after the stirring marching song of the same year, La Marseillaise."
      ]
    }
  },
  "imageNote": "François Rude’s La Marseillaise on the Arc de Triomphe in Paris.",
  "sourceNums": [452, 453, 454, 455]
};
window.DECKS[4].cards[30]=NR31;

/* NR deck: vocabulary cards, and Case Review (2026-12-03) */
(function(){var d=window.DECKS.filter(function(x){return x.id==="neoclassical-romantic"})[0];
d.vocab=[
 {
  "id": "VOC-NR-1",
  "after": 5,
  "word": "Idealization",
  "think": "What would you say about this sculpture and idealism?",
  "def": "Showing a person or thing as more perfect than in real life, following an ideal of beauty, balance or virtue.",
  "look": [
   "Are the faces and bodies smooth and flawless, or do they show wrinkles, scars or signs of age?",
   "Do the figures look calm and balanced, or caught in a strong emotion?",
   "Does the work seem to show one real person, or a perfect type of person?"
  ],
  "example": {
   "id": "NR-07",
   "history": "Johann Gottfried Schadow portrayed the sisters Louise and Frederica of Mecklenburg-Strelitz, who married into the Prussian royal family. The marble version was completed in 1797.",
   "points": [
    "Schadow portrayed two real sisters, but smoothed away every flaw and gave their faces the calm, even beauty of ancient Greek statues.",
    "Their graceful, balanced poses show an ideal of youthful grace rather than a passing moment."
   ]
  }
 },
 {
  "id": "VOC-NR-2",
  "after": 11,
  "word": "Exemplum virtutis",
  "pron": "ig-ZEM-plum vir-TOO-tis",
  "think": "What virtue does this painting hold up as an example, and what in the picture tells you so?",
  "def": "Latin for “example of virtue”: a work of art that tells the story of a person whose good conduct is held up as an example to follow.",
  "look": [
   "Is the story taken from ancient history, the Bible or legend, one the viewers of the time would have known?",
   "Who is the hero, and what choice or sacrifice is being made?",
   "Does the artist show a single decisive moment rather than a whole sequence of events?"
  ],
  "example": {
   "id": "NR-12"
  }
 },
 {
  "id": "VOC-NR-3",
  "after": 16,
  "word": "Pathos",
  "pron": "PAY-thos",
  "think": "How does Goya make the viewer feel for the people in this painting, and why might he have wanted that reaction?",
  "def": "A quality in art that stirs strong feelings of pity, sorrow or suffering in the viewer.",
  "look": [
   "Are the figures shown suffering, grieving or facing danger?",
   "Do faces, hands and bodies show emotion openly, or are they held calm and still?",
   "Do light, color or the arrangement of figures draw your eye to the person who suffers most?"
  ],
  "example": {
   "id": "NR-17"
  }
 },
 {
  "id": "VOC-NR-4",
  "after": 21,
  "word": "The Salon",
  "pron": "sa-LOHN",
  "think": "Why might Géricault have chosen this size and this subject for a public exhibition like the Salon?",
  "def": "The official art exhibition held in Paris, where artists showed their newest work to the public and the critics. A jury decided which works were accepted.",
  "look": [
   "Is the canvas very large, big enough to stand out on a crowded exhibition wall?",
   "Is the subject a serious one, such as history, religion or a dramatic recent event, likely to draw the critics’ attention?",
   "Does the work seem made to build the artist’s public reputation rather than to suit one buyer’s home?"
  ],
  "example": {
   "id": "NR-18"
  }
 },
 {
  "id": "VOC-NR-5",
  "after": 26,
  "word": "Plein air",
  "pron": "plen AIR",
  "think": "Constable finished this painting in his London studio, working from sketches he made outdoors. What in the picture still gives the feeling that it was painted in the open air?",
  "def": "Painting outdoors, directly in front of the subject, rather than in a studio. The words are French for “open air.”",
  "look": [
   "Does the light suggest a particular time of day and a particular kind of weather?",
   "Are the brushstrokes quick and loose, as if the painter had to work fast before the light changed?",
   "Is the subject an ordinary outdoor scene an artist could have set up an easel in front of?"
  ],
  "example": {
   "id": "NR-22"
  }
 }
];
d.review={
 "id": "REVIEW-NR",
 "title": "The Case File",
 "crumb": "Neoclassical/Romantic Period, circa 1750 C.E. – 1870 C.E.",
 "lead": "These Neoclassical and Romantic cases are closed. Across this file, you have seen artists look back to ancient Greece and Rome, hold up examples of virtue, stir strong feelings and face the power of nature. Here is what your evidence adds up to.",
 "traitsHead": "What the evidence shows",
 "traits": [
  {
   "id": "classical",
   "claim": "Ancient Greece and Rome offered a model",
   "note": "Architects and sculptors borrowed columns, domes and calm, balanced figures to give new buildings and heroes a timeless dignity.",
   "cases": [
    "NR-01",
    "NR-02",
    "NR-03",
    "NR-10",
    "NR-15"
   ]
  },
  {
   "id": "virtue",
   "claim": "Art could teach virtue",
   "note": "Artists held up stories of duty, sacrifice and good conduct as examples for viewers to follow.",
   "cases": [
    "NR-10",
    "NR-12",
    "NR-13",
    "NR-14"
   ]
  },
  {
   "id": "feeling",
   "claim": "Strong feeling could matter as much as reason",
   "note": "Suffering, fear and grief became subjects in their own right, meant to move the viewer.",
   "cases": [
    "NR-11",
    "NR-17",
    "NR-18",
    "NR-27"
   ]
  },
  {
   "id": "liberty",
   "claim": "Liberty and the nation became great subjects",
   "note": "Revolutions, wars and causes such as the end of slavery gave artists new heroes and new victims to paint.",
   "cases": [
    "NR-17",
    "NR-19",
    "NR-21",
    "NR-31"
   ]
  },
  {
   "id": "nature",
   "claim": "Nature could be calm or overwhelming",
   "note": "Landscape rose from background to subject, from a quiet English river to storms and mountain views.",
   "cases": [
    "NR-20",
    "NR-21",
    "NR-22",
    "NR-25"
   ]
  }
 ],
 "work": {
  "head": "One last work",
  "kicker": "You have not seen this work before.",
  "lede": "Benjamin West, an American-born painter working in London, painted The Death of General Wolfe in 1770 and showed it at the Royal Academy in 1771. Look closely and consider what you recognize from across the Neoclassical and Romantic file.",
  "image": "public/images/artworks/NR-Review-Main.jpg",
  "alt": "A dying officer in a red coat lies on the ground, supported by fellow officers, while others gather around him. On the left a man in a green coat and a seated warrior look on; a flag rises above the group and a battle continues in the distance.",
  "caption": "Benjamin West, The Death of General Wolfe, 1770; oil on canvas; National Gallery of Canada, Ottawa.",
  "credit": {
   "url": "https://commons.wikimedia.org/wiki/File:Benjamin_West_005.jpg",
   "author": "Benjamin West; The Yorck Project",
   "license": "public domain",
   "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
   "changes": "Resized."
  },
  "detail": {
   "image": "public/images/artworks/NR-Review-Detail1.jpg",
   "alt": "A seated warrior rests his chin on his hand, looking toward the dying general.",
   "caption": "Detail: the seated warrior.",
   "credit": {
    "url": "https://commons.wikimedia.org/wiki/File:Benjamin_west_Death_wolfe_noble_savage.jpg",
    "author": "Benjamin West",
    "license": "public domain",
    "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"
   }
  },
  "detail2": {
   "image": "public/images/artworks/NR-Review-Detail2.jpg",
   "alt": "Officers bend over the pale, dying general as one holds a cloth to his chest.",
   "caption": "Detail: the general and those around him.",
   "credit": {
    "url": "https://commons.wikimedia.org/wiki/File:Benjamin_West_005.jpg",
    "author": "Benjamin West; The Yorck Project",
    "license": "public domain",
    "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
    "changes": "Cropped from the full painting."
   }
  },
  "placeholder": "I recognize…",
  "revealBtn": "Show what an art historian would say",
  "reveal": [
   "West painted the death of the British general James Wolfe at the Battle of Quebec in 1759, a victory that helped Britain take Canada from France. Advisers, including Joshua Reynolds, president of the Royal Academy, urged him to dress the figures in ancient robes. West kept the uniforms of his own day, and the painting became one of the most popular of its time.",
   "West arranged the scene like a lamentation over the dead Christ: the hero lies at the center, surrounded by grieving companions. Compare it with David’s The Death of Marat, which also turns a death into an example of virtue, and with Ugolino and His Sons, whose figures also invite pathos.",
   "Much of the scene is invented. Several of the men shown were not beside Wolfe when he died, and the seated warrior, a fictional figure, reflects European ideas about the peoples of North America. Like Delacroix’s Liberty Leading the People, the painting joins a real event to the artist’s ideals."
  ],
  "closing": "A case file is not just a list of works. It is evidence you can use to make connections and ask new questions."
 },
 "sourceNums": [
  456,
  457,
  458,
  459
 ]
};
})();

// MO-01, wired in 2026-12-04 (first case of the Modern deck)
var MO01={
  "id": "MO-01",
  "kind": "Oil painting",
  "title": "A Harbor at Dawn",
  "work": "Impression, Sunrise",
  "object": "Impression, Sunrise",
  "date": "1872 C.E.",
  "location": "Musée Marmottan Monet, Paris, France",
  "artist": "Claude Monet",
  "playable": true,
  "crumb": "Modern Period, circa 1870 C.E. – 1970 C.E.",
  "headline": "Look closely at the painting",
  "image": "public/images/artworks/MO01-Main.jpg",
  "alt": "A misty harbor at dawn painted in soft gray-blues. A small round orange sun hangs in the sky, and short orange strokes trail below it across the water. Dark rowboats with standing figures float in the foreground, and the faint masts, cranes and smoke of ships rise through the haze behind them. The artist’s signature and the date 72 are at the lower left.",
  "credit": {
    "word": "Image",
    "url": "https://commons.wikimedia.org/wiki/File:Impression-soleil-levant.jpg",
    "author": "Claude Monet (Musée Marmottan Monet)",
    "license": "Public domain",
    "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/"
  },
  "detail": {
    "image": "public/images/artworks/MO01-Detail1.jpg",
    "alt": "A close view of the small orange sun in a hazy gray-blue sky, above the faint outlines of cranes and masts. Pale orange streaks cross the sky above it.",
    "caption": "Detail: the sun above the cranes and masts of the harbor.",
    "credit": {
      "word": "Detail image",
      "url": "https://commons.wikimedia.org/wiki/File:Impression-soleil-levant.jpg",
      "author": "Claude Monet (Musée Marmottan Monet)",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "changes": "Cropped from the main image."
    }
  },
  "detail2": {
    "image": "public/images/artworks/MO01-Detail2.png",
    "alt": "A round close view of a dark rowboat with two figures, one standing, beside a column of short orange strokes on blue-gray water.",
    "caption": "Detail: a rowboat beside the sun’s reflection on the water.",
    "credit": {
      "word": "Detail image",
      "url": "https://commons.wikimedia.org/wiki/File:Monet-modifi%C3%A9_pour_portail.png",
      "author": "Witcher of Izalith",
      "license": "CC0 1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
    }
  },
  "size": "Height: 48 cm / 18.9 in. Width: 63 cm / 24.8 in.",
  "intro": "Claude Monet painted this small canvas in 1872, looking out from a hotel window over the harbor of Le Havre, the French port where he grew up. In 1874 he showed it in Paris at an independent exhibition that he and his friends organized outside the official Salon. A critic mocked its title, and the name Impressionism stuck to the whole group.",
  "context": [
    {
      "term": "Impressionism",
      "pron": "",
      "def": "A style of painting that began in France in the 1870s. Artists used quick, visible brushstrokes and bright color to capture a passing moment of light and atmosphere."
    },
    {
      "term": "Complementary colors",
      "pron": "",
      "def": "Pairs of colors that sit opposite each other on the color wheel, such as orange and blue. Placed side by side, each makes the other look stronger."
    },
    {
      "term": "Finish",
      "pron": "",
      "def": "The final surface of a painting. A smooth, polished finish hides the brushstrokes; a rough or sketchy finish leaves them plainly visible."
    }
  ],
  "clues": [
    {
      "id": "complementary",
      "label": "Complementary colors",
      "def": "A small orange sun set against the blue-gray morning sky."
    },
    {
      "id": "rowboats",
      "label": "The rowboats",
      "def": "Dark boats and their passengers, each built from only a few quick strokes."
    },
    {
      "id": "mist",
      "label": "Ships in the mist",
      "def": "Masts, cranes and smoke that fade into the haze behind the water."
    }
  ],
  "zones": {
    "complementary": [
      { "x0": 53, "y0": 22, "x1": 69, "y1": 39 }
    ],
    "rowboats": [
      { "x0": 40, "y0": 63, "x1": 56, "y1": 82 },
      { "x0": 22, "y0": 56, "x1": 37, "y1": 69 },
      { "x0": 11, "y0": 50, "x1": 25, "y1": 61 }
    ],
    "mist": [
      { "x0": 4, "y0": 10, "x1": 46, "y1": 48 },
      { "x0": 70, "y0": 32, "x1": 97, "y1": 50 }
    ]
  },
  "closing": "Review Turner’s Slave Ship. How does Monet’s small, sharp orange sun change the feeling of the misty harbor around it?",
  "closingRefs": [
    {
      "link": "Slave Ship",
      "id": "NR-21"
    }
  ],
  "origin": {
    "points": [
      { "label": "Le Havre", "sub": "Harbor, 1872", "lat": 49.4938, "lon": 0.1077, "side": "right" }
    ],
    "map": "public/maps/MO-01.svg",
    "text": "Monet painted the harbor of Le Havre, on the coast of Normandy in northern France. The painting is now in the Musée Marmottan Monet in Paris."
  },
  "backward": {
    "scale": {
      "measurement": "48 × 63 cm (18.9 × 24.8 in): about the size of a standard 18-by-24-inch poster.",
      "setting": "Musée Marmottan Monet, Paris. The painting was stolen from the museum in 1985 and recovered in Corsica in 1990."
    },
    "material": {
      "text": "Oil paint on canvas. In parts of the sky the paint is so thin that the canvas shows through."
    },
    "detailCaption": "Detail: the sun above the cranes and masts of the harbor.",
    "detail2Caption": "Detail: a rowboat beside the sun’s reflection on the water.",
    "synthesis": {
      "subhead": "The painting that named a movement",
      "title": "Impression, Sunrise",
      "text": [
        "Monet grew up in Le Havre, a busy port on the English Channel. In 1872 he returned and painted its harbor at dawn from a window of the Hôtel de l’Amirauté. He chose a working, modern port as his subject, not a scene from history, the Bible or ancient legend.",
        "For years the official Salon in Paris had turned away paintings by Monet and his friends. In April 1874 they organized their own exhibition in the former studio of the photographer Nadar, on the Boulevard des Capucines. The critic Louis Leroy mocked this canvas, writing that half-made wallpaper was more finished, and he named the whole group after its title: the Impressionists. The painters soon took the name as their own, and Impressionism became one of the first great movements of Modern art.",
        "The Academy expected a smooth finish that hid every brushstroke. Monet left his finish rough on purpose, so that the painting would hold one passing moment of morning light. He joined the Romantic painters’ love of light and weather to the Realists’ interest in everyday life, and he set aside the smooth surface the Academy demanded."
      ]
    }
  },
  "imageNote": "Claude Monet’s Impression, Sunrise, in the Musée Marmottan Monet, Paris.",
  "sourceNums": [460, 461]
};
window.DECKS[5].cards[0]=MO01;
