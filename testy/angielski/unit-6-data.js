'use strict';
const GROUPS={A:'6A · Plany i zmiana wyglądu',B:'6B · Odkładanie na później',C:'6C · Przyszłość i etapy życia',D:'6D · Charakter i emocje',E:'6E · Wygląd i uczucia',F:'6F · Pewność i przewidywanie',G:'6G · Zaproszenia'};
const RAW={A:`ambition|ambicja
annoying|irytujący, denerwujący
appearance|wygląd
arrangement|plan, ustalenie
astronaut|astronauta
babysitting|opieka nad czyimś dzieckiem
bad-tempered|wybuchowy, szybko irytujący się
book a table|zarezerwować stolik
build up your muscles|zbudować, wzmocnić mięśnie
change your look|zmieniać wygląd
come round|wpaść do kogoś
diary|kalendarz, terminarz
distant|daleki
dye your hair|farbować włosy
get a suntan|opalić się
get a piercing|przekłuć sobie np. nos lub brew
get in shape|nabrać formy
get your hair cut|obciąć włosy (u fryzjera)
go out|wyjść z domu
grow your hair long|zapuścić włosy
grow a beard|zapuścić brodę
grow a moustache|zapuścić wąsy
hairdresser's|zakład fryzjerski
impatient|niecierpliwy
intention|zamiar
interview|wywiad
join a gym|zapisać się na siłownię
keen on something|lubiący coś, zainteresowany czymś
lose weight|zrzucić wagę
put on weight|przybrać na wadze
multiplex|multipleks, multikino
reinvent|wymyślić ponownie
shave|golić się
spring cleaning|wiosenne porządki
take care of your hair|dbać o włosy
take care of your skin|dbać o skórę
take up a sport|zacząć uprawiać sport
turn down|odrzucić (np. propozycję)
work on a project|pracować nad projektem`,B:`be about to|mieć właśnie coś zrobić
bedtime|pora snu
biscuit|ciastko, herbatnik
break up|podzielić (np. zadanie na części)
carry on|kontynuować
check out|sprawdzić
clear up|posprzątać
clutter|zbędne przedmioty, rupiecie
come up|podchodzić, zbliżać się
confession|wyznanie
desk|biurko
dreadful|straszny, okropny
exhausted|wykończony, bardzo zmęczony
fail|nie udać się; oblać egzamin
fall into|paść na (np. łóżko)
find out|dowiedzieć się
get on|radzić sobie z czymś, robić postępy
get up|wstawać
give up|zrezygnować, przestać coś robić
glance|zerkać
go back|wracać
hairstyle|uczesanie
highlighter|marker, zakreślacz
ignore|ignorować
in a panic|w panice
landing|półpiętro
look for|szukać
midnight|północ (pora doby)
orange squash|napój z syropu pomarańczowego
pass|zdać (np. egzamin)
peckish|głodnawy
procrastinate|odkładać coś na później
procrastination|zwlekanie
procrastinator|osoba odkładająca wszystko na później
put off|odkładać w czasie
redo|powtarzać, przerabiać, poprawiać
reflection|odbicie
sensible|rozsądny, sensowny
seriously|poważnie
sit an exam|podejść do egzaminu
study plan|plan nauki
telly|telewizor, telewizja (potocznie)
toilet|toaleta
yell|wrzeszczeć, krzyczeć`,C:`buy a house|kupować dom
calculate|kalkulować
celebrate a birthday|obchodzić urodziny
crash|rozbić się, mieć wypadek
evidence|dowód
find a job|znaleźć pracę
get engaged|zaręczyć się
get married|wziąć ślub
go to university|iść na studia
have kids|mieć dzieci
hope|nadzieja
in your early twenties|być tuż po dwudziestce
in your mid-twenties|mieć około 25 lat
in your late twenties|być przed trzydziestką
little kid|mały dzieciak
middle-aged|w średnim wieku
move away from home|wyprowadzić się z domu
move in with friends|zamieszkać z przyjaciółmi
optimist|optymista
optimistic|optymistyczny
pass your driving test|zdać egzamin na prawo jazdy
pessimist|pesymista
pessimistic|pesymistyczny
prediction|przewidywanie, prognoza
rent a flat|wynająć mieszkanie
retire|przejść na emeryturę
retired|emerytowany
settle down|ustatkować się
teenage girl|nastolatka
teenage boy|nastoletni chłopiec
teenager|nastolatek (osoba w wieku 13–19 lat)
vote in elections|głosować w wyborach
young adult|młody dorosły`,D:`adore|uwielbiać
affectionate|czuły, uczuciowy
anxious|niespokojny
become|stać się
calm|spokojny
can't stand|nie móc znieść
cautious|uważny, ostrożny
cheerful|radosny
delighted|zachwycony
depend on something|zależeć od czegoś
disappointed|rozczarowany
do better than|wypaść lepiej niż, poradzić sobie lepiej niż
don't care|nie przejmować się
feel excited about something|czuć się podekscytowanym czymś
feel positive about something|być pozytywnie nastawionym do czegoś
feel like doing something|mieć ochotę coś zrobić
get a bad mark in something|dostać zły stopień z czegoś
get a good mark in something|dostać dobry stopień z czegoś
grow up|dorosnąć
happy|szczęśliwy
hate|nienawidzić
hole|dziura
identical|identyczny; jednojajowy (o bliźniakach)
insecure|niepewny
jump for joy|skakać z radości
life jacket|kamizelka ratunkowa
looking forward to|nie móc się doczekać
loving|kochający
mention|wspominać
miserable|nieszczęśliwy, przygnębiony
on your own|sam, samodzielnie
optimistic|optymistyczny
pessimistic|pesymistyczny
rainbow|tęcza
realist|realista
sad|smutny
self-confident|pewny siebie
sunny|słoneczny
tend to do something|mieć tendencję do robienia czegoś
tense|napięty
upset|zmartwiony, smutny
wet|mokry`,E:`amazed|zdumiony
amazing|niesamowity
beard|broda
bored|znudzony
boring|nudny
delighted|zachwycony
depressed|przygnębiony, w depresji
disappointed|rozczarowany
exactly|dokładnie
excited|podekscytowany
exciting|ekscytujący
exhausted|wykończony, bardzo zmęczony
eyebrow|brew
fair|jasny (o włosach, skórze)
frightened|przestraszony
interested|zainteresowany
mouth|usta
nice|miły, ładny, przyjemny
pale|blady
pierced|przekłuty (np. nos, język)
pleased|zadowolony
relaxed|zrelaksowany
relaxing|relaksujący, odprężający
shoulder|ramię
smile|uśmiech
square|kwadratowy
straight|prosty
stressed|zestresowany
surprise|niespodzianka
surprised|zdziwiony, zaskoczony
surprising|zaskakujący
toe|palec u nogi
wear glasses|nosić okulary
worried|zmartwiony, zaniepokojony`,F:`certainly|z pewnością
definitely|zdecydowanie
disaster|katastrofa, klęska
drive into something|wjechać w coś
driving lesson|lekcja jazdy samochodem
driving licence|prawo jazdy (dokument)
driving test|test na prawo jazdy
lamppost|latarnia uliczna
maybe|być może
perhaps|być może
possible|możliwy
probably|prawdopodobnie
stay away from something|trzymać się z dala od czegoś
storm|burza
theory|teoria
weather forecast|prognoza pogody`,G:`appreciate|doceniać
arrangements|ustalenia, plany
contact details|dane kontaktowe
decline|odmawiać
encourage|zachęcać
have a party|urządzać przyjęcie, imprezę
including|włączając, uwzględniając
just in case|na wszelki wypadek
karaoke|karaoke
make an invitation|przygotować zaproszenie
thank somebody for an invitation|podziękować komuś za zaproszenie
accept an invitation|przyjąć zaproszenie
decline an invitation|odrzucić zaproszenie
persuade|przekonać
thrilled|zachwycony, ogromnie podekscytowany`};
const WORDS=Object.entries(RAW).flatMap(([group,rows])=>rows.split('\n').map((row,i)=>{const [en,pl]=row.split('|');return {id:group+i,group,en,pl}}));
const CONTEXT=[
['A','We need a reservation for dinner. Let’s ___ at the restaurant.','book a table',['join a gym','change your look','grow a beard'],'Book a table to zarezerwować stolik.'],
['A','She wants a different hair colour. She is going to ___.','dye her hair',['grow a beard','get a suntan','shave'],'Dye your hair: farbować włosy. Her oznacza tutaj jej.'],
['A','I want to start playing tennis. I’d like to ___ a sport.','take up',['turn down','put off','find out'],'Take up a sport oznacza zacząć uprawiać sport.'],
['A','He refused the offer: he ___ it down.','turned',['grew','took','put'],'Turn down an offer: odrzucić propozycję. Turned to czas przeszły od turn.'],
['B','Stop delaying your homework. Don’t ___ it off.','put',['get','take','come'],'Put off: odkładać na później.'],
['B','I’m a little hungry, but I don’t need a big meal. I’m ___.','peckish',['exhausted','sensible','dreadful'],'Peckish oznacza głodnawy.'],
['B','Use a ___ to mark the important words in yellow.','highlighter',['reflection','landing','confession'],'Highlighter to zakreślacz.'],
['B','The task is too big. ___ it up into smaller parts.','Break',['Give','Get','Find'],'Break up ma tu znaczenie podzielić, rozbić zadanie na części.'],
['B','Don’t stop now — ___ on with your work.','carry',['give','look','fall'],'Carry on: kontynuować.'],
['B','To discover the answer means to ___ it out.','find',['get','go','sit'],'Find out: dowiedzieć się.'],
['B','Który zwrot oznacza podejść do egzaminu, niezależnie od wyniku?','sit an exam',['pass an exam','fail an exam','put off an exam'],'Sit an exam to podejść do egzaminu; pass an exam to zdać; fail an exam to oblać.'],
['B','I was ___ to leave when the phone rang.','about',['forward','keen','own'],'Be about to: mieć właśnie coś zrobić.'],
['C','At 25, you are in your ___ twenties.','mid',['early','late','middle-aged'],'Mid-twenties oznacza wiek około 25 lat.'],
['C','A person who expects things to go badly is a ___.','pessimist',['optimist','realist','procrastination'],'Pessimist to pesymista, nazwa osoby. Pessimistic to przymiotnik.'],
['C','They have decided to marry, but the wedding is next year. They will get ___ now.','engaged',['retired','married','middle-aged'],'Get engaged: zaręczyć się; get married: wziąć ślub.'],
['C','After finishing school, I want to go to ___ to study medicine.','university',['elections','a flat','a house'],'Go to university: iść na studia.'],
['D','I can’t ___ that noise. It is unbearable.','stand',['adore','mention','become'],'Can’t stand: nie móc znieść.'],
['D','I’m looking forward to ___ you.','seeing',['see','saw','seen'],'Po look forward to używamy formy z -ing: looking forward to seeing you.'],
['D','Do you feel like ___ out tonight?','going',['go','went','gone'],'Feel like doing something: mieć ochotę coś zrobić; po like tutaj forma -ing.'],
['D','It will ___ on the weather. We haven’t decided yet.','depend',['mention','adore','grow'],'Depend on: zależeć od.'],
['D','She is ___: she believes in her abilities.','self-confident',['insecure','miserable','anxious'],'Self-confident: pewny siebie.'],
['D','They look exactly the same: they are ___ twins.','identical',['cautious','sunny','wet'],'Identical twins: bliźnięta jednojajowe.'],
['E','The film was boring, so I felt ___.','bored',['boring','bore','bores'],'Bored opisuje uczucie osoby. Boring opisuje coś, co wywołuje nudę.'],
['E','The news was ___: nobody expected it.','surprising',['surprised','surprise','surprises'],'Surprising opisuje zaskakującą wiadomość; surprised — zaskoczoną osobę.'],
['E','We were ___ about our trip. We couldn’t wait.','excited',['exciting','excite','excites'],'Excited: podekscytowani. Exciting: ekscytujący.'],
['E','The music helped me relax. It was ___.','relaxing',['relaxed','relax','relaxes'],'Relaksująca muzyka: relaxing music; zrelaksowany człowiek: relaxed.'],
['E','He wears ___ because he cannot see well.','glasses',['eyebrows','shoulders','toes'],'Wear glasses: nosić okulary.'],
['F','The ___ says it will rain tomorrow.','weather forecast',['driving licence','driving lesson','lamppost'],'Weather forecast: prognoza pogody.'],
['F','I’m not certain. ___ I’ll come, perhaps I won’t.','Maybe',['Certainly','Definitely','Exactly'],'Maybe i perhaps oznaczają być może.'],
['F','She passed the test and received her driving ___.','licence',['lesson','storm','forecast'],'Driving licence to dokument prawa jazdy; driving test to egzamin.'],
['G','Thank you, but I can’t come. I must ___ the invitation.','decline',['accept','encourage','include'],'Decline an invitation: odrzucić zaproszenie.'],
['G','Take an umbrella ___ it rains.','just in case',['including','certainly','on your own'],'Just in case: na wszelki wypadek; just in case it rains: na wypadek deszczu.'],
['G','Your phone number and email address are your ___.','contact details',['arrangements','predictions','invitations'],'Contact details: dane kontaktowe.'],
['G','Thank you ___ your invitation.','for',['to','at','from'],'Thank somebody for something: podziękować komuś za coś.'],
['G','I tried to ___ her to join us by explaining how much fun it would be.','persuade',['decline','appreciate','ignore'],'Persuade somebody to do something: przekonać kogoś do zrobienia czegoś.']
].map(([group,q,answer,wrong,why],i)=>({id:'ctx'+i,group,q,answer,wrong,why}));
