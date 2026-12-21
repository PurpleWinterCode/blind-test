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
LiSA|Gurenge|Demon Slayer
TK from Ling tosite sigure|unravel|Tokyo Ghoul
Yoko Takahashi|A Cruel Angel's Thesis|Neon Genesis Evangelion
Ikimonogakari|Blue Bird|Naruto Shippuden
Linked Horizon|Guren no Yumiya|L'Attaque des Titans
Linked Horizon|Shinzou wo Sasageyo!|L'Attaque des Titans
YUI|Again|Fullmetal Alchemist: Brotherhood
KANA-BOON|Silhouette|Naruto Shippuden
Eve|Kaikai Kitan|Jujutsu Kaisen
YOASOBI|Idol|Oshi no Ko
Hironobu Kageyama|Cha-La Head-Cha-La|Dragon Ball Z
Hiroshi Kitadani|We Are!|One Piece
Kenshi Yonezu|Peace Sign|My Hero Academia
Kenshi Yonezu|KICK BACK|Chainsaw Man
Mrs. GREEN APPLE|Inferno|Fire Force
King Gnu|SPECIALZ|Jujutsu Kaisen
Creepy Nuts|Bling-Bang-Bang-Born|Mashle
Seatbelts|Tank!|Cowboy Bebop
JUDY AND MARY|Sobakasu|Kenshin le vagabond
L'Arc~en~Ciel|Ready Steady Go|Fullmetal Alchemist
ASIAN KUNG-FU GENERATION|Haruka Kanata|Naruto
ASIAN KUNG-FU GENERATION|Rewrite|Fullmetal Alchemist
Kanako Itou|Hacking to the Gate|Steins;Gate
Official HIGE DANdism|Mixed Nuts|Spy x Family
FLOW|COLORS|Code Geass
FLOW|Sign|Naruto Shippuden
UVERworld|Odd Future|My Hero Academia
Minami|Kawaki wo Ameku|Domestic Girlfriend
Hikaru Utada|One Last Kiss|Evangelion 3.0+1.0
` },
{ id: 'jeunesse', name: 'Génériques jeunesse', hint: 'générique', list: `
Bernard Minet|Les Chevaliers du Zodiaque|Les Chevaliers du Zodiaque
Bernard Minet|Dragon Ball Z|Dragon Ball Z
Jean-Jacques Debout|Capitaine Flam|Capitaine Flam
Noam|Goldorak|Goldorak
Claude Lombard|Les Mystérieuses Cités d'or|Les Mystérieuses Cités d'or
Chantal Goya|Bécassine, c'est ma cousine
|Pokémon, attrapez-les tous|Pokémon
|Il était une fois la vie|Il était une fois… la Vie
|Inspecteur Gadget|Inspecteur Gadget
|Les Schtroumpfs|Les Schtroumpfs
|Bob l'éponge|Bob l'éponge
|Totally Spies|Totally Spies!
|Code Lyoko|Code Lyoko
|Les Razmoket|Les Razmoket
|Les Mondes Engloutis|Les Mondes engloutis
` },
{ id: 'series', name: 'Séries', list: `
Ramin Djawadi|Game of Thrones|Game of Thrones
The Rembrandts|I'll Be There for You|Friends
Kyle Dixon|Stranger Things|Stranger Things
Danny Elfman|The Simpsons Theme|Les Simpson
Angelo Badalamenti|Twin Peaks Theme|Twin Peaks
Jace Everett|Bad Things|True Blood
Alabama 3|Woke Up This Morning|Les Soprano
Massive Attack|Teardrop|Dr House
Mark Snow|The X-Files|X-Files
Nick Cave & The Bad Seeds|Red Right Hand|Peaky Blinders
Rodrigo Amarante|Tuyo|Narcos
Manu Pilas|Bella Ciao|La Casa de Papel
Rolfe Kent|Dexter Main Title|Dexter
Ramin Djawadi|Westworld|Westworld
The Cramps|Goo Goo Muck|Mercredi
They Might Be Giants|Boss of Me|Malcolm
Lazlo Bane|Superman|Scrubs
Barenaked Ladies|History of Everything|The Big Bang Theory
Nerf Herder|Buffy the Vampire Slayer Theme|Buffy contre les vampires
Love Spit Love|How Soon Is Now?|Charmed
Remy Zero|Save Me|Smallville
Gavin DeGraw|I Don't Want to Be|Les Frères Scott
Phantom Planet|California|Newport Beach
Kate Bush|Running Up That Hill|Stranger Things
Labrinth|All for Us|Euphoria
Carole King|Where You Lead|Gilmore Girls
Paula Cole|I Don't Want to Wait|Dawson
Murray Gold|Doctor Who Theme|Doctor Who
` },
{ id: 'films', name: 'Films', list: `
Céline Dion|My Heart Will Go On|Titanic
Survivor|Eye of the Tiger|Rocky III
Ray Parker Jr.|Ghostbusters|SOS Fantômes
Berlin|Take My Breath Away|Top Gun
Kenny Loggins|Footloose|Footloose
Kenny Loggins|Danger Zone|Top Gun
Whitney Houston|I Will Always Love You|Bodyguard
Bill Medley|(I've Had) The Time of My Life|Dirty Dancing
Bee Gees|Stayin' Alive|La Fièvre du samedi soir
Adele|Skyfall|Skyfall
Lady Gaga|Shallow|A Star Is Born
Eminem|Lose Yourself|8 Mile
Simple Minds|Don't You (Forget About Me)|The Breakfast Club
Irene Cara|Flashdance... What a Feeling|Flashdance
Huey Lewis & The News|The Power of Love|Retour vers le futur
The Righteous Brothers|Unchained Melody|Ghost
Roy Orbison|Oh, Pretty Woman|Pretty Woman
Dick Dale|Misirlou|Pulp Fiction
Coolio|Gangsta's Paradise|Esprits rebelles
Will Smith|Men in Black|Men in Black
Bryan Adams|(Everything I Do) I Do It for You|Robin des Bois, prince des voleurs
John Williams|Hedwig's Theme|Harry Potter
John Williams|The Imperial March|Star Wars
John Williams|Jurassic Park|Jurassic Park
Klaus Badelt|He's a Pirate|Pirates des Caraïbes
Hans Zimmer|Time|Inception
Yann Tiersen|Comptine d'un autre été|Le Fabuleux Destin d'Amélie Poulain
Simon & Garfunkel|Mrs. Robinson|Le Lauréat
Justin Timberlake|Can't Stop the Feeling!|Les Trolls
Wiz Khalifa|See You Again|Fast & Furious 7
Ryan Gosling|City of Stars|La La Land
` },
{ id: 'disney', name: 'Disney', hint: 'disney', list: `
|Libérée, délivrée|La Reine des neiges
|Hakuna Matata|Le Roi lion
|L'histoire de la vie|Le Roi lion
|Je voudrais déjà être roi|Le Roi lion
|Ce rêve bleu|Aladdin
|Prince Ali|Aladdin
|Sous l'océan|La Petite Sirène
|Partir là-bas|La Petite Sirène
|Il en faut peu pour être heureux|Le Livre de la jungle
|Comme un homme|Mulan
|L'air du vent|Pocahontas
|Histoire éternelle|La Belle et la Bête
|Je suis ton ami|Toy Story
|Le bleu lumière|Vaiana
|Ne parlons pas de Bruno|Encanto
|Soyez prêtes|Le Roi lion
|Bibbidi-Bobbidi-Boo|Cendrillon
|Un jour mon prince viendra|Blanche-Neige et les Sept Nains
|Être un homme comme vous|Le Livre de la jungle
|J'ai un rêve|Raiponce
|L'amour brille sous les étoiles|Le Roi lion
Idina Menzel|Let It Go|La Reine des neiges
Auliʻi Cravalho|How Far I'll Go|Vaiana
Randy Newman|You've Got a Friend in Me|Toy Story
Jessica Darrow|Surface Pressure|Encanto
` },
{ id: 'jv', name: 'Jeux vidéo', list: `
Toby Fox|Megalovania|Undertale
Jonathan Coulton|Still Alive|Portal
Christopher Tin|Baba Yetu|Civilization IV
Jeremy Soule|Dragonborn|Skyrim
Mick Gordon|BFG Division|Doom
C418|Sweden|Minecraft
C418|Wet Hands|Minecraft
Lena Raine|Pigstep|Minecraft
Darren Korb|Build That Wall|Bastion
Nobuo Uematsu|One-Winged Angel|Final Fantasy VII
Jesper Kyd|Ezio's Family|Assassin's Creed II
Gustavo Santaolalla|The Last of Us|The Last of Us
Yoko Shimomura|Dearly Beloved|Kingdom Hearts
Hikaru Utada|Simple And Clean|Kingdom Hearts
Imagine Dragons|Enemy|Arcane
K/DA|POP/STARS|League of Legends
Gareth Coker|Light of Nibel|Ori and the Blind Forest
Austin Wintory|Apotheosis|Journey
Crush 40|Live & Learn|Sonic Adventure 2
Crush 40|Open Your Heart|Sonic Adventure
` },
];
