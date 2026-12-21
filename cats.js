// Catégories prêtes à importer. Une ligne = "Artiste|Titre".
// Artiste vide = recherche par titre seul (avec l'indice "hint" de la catégorie).
// Les titres sont recherchés sur Deezer au moment de l'import ; ceux sans extrait sont ignorés.
window.BT_CATS = [
{ id: '80s', name: 'Années 80', list: `
Michael Jackson|Billie Jean
a-ha|Take On Me
Queen|Another One Bites the Dust
Cyndi Lauper|Girls Just Want to Have Fun
Europe|The Final Countdown
Toto|Africa
Whitney Houston|I Wanna Dance with Somebody
Madonna|Like a Virgin
Bon Jovi|Livin' on a Prayer
Eurythmics|Sweet Dreams
Tears for Fears|Everybody Wants to Rule the World
Dire Straits|Money for Nothing
Prince|Purple Rain
Rick Astley|Never Gonna Give You Up
Kim Wilde|Kids in America
Wham!|Wake Me Up Before You Go-Go
The Police|Every Breath You Take
Guns N' Roses|Sweet Child O' Mine
Kool & The Gang|Celebration
Lionel Richie|All Night Long
Pet Shop Boys|West End Girls
Bananarama|Venus
Desireless|Voyage voyage
Indochine|L'aventurier
Jean-Jacques Goldman|Encore un matin
Daniel Balavoine|L'Aziza
Étienne Daho|Week-end à Rome
Gold|Capitaine abandonné
Images|Les démons de minuit
Début de Soirée|Nuit de folie
Mylène Farmer|Libertine
Téléphone|Un autre monde
Jeanne Mas|En rouge et noir
` },
{ id: '90s', name: 'Années 90', list: `
Nirvana|Smells Like Teen Spirit
Spice Girls|Wannabe
Backstreet Boys|I Want It That Way
Britney Spears|...Baby One More Time
Oasis|Wonderwall
Haddaway|What Is Love
Dr. Alban|It's My Life
Aqua|Barbie Girl
Eiffel 65|Blue
Ricky Martin|Livin' la Vida Loca
Alanis Morissette|Ironic
TLC|No Scrubs
Los Del Rio|Macarena
Vengaboys|Boom, Boom, Boom, Boom
Mr. President|Coco Jamboo
2 Unlimited|No Limit
Snap!|Rhythm Is a Dancer
The Cranberries|Zombie
R.E.M.|Losing My Religion
Lou Bega|Mambo No. 5
Gala|Freed from Desire
Stardust|Music Sounds Better with You
Daft Punk|Around the World
Céline Dion|Pour que tu m'aimes encore
IAM|Je danse le mia
MC Solaar|Bouge de là
Larusso|Tu m'oublieras
Ophélie Winter|Dieu m'a donné la foi
Manau|La tribu de Dana
Pascal Obispo|Lucie
Zebda|Tomber la chemise
Alain Souchon|Foule sentimentale
` },
{ id: '2000s', name: 'Années 2000', list: `
Modjo|Lady
Shakira|Hips Don't Lie
Beyoncé|Crazy in Love
OutKast|Hey Ya!
Black Eyed Peas|I Gotta Feeling
Lady Gaga|Poker Face
Rihanna|Umbrella
Eminem|Without Me
Linkin Park|In the End
Avril Lavigne|Complicated
The Killers|Mr. Brightside
Britney Spears|Toxic
Justin Timberlake|SexyBack
Las Ketchup|Aserejé
Nelly Furtado|Promiscuous
Amy Winehouse|Rehab
Gnarls Barkley|Crazy
Kylie Minogue|Can't Get You Out of My Head
Coldplay|Viva la Vida
Katy Perry|I Kissed a Girl
Kelly Clarkson|Since U Been Gone
Daft Punk|One More Time
Bob Sinclar|Love Generation
Christophe Maé|Mon paradis
Diam's|La boulette
Corneille|Parce qu'on vient de loin
Kyo|Le chemin
Lorie|Près de moi
Superbus|Butterfly
Magic System|Premier gaou
Alizée|Moi... Lolita
Tragédie|Hey Oh
` },
{ id: '2010s', name: 'Années 2010', list: `
Pharrell Williams|Happy
Mark Ronson|Uptown Funk
Stromae|Alors on danse
Stromae|Papaoutai
Adele|Rolling in the Deep
Ed Sheeran|Shape of You
Luis Fonsi|Despacito
PSY|Gangnam Style
Gotye|Somebody That I Used to Know
Daft Punk|Get Lucky
Avicii|Wake Me Up
Indila|Dernière danse
Zaz|Je veux
Kendji Girac|Andalouse
Carly Rae Jepsen|Call Me Maybe
LMFAO|Party Rock Anthem
Imagine Dragons|Believer
Dua Lipa|New Rules
The Weeknd|Blinding Lights
Billie Eilish|bad guy
Angèle|Balance ton quoi
Lilly Wood & The Prick|Prayer in C
Major Lazer|Lean On
Sia|Chandelier
Bruno Mars|Just the Way You Are
Vianney|Pas là
Black M|Sur ma route
Louane|Avenir
Maître Gims|Bella
` },
{ id: 'fr', name: 'Chanson française', list: `
Édith Piaf|La vie en rose
Jacques Brel|Ne me quitte pas
Charles Aznavour|La bohème
Joe Dassin|Les Champs-Élysées
Michel Sardou|Les lacs du Connemara
Claude François|Alexandrie Alexandra
Johnny Hallyday|Allumer le feu
France Gall|Ella, elle l'a
Michel Polnareff|On ira tous au paradis
Serge Gainsbourg|La Javanaise
Renaud|Mistral gagnant
Francis Cabrel|Je l'aime à mourir
Dalida|Laissez-moi danser
Sheila|Spacer
Jean-Jacques Goldman|Quand la musique est bonne
Véronique Sanson|Amoureuse
Indochine|J'ai demandé à la lune
Louise Attaque|J't'emmène au vent
Noir Désir|Le vent nous portera
Patrick Bruel|Casser la voix
Mylène Farmer|Désenchantée
Gilbert Montagné|On va s'aimer
Michel Berger|Le paradis blanc
Julien Clerc|Ma préférence
Christophe|Aline
Hugues Aufray|Santiano
Patrick Sébastien|Les sardines
` },
{ id: 'rapfr', name: 'Rap français', list: `
IAM|L'école du micro d'argent
Suprême NTM|Ma Benz
MC Solaar|Caroline
Booba|DKR
PNL|Au DD
Nekfeu|On verra
Orelsan|Basique
Jul|Tchikita
Ninho|Lettre à une femme
SCH|A7
Sexion d'Assaut|Désolé
Soprano|Cosmo
Diam's|DJ
Kery James|Banlieusards
Lomepal|Trop beau
Damso|Macarena
Naps|La kiffance
Bigflo & Oli|Dommage
Vald|Désaccordé
113|Tonton du bled
Fonky Family|Art de rue
` },
{ id: 'anime', name: 'Animes', list: `
LiSA|Gurenge
TK from Ling tosite sigure|unravel
Yoko Takahashi|A Cruel Angel's Thesis
Ikimonogakari|Blue Bird
Linked Horizon|Guren no Yumiya
Linked Horizon|Shinzou wo Sasageyo!
YUI|Again
KANA-BOON|Silhouette
Eve|Kaikai Kitan
YOASOBI|Idol
Hironobu Kageyama|Cha-La Head-Cha-La
Hiroshi Kitadani|We Are!
Kenshi Yonezu|Peace Sign
Kenshi Yonezu|KICK BACK
Mrs. GREEN APPLE|Inferno
King Gnu|SPECIALZ
Creepy Nuts|Bling-Bang-Bang-Born
Seatbelts|Tank!
JUDY AND MARY|Sobakasu
L'Arc~en~Ciel|Ready Steady Go
ASIAN KUNG-FU GENERATION|Haruka Kanata
ASIAN KUNG-FU GENERATION|Rewrite
Kanako Itou|Hacking to the Gate
Official HIGE DANdism|Mixed Nuts
FLOW|COLORS
FLOW|Sign
UVERworld|Odd Future
Minami|Kawaki wo Ameku
Hikaru Utada|One Last Kiss
` },
{ id: 'jeunesse', name: 'Génériques jeunesse', hint: 'générique', list: `
Bernard Minet|Les Chevaliers du Zodiaque
Bernard Minet|Dragon Ball Z
Jean-Jacques Debout|Capitaine Flam
Noam|Goldorak
Claude Lombard|Les Mystérieuses Cités d'or
Chantal Goya|Bécassine, c'est ma cousine
|Pokémon, attrapez-les tous
|Il était une fois la vie
|Inspecteur Gadget
|Les Schtroumpfs
|Bob l'éponge
|Totally Spies
|Code Lyoko
|Les Razmoket
|Les Mondes Engloutis
` },
{ id: 'series', name: 'Séries', list: `
Ramin Djawadi|Game of Thrones
The Rembrandts|I'll Be There for You
Kyle Dixon|Stranger Things
Danny Elfman|The Simpsons Theme
Angelo Badalamenti|Twin Peaks Theme
Jace Everett|Bad Things
Alabama 3|Woke Up This Morning
Massive Attack|Teardrop
Mark Snow|The X-Files
Nick Cave & The Bad Seeds|Red Right Hand
Rodrigo Amarante|Tuyo
Manu Pilas|Bella Ciao
Rolfe Kent|Dexter Main Title
Ramin Djawadi|Westworld
The Cramps|Goo Goo Muck
They Might Be Giants|Boss of Me
Lazlo Bane|Superman
Barenaked Ladies|History of Everything
Nerf Herder|Buffy the Vampire Slayer Theme
Love Spit Love|How Soon Is Now?
Remy Zero|Save Me
Gavin DeGraw|I Don't Want to Be
Phantom Planet|California
Kate Bush|Running Up That Hill
Labrinth|All for Us
Carole King|Where You Lead
Paula Cole|I Don't Want to Wait
Murray Gold|Doctor Who Theme
` },
{ id: 'films', name: 'Films', list: `
Céline Dion|My Heart Will Go On
Survivor|Eye of the Tiger
Ray Parker Jr.|Ghostbusters
Berlin|Take My Breath Away
Kenny Loggins|Footloose
Kenny Loggins|Danger Zone
Whitney Houston|I Will Always Love You
Bill Medley|(I've Had) The Time of My Life
Bee Gees|Stayin' Alive
Adele|Skyfall
Lady Gaga|Shallow
Eminem|Lose Yourself
Simple Minds|Don't You (Forget About Me)
Irene Cara|Flashdance... What a Feeling
Huey Lewis & The News|The Power of Love
The Righteous Brothers|Unchained Melody
Roy Orbison|Oh, Pretty Woman
Dick Dale|Misirlou
Coolio|Gangsta's Paradise
Will Smith|Men in Black
Bryan Adams|(Everything I Do) I Do It for You
John Williams|Hedwig's Theme
John Williams|The Imperial March
John Williams|Jurassic Park
Klaus Badelt|He's a Pirate
Hans Zimmer|Time
Yann Tiersen|Comptine d'un autre été
Simon & Garfunkel|Mrs. Robinson
Justin Timberlake|Can't Stop the Feeling!
Wiz Khalifa|See You Again
Ryan Gosling|City of Stars
` },
{ id: 'disney', name: 'Disney', hint: 'disney', list: `
|Libérée, délivrée
|Hakuna Matata
|L'histoire de la vie
|Je voudrais déjà être roi
|Ce rêve bleu
|Prince Ali
|Sous l'océan
|Partir là-bas
|Il en faut peu pour être heureux
|Comme un homme
|L'air du vent
|Histoire éternelle
|Je suis ton ami
|Le bleu lumière
|Ne parlons pas de Bruno
|Soyez prêtes
|Bibbidi-Bobbidi-Boo
|Un jour mon prince viendra
|Être un homme comme vous
|J'ai un rêve
|L'amour brille sous les étoiles
Idina Menzel|Let It Go
Auliʻi Cravalho|How Far I'll Go
Randy Newman|You've Got a Friend in Me
Jessica Darrow|Surface Pressure
` },
{ id: 'jv', name: 'Jeux vidéo', list: `
Toby Fox|Megalovania
Jonathan Coulton|Still Alive
Christopher Tin|Baba Yetu
Jeremy Soule|Dragonborn
Mick Gordon|BFG Division
C418|Sweden
C418|Wet Hands
Lena Raine|Pigstep
Darren Korb|Build That Wall
Nobuo Uematsu|One-Winged Angel
Jesper Kyd|Ezio's Family
Gustavo Santaolalla|The Last of Us
Yoko Shimomura|Dearly Beloved
Hikaru Utada|Simple And Clean
Imagine Dragons|Enemy
K/DA|POP/STARS
Gareth Coker|Light of Nibel
Austin Wintory|Apotheosis
Crush 40|Live & Learn
Crush 40|Open Your Heart
` },
];
