// Catégories prêtes à importer. Une ligne = "Artiste|Titre|Œuvre" (l'œuvre est facultative).
// Artiste vide = recherche par titre seul (avec l'indice "hint" de la catégorie).
// Les titres sont recherchés sur Deezer au moment de l'import ; ceux sans extrait sont ignorés.
window.BT_CATS = [
{ id: '80s', name: 'Années 80', list: `
Michael Jackson|Billie Jean
Michael Jackson|Thriller
Michael Jackson|Beat It
Michael Jackson|Bad
a-ha|Take On Me
Queen|Another One Bites the Dust
Queen|Radio Ga Ga
Queen|I Want to Break Free
Cyndi Lauper|Girls Just Want to Have Fun
Cyndi Lauper|Time After Time
Europe|The Final Countdown
Toto|Africa
Whitney Houston|I Wanna Dance with Somebody
Whitney Houston|How Will I Know
Madonna|Like a Virgin
Madonna|Like a Prayer
Madonna|La Isla Bonita
Madonna|Material Girl
Bon Jovi|Livin' on a Prayer
Bon Jovi|You Give Love a Bad Name
Eurythmics|Sweet Dreams
Tears for Fears|Everybody Wants to Rule the World
Tears for Fears|Shout
Dire Straits|Money for Nothing
Dire Straits|Walk of Life
Prince|Purple Rain
Prince|Kiss
Prince|When Doves Cry
Rick Astley|Never Gonna Give You Up
Kim Wilde|Kids in America
Wham!|Wake Me Up Before You Go-Go
Wham!|Last Christmas
George Michael|Careless Whisper
George Michael|Faith
The Police|Every Breath You Take
Guns N' Roses|Sweet Child O' Mine
Guns N' Roses|Welcome to the Jungle
Kool & The Gang|Celebration
Lionel Richie|All Night Long
Lionel Richie|Hello
Pet Shop Boys|West End Girls
Pet Shop Boys|It's a Sin
Bananarama|Venus
Duran Duran|Hungry Like the Wolf
Culture Club|Karma Chameleon
Dead or Alive|You Spin Me Round
Soft Cell|Tainted Love
Depeche Mode|Just Can't Get Enough
Depeche Mode|Personal Jesus
New Order|Blue Monday
The Cure|Just Like Heaven
The Cure|Close to Me
U2|With or Without You
U2|Sunday Bloody Sunday
Van Halen|Jump
Journey|Don't Stop Believin'
Joan Jett & The Blackhearts|I Love Rock 'n' Roll
Pat Benatar|Love Is a Battlefield
Bonnie Tyler|Total Eclipse of the Heart
Bonnie Tyler|Holding Out for a Hero
Belinda Carlisle|Heaven Is a Place on Earth
The Bangles|Walk Like an Egyptian
The Bangles|Eternal Flame
Roxette|The Look
Roxette|Listen to Your Heart
Starship|Nothing's Gonna Stop Us Now
Foreigner|I Want to Know What Love Is
Phil Collins|In the Air Tonight
Phil Collins|Another Day in Paradise
Genesis|Invisible Touch
Billy Idol|White Wedding
Billy Idol|Mony Mony
David Bowie|Let's Dance
Spandau Ballet|True
Alphaville|Forever Young
Alphaville|Big in Japan
Nena|99 Luftballons
Falco|Rock Me Amadeus
Murray Head|One Night in Bangkok
Laura Branigan|Gloria
Irene Cara|Fame
Olivia Newton-John|Physical
Paul Simon|You Can Call Me Al
Peter Gabriel|Sledgehammer
Simply Red|Holding Back the Years
Rick Springfield|Jessie's Girl
Dexys Midnight Runners|Come On Eileen
INXS|Need You Tonight
Def Leppard|Pour Some Sugar on Me
AC/DC|Back in Black
Scorpions|Still Loving You
Desireless|Voyage voyage
Indochine|L'aventurier
Indochine|3e sexe
Jean-Jacques Goldman|Encore un matin
Jean-Jacques Goldman|Je te donne
Daniel Balavoine|L'Aziza
Daniel Balavoine|Tous les cris les S.O.S.
Étienne Daho|Week-end à Rome
Gold|Capitaine abandonné
Images|Les démons de minuit
Début de Soirée|Nuit de folie
Mylène Farmer|Libertine
Mylène Farmer|Pourvu qu'elles soient douces
Téléphone|Un autre monde
Jeanne Mas|En rouge et noir
Jean-Pierre Mader|Macumba
Peter & Sloane|Besoin de rien, envie de toi
Gilbert Montagné|Sous les sunlights des tropiques
Partenaire Particulier|Partenaire particulier
Les Rita Mitsouko|Marcia Baïla
Les Rita Mitsouko|C'est comme ça
Elsa|T'en va pas
Vanessa Paradis|Joe le taxi
Johnny Hallyday|Quelque chose de Tennessee
Michel Sardou|Être une femme
Kaoma|Lambada
Lio|Banana Split
The Human League|Don't You Want Me
Simple Minds|Alive and Kicking
Talk Talk|It's My Life
Tears for Fears|Mad World
Eurythmics|Here Comes the Rain Again
The Cure|Lovesong
Depeche Mode|Never Let Me Down Again
New Order|Bizarre Love Triangle
Echo & the Bunnymen|The Killing Moon
The Smiths|There Is a Light That Never Goes Out
The Smiths|This Charming Man
Siouxsie and the Banshees|Spellbound
Joy Division|Love Will Tear Us Apart
Orchestral Manoeuvres in the Dark|Enola Gay
Visage|Fade to Grey
Ultravox|Vienna
Yazoo|Don't Go
Erasure|A Little Respect
Bronski Beat|Smalltown Boy
Frankie Goes to Hollywood|Relax
Thompson Twins|Hold Me Now
Howard Jones|What Is Love?
Level 42|Lessons in Love
Mr. Mister|Broken Wings
Men at Work|Down Under
The Outfield|Your Love
Huey Lewis & The News|Hip to Be Square
Kajagoogoo|Too Shy
Corey Hart|Sunglasses at Night
Mike + The Mechanics|The Living Years
Talking Heads|Burning Down the House
The B-52's|Love Shack
Billy Ocean|Caribbean Queen
Midnight Oil|Beds Are Burning
Crowded House|Don't Dream It's Over
Tracy Chapman|Fast Car
Suzanne Vega|Tom's Diner
Kate Bush|Babooshka
Sandra|Maria Magdalena
Modern Talking|You're My Heart, You're My Soul
C.C. Catch|I Can Lose My Heart Tonight
Baltimora|Tarzan Boy
Ryan Paris|Dolce Vita
Gazebo|I Like Chopin
Spagna|Call Me
Taxi Girl|Cherchez le garçon
Marc Lavoine|Elle a les yeux revolver
Jean-Luc Lahaye|Femme que j'aime
François Feldman|Les valses de Vienne
Philippe Lafontaine|Cœur de loup
Jakie Quartz|Mise au point
Sabine Paturel|Les bêtises
Caroline Loeb|C'est la ouate
Cookie Dingler|Femme libérée
Elli et Jacno|Main dans la main
Stephan Eicher|Combien de temps
Jean-Patrick Capdevielle|Quand t'es dans le désert
Mylène Farmer|Tristana
Rose Laurens|Africa
` },
{ id: '90s', name: 'Années 90', list: `
Nirvana|Smells Like Teen Spirit
Nirvana|Come as You Are
Spice Girls|Wannabe
Spice Girls|Say You'll Be There
Backstreet Boys|I Want It That Way
Backstreet Boys|Everybody (Backstreet's Back)
NSYNC|Tearin' Up My Heart
Britney Spears|...Baby One More Time
Christina Aguilera|Genie in a Bottle
Oasis|Wonderwall
Oasis|Don't Look Back in Anger
Blur|Song 2
Radiohead|Creep
Haddaway|What Is Love
Dr. Alban|It's My Life
Aqua|Barbie Girl
Eiffel 65|Blue
Ricky Martin|Livin' la Vida Loca
Alanis Morissette|Ironic
Alanis Morissette|You Oughta Know
TLC|No Scrubs
TLC|Waterfalls
Los Del Rio|Macarena
Vengaboys|Boom, Boom, Boom, Boom
Mr. President|Coco Jamboo
2 Unlimited|No Limit
Snap!|Rhythm Is a Dancer
The Cranberries|Zombie
The Cranberries|Linger
R.E.M.|Losing My Religion
Lou Bega|Mambo No. 5
Gala|Freed from Desire
Stardust|Music Sounds Better with You
Daft Punk|Around the World
Mariah Carey|Hero
Mariah Carey|Fantasy
Toni Braxton|Un-Break My Heart
Boyz II Men|End of the Road
Shaggy|Boombastic
Ace of Base|All That She Wants
Ace of Base|The Sign
Corona|The Rhythm of the Night
Culture Beat|Mr. Vain
La Bouche|Be My Lover
Real McCoy|Another Night
Scatman John|Scatman
Ice MC|Think About the Way
Robert Miles|Children
ATB|9 PM (Till I Come)
Fatboy Slim|The Rockafeller Skank
The Prodigy|Firestarter
Chumbawamba|Tubthumping
Hanson|MMMBop
Will Smith|Gettin' Jiggy wit It
2Pac|California Love
The Notorious B.I.G.|Juicy
Dr. Dre|Still D.R.E.
Fugees|Killing Me Softly
Lauryn Hill|Doo Wop (That Thing)
Red Hot Chili Peppers|Californication
Red Hot Chili Peppers|Under the Bridge
Green Day|Basket Case
The Offspring|The Kids Aren't Alright
Metallica|Enter Sandman
Guns N' Roses|November Rain
Natalie Imbruglia|Torn
Cher|Believe
Madonna|Frozen
Madonna|Vogue
Michael Jackson|Black or White
Jamiroquai|Virtual Insanity
Deee-Lite|Groove Is in the Heart
C+C Music Factory|Gonna Make You Sweat
Vanilla Ice|Ice Ice Baby
MC Hammer|U Can't Touch This
Savage Garden|Truly Madly Deeply
Shania Twain|Man! I Feel Like a Woman!
Spin Doctors|Two Princes
4 Non Blondes|What's Up?
No Doubt|Don't Speak
Sinéad O'Connor|Nothing Compares 2 U
Céline Dion|Pour que tu m'aimes encore
IAM|Je danse le mia
MC Solaar|Bouge de là
Larusso|Tu m'oublieras
Ophélie Winter|Dieu m'a donné la foi
Manau|La tribu de Dana
Pascal Obispo|Lucie
Zebda|Tomber la chemise
Alain Souchon|Foule sentimentale
Florent Pagny|Savoir aimer
Lara Fabian|Je t'aime
Patricia Kaas|Mon mec à moi
Worlds Apart|Je te donne
2Be3|Partir un jour
G Squad|Raconte-moi
Allan Théo|Emmène-moi
Les Innocents|L'autre Finistère
Louise Attaque|Ton invitation
Noir Désir|Un jour en France
Matmatah|Lambé an dro
Ménélik|Bye bye
Doc Gynéco|Né ici
Tonton David|Chacun sa route
Khaled|Aïcha
Khaled|Didi
Wes|Alane
Pulp|Common People
Suede|Animal Nitrate
The Verve|Bitter Sweet Symphony
Garbage|Stupid Girl
Portishead|Glory Box
Massive Attack|Unfinished Sympathy
Björk|Army of Me
Placebo|Pure Morning
Supergrass|Alright
The Charlatans|The Only One I Know
Primal Scream|Movin' On Up
The Stone Roses|Love Spreads
Weezer|Say It Ain't So
Bush|Glycerine
Live|Lightning Crashes
Collective Soul|Shine
Counting Crows|Mr. Jones
Third Eye Blind|Semi-Charmed Life
Semisonic|Closing Time
Marcy Playground|Sex and Candy
Fastball|The Way
Eagle-Eye Cherry|Save Tonight
Lighthouse Family|High
Texas|Say What You Want
The Cardigans|Lovefool
Republica|Ready to Go
Everything but the Girl|Missing
Dario G|Sunchyme
Sash!|Ecuador
Alice Deejay|Better Off Alone
Faithless|Insomnia
Moby|Natural Blues
Underworld|Born Slippy .NUXX
The Chemical Brothers|Block Rockin' Beats
Blackstreet|No Diggity
Warren G|Regulate
Montell Jordan|This Is How We Do It
Des'ree|You Gotta Be
Twenty 4 Seven|Slave to the Music
Captain Hollywood Project|More and More
Fun Factory|Close to You
Masterboy|Feel the Heat of the Night
Native|Tu planes sur moi
Mylène Farmer|L'âme-stram-gram
Liane Foly|Au fur et à mesure
Pow woW|Le chat
Jordy|Dur dur d'être bébé !
Faudel|Tellement N'Brick
Rachid Taha|Ya Rayah
Garou|Belle
Hélène Ségara|Il y a trop de gens qui t'aiment
Hélène|Je m'appelle Hélène
` },
{ id: '2000s', name: 'Années 2000', list: `
Modjo|Lady
Shakira|Hips Don't Lie
Shakira|Whenever, Wherever
Beyoncé|Crazy in Love
Beyoncé|Single Ladies (Put a Ring on It)
Destiny's Child|Survivor
OutKast|Hey Ya!
Black Eyed Peas|I Gotta Feeling
Black Eyed Peas|Where Is the Love?
Lady Gaga|Poker Face
Lady Gaga|Bad Romance
Lady Gaga|Just Dance
Rihanna|Umbrella
Rihanna|Don't Stop the Music
Rihanna|SOS
Eminem|Without Me
Eminem|The Real Slim Shady
50 Cent|In da Club
Usher|Yeah!
Nelly|Hot in Herre
Sean Paul|Get Busy
Sean Paul|Temperature
Christina Aguilera|Dirrty
P!nk|Get the Party Started
Gwen Stefani|Hollaback Girl
Timbaland|Apologize
Akon|Lonely
Linkin Park|In the End
Linkin Park|Numb
Evanescence|Bring Me to Life
The White Stripes|Seven Nation Army
Franz Ferdinand|Take Me Out
Arctic Monkeys|I Bet You Look Good on the Dancefloor
Muse|Supermassive Black Hole
Coldplay|Viva la Vida
Coldplay|Clocks
Coldplay|Yellow
Green Day|Boulevard of Broken Dreams
Red Hot Chili Peppers|Can't Stop
System of a Down|Chop Suey!
Gorillaz|Feel Good Inc.
Gorillaz|Clint Eastwood
Daft Punk|One More Time
Daft Punk|Harder, Better, Faster, Stronger
David Guetta|Love Is Gone
David Guetta|When Love Takes Over
Bob Sinclar|Love Generation
Eric Prydz|Call on Me
Benny Benassi|Satisfaction
Mika|Relax, Take It Easy
Mika|Grace Kelly
James Blunt|You're Beautiful
Leona Lewis|Bleeding Love
Duffy|Mercy
Amy Winehouse|Rehab
Amy Winehouse|Back to Black
Alicia Keys|Fallin'
Kylie Minogue|Can't Get You Out of My Head
Sugababes|Push the Button
Las Ketchup|Aserejé
Enrique Iglesias|Hero
Kanye West|Stronger
Kanye West|Gold Digger
Missy Elliott|Get Ur Freak On
Jennifer Lopez|Jenny from the Block
Kelis|Milkshake
Crazy Frog|Axel F
O-Zone|Dragostea din tei
Craig David|7 Days
Nelly Furtado|Promiscuous
Nelly Furtado|Maneater
Justin Timberlake|SexyBack
Justin Timberlake|Cry Me a River
Britney Spears|Toxic
Britney Spears|Oops!... I Did It Again
Avril Lavigne|Complicated
Avril Lavigne|Sk8er Boi
Avril Lavigne|Girlfriend
The Pussycat Dolls|Don't Cha
The Killers|Mr. Brightside
The Killers|Somebody Told Me
Kings of Leon|Sex on Fire
MGMT|Kids
Empire of the Sun|Walking on a Dream
Justice|D.A.N.C.E.
Shaggy|It Wasn't Me
Gnarls Barkley|Crazy
Katy Perry|I Kissed a Girl
Kelly Clarkson|Since U Been Gone
Ilona Mitrecey|Un monde parfait
Jenifer|Au soleil
Nolwenn Leroy|Cassé
Grégoire|Toi + Moi
Christophe Willem|Double je
Amel Bent|Ma philosophie
Sinsemilia|Tout le bonheur du monde
Raphaël|Caravane
Calogero|En apesanteur
Bénabar|Le dîner
Mickey 3D|Respire
Saez|Jeune et con
Shy'm|Femme de couleur
K-Maro|Femme like U
M. Pokora|Elle me contrôle
Christophe Maé|Mon paradis
Diam's|La boulette
Corneille|Parce qu'on vient de loin
Kyo|Le chemin
Lorie|Près de moi
Superbus|Butterfly
Magic System|Premier gaou
Alizée|Moi... Lolita
Tragédie|Hey Oh
Keane|Somewhere Only We Know
Snow Patrol|Chasing Cars
Razorlight|America
The Kooks|Naive
Bloc Party|Banquet
Yeah Yeah Yeahs|Maps
The Ting Tings|That's Not My Name
Lily Allen|Smile
Kate Nash|Foundations
Corinne Bailey Rae|Put Your Records On
KT Tunstall|Suddenly I See
Natasha Bedingfield|Unwritten
Scissor Sisters|I Don't Feel Like Dancin'
Basement Jaxx|Where's Your Head At
Röyksopp|Eple
Air|Cherry Blossom Girl
Phoenix|1901
Alex Gaudino|Destination Calabria
Mylo|Drop the Pressure
Fedde le Grand|Put Your Hands Up for Detroit
Wiley|Wearing My Rolex
Dizzee Rascal|Dance wiv Me
Lumidee|Never Leave You (Uh Oooh, Uh Oooh)
Ciara|Goodies
Ne-Yo|So Sick
Chris Brown|Run It!
Daniel Powter|Bad Day
Train|Drops of Jupiter
Vanessa Carlton|A Thousand Miles
Michelle Branch|Everywhere
Jason Mraz|I'm Yours
Plain White T's|Hey There Delilah
Hoobastank|The Reason
Lifehouse|You and Me
Kyo|Dernière danse
Superbus|Lola
Calogero|Face à la mer
Yannick Noah|Aux arbres citoyens
Tété|À la faveur de l'automne
Bénabar|L'effet papillon
Thomas Dutronc|J'aime plus Paris
Renan Luce|Les voisins
Cali|C'est quand le bonheur ?
Camille|Ta douleur
Olivia Ruiz|J'traîne des pieds
Vincent Delerm|Fanny Ardant et moi
Anaïs|Mon cœur, mon amour
Emma Daumas|Tu seras
Bratisla Boys|Stach Stach
` },
{ id: '2010s', name: 'Années 2010', list: `
Pharrell Williams|Happy
Mark Ronson|Uptown Funk
Stromae|Alors on danse
Stromae|Papaoutai
Stromae|Formidable
Stromae|Tous les mêmes
Adele|Rolling in the Deep
Adele|Someone Like You
Adele|Hello
Ed Sheeran|Shape of You
Ed Sheeran|Perfect
Ed Sheeran|Thinking Out Loud
Luis Fonsi|Despacito
PSY|Gangnam Style
Gotye|Somebody That I Used to Know
Daft Punk|Get Lucky
Avicii|Wake Me Up
Avicii|Levels
Rihanna|We Found Love
Rihanna|Diamonds
Katy Perry|Firework
Katy Perry|Roar
Taylor Swift|Shake It Off
Taylor Swift|Blank Space
Bruno Mars|Just the Way You Are
Bruno Mars|Locked Out of Heaven
Bruno Mars|24K Magic
Justin Bieber|Sorry
Justin Bieber|Baby
Calvin Harris|Summer
Calvin Harris|This Is What You Came For
David Guetta|Titanium
Swedish House Mafia|Don't You Worry Child
Martin Garrix|Animals
Kygo|Firestone
Clean Bandit|Rather Be
Sia|Chandelier
Sia|Cheap Thrills
OneRepublic|Counting Stars
Imagine Dragons|Believer
Imagine Dragons|Radioactive
Imagine Dragons|Thunder
Coldplay|Paradise
Coldplay|A Sky Full of Stars
Maroon 5|Moves like Jagger
Lady Gaga|Born This Way
Drake|Hotline Bling
Drake|God's Plan
Kendrick Lamar|HUMBLE.
Post Malone|Circles
Billie Eilish|bad guy
Billie Eilish|lovely
Lewis Capaldi|Someone You Loved
Shawn Mendes|Treat You Better
Camila Cabello|Havana
Ariana Grande|thank u, next
Ariana Grande|7 rings
Lorde|Royals
Lana Del Rey|Video Games
Arctic Monkeys|Do I Wanna Know?
The Lumineers|Ho Hey
Mumford & Sons|Little Lion Man
Of Monsters and Men|Little Talks
Foster the People|Pumped Up Kicks
Macklemore & Ryan Lewis|Thrift Shop
Macklemore & Ryan Lewis|Can't Hold Us
Meghan Trainor|All About That Bass
Sam Smith|Stay with Me
Hozier|Take Me to Church
Twenty One Pilots|Stressed Out
MAGIC!|Rude
DNCE|Cake by the Ocean
Shakira|Waka Waka (This Time for Africa)
Carly Rae Jepsen|Call Me Maybe
LMFAO|Party Rock Anthem
Dua Lipa|New Rules
The Weeknd|Blinding Lights
Major Lazer|Lean On
J Balvin|Mi Gente
Alvaro Soler|Sofia
Alvaro Soler|El mismo sol
Lost Frequencies|Are You with Me
Lilly Wood & The Prick|Prayer in C
The Avener|Fade Out Lines
Ofenbach|Be Mine
Petit Biscuit|Sunset Lover
Feder|Goodbye
Jain|Makeba
Jain|Come
Indila|Dernière danse
Indila|Tourner dans le vide
Christine and the Queens|Saint Claude
Zaz|Je veux
Zaz|On ira
Kendji Girac|Andalouse
Kendji Girac|Color Gitano
Maître Gims|Bella
Maître Gims|Est-ce que tu m'aimes ?
Maître Gims|J'me tire
Black M|Sur ma route
Louane|Avenir
Louane|Jour 1
Vianney|Pas là
Vianney|Je m'en vais
Amir|J'ai cherché
Julien Doré|Le lac
Kids United|On écrit sur les murs
Tal|Le passé
Angèle|Balance ton quoi
Angèle|Tout oublier
Dadju|Reine
Aya Nakamura|Djadja
Clara Luciani|La grenade
Two Door Cinema Club|What You Know
The xx|Intro
Bastille|Pompeii
alt-J|Breezeblocks
Tame Impala|The Less I Know the Better
Glass Animals|Gooey
Vance Joy|Riptide
George Ezra|Budapest
Rag'n'Bone Man|Human
James Bay|Hold Back the River
Passenger|Let Her Go
Milky Chance|Stolen Dance
Asaf Avidan|Reckoning Song
Klingande|Jubel
Lykke Li|I Follow Rivers
Woodkid|Run Boy Run
London Grammar|Strong
Disclosure|Latch
Rudimental|Feel the Love
Duke Dumont|Need U (100%)
Years & Years|King
Marina and the Diamonds|Primadonna
Grimes|Oblivion
CHVRCHES|The Mother We Share
M83|Midnight City
Foals|My Number
KALEO|Way Down We Go
Portugal. The Man|Feel It Still
Cage the Elephant|Cigarette Daydreams
The Neighbourhood|Sweater Weather
Kodaline|All I Want
Ben Howard|Only Love
Sigrid|Strangers
Tove Lo|Habits (Stay High)
Fauve|Blizzard
La Femme|Sur la planche
Juliette Armanet|L'amour en solitaire
Eddy de Pretto|Kid
Therapie Taxi|Hit Sale
Fakear|La lune rousse
Møme|Aloha
Synapson|All in You
Boulevard des Airs|Bruxelles
Jeanne Added|A War Is Coming
Hoshi|Ta marinière
Gauvain Sers|Pourvu
Brigitte|À bouche que veux-tu
Cœur de pirate|Comme des enfants
` },
{ id: 'fr', name: 'Chanson française', list: `
Édith Piaf|La vie en rose
Édith Piaf|Non, je ne regrette rien
Édith Piaf|L'hymne à l'amour
Édith Piaf|Milord
Jacques Brel|Ne me quitte pas
Jacques Brel|Amsterdam
Jacques Brel|Le plat pays
Jacques Brel|Quand on n'a que l'amour
Charles Aznavour|La bohème
Charles Aznavour|Emmenez-moi
Charles Aznavour|Hier encore
Charles Aznavour|For me formidable
Joe Dassin|Les Champs-Élysées
Joe Dassin|L'été indien
Joe Dassin|Et si tu n'existais pas
Joe Dassin|Siffler sur la colline
Michel Sardou|Les lacs du Connemara
Michel Sardou|Je vais t'aimer
Michel Sardou|La maladie d'amour
Claude François|Alexandrie Alexandra
Claude François|Comme d'habitude
Claude François|Le téléphone pleure
Claude François|Belles ! Belles ! Belles !
Johnny Hallyday|Allumer le feu
Johnny Hallyday|Que je t'aime
Johnny Hallyday|Gabrielle
Johnny Hallyday|Je te promets
France Gall|Ella, elle l'a
France Gall|Résiste
France Gall|Évidemment
France Gall|Il jouait du piano debout
Michel Polnareff|On ira tous au paradis
Michel Polnareff|Lettre à France
Michel Polnareff|Love Me, Please Love Me
Serge Gainsbourg|La Javanaise
Serge Gainsbourg|Couleur café
Renaud|Mistral gagnant
Renaud|Laisse béton
Renaud|Morgane de toi
Francis Cabrel|Je l'aime à mourir
Francis Cabrel|Petite Marie
Francis Cabrel|La corrida
Dalida|Laissez-moi danser
Dalida|Paroles, paroles
Dalida|Gigi l'amoroso
Dalida|Il venait d'avoir 18 ans
Sheila|Spacer
Sheila|L'école est finie
Sylvie Vartan|La plus belle pour aller danser
Françoise Hardy|Tous les garçons et les filles
Jacques Dutronc|Il est cinq heures, Paris s'éveille
Jacques Dutronc|Les cactus
Georges Brassens|Les copains d'abord
Georges Brassens|La mauvaise réputation
Yves Montand|Les feuilles mortes
Charles Trenet|La mer
Charles Trenet|Y'a d'la joie
Barbara|L'aigle noir
Léo Ferré|Avec le temps
Jean Ferrat|La montagne
Nino Ferrer|Le Sud
Michel Fugain|Une belle histoire
Julien Clerc|Ma préférence
Julien Clerc|Femmes... je vous aime
Alain Souchon|Allô maman bobo
Laurent Voulzy|Rockollection
Alain Bashung|La nuit je mens
Daniel Balavoine|Le chanteur
Jean-Jacques Goldman|Quand la musique est bonne
Jean-Jacques Goldman|Je marche seul
Jean-Jacques Goldman|Là-bas
Céline Dion|S'il suffisait d'aimer
Patricia Kaas|Mademoiselle chante le blues
Mylène Farmer|Désenchantée
Mylène Farmer|Sans contrefaçon
Christophe|Aline
Christophe|Les mots bleus
Gérard Lenorman|La ballade des gens heureux
Mike Brant|Laisse-moi t'aimer
Pierre Bachelet|Elle est d'ailleurs
Pierre Bachelet|Les corons
Hervé Vilard|Capri c'est fini
Claude Nougaro|Toulouse
Henri Salvador|Jardin d'hiver
Yves Duteil|Prendre un enfant
Maxime Le Forestier|San Francisco
Jean-Louis Aubert|Voilà, c'est fini
Téléphone|New York avec toi
Jacques Higelin|Champagne
Zazie|Je suis un homme
-M-|Machistador
Carla Bruni|Quelqu'un m'a dit
Véronique Sanson|Amoureuse
Indochine|J'ai demandé à la lune
Louise Attaque|J't'emmène au vent
Noir Désir|Le vent nous portera
Patrick Bruel|Casser la voix
Gilbert Montagné|On va s'aimer
Michel Berger|Le paradis blanc
Hugues Aufray|Santiano
Patrick Sébastien|Les sardines
@Barbara #12
@Léo Ferré #12
@Boris Vian #10
@Serge Reggiani #12
@Juliette Gréco #10
@Bourvil #10
@Georges Moustaki #10
@Gilbert Bécaud #12
@Michel Delpech #12
@Serge Lama #10
@Hubert-Félix Thiéfaine #12
@Alain Bashung #12
@Benjamin Biolay #10
@Dominique A #10
@Thomas Fersen #10
@Juliette #10
@Arthur H #10
@CharlElie Couture #8
@William Sheller #12
@Michel Jonasz #12
@Yves Simon #8
@Jacques Higelin #12
@Claude Nougaro #12
@Nino Ferrer #12
@Christophe #12
@Maxime Le Forestier #12
@Julien Clerc #12
@Véronique Sanson #12
@Alain Souchon #12
@Laurent Voulzy #12
@Francis Cabrel #12
@Renaud #12
@Georges Brassens #12
@Jean Ferrat #12
@Charles Aznavour #12
@Jacques Brel #12
@Édith Piaf #12
@Henri Salvador #10
@Camille #10
@Vincent Delerm #8
` },
{ id: 'rapfr', name: 'Rap & urbain français', list: `
IAM|L'école du micro d'argent
IAM|Petit frère
IAM|Demain, c'est loin
IAM|Nés sous la même étoile
Suprême NTM|Ma Benz
Suprême NTM|Seine-Saint-Denis Style
Suprême NTM|That's My People
Suprême NTM|Laisse pas traîner ton fils
MC Solaar|Caroline
MC Solaar|Nouveau western
MC Solaar|Victime de la mode
Booba|DKR
Booba|Pitbull
Booba|Validée
Booba|Boulbi
Booba|Ouest Side
PNL|Au DD
PNL|Le monde ou rien
PNL|Deux frères
PNL|J'suis QLF
Nekfeu|On verra
Nekfeu|Ma dope
Nekfeu|Égérie
Nekfeu|Princesse
Orelsan|Basique
Orelsan|La terre est ronde
Orelsan|Tout va bien
Orelsan|La quête
Orelsan|Ils sont cools
Orelsan|San
Jul|Tchikita
Jul|On m'appelle l'ovni
Jul|Ma jolie
Jul|Wesh alors
13 Organisé|Bande organisée
Ninho|Lettre à une femme
Ninho|Jefe
Ninho|Goutte d'eau
Ninho|Maman ne le sait pas
SCH|A7
Sexion d'Assaut|Désolé
Sexion d'Assaut|Ma direction
Sexion d'Assaut|Avant qu'elle parte
Soprano|Cosmo
Soprano|Hiro
Soprano|À la bien
Diam's|DJ
Diam's|Jeune demoiselle
Diam's|Ma France à moi
Diam's|Confessions nocturnes
Kery James|Banlieusards
Kery James|Lettre à la République
Lomepal|Trop beau
Lomepal|Yeux disent
Damso|Macarena
Damso|Feu de bois
Damso|Julien
Naps|La kiffance
Gazo|Die
Bigflo & Oli|Dommage
Bigflo & Oli|Je suis
Bigflo & Oli|Plus tard
Vald|Désaccordé
Vald|Eurotrap
Vald|Bonjour
113|Tonton du bled
113|Les Princes de la ville
Fonky Family|Art de rue
Oxmo Puccino|L'enfant seul
Rohff|Qui est l'exemple
Sniper|Gravé dans la roche
Mafia K'1 Fry|Pour ceux
Passi|Je zappe et je mate
Ärsenik|Boxe avec les mots
Saïan Supa Crew|Angela
La Fouine|Du ferme
Sinik|Je réalise
Maes|Madrina
Heuss L'enfoiré|Khapta
Niska|Réseaux
Kaaris|Zoo
Soolking|Dalida
Tiakola|Meuda
Koba LaD|RR 9.1
Disiz|J'pète les plombs
Youssoupha|Dreamin
MHD|Afro Trap Part. 3
Alliance Ethnik|Simple et funky
Ideal J|Hardcore
Psy 4 de la Rime|Le son des bandits
Keny Arkana|La rage
Kamini|Marly-Gomont
Sefyu|En noir et blanc
Aya Nakamura|Pookie
Aya Nakamura|Copines
Maître Gims|Sapés comme jamais
Dadju|Jaloux
Naza|Joli bébé
Tayc|N'y pense plus
Vegedream|Ramenez la coupe à la maison
KeBlack|Bazardée
@IAM #12
@Suprême NTM #12
@MC Solaar #12
@Oxmo Puccino #12
@Lunatic #8
@Booba #12
@Rohff #12
@La Fouine #10
@Sexion d'Assaut #10
@Kery James #12
@Youssoupha #12
@Médine #10
@Nekfeu #12
@Orelsan #12
@Lomepal #12
@Damso #12
@PNL #12
@Jul #12
@Ninho #12
@SCH #12
@Niska #10
@Kaaris #10
@Alpha Wann #10
@Freeze Corleone #10
@Laylow #10
@Hamza #10
@Josman #10
@Dinos #10
@Vald #12
@Georgio #10
@Disiz #12
@Akhenaton #10
@Fonky Family #10
@Ärsenik #8
@Shurik'n #8
@Psy 4 de la Rime #8
@Keny Arkana #10
@Sniper #10
@113 #10
@Gims #12
` },
{ id: 'anime', name: 'Animes', list: `
LiSA|Gurenge|Demon Slayer
LiSA|Homura|Demon Slayer : Le train de l'infini
LiSA|crossing field|Sword Art Online
LiSA|ADAMAS|Sword Art Online: Alicization
Aimer|Zankyosanka|Demon Slayer
Aimer|Brave Shine|Fate/stay night: Unlimited Blade Works
TK from Ling tosite sigure|unravel|Tokyo Ghoul
amazarashi|Kisetsu wa Tsugitsugi Shindeiku|Tokyo Ghoul √A
Cö shu Nie|asphyxia|Tokyo Ghoul:re
Yoko Takahashi|A Cruel Angel's Thesis|Neon Genesis Evangelion
Hikaru Utada|One Last Kiss|Evangelion 3.0+1.0
Hikaru Utada|Beautiful World|Evangelion 1.0
Hikaru Utada|Sakura Nagashi|Evangelion 3.0
Ikimonogakari|Blue Bird|Naruto Shippuden
Ikimonogakari|Hotaru no Hikari|Naruto Shippuden
KANA-BOON|Silhouette|Naruto Shippuden
FLOW|Sign|Naruto Shippuden
FLOW|GO!!!|Naruto
NICO Touches the Walls|Diver|Naruto Shippuden
ASIAN KUNG-FU GENERATION|Haruka Kanata|Naruto
Little by Little|Kanashimi wo Yasashisa ni|Naruto
Linked Horizon|Guren no Yumiya|L'Attaque des Titans
Linked Horizon|Shinzou wo Sasageyo!|L'Attaque des Titans
Linked Horizon|Jiyuu no Tsubasa|L'Attaque des Titans
SiM|The Rumbling|L'Attaque des Titans
Shinsei Kamattechan|My War|L'Attaque des Titans
Hiroyuki Sawano|Bauklötze|L'Attaque des Titans
YUI|Again|Fullmetal Alchemist: Brotherhood
SID|Uso|Fullmetal Alchemist: Brotherhood
Sukima Switch|Golden Time Lover|Fullmetal Alchemist: Brotherhood
L'Arc~en~Ciel|Ready Steady Go|Fullmetal Alchemist
ASIAN KUNG-FU GENERATION|Rewrite|Fullmetal Alchemist
Porno Graffitti|Melissa|Fullmetal Alchemist
Nana Kitade|Kesenai Tsumi|Fullmetal Alchemist
Eve|Kaikai Kitan|Jujutsu Kaisen
King Gnu|SPECIALZ|Jujutsu Kaisen
King Gnu|Ichizu|Jujutsu Kaisen 0
Who-ya Extended|VIVID VICE|Jujutsu Kaisen
Hitsujibungaku|More Than Words|Jujutsu Kaisen
YOASOBI|Idol|Oshi no Ko
YOASOBI|Yuusha|Frieren
YOASOBI|Kaibutsu|Beastars
Hironobu Kageyama|Cha-La Head-Cha-La|Dragon Ball Z
Hironobu Kageyama|We Gotta Power|Dragon Ball Z
Hiroki Takahashi|Makafushigi Adventure!|Dragon Ball
FIELD OF VIEW|Dan Dan Kokoro Hikareteku|Dragon Ball GT
Hiroshi Kitadani|We Are!|One Piece
Hiroshi Kitadani|We Go!|One Piece
Hiroshi Kitadani|Over the Top|One Piece
Bon-Bon Blanco|Bon Voyage!|One Piece
TVXQ|Share the World|One Piece
Ado|New Genesis|One Piece Film: Red
Kenshi Yonezu|Peace Sign|My Hero Academia
Porno Graffitti|The Day|My Hero Academia
UVERworld|Odd Future|My Hero Academia
Kenshi Yonezu|KICK BACK|Chainsaw Man
Mrs. GREEN APPLE|Inferno|Fire Force
Creepy Nuts|Bling-Bang-Bang-Born|Mashle
Seatbelts|Tank!|Cowboy Bebop
JUDY AND MARY|Sobakasu|Kenshin le vagabond
Kanako Itou|Hacking to the Gate|Steins;Gate
Official HIGE DANdism|Mixed Nuts|Spy x Family
FLOW|COLORS|Code Geass
Minami|Kawaki wo Ameku|Domestic Girlfriend
SPYAIR|Imagination|Haikyu!!
BURNOUT SYNDROMES|Hikariare|Haikyu!!
Kalafina|Magia|Puella Magi Madoka Magica
ClariS|Connect|Puella Magi Madoka Magica
fripSide|only my railgun|A Certain Scientific Railgun
GRANRODEO|Can Do|Kuroko's Basketball
T.M.Revolution|Invoke|Mobile Suit Gundam SEED
MAN WITH A MISSION|Raise Your Flag|Mobile Suit Gundam: Iron-Blooded Orphans
ORANGE RANGE|Asterisk|Bleach
UVERworld|D-tecnoLife|Bleach
HIGH and MIGHTY COLOR|Ichirin no Hana|Bleach
YUI|Rolling Star|Bleach
Survive Said The Prophet|Mukanjyo|Banana Fish
Kevin Penkin|Hanezeve Caradhina|Made in Abyss
Lia|Toki wo Kizamu Uta|Clannad After Story
supercell|My Dearest|Guilty Crown
EGOIST|The Everlasting Guilty Crown|Guilty Crown
Galileo Galilei|Aoi Shiori|AnoHana
ASIAN KUNG-FU GENERATION|Re:Re:|Erased
DOES|Donten|Gintama
SPYAIR|Sakura Mitsutsuki|Gintama
Shoko Nakagawa|Sorairo Days|Gurren Lagann
Megumi Hayashibara|Give a Reason|Slayers Next
RADWIMPS|Zenzenzense|Your Name
RADWIMPS|Sparkle|Your Name
RADWIMPS|Grand Escape|Les Enfants du temps
Joe Hisaishi|Merry-Go-Round of Life|Le Château ambulant
Joe Hisaishi|One Summer's Day|Le Voyage de Chihiro
Joe Hisaishi|Princess Mononoke|Princesse Mononoké
Joe Hisaishi|The Path of the Wind|Mon voisin Totoro
Azumi Inoue|Kimi wo Nosete|Le Château dans le ciel
Azumi Inoue|Sanpo|Mon voisin Totoro
Yumi Arai|Rouge no Dengon|Kiki la petite sorcière
Yumi Arai|Yasashisa ni Tsutsumareta nara|Kiki la petite sorcière
Hikaru Utada|Simple And Clean|Kingdom Hearts
Origa|Inner Universe|Ghost in the Shell: Stand Alone Complex
Seatbelts|The Real Folk Blues|Cowboy Bebop
Origa|Rise|Ghost in the Shell: S.A.C. 2nd GIG
Mika Nakashima|Glamorous Sky|NANA
Anna Tsuchiya|Rose|NANA
Aqua Timez|Alones|Bleach
the pillows|Ride on Shooting Star|FLCL
the pillows|Little Busters|FLCL
Do As Infinity|Fukai Mori|InuYasha
V6|Change the World|InuYasha
Every Little Thing|Grip!|InuYasha
Tia|Deal with the Devil|Kakegurui
Yousei Teikoku|Kuusou Mesorogiwi|Mirai Nikki
Ling tosite sigure|Abnormalize|Psycho-Pass
EGOIST|Namae no Nai Kaibutsu|Psycho-Pass
ZAQ|Sparkling Daydream|Chūnibyō
May'n|Lion|Macross Frontier
Yuki Kajiura|Swordland|Sword Art Online
Kalafina|Oblivious|Kara no Kyōkai
Aimer|Ref:rain|Koi wa Ameagari no You ni
Aimer|Deep down|Chainsaw Man
Vaundy|Todome no Ichigeki|Spy x Family
TOOBOE|Chainsaw Blood|Chainsaw Man
Maximum the Hormone|Zetsubou Billy|Death Note
NIGHTMARE|the WORLD|Death Note
NIGHTMARE|Alumina|Death Note
Hiroyuki Sawano|Vogel im Käfig|L'Attaque des Titans
Hiroyuki Sawano|Call Your Name|L'Attaque des Titans
Hiroyuki Sawano|aLIEz|Aldnoah.Zero
Hiroyuki Sawano|Before My Body Is Dry|Kill la Kill
Eir Aoi|Sirius|Kill la Kill
Eir Aoi|Innocence|Sword Art Online
Taku Iwasaki|Libera Me From Hell|Gurren Lagann
Loren & Mash|Thanatos -If I Can't Be Yours-|The End of Evangelion
Takayoshi Tanimoto|Dragon Soul|Dragon Ball Kai
GENERATIONS from EXILE TRIBE|Hard Knock Days|One Piece
D-51|Brand New World|One Piece
Aya Hirano|Hare Hare Yukai|La Mélancolie de Haruhi Suzumiya
Aya Hirano|God Knows...|La Mélancolie de Haruhi Suzumiya
Hōkago Tea Time|Don't say "lazy"|K-On!
Hōkago Tea Time|Cagayake! Girls|K-On!
μ's|Snow Halation|Love Live!
Konomi Suzuki|This game|No Game No Life
Konomi Suzuki|Redo|Re:Zero
MYTH & ROID|Paradisus-Paradoxum|Re:Zero
fhána|Aozora no Rhapsody|Miss Kobayashi's Dragon Maid
` },
{ id: 'jeunesse', name: 'Génériques jeunesse', hint: 'générique', list: `
Bernard Minet|Les Chevaliers du Zodiaque|Les Chevaliers du Zodiaque
Bernard Minet|Dragon Ball Z|Dragon Ball Z
Ariane|Dragon Ball|Dragon Ball
Jean-Jacques Debout|Capitaine Flam|Capitaine Flam
Noam|Goldorak|Goldorak
Claude Lombard|Les Mystérieuses Cités d'or|Les Mystérieuses Cités d'or
Chantal Goya|Bécassine, c'est ma cousine
|Pokémon, attrapez-les tous|Pokémon
|Il était une fois la vie|Il était une fois… la Vie
|Il était une fois l'Homme|Il était une fois… l'Homme
|Inspecteur Gadget|Inspecteur Gadget
|Les Schtroumpfs|Les Schtroumpfs
|Bob l'éponge|Bob l'éponge
|Totally Spies|Totally Spies!
|Code Lyoko|Code Lyoko
|Les Razmoket|Les Razmoket
|Les Mondes engloutis|Les Mondes engloutis
|Olive et Tom|Olive et Tom
|Albator|Albator
|Candy|Candy
|Princesse Sarah|Princesse Sarah
|Jeanne et Serge|Jeanne et Serge
|Ken le survivant|Ken le Survivant
|Nicky Larson|Nicky Larson
|Juliette je t'aime|Juliette je t'aime
|Sailor Moon|Sailor Moon
|Dragon Ball GT|Dragon Ball GT
|Lady Oscar|Lady Oscar
|Ulysse 31|Ulysse 31
|Musclor|Les Maîtres de l'univers
|Cobra|Cobra
|Signé Cat's Eyes|Signé Cat's Eyes
|Max et Compagnie|Max et Compagnie
|Bioman|Bioman
|San Ku Kaï|San Ku Kaï
|X-Or|X-Or
|La Bande à Picsou|La Bande à Picsou
|Tic et Tac, les rangers du risque|Tic et Tac, les rangers du risque
|Super Baloo|Super Baloo
|Myster Mask|Myster Mask
|Les Tortues Ninja|Les Tortues Ninja
|Les Pierrafeu|Les Pierrafeu
|Scooby-Doo|Scooby-Doo
|Oui-Oui|Oui-Oui
|Babar|Babar
|Barbapapa|Barbapapa
|Maya l'abeille|Maya l'abeille
|Heidi|Heidi
|Rémi sans famille|Rémi sans famille
|Tom Sawyer|Tom Sawyer
|Le Tour du monde en 80 jours|Le Tour du monde de Willy Fog
|Lucky Luke|Lucky Luke
|Casimir|L'Île aux enfants
|Bonne nuit les petits|Bonne nuit les petits
|Les Bisounours|Les Bisounours
|Rahan|Rahan
|Le Collège fou fou fou|Le Collège fou fou fou
|Hamtaro|Hamtaro
|Yu-Gi-Oh!|Yu-Gi-Oh!
|Digimon|Digimon Adventure
|Beyblade|Beyblade
|One Piece|One Piece
|Naruto|Naruto
|Les Supers Nanas|Les Supers Nanas
|Le Laboratoire de Dexter|Le Laboratoire de Dexter
|Kim Possible|Kim Possible
|Martin Mystère|Martin Mystère
|W.I.T.C.H.|W.I.T.C.H.
|Winx Club|Winx Club
|Titeuf|Titeuf
|Kid Paddle|Kid Paddle
|Les Zinzins de l'espace|Les Zinzins de l'espace
|Marsupilami|Marsupilami
|Caliméro|Caliméro
|Les Snorky|Les Snorky
|Les Gummi|Les Gummi
|Clémentine|Clémentine
|Wakfu|Wakfu
|Galactik Football|Galactik Football
|Miraculous|Miraculous, les aventures de Ladybug et Chat Noir
|La Pat' Patrouille|La Pat' Patrouille
|Peppa Pig|Peppa Pig
|T'choupi|T'choupi
|Petit Ours Brun|Petit Ours Brun
|Boule et Bill|Boule et Bill
|Denver, le dernier dinosaure|Denver, le dernier dinosaure
|Jayce et les Conquérants de la lumière|Jayce et les Conquérants de la lumière
|Les Minijusticiers|Les Minijusticiers
|Tintin|Les Aventures de Tintin
|Spirou|Spirou
|Les Visiteurs du mercredi|Les Visiteurs du mercredi
|Bouba|Bouba
|Pinocchio|Pinocchio
|Les Fous du volant|Les Fous du volant
|Docteur Slump|Docteur Slump
|Tom-Tom et Nana|Tom-Tom et Nana
|Les Animaux du Bois de Quat'sous|Les Animaux du Bois de Quat'sous
|Le Petit Prince|Le Petit Prince
|Dora l'exploratrice|Dora l'exploratrice
|Sakura, chasseuse de cartes|Card Captor Sakura
|Cédric|Cédric
|Fifi Brindacier|Fifi Brindacier
|Gigi|Gigi
|Creamy|Creamy, merveilleuse Creamy
|Les Popples|Les Popples
|Robotech|Robotech
|Mask|Mask
|Spider-Man|Spider-Man
|X-Men|X-Men
|Batman, la série animée|Batman
|Gargoyles|Gargoyles
|Les Malheurs de Sophie|Les Malheurs de Sophie
|Winnie l'ourson|Winnie l'ourson
|Garfield et ses amis|Garfield
|Oggy et les Cafards|Oggy et les Cafards
|Les Triplés|Les Triplés
|Yakari|Yakari
|Franklin|Franklin
|Arthur|Arthur
|Inazuma Eleven|Inazuma Eleven
|Shaman King|Shaman King
|Kaeloo|Kaeloo
|Les Lapins Crétins|Les Lapins Crétins : Invasion
|Atomic Betty|Atomic Betty
|Jimmy Neutron|Jimmy Neutron
|Danny Fantôme|Danny Fantôme
|Avatar, le dernier maître de l'air|Avatar, le dernier maître de l'air
|Phinéas et Ferb|Phinéas et Ferb
|Ben 10|Ben 10
|Foot 2 Rue|Foot 2 Rue
|Les Petits Malins|Les Petits Malins
|Marcelino|Marcelino
|Tom et Jerry|Tom et Jerry
|Les Looney Tunes|Les Looney Tunes
` },
{ id: 'series', name: 'Séries', hint: 'générique série', list: `
Ramin Djawadi|Game of Thrones|Game of Thrones
The National|The Rains of Castamere|Game of Thrones
Ramin Djawadi|House of the Dragon|House of the Dragon
The Rembrandts|I'll Be There for You|Friends
Kyle Dixon|Stranger Things|Stranger Things
Kate Bush|Running Up That Hill|Stranger Things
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
Labrinth|All for Us|Euphoria
Carole King|Where You Lead|Gilmore Girls
Paula Cole|I Don't Want to Wait|Dawson
Murray Gold|Doctor Who Theme|Doctor Who
Hans Zimmer|The Crown|The Crown
Nicholas Britell|Succession|Succession
Dave Porter|Breaking Bad Main Title Theme|Breaking Bad
Bear McCreary|The Walking Dead Main Title|The Walking Dead
Fever Ray|If I Had a Heart|Vikings
Ludwig Göransson|The Mandalorian|The Mandalorian
Joey Batey|Toss a Coin to Your Witcher|The Witcher
Jung Jae Il|Way Back Then|Squid Game
John Lunn|Downton Abbey|Downton Abbey
RJD2|A Beautiful Mine|Mad Men
The Handsome Family|Far from Any Road|True Detective
Malvina Reynolds|Little Boxes|Weeds
Psapp|Cosy in the Rocket|Grey's Anatomy
The Fray|How to Save a Life|Grey's Anatomy
The Pierces|Secret|Pretty Little Liars
Barry De Vorzon|Nadia's Theme|Les Feux de l'amour
Jimi Jamison|I'm Always Here|Alerte à Malibu
Jan Hammer|Miami Vice Theme|Deux flics à Miami
Lalo Schifrin|Mission: Impossible Theme|Mission impossible
Vic Mizzy|The Addams Family Theme|La Famille Addams
DJ Jazzy Jeff & The Fresh Prince|Yo Home to Bel-Air|Le Prince de Bel-Air
Pratt & McClain|Happy Days|Happy Days
Gary Portnoy|Where Everybody Knows Your Name|Cheers
The Solids|Hey Beautiful|How I Met Your Mother
Zooey Deschanel|Hey Girl|New Girl
Cheap Trick|In the Street|That '70s Show
Vonda Shepard|Searchin' My Soul|Ally McBeal
The Who|Who Are You|Les Experts
The Who|Won't Get Fooled Again|Les Experts : Miami
The Who|Baba O'Riley|Les Experts : Manhattan
The Blind Boys of Alabama|Way Down in the Hole|Sur écoute
Regina Spektor|You've Got Time|Orange Is the New Black
Michael Kiwanuka|Cold Little Heart|Big Little Lies
Apparat|Goodbye|Dark
Curtis Stigers|This Life|Sons of Anarchy
The Dandy Warhols|We Used to Be Friends|Veronica Mars
Miley Cyrus|The Best of Both Worlds|Hannah Montana
Miranda Cosgrove|Leave It All to Me|iCarly
Victoria Justice|Make It Shine|Victorious
Christopher Tyng|Futurama Theme|Futurama
Primus|South Park Theme|South Park
Blonde Redhead|For the Damaged Coda|Rick et Morty
Sylvester Levay|Airwolf Theme|Supercopter
The Ventures|Hawaii Five-O|Hawaii police d'État
Neal Hefti|Batman Theme|Batman (1966)
Stromae|Ma Meilleure Ennemie|Arcane
Woodkid|Goliath|Arcane
|Kaamelott|Kaamelott
|Scènes de ménages|Scènes de ménages
|Un gars, une fille|Un gars, une fille
|Caméra Café|Caméra Café
|Plus belle la vie|Plus belle la vie
|Hélène et les Garçons|Hélène et les Garçons
|Le Miel et les Abeilles|Le Miel et les Abeilles
|Sous le soleil|Sous le soleil
|Dallas|Dallas
|K 2000|K 2000
|MacGyver|MacGyver
|L'Agence tous risques|L'Agence tous risques
|Magnum|Magnum
|La Quatrième Dimension|La Quatrième Dimension
|Columbo|Columbo
|Star Trek|Star Trek
|Les Mystères de l'Ouest|Les Mystères de l'Ouest
|Chapeau melon et bottes de cuir|Chapeau melon et bottes de cuir
|Starsky et Hutch|Starsky et Hutch
|Code Quantum|Code Quantum
|Le Caméléon|Le Caméléon
|Prison Break|Prison Break
|Lost|Lost
|Desperate Housewives|Desperate Housewives
|Ma sorcière bien-aimée|Ma sorcière bien-aimée
|Joséphine, ange gardien|Joséphine, ange gardien
Ramin Djawadi|Light of the Seven|Game of Thrones
Max Richter|On the Nature of Daylight|The Leftovers
Michael Giacchino|Life and Death|Lost
Jeff Russo|Fargo|Fargo
Natalie Holt|TVA|Loki
Cristobal Tapia de Veer|Aloha!|The White Lotus
Hildur Guðnadóttir|Bridge of Death|Chernobyl
Kansas|Carry On Wayward Son|Supernatural
Julee Cruise|Falling|Twin Peaks
Sia|Breathe Me|Six Feet Under
Imogen Heap|Hide and Seek|Newport Beach
Explosions in the Sky|Your Hand in Mine|Friday Night Lights
Badfinger|Baby Blue|Breaking Bad
Labrinth|Forever|Euphoria
Linda Ronstadt|Long Long Time|The Last of Us
Lady Gaga|Bloody Mary|Mercredi
Mogwai|Hungry Face|Les Revenants
|Premiers Baisers|Premiers Baisers
|Ma famille d'abord|Ma famille d'abord
|Notre belle famille|Notre belle famille
|Navarro|Navarro
|Julie Lescaut|Julie Lescaut
|Louis la Brocante|Louis la Brocante
|Derrick|Derrick
|Inspecteur Barnaby|Inspecteur Barnaby
|Arabesque|Arabesque
|Walker, Texas Ranger|Walker, Texas Ranger
|Urgences|Urgences
|Un, dos, tres|Un, dos, tres
|Alf|Alf
|Madame est servie|Madame est servie
|Le Flic de Shanghai|Le Flic de Shanghai
|Les Envahisseurs|Les Envahisseurs
|Le Prisonnier|Le Prisonnier
|Thierry la Fronde|Thierry la Fronde
|Zorro|Zorro
|Amicalement vôtre|Amicalement vôtre
|Les Brigades du Tigre|Les Brigades du Tigre
` },
{ id: 'films', name: 'Films', list: `
Céline Dion|My Heart Will Go On|Titanic
Survivor|Eye of the Tiger|Rocky III
Ray Parker Jr.|Ghostbusters|SOS Fantômes
Berlin|Take My Breath Away|Top Gun
Kenny Loggins|Danger Zone|Top Gun
Harold Faltermeyer|Top Gun Anthem|Top Gun
Kenny Loggins|Footloose|Footloose
Whitney Houston|I Will Always Love You|Bodyguard
Bill Medley|(I've Had) The Time of My Life|Dirty Dancing
Patrick Swayze|She's Like the Wind|Dirty Dancing
Bee Gees|Stayin' Alive|La Fièvre du samedi soir
John Travolta|You're the One That I Want|Grease
Frankie Valli|Grease|Grease
Adele|Skyfall|Skyfall
Billie Eilish|No Time to Die|Mourir peut attendre
Tina Turner|GoldenEye|GoldenEye
Sam Smith|Writing's on the Wall|007 Spectre
Chris Cornell|You Know My Name|Casino Royale
Paul McCartney & Wings|Live and Let Die|Vivre et laisser mourir
Shirley Bassey|Goldfinger|Goldfinger
Duran Duran|A View to a Kill|Dangereusement vôtre
John Barry|James Bond Theme|James Bond 007
Lady Gaga|Shallow|A Star Is Born
Eminem|Lose Yourself|8 Mile
Simple Minds|Don't You (Forget About Me)|The Breakfast Club
Irene Cara|Flashdance... What a Feeling|Flashdance
Huey Lewis & The News|The Power of Love|Retour vers le futur
Alan Silvestri|Back to the Future|Retour vers le futur
The Righteous Brothers|Unchained Melody|Ghost
Roy Orbison|Oh, Pretty Woman|Pretty Woman
Dick Dale|Misirlou|Pulp Fiction
Chuck Berry|You Never Can Tell|Pulp Fiction
Urge Overkill|Girl, You'll Be a Woman Soon|Pulp Fiction
Stealers Wheel|Stuck in the Middle with You|Reservoir Dogs
Nancy Sinatra|Bang Bang (My Baby Shot Me Down)|Kill Bill
Tomoyasu Hotei|Battle Without Honor or Humanity|Kill Bill
Blue Swede|Hooked on a Feeling|Les Gardiens de la Galaxie
Redbone|Come and Get Your Love|Les Gardiens de la Galaxie
Coolio|Gangsta's Paradise|Esprits rebelles
Will Smith|Men in Black|Men in Black
Will Smith|Wild Wild West|Wild Wild West
Seal|Kiss from a Rose|Batman Forever
Bryan Adams|(Everything I Do) I Do It for You|Robin des Bois, prince des voleurs
Aerosmith|I Don't Want to Miss a Thing|Armageddon
Leona Lewis|I See You|Avatar
Joe Esposito|You're the Best|Karaté Kid
Limahl|The NeverEnding Story|L'Histoire sans fin
Cyndi Lauper|The Goonies 'R' Good Enough|Les Goonies
Harold Faltermeyer|Axel F|Le Flic de Beverly Hills
Ben E. King|Stand by Me|Stand by Me
John Williams|Hedwig's Theme|Harry Potter
John Williams|The Imperial March|Star Wars
John Williams|Star Wars Main Title|Star Wars
John Williams|Duel of the Fates|Star Wars : La Menace fantôme
John Williams|Raiders March|Indiana Jones
John Williams|Jurassic Park|Jurassic Park
John Williams|Flying Theme|E.T. l'extra-terrestre
John Williams|Superman March|Superman
John Williams|Jaws|Les Dents de la mer
Klaus Badelt|He's a Pirate|Pirates des Caraïbes
Hans Zimmer|Time|Inception
Hans Zimmer|Now We Are Free|Gladiator
Hans Zimmer|Cornfield Chase|Interstellar
Hans Zimmer|No Time for Caution|Interstellar
Hans Zimmer|Why So Serious?|The Dark Knight
Hans Zimmer|Chevaliers de Sangreal|Da Vinci Code
Howard Shore|Concerning Hobbits|Le Seigneur des anneaux
Enya|May It Be|Le Seigneur des anneaux
Alan Silvestri|The Avengers|Avengers
Alan Silvestri|Forrest Gump Suite|Forrest Gump
James Horner|For the Love of a Princess|Braveheart
Ennio Morricone|The Good, the Bad and the Ugly|Le Bon, la Brute et le Truand
Ennio Morricone|Chi Mai|Le Professionnel
Ennio Morricone|Gabriel's Oboe|Mission
Nino Rota|The Godfather Waltz|Le Parrain
Henry Mancini|The Pink Panther Theme|La Panthère rose
Audrey Hepburn|Moon River|Diamants sur canapé
Vangelis|Chariots of Fire|Les Chariots de feu
Vangelis|Conquest of Paradise|1492 : Christophe Colomb
Vangelis|Blade Runner|Blade Runner
Mike Oldfield|Tubular Bells|L'Exorciste
John Carpenter|Halloween Theme|Halloween
Danny Elfman|This Is Halloween|L'Étrange Noël de monsieur Jack
Ryuichi Sakamoto|Merry Christmas Mr. Lawrence|Furyo
Ludwig Göransson|Can You Hear the Music|Oppenheimer
Francis Lai|Love Story|Love Story
Francis Lai|Un homme et une femme|Un homme et une femme
Richard Sanderson|Reality|La Boum
Les Petits Chanteurs de Saint-Marc|Vois sur ton chemin|Les Choristes
Yann Tiersen|Comptine d'un autre été|Le Fabuleux Destin d'Amélie Poulain
Simon & Garfunkel|Mrs. Robinson|Le Lauréat
Gene Kelly|Singin' in the Rain|Chantons sous la pluie
Judy Garland|Over the Rainbow|Le Magicien d'Oz
Julie Andrews|My Favorite Things|La Mélodie du bonheur
Liza Minnelli|Cabaret|Cabaret
ABBA|Mamma Mia|Mamma Mia!
Hugh Jackman|The Greatest Show|The Greatest Showman
Keala Settle|This Is Me|The Greatest Showman
Justin Timberlake|Can't Stop the Feeling!|Les Trolls
Pharrell Williams|Happy|Moi, moche et méchant 2
Wiz Khalifa|See You Again|Fast & Furious 7
Ryan Gosling|City of Stars|La La Land
Ennio Morricone|L'estasi dell'oro|Le Bon, la Brute et le Truand
Ennio Morricone|Man with a Harmonica|Il était une fois dans l'Ouest
Ennio Morricone|Deborah's Theme|Il était une fois en Amérique
Ennio Morricone|Cinema Paradiso|Cinema Paradiso
John Williams|Theme from Schindler's List|La Liste de Schindler
John Williams|Across the Stars|Star Wars : L'Attaque des clones
James Horner|Southampton|Titanic
James Horner|The Ludlows|Légendes d'automne
Hans Zimmer|Tennessee|Pearl Harbor
Hans Zimmer|Mombasa|Inception
Hans Zimmer|Day One|Interstellar
Hans Zimmer|Paul's Dream|Dune
Clint Mansell|Lux Aeterna|Requiem for a Dream
Thomas Newman|Any Other Name|American Beauty
Annie Lennox|Into the West|Le Seigneur des anneaux : Le Retour du roi
Ludovico Einaudi|Fly|Intouchables
Ludovico Einaudi|Una mattina|Intouchables
Alexandre Desplat|Mr. Moustafa|The Grand Budapest Hotel
Trent Reznor|Hand Covers Bruise|The Social Network
Daft Punk|Derezzed|Tron : L'Héritage
Kavinsky|Nightcall|Drive
College|A Real Hero|Drive
Michael Nyman|The Heart Asks Pleasure First|La Leçon de piano
Elmer Bernstein|The Magnificent Seven|Les Sept Mercenaires
Maurice Jarre|Lara's Theme|Le Docteur Jivago
Maurice Jarre|Lawrence of Arabia|Lawrence d'Arabie
Georges Delerue|Thème de Camille|Le Mépris
Michel Legrand|Les Moulins de mon cœur|L'Affaire Thomas Crown
Michel Legrand|Chanson des jumelles|Les Demoiselles de Rochefort
Michel Legrand|Je ne pourrai jamais vivre sans toi|Les Parapluies de Cherbourg
Vladimir Cosma|Le Grand Blond avec une chaussure noire|Le Grand Blond avec une chaussure noire
Vladimir Cosma|Les Aventures de Rabbi Jacob|Les Aventures de Rabbi Jacob
Bruno Coulais|Cerf-volant|Les Choristes
Air|Playground Love|Virgin Suicides
Simon & Garfunkel|The Sound of Silence|Le Lauréat
Harry Nilsson|Everybody's Talkin'|Macadam Cowboy
B.J. Thomas|Raindrops Keep Fallin' on My Head|Butch Cassidy et le Kid
Bob Dylan|Knockin' on Heaven's Door|Pat Garrett et Billy le Kid
Gary Jules|Mad World|Donnie Darko
Peter Gabriel|In Your Eyes|Un monde pour nous
The Proclaimers|I'm Gonna Be (500 Miles)|Benny & Joon
Goblin|Suspiria|Suspiria
Joe Hisaishi|Summer|L'Été de Kikujiro
` },
{ id: 'disney', name: 'Disney & Pixar', hint: 'disney', list: `
|Libérée, délivrée|La Reine des neiges
|Je voudrais un bonhomme de neige|La Reine des neiges
|Pour la première fois|La Reine des neiges
|Dans un autre monde|La Reine des neiges 2
|Montre-toi|La Reine des neiges 2
|Hakuna Matata|Le Roi lion
|L'histoire de la vie|Le Roi lion
|Je voudrais déjà être roi|Le Roi lion
|Soyez prêtes|Le Roi lion
|L'amour brille sous les étoiles|Le Roi lion
|Ce rêve bleu|Aladdin
|Prince Ali|Aladdin
|Nuit d'Arabie|Aladdin
|Je suis ton meilleur ami|Aladdin
|Sous l'océan|La Petite Sirène
|Partir là-bas|La Petite Sirène
|Embrasse-la|La Petite Sirène
|Pauvres âmes en perdition|La Petite Sirène
|Histoire éternelle|La Belle et la Bête
|C'est la fête|La Belle et la Bête
|Belle|La Belle et la Bête
|Gaston|La Belle et la Bête
|Il en faut peu pour être heureux|Le Livre de la jungle
|Être un homme comme vous|Le Livre de la jungle
|Comme un homme|Mulan
|Réflexion|Mulan
|L'air du vent|Pocahontas
|De zéro en héros|Hercule
|Je n'dirai pas|Hercule
|Les cloches de Notre-Dame|Le Bossu de Notre-Dame
|Rien qu'un jour|Le Bossu de Notre-Dame
|Je suis ton ami|Toy Story
|J'ai un rêve|Raiponce
|Où est la vraie vie|Raiponce
|Enfin je vois la lumière|Raiponce
|Le bleu lumière|Vaiana
|Pas de quoi|Vaiana
|Ne parlons pas de Bruno|Encanto
|Sous pression|Encanto
|Un poco loco|Coco
|Ne m'oublie pas|Coco
|Bibbidi-Bobbidi-Boo|Cendrillon
|Un jour mon prince viendra|Blanche-Neige et les Sept Nains
|Siffler en travaillant|Blanche-Neige et les Sept Nains
|Heigh-Ho|Blanche-Neige et les Sept Nains
|Tout le monde veut devenir un cat|Les Aristochats
|Supercalifragilisticexpialidocious|Mary Poppins
|Chem Cheminée|Mary Poppins
|Un morceau de sucre|Mary Poppins
|Quand on prie la bonne étoile|Pinocchio
Camille|Le festin|Ratatouille
Idina Menzel|Let It Go|La Reine des neiges
Kristen Bell|Do You Want to Build a Snowman?|La Reine des neiges
Idina Menzel|Into the Unknown|La Reine des neiges 2
Auliʻi Cravalho|How Far I'll Go|Vaiana
Dwayne Johnson|You're Welcome|Vaiana
Jemaine Clement|Shiny|Vaiana
Carolina Gaitán|We Don't Talk About Bruno|Encanto
Jessica Darrow|Surface Pressure|Encanto
Sebastián Yatra|Dos Oruguitas|Encanto
Mandy Moore|I See the Light|Raiponce
Mandy Moore|When Will My Life Begin|Raiponce
Phil Collins|You'll Be in My Heart|Tarzan
Phil Collins|Two Worlds|Tarzan
Phil Collins|Son of Man|Tarzan
Elton John|Can You Feel the Love Tonight|Le Roi lion
Elton John|Circle of Life|Le Roi lion
Jason Weaver|I Just Can't Wait to Be King|Le Roi lion
Peabo Bryson|A Whole New World|Aladdin
Robin Williams|Friend Like Me|Aladdin
Samuel E. Wright|Under the Sea|La Petite Sirène
Jodi Benson|Part of Your World|La Petite Sirène
Angela Lansbury|Beauty and the Beast|La Belle et la Bête
Lea Salonga|Reflection|Mulan
Christina Aguilera|Reflection|Mulan
Donny Osmond|I'll Make a Man Out of You|Mulan
Judy Kuhn|Colors of the Wind|Pocahontas
Susan Egan|I Won't Say (I'm in Love)|Hercule
Randy Newman|You've Got a Friend in Me|Toy Story
Randy Newman|We Belong Together|Toy Story 3
Phil Harris|The Bare Necessities|Le Livre de la jungle
Louis Prima|I Wan'na Be Like You|Le Livre de la jungle
Julie Andrews|A Spoonful of Sugar|Mary Poppins
Dick Van Dyke|Chim Chim Cher-ee|Mary Poppins
Cliff Edwards|When You Wish Upon a Star|Pinocchio
Lana Del Rey|Once Upon a Dream|Maléfique
Rascal Flatts|Life Is a Highway|Cars
Sheryl Crow|Real Gone|Cars
Billy Crystal|If I Didn't Have You|Monstres et Cie
Michael Giacchino|Married Life|Là-haut
Shakira|Try Everything|Zootopie
Owl City|When Can I See You Again?|Les Mondes de Ralph
Julie Fowlis|Touch the Sky|Rebelle
Anika Noni Rose|Almost There|La Princesse et la Grenouille
Roger Miller|Oo-De-Lally|Robin des Bois
Miguel|Remember Me|Coco
High School Musical Cast|We're All in This Together|High School Musical
High School Musical Cast|Breaking Free|High School Musical
Demi Lovato|This Is Me|Camp Rock
Idina Menzel|Show Yourself|La Reine des neiges 2
Lillias White|Zero to Hero|Hercule
Phil Collins|Strangers Like Me|Tarzan
Phil Collins|On My Way|Frère des ours
Phil Collins|Look Through My Eyes|Frère des ours
Tina Turner|Great Spirits|Frère des ours
Jeremy Irons|Be Prepared|Le Roi lion
Tony Jay|Hellfire|Le Bossu de Notre-Dame
Tom Hulce|Out There|Le Bossu de Notre-Dame
Pat Carroll|Poor Unfortunate Souls|La Petite Sirène
Brad Kane|One Jump Ahead|Aladdin
Donna Murphy|Mother Knows Best|Raiponce
Jonathan Groff|Reindeer(s) Are Better Than People|La Reine des neiges
Josh Gad|In Summer|La Reine des neiges
Kristen Bell|For the First Time in Forever|La Reine des neiges
Kristen Bell|Love Is an Open Door|La Reine des neiges
Josh Gad|When I Am Older|La Reine des neiges 2
Jonathan Groff|Lost in the Woods|La Reine des neiges 2
Kristen Bell|The Next Right Thing|La Reine des neiges 2
Lin-Manuel Miranda|We Know the Way|Vaiana
Christopher Jackson|Where You Are|Vaiana
Stephanie Beatriz|The Family Madrigal|Encanto
Diane Guerrero|What Else Can I Do?|Encanto
Stephanie Beatriz|Waiting on a Miracle|Encanto
Ariana DeBose|This Wish|Wish
Sarah McLachlan|When She Loved Me|Toy Story 2
Randy Newman|Strange Things|Toy Story
Randy Newman|Our Town|Cars
Michael Giacchino|The Incredits|Les Indestructibles
Michael Giacchino|Bundle of Joy|Vice-versa
Thomas Newman|Define Dancing|WALL·E
Peter Gabriel|Down to Earth|WALL·E
Thomas Newman|Nemo Egg (Main Title)|Le Monde de Nemo
Mark Keali'i Ho'omalu|He Mele No Lilo|Lilo & Stitch
Dr. John|Down in New Orleans|La Princesse et la Grenouille
Keith David|Friends on the Other Side|La Princesse et la Grenouille
Tom Jones|Perfect World|Kuzco
Fall Out Boy|Immortals|Les Nouveaux Héros
Miley Cyrus|I Thought I Lost You|Volt
Peggy Lee|He's a Tramp|La Belle et le Clochard
Nancy Adams|Love|Robin des Bois
Bill Lee|Cruella De Vil|Les 101 Dalmatiens
Naomi Scott|Speechless|Aladdin (2019)
Beyoncé|Spirit|Le Roi lion (2019)
Emily Blunt|The Place Where Lost Things Go|Le Retour de Mary Poppins
Amy Adams|Happy Working Song|Il était une fois
` },
{ id: 'jv', name: 'Jeux vidéo', list: `
Toby Fox|Megalovania|Undertale
Toby Fox|Hopes and Dreams|Undertale
Toby Fox|Fallen Down|Undertale
Toby Fox|His Theme|Undertale
Toby Fox|Spear of Justice|Undertale
Toby Fox|Rude Buster|Deltarune
Toby Fox|Field of Hopes and Dreams|Deltarune
Jonathan Coulton|Still Alive|Portal
Christopher Tin|Baba Yetu|Civilization IV
Jeremy Soule|Dragonborn|Skyrim
Jeremy Soule|Far Horizons|Skyrim
Jeremy Soule|Secunda|Skyrim
Jeremy Soule|Sovngarde|Skyrim
Jeremy Soule|Reign of the Septims|Oblivion
Mick Gordon|BFG Division|Doom
Mick Gordon|Rip & Tear|Doom
Mick Gordon|The Only Thing They Fear Is You|Doom Eternal
C418|Sweden|Minecraft
C418|Wet Hands|Minecraft
C418|Minecraft|Minecraft
C418|Subwoofer Lullaby|Minecraft
C418|Mice on Venus|Minecraft
C418|Haggstrom|Minecraft
C418|Danny|Minecraft
Lena Raine|Pigstep|Minecraft
Lena Raine|Otherside|Minecraft
Lena Raine|Resurrections|Celeste
Lena Raine|Reach for the Summit|Celeste
Darren Korb|Build That Wall|Bastion
Darren Korb|Setting Sail, Coming Home|Bastion
Darren Korb|Good Riddance|Hades
Darren Korb|In the Blood|Hades
Nobuo Uematsu|One-Winged Angel|Final Fantasy VII
Nobuo Uematsu|Aerith's Theme|Final Fantasy VII
Nobuo Uematsu|To Zanarkand|Final Fantasy X
Nobuo Uematsu|Prelude|Final Fantasy
Faye Wong|Eyes on Me|Final Fantasy VIII
Masashi Hamauzu|Blinded by Light|Final Fantasy XIII
Yasunori Mitsuda|Corridors of Time|Chrono Trigger
Yasunori Mitsuda|Time's Scar|Chrono Cross
Jesper Kyd|Ezio's Family|Assassin's Creed II
Jesper Kyd|Venice Rooftops|Assassin's Creed II
Gustavo Santaolalla|The Last of Us|The Last of Us
Gustavo Santaolalla|All Gone|The Last of Us
Yoko Shimomura|Dearly Beloved|Kingdom Hearts
Hikaru Utada|Simple And Clean|Kingdom Hearts
Hikaru Utada|Sanctuary|Kingdom Hearts II
Imagine Dragons|Enemy|Arcane
Imagine Dragons|Warriors|League of Legends
Against The Current|Legends Never Die|League of Legends
K/DA|POP/STARS|League of Legends
K/DA|MORE|League of Legends
True Damage|GIANTS|League of Legends
Gareth Coker|Light of Nibel|Ori and the Blind Forest
Gareth Coker|Ori, Lost in the Storm|Ori and the Blind Forest
Austin Wintory|Apotheosis|Journey
Austin Wintory|Nascence|Journey
Crush 40|Live & Learn|Sonic Adventure 2
Crush 40|Open Your Heart|Sonic Adventure
Crush 40|Escape from the City|Sonic Adventure 2
Tee Lopes|Studiopolis|Sonic Mania
The Ink Spots|I Don't Want to Set the World on Fire|Fallout 3
The Ink Spots|Maybe|Fallout
Inon Zur|Fallout 4 Main Theme|Fallout 4
Akira Yamaoka|Theme of Laura|Silent Hill 2
Akira Yamaoka|Promise (Reprise)|Silent Hill 2
Harry Gregson-Williams|Metal Gear Solid Main Theme|Metal Gear Solid
Laura Shigihara|Zombies on Your Lawn|Plants vs. Zombies
Laura Shigihara|Grasswalk|Plants vs. Zombies
Christopher Larkin|Hornet|Hollow Knight
Christopher Larkin|City of Tears|Hollow Knight
Christopher Larkin|Dirtmouth|Hollow Knight
Bear McCreary|God of War|God of War
Daniel Lanois|That's the Way It Is|Red Dead Redemption 2
José González|Far Away|Red Dead Redemption
Motoi Sakuraba|Gwyn, Lord of Cinder|Dark Souls
Lyn|Life Will Change|Persona 5
Lyn|Last Surprise|Persona 5
Yumi Kawamura|Burn My Dread|Persona 3
Keiichi Okabe|Weight of the World|NieR:Automata
Keiichi Okabe|Song of the Ancients|NieR
Martin O'Donnell|Halo|Halo
The Immortals|Techno Syndrome|Mortal Kombat
|Korobeiniki|Tetris
|Guile's Theme|Street Fighter II
Jessica Curry|The Light We Cannot See|Everybody's Gone to the Rapture
Ben Prunty|MilkyWay|FTL: Faster Than Light
Disasterpeace|Adventure|FEZ
Kow Otani|The Colossus|Shadow of the Colossus
Kow Otani|The Opened Way|Shadow of the Colossus
Jack Wall|Vigil|Mass Effect
Sam Hulick|Leaving Earth|Mass Effect 3
Petri Alanko|Alan Wake|Alan Wake
Poets of the Fall|Late Goodbye|Max Payne 2
Poets of the Fall|War|Alan Wake
Old Gods of Asgard|Take Control|Alan Wake
Mick Gordon|At Doom's Gate|Doom
Mick Gordon|Cultist Base|Doom Eternal
Toby Fox|Bonetrousle|Undertale
Toby Fox|Death by Glamour|Undertale
Nobuo Uematsu|Liberi Fatali|Final Fantasy VIII
Nobuo Uematsu|Dancing Mad|Final Fantasy VI
Nobuo Uematsu|Otherworld|Final Fantasy X
Rikki|Suteki da ne|Final Fantasy X
Yoko Shimomura|Vector to the Heavens|Kingdom Hearts II
Yoko Shimomura|Somnus|Final Fantasy XV
Yasunori Mitsuda|To Far Away Times|Chrono Trigger
Lotus Juice|Mass Destruction|Persona 3
Shihoko Hirata|Your Affection|Persona 4
Shihoko Hirata|Reach Out to the Truth|Persona 4
Lyn|Wake Up, Get Up, Get Out There|Persona 5
Motoi Sakuraba|Soul of Cinder|Dark Souls III
Yuka Kitamura|Lady Maria of the Astral Clocktower|Bloodborne
Yuka Kitamura|Malenia, Blade of Miquella|Elden Ring
Tsukasa Saitoh|Elden Ring|Elden Ring
Mick Gordon|Hellwalker|Doom Eternal
Brian Tyler|Assassin's Creed IV Black Flag Main Theme|Assassin's Creed IV
The Five Stars|Atom Bomb Baby|Fallout 4
Gareth Coker|Ori and the Will of the Wisps|Ori and the Will of the Wisps
Christopher Larkin|Mantis Lords|Hollow Knight
Christopher Larkin|Radiance|Hollow Knight
Lena Raine|Scattered and Lost|Celeste
Lena Raine|Confronting Myself|Celeste
Toby Fox|Asgore|Undertale
Toby Fox|Bergentrückung|Undertale
Toby Fox|Snowdin Town|Undertale
Toby Fox|THE WORLD REVOLVING|Deltarune
Toby Fox|BIG SHOT|Deltarune
Darren Korb|Out of Tartarus|Hades
Darren Korb|Lament of Orpheus|Hades
Darren Korb|We All Become|Transistor
Kristofer Maddigan|Floral Fury|Cuphead
Kristofer Maddigan|Don't Deal with the Devil|Cuphead
ConcernedApe|Stardew Valley Overture|Stardew Valley
Scott Lloyd Shelly|Overworld Day|Terraria
Jake Kaufman|Strike the Earth!|Shovel Knight
M.O.O.N.|Hydrogen|Hotline Miami
Martin O'Donnell|Never Forget|Halo 3
Faunts|M4 Part II|Mass Effect
Jonathan Coulton|Want You Gone|Portal 2
Ellen McLain|Cara Mia Addio!|Portal 2
Marcin Przybyłowicz|The Wolven Storm|The Witcher 3
SAMURAI|Chippin' In|Cyberpunk 2077
Masayoshi Soken|Answers|Final Fantasy XIV
` },
{ id: 'rock', name: 'Rock', list: `
Queen|Bohemian Rhapsody
Queen|We Will Rock You
Queen|Don't Stop Me Now
Led Zeppelin|Stairway to Heaven
Led Zeppelin|Whole Lotta Love
Led Zeppelin|Immigrant Song
The Rolling Stones|(I Can't Get No) Satisfaction
The Rolling Stones|Paint It Black
The Rolling Stones|Sympathy for the Devil
The Beatles|Come Together
The Beatles|Hey Jude
Deep Purple|Smoke on the Water
Deep Purple|Highway Star
AC/DC|Highway to Hell
AC/DC|Thunderstruck
AC/DC|T.N.T.
Pink Floyd|Another Brick in the Wall, Pt. 2
Pink Floyd|Wish You Were Here
Pink Floyd|Comfortably Numb
The Doors|Light My Fire
The Doors|Riders on the Storm
Jimi Hendrix|Purple Haze
Jimi Hendrix|All Along the Watchtower
Creedence Clearwater Revival|Fortunate Son
Creedence Clearwater Revival|Have You Ever Seen the Rain
Lynyrd Skynyrd|Sweet Home Alabama
Lynyrd Skynyrd|Free Bird
Eagles|Hotel California
Fleetwood Mac|Go Your Own Way
Fleetwood Mac|The Chain
Kiss|I Was Made for Lovin' You
Kiss|Rock and Roll All Nite
Aerosmith|Dream On
Aerosmith|Walk This Way
Boston|More Than a Feeling
The Who|My Generation
The Kinks|You Really Got Me
The Clash|Should I Stay or Should I Go
The Clash|London Calling
Ramones|Blitzkrieg Bop
Sex Pistols|Anarchy in the U.K.
The Police|Roxanne
U2|Beautiful Day
Bruce Springsteen|Born in the U.S.A.
Bruce Springsteen|Born to Run
Bryan Adams|Summer of '69
Bon Jovi|It's My Life
Guns N' Roses|Paradise City
Nirvana|Lithium
Pearl Jam|Alive
Pearl Jam|Even Flow
Soundgarden|Black Hole Sun
Foo Fighters|Everlong
Foo Fighters|The Pretender
Foo Fighters|Best of You
Red Hot Chili Peppers|Otherside
Red Hot Chili Peppers|Scar Tissue
Green Day|American Idiot
Green Day|Holiday
The Offspring|Pretty Fly (for a White Guy)
The Offspring|Self Esteem
blink-182|All the Small Things
blink-182|What's My Age Again?
Sum 41|In Too Deep
Sum 41|Fat Lip
Weezer|Buddy Holly
Smash Mouth|All Star
The Smashing Pumpkins|Bullet with Butterfly Wings
The Smashing Pumpkins|1979
Muse|Uprising
Muse|Hysteria
Muse|Knights of Cydonia
Radiohead|Karma Police
Placebo|Every You Every Me
Placebo|The Bitter End
The Strokes|Last Nite
Arctic Monkeys|R U Mine?
Arctic Monkeys|505
Kasabian|Fire
The Black Keys|Lonely Boy
Queens of the Stone Age|No One Knows
Rage Against the Machine|Killing in the Name
Three Days Grace|Animal I Have Become
Nickelback|How You Remind Me
Thirty Seconds to Mars|The Kill
Paramore|Misery Business
My Chemical Romance|Welcome to the Black Parade
My Chemical Romance|Helena
Fall Out Boy|Sugar, We're Goin Down
Royal Blood|Figure It Out
Greta Van Fleet|Highway Tune
Måneskin|Zitti e buoni
Måneskin|Beggin'
Dire Straits|Sultans of Swing
ZZ Top|La Grange
Status Quo|Rockin' All Over the World
Toto|Hold the Line
Thin Lizzy|The Boys Are Back in Town
Steppenwolf|Born to Be Wild
The Animals|The House of the Rising Sun
Chuck Berry|Johnny B. Goode
Elvis Presley|Jailhouse Rock
Bill Haley & His Comets|Rock Around the Clock
Billy Idol|Rebel Yell
Blondie|Call Me
Kings of Leon|Use Somebody
Jet|Are You Gonna Be My Girl
The Hives|Hate to Say I Told You So
Wolfmother|Woman
Noir Désir|Tostaky
Noir Désir|L'homme pressé
Trust|Antisocial
Les Wampas|Manu Chao
Shaka Ponk|My Name Is Stain
Skip the Use|Ghost
BB Brunes|Dis-moi
Dionysos|Song for Jedi
Les Négresses Vertes|Voilà l'été
Mano Negra|Mala Vida
@The Beatles #12
@The Rolling Stones #12
@Led Zeppelin #12
@Pink Floyd #12
@The Who #12
@The Doors #12
@Queen #12
@AC/DC #12
@David Bowie #12
@The Clash #10
@Ramones #10
@The Cure #12
@Joy Division #8
@The Smiths #10
@Pixies #10
@Sonic Youth #8
@Nirvana #12
@Pearl Jam #12
@Soundgarden #10
@Alice in Chains #10
@Radiohead #12
@Blur #10
@Oasis #12
@Muse #12
@Placebo #12
@Arctic Monkeys #12
@The Strokes #10
@The White Stripes #10
@Queens of the Stone Age #10
@Foo Fighters #12
@Red Hot Chili Peppers #12
@The Black Keys #10
@Franz Ferdinand #10
@Interpol #8
@The Libertines #8
@Noir Désir #12
@Téléphone #12
@Indochine #12
@Louise Attaque #10
@Dionysos #8
@Bérurier Noir #8
` },
{ id: 'metal', name: 'Métal', list: `
Metallica|Master of Puppets
Metallica|Nothing Else Matters
Metallica|One
Metallica|Seek & Destroy
Metallica|Enter Sandman
Iron Maiden|The Trooper
Iron Maiden|Fear of the Dark
Iron Maiden|Run to the Hills
Iron Maiden|Hallowed Be Thy Name
Iron Maiden|Aces High
Black Sabbath|Paranoid
Black Sabbath|Iron Man
Black Sabbath|War Pigs
Ozzy Osbourne|Crazy Train
Ozzy Osbourne|Mr. Crowley
Judas Priest|Breaking the Law
Judas Priest|Painkiller
Motörhead|Ace of Spades
Dio|Holy Diver
Megadeth|Symphony of Destruction
Megadeth|Holy Wars... The Punishment Due
Slayer|Raining Blood
Slayer|Angel of Death
Anthrax|Madhouse
Pantera|Walk
Pantera|Cowboys from Hell
Sepultura|Roots Bloody Roots
System of a Down|Toxicity
System of a Down|B.Y.O.B.
System of a Down|Aerials
Slipknot|Duality
Slipknot|Psychosocial
Slipknot|Wait and Bleed
Slipknot|Before I Forget
Korn|Freak on a Leash
Korn|Falling Away from Me
Limp Bizkit|Break Stuff
Limp Bizkit|Rollin'
Disturbed|Down with the Sickness
Disturbed|The Sound of Silence
Rammstein|Du hast
Rammstein|Sonne
Rammstein|Engel
Rammstein|Ich will
Rammstein|Deutschland
Avenged Sevenfold|Hail to the King
Avenged Sevenfold|Bat Country
Avenged Sevenfold|Nightmare
Trivium|In Waves
Bullet for My Valentine|Tears Don't Fall
Killswitch Engage|My Last Serenade
Lamb of God|Redneck
Mastodon|Blood and Thunder
Gojira|Stranded
Gojira|Silvera
Gojira|L'Enfant sauvage
Gojira|Mea Culpa (Ah! Ça ira!)
Ghost|Square Hammer
Ghost|Mary on a Cross
Ghost|Dance Macabre
Nightwish|Nemo
Nightwish|Ghost Love Score
Nightwish|Wish I Had an Angel
Within Temptation|Ice Queen
Within Temptation|Stand My Ground
Epica|Unleashed
Blind Guardian|The Bard's Song (In the Forest)
Blind Guardian|Valhalla
Helloween|I Want Out
Helloween|Eagle Fly Free
DragonForce|Through the Fire and Flames
HammerFall|Hearts on Fire
Stratovarius|Hunting High and Low
Rhapsody of Fire|Emerald Sword
Manowar|Warriors of the World United
Amon Amarth|Twilight of the Thunder God
Amon Amarth|Guardians of Asgaard
Arch Enemy|Nemesis
Arch Enemy|War Eternal
In Flames|Only for the Weak
Dream Theater|Pull Me Under
Tool|Schism
Deftones|Change (In the House of Flies)
Deftones|My Own Summer (Shove It)
Five Finger Death Punch|Wrong Side of Heaven
Bring Me the Horizon|Throne
Bring Me the Horizon|Can You Feel My Heart
Architects|Doomsday
Parkway Drive|Wild Eyes
Spiritbox|Holy Roller
BABYMETAL|Gimme Chocolate!!
Electric Callboy|Hypa Hypa
Electric Callboy|We Got the Moves
Volbeat|Still Counting
Alice Cooper|Poison
Alice Cooper|School's Out
Scorpions|Rock You Like a Hurricane
Twisted Sister|We're Not Gonna Take It
Mötley Crüe|Kickstart My Heart
Mötley Crüe|Dr. Feelgood
Skid Row|Youth Gone Wild
Rob Zombie|Dragula
Marilyn Manson|The Beautiful People
White Zombie|More Human than Human
Machine Head|Davidian
Dimmu Borgir|Progenies of the Great Apocalypse
Korpiklaani|Vodka
Ensiferum|Lai Lai Hei
Turisas|Battle Metal
Alestorm|Drink
Alestorm|Keelhauled
Finntroll|Trollhammaren
Lordi|Hard Rock Hallelujah
Beast in Black|Blind and Frozen
Amaranthe|Drop Dead Cynical
Lacuna Coil|Our Truth
Mass Hysteria|Furia
Ultra Vomit|Kammthaar
Wardruna|Helvegen
Heilung|Krigsgaldr
@Metallica #15
@Iron Maiden #15
@Black Sabbath #12
@Judas Priest #12
@Megadeth #12
@Slayer #10
@Anthrax #8
@Pantera #10
@Sepultura #10
@Motörhead #10
@Dio #8
@Slipknot #12
@Korn #10
@System of a Down #12
@Rammstein #15
@Gojira #12
@Mastodon #10
@Opeth #8
@Tool #10
@Meshuggah #8
@Lamb of God #8
@Trivium #8
@Avenged Sevenfold #10
@Machine Head #8
@Nightwish #12
@Within Temptation #10
@Epica #10
@Blind Guardian #10
@Helloween #10
@Stratovarius #8
@HammerFall #8
@Amon Amarth #10
@Arch Enemy #10
@In Flames #8
@Dark Tranquillity #8
@Children of Bodom #8
@Ensiferum #8
@Korpiklaani #8
@Alestorm #10
@Wintersun #6
@Behemoth #8
@Dimmu Borgir #8
@Ghost #12
@Architects #8
@Parkway Drive #8
@Bring Me the Horizon #10
@Lorna Shore #6
@BABYMETAL #8
@Avatar #8
@Dagoba #6
@Mass Hysteria #8
` },
];
