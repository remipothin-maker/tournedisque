// Titre | Artiste (ou film) | année | niveau 1-3 | film où on l'entend ("film" : la 2e colonne est un dessin animé)
const RAW={
"2010 à 2025":`Papaoutai|Stromae|2013|1
Happy|Pharrell Williams|2013|1
Uptown Funk|Mark Ronson|2014|1
Despacito|Luis Fonsi|2017|1
Djadja|Aya Nakamura|2018|1
Dernière danse|Indila|2013|2
Balance ton quoi|Angèle|2019|2
Blinding Lights|The Weeknd|2019|2
La grenade|Clara Luciani|2018|2
Flowers|Miley Cyrus|2023|2
Somebody That I Used to Know|Gotye|2011|3
Christine|Christine and the Queens|2014|3
La symphonie des éclairs|Zaho de Sagazan|2023|3
Pumped Up Kicks|Foster The People|2010|3
Kid|Eddy de Pretto|2017|3
Rolling in the Deep|Adele|2010|1
Shape of You|Ed Sheeran|2017|1
Bella|Gims|2013|1
Shake It Off|Taylor Swift|2014|1
Ramenez la coupe à la maison|Vegedream|2018|1
Get Lucky|Daft Punk|2013|2
Dance Monkey|Tones and I|2019|2
Tous les mêmes|Stromae|2013|2
Levitating|Dua Lipa|2020|2
Bad Guy|Billie Eilish|2019|2
Sur ma route|Black M|2014|2
Royals|Lorde|2013|3
Take Me to Church|Hozier|2013|3
Video Games|Lana Del Rey|2011|3
Ta reine|Angèle|2018|3
Makeba|Jain|2015|3
Someone Like You|Adele|2011|1
Set Fire to the Rain|Adele|2011|2
Hello|Adele|2015|1
Easy on Me|Adele|2021|2
Perfect|Ed Sheeran|2017|1
Thinking Out Loud|Ed Sheeran|2014|2
Bad Habits|Ed Sheeran|2021|2
Firework|Katy Perry|2010|1
Roar|Katy Perry|2013|1
Dark Horse|Katy Perry|2013|2
Blank Space|Taylor Swift|2014|2
Anti-Hero|Taylor Swift|2022|2
Cruel Summer|Taylor Swift|2019|2
Wrecking Ball|Miley Cyrus|2013|1
Diamonds|Rihanna|2012|1
We Found Love|Rihanna|2011|2
Only Girl|Rihanna|2010|2
Titanium|David Guetta|2011|1
Wake Me Up|Avicii|2013|1
Hey Brother|Avicii|2013|2
Levels|Avicii|2011|2
Party Rock Anthem|LMFAO|2011|1
Gangnam Style|PSY|2012|1
Call Me Maybe|Carly Rae Jepsen|2011|1
Somebody to You|The Vamps|2014|3
What Makes You Beautiful|One Direction|2011|1
Story of My Life|One Direction|2013|3
As It Was|Harry Styles|2022|1
Watermelon Sugar|Harry Styles|2019|2
Sorry|Justin Bieber|2015|1
Love Yourself|Justin Bieber|2015|2
Baby|Justin Bieber|2010|1
Senorita|Shawn Mendes|2019|2
Stitches|Shawn Mendes|2015|3
Havana|Camila Cabello|2017|1
Don't Start Now|Dua Lipa|2019|1
New Rules|Dua Lipa|2017|2
Physical|Dua Lipa|2020|3
Dance the Night|Dua Lipa|2023|2
Can't Stop the Feeling|Justin Timberlake|2016|1
Counting Stars|OneRepublic|2013|1
Radioactive|Imagine Dragons|2012|2
Believer|Imagine Dragons|2017|1
Demons|Imagine Dragons|2012|2
Bones|Imagine Dragons|2022|3
A Sky Full of Stars|Coldplay|2014|1
Paradise|Coldplay|2011|2
Hymn for the Weekend|Coldplay|2015|2
Something Just Like This|The Chainsmokers|2017|2
Closer|The Chainsmokers|2016|2
Sugar|Maroon 5|2014|1
Moves Like Jagger|Maroon 5|2011|1
Locked Out of Heaven|Bruno Mars|2012|1
Just the Way You Are|Bruno Mars|2010|1
Grenade|Bruno Mars|2010|2
24K Magic|Bruno Mars|2016|2
Die With a Smile|Lady Gaga|2024|1
APT.|ROSÉ|2024|1
Birds of a Feather|Billie Eilish|2024|1
Lovely|Billie Eilish|2018|2
Drivers License|Olivia Rodrigo|2021|3
Espresso|Sabrina Carpenter|2024|1
Beautiful Things|Benson Boone|2024|1
Too Sweet|Hozier|2024|3
Heat Waves|Glass Animals|2020|3
Save Your Tears|The Weeknd|2020|2
Can't Feel My Face|The Weeknd|2015|3
Starboy|The Weeknd|2016|2
Cheap Thrills|Sia|2016|1
Chandelier|Sia|2014|1
Lean On|Major Lazer|2015|1
Rather Be|Clean Bandit|2014|2
Rockabye|Clean Bandit|2016|2
Prayer in C|Lilly Wood|2014|1
Waves|Mr. Probz|2014|3
Riptide|Vance Joy|2013|3
Budapest|George Ezra|2014|2
Shotgun|George Ezra|2018|3
Stolen Dance|Milky Chance|2013|2
Let Her Go|Passenger|2012|1
Ho Hey|The Lumineers|2012|3
Human|Rag'n'Bone Man|2016|2
Stay With Me|Sam Smith|2014|2
All of Me|John Legend|2013|1
Problem|Ariana Grande|2014|3
Break Free|Ariana Grande|2014|3
Thank U, Next|Ariana Grande|2018|2
Bailando|Enrique Iglesias|2014|1
Waka Waka|Shakira|2010|1
Chantaje|Shakira|2016|3
Danza Kuduro|Don Omar|2010|1
Ai Se Eu Te Pego|Michel Teló|2011|1
Taki Taki|DJ Snake|2018|2
Formidable|Stromae|2013|1
Santé|Stromae|2021|2
L'enfer|Stromae|2022|2
Tout oublier|Angèle|2018|1
Bruxelles je t'aime|Angèle|2021|2
La loi de Murphy|Angèle|2017|2
Pookie|Aya Nakamura|2019|1
Copines|Aya Nakamura|2018|2
Est-ce que tu m'aimes|Gims|2015|1
Sapés comme jamais|Gims|2015|1
La même|Gims|2018|2
Avenir|Louane|2014|1
Jour 1|Louane|2015|2
Saint-Claude|Christine and the Queens|2014|3
On était beau|Louane|2017|3
Dommage|Bigflo & Oli|2017|1
Papa|Bigflo & Oli|2017|3
Plus tard|Bigflo & Oli|2018|2
La terre est ronde|Orelsan|2011|2
L'odeur de l'essence|Orelsan|2021|3
Caroline|Vianney|2016|3
Je m'en vais|Vianney|2016|1
Pas là|Vianney|2014|2
Beau-papa|Vianney|2020|2
Avant toi|Vitaa|2019|2
Ça ira|Joyce Jonathan|2013|3
Je ne sais pas|Joyce Jonathan|2010|2
On écrit sur les murs|Kids United|2015|1
Face à la mer|Calogero|2014|3
Un jour au mauvais endroit|Calogero|2014|2
Respire encore|Clara Luciani|2021|2
Le reste|Clara Luciani|2021|2
Popcorn salé|Santa|2023|1
Recommence-moi|Santa|2023|2
Suavemente|Soolking|2022|2
Andalouse|Kendji Girac|2014|1
Color Gitano|Kendji Girac|2014|1
Conmigo|Kendji Girac|2015|2
Les yeux de la mama|Kendji Girac|2015|2
Mon amour|Slimane|2023|1
Paname|Slimane|2016|2
Ego|Willy William|2015|2
Chocolat|Lartiste|2017|2
Nos secrets|Louane|2015|3
Tourner dans le vide|Indila|2013|2
S.O.S|Indila|2014|2
Évidemment|La Zarra|2023|2
Voilà|Barbara Pravi|2020|2`,
"Nouveautés 2026":`Dai Dai|Shakira|2026|1
Vive la monnaie|Gims|2026|1
Été avec toi|Adèle Castillon|2026|1
À l'aise|Triangle des Bermudes|2026|1
I Just Might|Bruno Mars|2026|1
What You Want|Angèle|2026|1
Dansons|Céline Dion|2026|1
Soleil|Gims|2026|1
Chaussures roses|TeddyBear|2026|1
D'or et d'étain|Vianney|2026|1
Mr. Know It All|Teddy Swims|2026|2
Le petit pêcheur|Manon Lisa|2026|2
Tricheur|Marine|2026|2
Hate That I Made You Love Me|Ariana Grande|2026|2
Patient Zero|Taylor Swift|2026|2
Go Easy|Dua Lipa|2026|2
Soon|Mosimann|2026|2
Le plus beau|TeddyBear|2026|2
Comme Caroline|Zaho|2026|2
Bonjour, pardon, merci|Céline Dion|2026|2
Jamais|Joseph Kamel|2026|3
Peu importe|Zazie|2026|3
Animal|Katseye|2026|3
One Track Mind|Naïka|2026|3
Four To The Floor|Ofenbach|2026|3
Self Aware|Temper City|2026|3
Jamaican|HUGEL|2026|3
Save Me Tonight|Jennifer Lopez|2026|3
Expectations|Olivia Rodrigo|2026|3
Frérot|Jeremy Frerot|2026|3
Housewife|Tate McRae|2026|3
Babydoll|Jamie Miller|2026|3
Stop The Wedding!|Ashe|2026|3
Les monstres|TeddyBear|2026|2
L'humain|TeddyBear|2026|3
Great Expectation|Sienna Spiro|2026|3
Nouméa|Jok'air|2026|3
Movin' To The Sun|HUGEL|2026|3
Te rencontrer encore|ESTL|2026|3
Talk To You|ANOTR|2026|3
Histoire sans fin|BEN plg|2026|3
Fever Dream|Alex Warren|2026|2
New Religion|Bebe Rexha|2026|3
Sad Girls|Bebe Rexha|2026|3
Stupid Song|Olivia Rodrigo|2026|2
Drop Dead|Olivia Rodrigo|2026|3
Bad Times|Imael Angel|2026|3
C'est tout moi|Adèle Castillon|2026|2
Sur la piste|Eva|2026|2
Spa|Gims|2026|1
Réanymé|Tayc|2026|2
Girlfriend|Tayc|2026|3
Bass Persuades|Miley Cyrus|2026|2
Remise en question|Serge Ibaka|2026|3
Le prochain rêve|Grand Corps Malade|2026|2
Mes doutes avec toi|Grand Corps Malade|2026|3
Swim|BTS|2026|2
Je pense à vous|Pierre de Maere|2026|2
Ce qu'on devient|Feu! Chatterton|2026|3
Toi ou la mer|Feu! Chatterton|2026|3
Free Your Mind|Prospa|2026|3
The Visitor|Sienna Spiro|2026|3
Homewrecker|sombr|2026|3
On m'avait dit|Félix Radu|2026|3
Juste un peu|Jungeli|2026|2
Un peu beaucoup|marguerite|2026|3
Boston|Stella Lefty|2026|3
Tu me manques|Linh|2026|3
Sous influence|Eddy de Pretto|2026|3
Unfaithful|Blasterjaxx|2026|3`,
"Jeunes":`Golden|HUNTR/X|2025|1
Ninao|Gims|2025|1
Soleil bleu|Bleu Soleil|2025|1
Ordinary|Alex Warren|2025|1
Where Is My Husband!|RAYE|2025|1
Charger|Triangle des Bermudes|2025|1
Melodrama|Disiz|2025|1
Parisienne|Gims|2025|1
The Fate of Ophelia|Taylor Swift|2025|1
Sapphire|Ed Sheeran|2025|1
Air Force blanche|Gims|2025|1
Abracadabra|Lady Gaga|2025|2
Soda Pop|Saja Boys|2025|2
Your Idol|Saja Boys|2025|2
How It's Done|HUNTR/X|2025|2
Gone Gone Gone|David Guetta|2025|2
Gabriela|Katseye|2025|2
Opalite|Taylor Swift|2025|2
Jump|BLACKPINK|2025|2
Azizam|Ed Sheeran|2025|2
Mystical Magical|Benson Boone|2025|2
Soirée mondaine|Oria|2025|2
Choosin' Texas|Ella Langley|2025|3
Miles Away|Ofenbach|2025|3
Die On This Hill|Sienna Spiro|2025|3
Allons voir|Feu! Chatterton|2025|3
Paradise|DJ Snake|2025|3
Nuevayol|Bad Bunny|2025|3
Les filles, les meufs|Marguerite|2025|3
Dis-moi oui|Santa|2025|3
Together|David Guetta|2025|3
Undressed|sombr|2025|3
12 to 12|sombr|2025|2
Pas jalouse|Bamby|2025|2
So Easy|Olivia Dean|2025|2
Man I Need|Olivia Dean|2025|2
Virile|Suzane|2025|3
Méli-mélo|kulturr|2025|3
Busy|kulturr|2025|3
La recette|Jeck|2025|3
Tour du monde|Soolking|2025|2
Ma meilleure ennemie|Stromae|2024|1
Bloqué|Gims|2025|2
The First Time|Damiano David|2025|3
Chambre 04|DJ Kawest|2025|3
Encore une fois|Orelsan|2025|2
Ailleurs|Orelsan|2025|3
Eternity|Alex Warren|2025|3
Daisies|Justin Bieber|2025|2
Just Keep Watching|Tate McRae|2025|3
Baddies|Aya Nakamura|2025|2
No Stress|Aya Nakamura|2025|3
Première fois|Slimane|2025|3
Ceux qu'on était|Pierre Garnier|2024|1
Chaque seconde|Pierre Garnier|2025|3
Viens on essaie|Vitaa|2025|3
Respire fort|Jeanne|2025|3
Midnight Sun|Zara Larsson|2025|2
Lola|Superbus|2025|3
Ma faute|Marine|2025|2
Cœur maladroit|Marine|2025|2
Particule|miki|2025|3
Tout a changé|Helena|2025|3
Show Me Love|WizTheMc|2025|3
Dream As One|Miley Cyrus|2025|3
The Dead Dance|Lady Gaga|2025|2
Beautiful People|David Guetta|2025|3
Extraordinaire|Fredz|2025|3
Le labyrinthe|Feu! Chatterton|2025|3
Up From the Bottom|Linkin Park|2025|3
A Couple Minutes|Olivia Dean|2025|3
Maman|Louane|2025|1
Elizabeth Taylor|Taylor Swift|2025|3
Takedown|HUNTR/X|2025|2
Free|Rumi|2025|3
What It Sounds Like|HUNTR/X|2025|3`,
"Musique de La Réunion":`Mon île|Jacqueline Farreyrol||1
Ça sent la banane|Jacqueline Farreyrol||1
La montagne|Baster||1
Grand-mère|Ousanousava||1
Na dé milyon d'années|Ousanousava||1
Bato fou|Ziskakan||1
Batarsité|Danyel Waro||1
Shattiment|P.L.L||1
Mon étoile|Pix'L||1
Kréolité|Barth||1
Alon dansé|Baster||2
Pic nic chemin volcan|Ousanousava||2
Rest' là maloya|Alain Péters||2
L'intérressant|DJ Sebb||2
Roule ton maloya|Jacqueline Farreyrol||2
Fou de ou|Kaf Malbar||2
Si ou di oui|Dominique Barret||2
Travay pou gagné|Séga'el||2
Ti Marik|Grèn Sémé||2
Elle attend|Pix'L||2
Karandol|Ziskakan||3
La route en corniche|Michel Admette||3
Ker maron|Davy Sicard||3
Namouniman|Granmoun Lélé||3
L'Afrikindmada|Lindigo||3
Banm kalou banm|Danyel Waro||3
Mi larg'ra pa lo kor|Christine Salem||3
Gawé|Baster||3
Ansanm|Maya Kamaty||3
À cause Fifine|Max Lauret||3
Kisa la vol|Ziskakan||2
Saarang|Ziskakan||3
Bibizako|Baster||3
Inn Ti Manzel|Baster||2
Mon liberté|Baster||2
Marmay lontan|Baster||2
Batay Mimit|Baster||3
Servis kabare|Baster||3
Adékalom|Danyel Waro||3
Mandela|Danyel Waro||3
Gustave mon voisin|Danyel Waro||3
Bat la min|Danyel Waro||3
Loder mon pei|Ousanousava||2
Wayo wayo|Ousanousava||2
Fafwa|Ousanousava||3
Quand tu danses sega|Ousanousava||2
Mon secret|Kaf Malbar||2
Poom Poom Girl|Kaf Malbar||3
Mésaz|Kaf Malbar||3
Phylissia|Kaf Malbar||3
Kafé Griyé|Davy Sicard||3
Geryé|Christine Salem||3
Malangé|Christine Salem||3
Bwar in kou|Christine Salem||3
Groovelélé|Granmoun Lélé||3
Homme parfait|Pix'L||2
Prie pour moi|Pix'L||2
Un ange|Pix'L||2
Oté Bondyé|Pix'L||3
Pour te dire je t'aime|Pix'L||2
Ti koz si mwin|T Matt||3
Fo nou tiembo|T Matt||3
Hélico|DJ Sebb||2
Roulman|DJ Sebb||2
Vahiné|DJ Sebb||2
Nou ariv|DJ Sebb||3
Pandiyé|Maya Kamaty||3
Santié Papang|Maya Kamaty||3
Fille du vent|Jacqueline Farreyrol||3
La pluie me mouille|Jacqueline Farreyrol||2
Location familiale|Michel Admette||3
Carri bringèle|Michel Admette||3
Maloya Magic|Lindigo||3
Nou lé kontan|Lindigo||2
Komsa gayar|Lindigo||2
Domoun|Lindigo||3
Code|Barth||2
Miss parfaite|Barth||2
Fé roulé maman|Barth||2
Mondialité|P.L.L||2
Maya|P.L.L||1
Coco|P.L.L||2
Ti madam|P.L.L||2
La plus jolie|P.L.L||2
Montagne lé bleu|Kalou Pilé||3
Mi aime encore|Dominique Barret||2
Po ou mam'zel|Dominique Barret||2
Ou lé parti marron|Dominique Barret||3
C'est l'île|Dominique Barret||2
Panier su la tête, ni chanté|Alain Péters||3
Caloubadia|Alain Péters||3
Plime la misère|Alain Péters||3
Mon pois l'est au feu|Alain Péters||3
Maloya Gazé|Grèn Sémé||3
Mon Bonèr|Grèn Sémé||3
Tonton Dédé|Max Lauret||3
Séga Fannie|Max Lauret||3
Mon abri|Meddy Gerville||3
Rèss la minm|Meddy Gerville||3
Téléphone a moin|Aim'a Nou||3
Paquita moin doudou|Aim'a Nou||3
Moin lé la mem|Racine des Iles||2
Di pain griyé|Désiré Francois||2
Kafrine|Black-T||2
Ti catoune|Pat'jaune||2
Sourire empoizoné|Progression||3
La rosee su feuille songe|René Lacaille||2
Valet Valet|Firmin Viry||3
Mélanz Nasyon|Melanz Nasyon||2
Mamzel Paula|Sandra Mayotte||3
Doudou an mwen|LÉA CHURROS||2
Jusqu'au bout du monde|LÉA CHURROS||2
Dans les nuages|Mickaël Pouvin||3
Éternel|Mickaël Pouvin||3
Pokor Lèr|Saodaj'||3
Galet|Sika Rlion||3`,
"Années 2000":`Crazy in Love|Beyoncé|2003|1
Hips Don't Lie|Shakira|2006|1
I Gotta Feeling|Black Eyed Peas|2009|1
Dragostea Din Tei|O-Zone|2003|1
Poker Face|Lady Gaga|2008|1
One More Time|Daft Punk|2000|2
La boulette|Diam's|2006|2
Dernière danse|Kyo|2003|2
Crazy|Gnarls Barkley|2006|2
The Ketchup Song|Las Ketchup|2002|2
Lady|Modjo|2000|3
Butterfly|Superbus|2006|3
À cause des garçons|Yelle|2007|3
Porcelain|Moby|2000|3
That's Not My Name|The Ting Tings|2008|3
Umbrella|Rihanna|2007|1
Toxic|Britney Spears|2004|1
Can't Get You Out of My Head|Kylie Minogue|2001|1
Viva la Vida|Coldplay|2008|1
Seven Nation Army|The White Stripes|2003|1
Moi... Lolita|Alizée|2000|2
Hey Ya!|Outkast|2003|2
J'ai demandé à la lune|Indochine|2002|2
Clint Eastwood|Gorillaz|2001|2
Femme Like U|K.Maro|2004|2
Take Me Out|Franz Ferdinand|2004|3
Bring Me to Life|Evanescence|2003|3
Somebody Told Me|The Killers|2004|3
Caravane|Raphael|2005|3
Respire|Mickey 3D|2003|3
Bad Romance|Lady Gaga|2009|1
Paparazzi|Lady Gaga|2009|2
Just Dance|Lady Gaga|2008|2
Halo|Beyoncé|2008|1
Single Ladies|Beyoncé|2008|1
Irreplaceable|Beyoncé|2006|2
Say My Name|Destiny's Child|1999|3
Survivor|Destiny's Child|2001|2
Independent Women|Destiny's Child|2000|3
Whenever, Wherever|Shakira|2001|1
La Tortura|Shakira|2005|2
Don't Stop the Music|Rihanna|2007|1
SOS|Rihanna|2006|3
Pon de Replay|Rihanna|2005|2
Disturbia|Rihanna|2008|2
Oops!... I Did It Again|Britney Spears|2000|1
Womanizer|Britney Spears|2008|2
Everytime|Britney Spears|2004|3
Complicated|Avril Lavigne|2002|1
Sk8er Boi|Avril Lavigne|2002|2
Girlfriend|Avril Lavigne|2007|2
Beautiful|Christina Aguilera|2002|3
Hung Up|Madonna|2005|1
Music|Madonna|2000|2
4 Minutes|Madonna|2008|3
Cry Me a River|Justin Timberlake|2002|2
Rock Your Body|Justin Timberlake|2002|3
SexyBack|Justin Timberlake|2006|2
Where Is the Love?|Black Eyed Peas|2003|1
Pump It|Black Eyed Peas|2005|1
Shut Up|Black Eyed Peas|2003|3
Boom Boom Pow|Black Eyed Peas|2009|2
Clocks|Coldplay|2002|2
Yellow|Coldplay|2000|2
The Scientist|Coldplay|2002|2
Fix You|Coldplay|2005|3
In the End|Linkin Park|2000|1
Numb|Linkin Park|2003|1
Boulevard of Broken Dreams|Green Day|2004|2
American Idiot|Green Day|2004|3
Mr. Brightside|The Killers|2003|2
Human|The Killers|2008|3
Feel Good Inc.|Gorillaz|2005|2
Can't Stop|Red Hot Chili Peppers|2002|2
Californication|Red Hot Chili Peppers|1999|3
Otherside|Red Hot Chili Peppers|1999|3
Snow|Red Hot Chili Peppers|2006|3
Beautiful Day|U2|2000|2
Sex on Fire|Kings of Leon|2008|2
Use Somebody|Kings of Leon|2008|3
Supermassive Black Hole|Muse|2006|3
Starlight|Muse|2006|2
Uprising|Muse|2009|2
Hot N Cold|Katy Perry|2008|1
I Kissed a Girl|Katy Perry|2008|2
Rehab|Amy Winehouse|2006|1
Back to Black|Amy Winehouse|2006|2
Valerie|Mark Ronson|2007|3
I'm Yours|Jason Mraz|2008|2
Hey, Soul Sister|Train|2009|2
You're Beautiful|James Blunt|2004|1
Grace Kelly|MIKA|2007|1
Relax, Take It Easy|MIKA|2006|1
Happy Ending|MIKA|2007|3
Apologize|OneRepublic|2007|2
With You|Jessica Simpson|2003|3
Bleeding Love|Leona Lewis|2007|2
Mercy|Duffy|2008|2
American Boy|Estelle|2008|2
Fallin'|Alicia Keys|2001|2
No One|Alicia Keys|2007|2
Empire State of Mind|JAY-Z|2009|2
Stan|Eminem|2000|2
Without Me|Eminem|2002|1
Ms. Jackson|Outkast|2000|3
Hot in Herre|Nelly|2002|3
Dilemma|Nelly|2002|2
The Way I Are|Timbaland|2007|3
Family Affair|Mary J. Blige|2001|3
Get the Party Started|P!nk|2001|2
So What|P!nk|2008|2
Just Like a Pill|P!nk|2001|3
All the Things She Said|t.A.T.u.|2002|2
Murder on the Dancefloor|Sophie Ellis-Bextor|2001|1
Call on Me|Eric Prydz|2004|2
Love Generation|Bob Sinclar|2005|1
Harder, Better, Faster, Stronger|Daft Punk|2001|2
Digital Love|Daft Punk|2001|3
D.A.N.C.E.|Justice|2007|3
Destination Calabria|Alex Gaudino|2006|3
Satisfaction|Benny Benassi|2002|3
Sandstorm|Darude|1999|3
Love Don't Let Me Go|David Guetta|2002|3
When Love Takes Over|David Guetta|2009|2
Gasolina|Daddy Yankee|2004|1
Le mur du son|Willy Denzey|2003|3
Confessions nocturnes|Diam's|2006|2
Jeune demoiselle|Diam's|2006|1
DJ|Diam's|2003|2
Si demain|Bonnie Tyler|2003|2
Toi + moi|Grégoire|2008|1
Ta main|Grégoire|2009|3
Le chemin|Kyo|2003|2
Je cours|Kyo|2003|3
Contact|Kyo|2004|3
Je saigne encore|Kyo|2003|2
Les limites|Julien Doré|2008|2
Manhattan-Kaboul|Renaud|2002|2
Ma philosophie|Amel Bent|2004|1
Je viens du sud|Chimène Badi|2004|2
Entre nous|Chimène Badi|2003|2
Tomber la chemise|Zebda|1999|2
Femme de couleur|Shy'm|2006|3
Victoire|Shy'm|2006|3
Parce qu'on vient de loin|Corneille|2002|2
Avec classe|Corneille|2002|3
Seul au monde|Corneille|2002|2
Double je|Christophe Willem|2007|1
Elu produit de l'année|Christophe Willem|2007|3
Marly-Gomont|Kamini|2006|2
Dis-moi|BB Brunes|2009|2
Face à la mer|Passi|2004|2
Ma liberté de penser|Florent Pagny|2003|1
Un jour|Raphaël|2005|3
Ne partons pas fâchés|Raphael|2005|3
Garçon|Koxie|2007|3`,
"Années 90":`Wannabe|Spice Girls|1996|1
Barbie Girl|Aqua|1997|1
I Want It That Way|Backstreet Boys|1999|1
Baby One More Time|Britney Spears|1998|1
Blue|Eiffel 65|1998|1
What Is Love|Haddaway|1993|2
Zombie|The Cranberries|1994|2
All That She Wants|Ace of Base|1992|2
The Rhythm of the Night|Corona|1993|2
La tribu de Dana|Manau|1998|2
Dieu m'a donné la foi|Ophélie Winter|1995|3
Bitter Sweet Symphony|The Verve|1997|3
Gypsy Woman|Crystal Waters|1991|3
Around the World|Daft Punk|1997|3
Nouveau western|MC Solaar|1994|3
Smells Like Teen Spirit|Nirvana|1991|1
Rhythm Is a Dancer|Snap!|1992|1
Believe|Cher|1998|1
Pour que tu m'aimes encore|Céline Dion|1995|1
Savoir aimer|Florent Pagny|1997|1
Mambo No. 5|Lou Bega|1999|1
Losing My Religion|R.E.M.|1991|2
Wonderwall|Oasis|1995|2
Music Sounds Better with You|Stardust|1998|2
Foule sentimentale|Alain Souchon|1993|2
Je danse le mia|IAM|1993|2
Creep|Radiohead|1992|3
Teardrop|Massive Attack|1998|3
Sexy Boy|Air|1998|3
Torn|Natalie Imbruglia|1997|3
Virtual Insanity|Jamiroquai|1996|3
Black or White|Michael Jackson|1991|1
They Don't Care About Us|Michael Jackson|1995|1
Heal the World|Michael Jackson|1991|2
Remember the Time|Michael Jackson|1991|3
Earth Song|Michael Jackson|1995|2
Vogue|Madonna|1990|1
Frozen|Madonna|1998|2
Ray of Light|Madonna|1998|3
Come as You Are|Nirvana|1991|2
Lithium|Nirvana|1991|3
Heart-Shaped Box|Nirvana|1993|3
Under the Bridge|Red Hot Chili Peppers|1991|2
Give It Away|Red Hot Chili Peppers|1991|3
Scar Tissue|Red Hot Chili Peppers|1999|3
Nothing Else Matters|Metallica|1991|1
Enter Sandman|Metallica|1991|2
November Rain|Guns N' Roses|1991|2
Wind of Change|Scorpions|1990|1
One|U2|1991|2
Mysterious Ways|U2|1991|3
Everybody Hurts|R.E.M.|1992|2
Shiny Happy People|R.E.M.|1991|3
Linger|The Cranberries|1993|2
Dreams|The Cranberries|1992|3
Ode to My Family|The Cranberries|1994|2
Don't Look Back in Anger|Oasis|1995|2
Song 2|Blur|1997|1
Girls & Boys|Blur|1994|3
Karma Police|Radiohead|1997|3
Basket Case|Green Day|1994|2
Self Esteem|The Offspring|1994|3
Pretty Fly|The Offspring|1998|2
All the Small Things|Blink-182|1999|2
Ironic|Alanis Morissette|1995|2
You Oughta Know|Alanis Morissette|1995|3
Don't Speak|No Doubt|1995|1
Just a Girl|No Doubt|1995|3
What's Up?|4 Non Blondes|1992|1
Nothing Compares 2 U|Sinéad O'Connor|1990|1
Everybody's Free|Rozalla|1991|3
Gonna Make You Sweat|C+C Music Factory|1990|2
Ice Ice Baby|Vanilla Ice|1990|1
U Can't Touch This|MC Hammer|1990|1
The Power|Snap!|1990|2
Pump Up the Jam|Technotronic|1989|2
No Limit|2 Unlimited|1993|1
Mr. Vain|Culture Beat|1993|2
Be My Lover|La Bouche|1995|2
Sweet Dreams|La Bouche|1994|3
Another Night|Real McCoy|1993|3
It's My Life|Dr. Alban|1992|2
Children|Robert Miles|1995|2
Freed from Desire|Gala|1996|1
Let a Boy Cry|Gala|1997|3
Scatman|Scatman John|1994|1
Saturday Night|Whigfield|1993|2
Coco Jamboo|Mr. President|1996|2
Cotton Eye Joe|Rednex|1994|1
Macarena|Los Del Rio|1993|1
Livin' la Vida Loca|Ricky Martin|1999|1
Maria|Ricky Martin|1995|2
La Copa de la Vida|Ricky Martin|1998|2
Samba de Janeiro|Bellini|1997|2
The Sign|Ace of Base|1993|1
Happy Nation|Ace of Base|1992|2
Beautiful Life|Ace of Base|1995|3
Everybody|Backstreet Boys|1997|1
As Long as You Love Me|Backstreet Boys|1997|2
Quit Playing Games|Backstreet Boys|1996|3
Say You'll Be There|Spice Girls|1996|2
2 Become 1|Spice Girls|1996|3
Spice Up Your Life|Spice Girls|1997|2
Back for Good|Take That|1995|2
Angels|Robbie Williams|1997|2
Genie in a Bottle|Christina Aguilera|1999|2
Sometimes|Britney Spears|1999|3
Doctor Jones|Aqua|1997|2
No Scrubs|TLC|1999|2
Waterfalls|TLC|1994|3
Killing Me Softly With His Song|Fugees|1996|1
Ready or Not|Fugees|1996|2
Doo Wop|Lauryn Hill|1998|3
California Love|2Pac|1995|3
Gettin' Jiggy Wit It|Will Smith|1997|2
Men in Black|Will Smith|1997|1
Jump Around|House of Pain|1992|2
Sing Hallelujah!|Dr. Alban|1992|3
Insomnia|Faithless|1995|2
Born Slippy|Underworld|1995|3
Da Funk|Daft Punk|1995|3
Firestarter|The Prodigy|1996|3
Right Here, Right Now|Fatboy Slim|1998|3
Praise You|Fatboy Slim|1998|3
Block Rockin' Beats|The Chemical Brothers|1997|3
Lovefool|The Cardigans|1996|2
My Favourite Game|The Cardigans|1998|2
Sunchyme|Dario G|1997|3
Can You Feel the Love Tonight|Elton John|1994|2
Alane|Wes|1996|2
7 Seconds|Youssou N'Dour|1994|2
Désenchantée|Mylène Farmer|1991|1
XXL|Mylène Farmer|1995|3
Je t'aime mélancolie|Mylène Farmer|1991|3
Je sais pas|Céline Dion|1995|2
Le temps des cathédrales|Bruno Pelletier|1998|2
Saga Africa|Yannick Noah|1991|1
Osez Joséphine|Alain Bashung|1991|2
Ma petite entreprise|Alain Bashung|1994|2
Petit Frère|IAM|1997|2
Demain c'est loin|IAM|1997|3
Bouge de là|MC Solaar|1991|1
Caroline|MC Solaar|1991|2
Qui sème le vent récolte le tempo|MC Solaar|1991|3
Laisse pas traîner ton fils|Suprême NTM|1998|3
La fièvre|Suprême NTM|1995|3
Simple et funky|Alliance Ethnik|1995|2
Respect|Alliance Ethnik|1995|3
Mets de l'huile|Regg'Lyss|1993|2
Le jerk|Thierry Hazard|1990|1
Pendant que les champs brûlent|Niagara|1990|3
J'ai vu|Niagara|1990|3
Tu m'oublieras|Larusso|1998|1
Aïcha|Khaled|1996|1
Didi|Khaled|1992|2
Yakalelo|Nomads|1998|2`,
"Années 80":`Take On Me|a-ha|1985|1
Billie Jean|Michael Jackson|1983|1
The Final Countdown|Europe|1986|1
Girls Just Want to Have Fun|Cyndi Lauper|1983|1
Les démons de minuit|Images|1986|1
Sweet Dreams|Eurythmics|1983|2
Voyage voyage|Desireless|1986|2
Never Gonna Give You Up|Rick Astley|1987|2
Besoin de rien, envie de toi|Peter et Sloane|1984|2
Africa|Toto|1982|2
Such a Shame|Talk Talk|1984|3
Tainted Love|Soft Cell|1981|3
Cherchez le garçon|Taxi Girl|1980|3
Amoureux solitaires|Lio|1980|3
Cambodia|Kim Wilde|1981|3
Livin' on a Prayer|Bon Jovi|1986|1
Thriller|Michael Jackson|1982|1
Like a Virgin|Madonna|1984|1
L'Aziza|Daniel Balavoine|1985|1
Wake Me Up Before You Go-Go|Wham!|1984|1
Sweet Child O' Mine|Guns N' Roses|1987|2
Nuit de folie|Début de soirée|1988|2
Joe le taxi|Vanessa Paradis|1987|2
Everybody Wants to Rule the World|Tears for Fears|1985|2
Forever Young|Alphaville|1984|2
Should I Stay or Should I Go|The Clash|1982|3
Blue Monday|New Order|1983|3
Just Can't Get Enough|Depeche Mode|1981|3
C'est comme ça|Les Rita Mitsouko|1986|3
Smalltown Boy|Bronski Beat|1984|3
Beat It|Michael Jackson|1982|1
Bad|Michael Jackson|1987|1
Smooth Criminal|Michael Jackson|1988|1
Man in the Mirror|Michael Jackson|1988|3
The Way You Make Me Feel|Michael Jackson|1987|2
Material Girl|Madonna|1984|1
La Isla Bonita|Madonna|1986|1
Like a Prayer|Madonna|1989|1
Holiday|Madonna|1983|2
Into the Groove|Madonna|1985|2
Papa Don't Preach|Madonna|1986|3
Careless Whisper|George Michael|1984|1
Faith|George Michael|1987|2
Last Christmas|Wham!|1984|1
Another One Bites the Dust|Queen|1980|1
I Want to Break Free|Queen|1984|1
Radio Ga Ga|Queen|1984|2
Under Pressure|Queen|1981|2
A Kind of Magic|Queen|1986|3
Every Breath You Take|The Police|1983|1
Don't Stand So Close to Me|The Police|1980|3
Every Little Thing She Does Is Magic|The Police|1981|3
Englishman in New York|Sting|1987|2
Sledgehammer|Peter Gabriel|1986|3
In the Air Tonight|Phil Collins|1981|2
Another Day in Paradise|Phil Collins|1989|2
You Can't Hurry Love|Phil Collins|1982|3
Let's Dance|David Bowie|1983|2
Ashes to Ashes|David Bowie|1980|3
China Girl|David Bowie|1983|3
Purple Rain|Prince|1984|1
Kiss|Prince|1986|2
When Doves Cry|Prince|1984|3
1999|Prince|1982|3
Born in the U.S.A.|Bruce Springsteen|1984|1
Dancing in the Dark|Bruce Springsteen|1984|2
You Give Love a Bad Name|Bon Jovi|1986|2
It's My Life|Talk Talk|1984|3
Enjoy the Silence|Depeche Mode|1990|2
Personal Jesus|Depeche Mode|1989|2
Never Let Me Down Again|Depeche Mode|1987|3
Boys Don't Cry|The Cure|1979|2
Just Like Heaven|The Cure|1987|3
Close to Me|The Cure|1985|2
A Forest|The Cure|1980|3
Shout|Tears for Fears|1984|2
Mad World|Tears for Fears|1982|3
Wild Boys|Duran Duran|1984|2
Hungry Like the Wolf|Duran Duran|1982|3
Save a Prayer|Duran Duran|1982|3
Karma Chameleon|Culture Club|1983|1
Do You Really Want to Hurt Me|Culture Club|1982|2
Relax|Frankie Goes to Hollywood|1983|2
The Power of Love|Frankie Goes to Hollywood|1984|3
You Spin Me Round|Dead or Alive|1984|2
West End Girls|Pet Shop Boys|1985|3
It's a Sin|Pet Shop Boys|1987|2
Always on My Mind|Pet Shop Boys|1987|3
Don't You Want Me|The Human League|1981|2
Enola Gay|Orchestral Manoeuvres in the Dark|1980|2
Fade to Grey|Visage|1980|3
Da Da Da|Trio|1982|2
99 Luftballons|Nena|1983|1
Big in Japan|Alphaville|1984|2
Rock Me Amadeus|Falco|1985|2
Der Kommissar|Falco|1981|3
You're My Heart, You're My Soul|Modern Talking|1984|2
Cheri Cheri Lady|Modern Talking|1985|2
Self Control|Laura Branigan|1984|2
Gloria|Laura Branigan|1982|3
Total Eclipse of the Heart|Bonnie Tyler|1983|1
Holding Out for a Hero|Bonnie Tyler|1984|2
What's Love Got to Do with It|Tina Turner|1984|2
The Best|Tina Turner|1989|1
I Wanna Dance with Somebody|Whitney Houston|1987|1
How Will I Know|Whitney Houston|1985|3
Fast Car|Tracy Chapman|1988|2
Hello|Lionel Richie|1983|1
All Night Long|Lionel Richie|1983|2
I Just Called to Say I Love You|Stevie Wonder|1984|1
Part-Time Lover|Stevie Wonder|1985|3
Upside Down|Diana Ross|1980|2
Celebration|Kool & The Gang|1980|1
Get Down on It|Kool & The Gang|1981|2
Let's Groove|Earth, Wind & Fire|1981|2
Give Me the Night|George Benson|1980|3
Super Freak|Rick James|1981|3
Ain't Nobody|Chaka Khan|1983|3
Jump|Van Halen|1983|1
Eye in the Sky|The Alan Parsons Project|1982|3
Down Under|Men at Work|1981|2
Walking on Sunshine|Katrina & The Waves|1985|2
I'm So Excited|The Pointer Sisters|1982|2
Venus|Bananarama|1986|2
Cruel Summer|Bananarama|1983|3
Kids in America|Kim Wilde|1981|2
You Keep Me Hangin' On|Kim Wilde|1986|3
Together Forever|Rick Astley|1987|3
The Look|Roxette|1988|2
It Must Have Been Love|Roxette|1987|1
Physical|Olivia Newton-John|1981|2
Bette Davis Eyes|Kim Carnes|1981|2
Vamos a la playa|Righeira|1983|1
Lambada|Kaoma|1989|1
Sarà perché ti amo|Ricchi e Poveri|1981|1
Felicità|Al Bano|1982|1
L'Italiano|Toto Cutugno|1983|1
Tarzan Boy|Baltimora|1985|2
Maniac|Michael Sembello|1983|3
Don't Worry, Be Happy|Bobby McFerrin|1988|1
Red Red Wine|UB40|1983|3
Pull Up to the Bumper|Grace Jones|1981|3
Libertine|Mylène Farmer|1986|2
Sans contrefaçon|Mylène Farmer|1987|1
Pourvu qu'elles soient douces|Mylène Farmer|1988|2
Et tu danses avec lui|C. Jérôme|1985|2
Partenaire particulier|Partenaire Particulier|1985|1
Tout doucement|Bibie|1985|2
Macumba|Jean-Pierre Mader|1984|1
Disparue|Jean-Pierre Mader|1984|3
Toute première fois|Jeanne Mas|1984|2
En rouge et noir|Jeanne Mas|1986|1
Femme libérée|Cookie Dingler|1984|1
T'as le look coco|Laroche Valmont|1984|2
Boule de flipper|Corynne Charby|1986|3
Ève lève-toi|Julie Pietri|1986|1
Les brunes comptent pas pour des prunes|Lio|1986|2
Banana Split|Lio|1980|2
Capitaine abandonné|Gold|1985|2
Plus près des étoiles|Gold|1984|2
Ville de lumière|Gold|1986|3
3ème sexe|Indochine|1985|1
Tes yeux noirs|Indochine|1986|2
Canary Bay|Indochine|1985|3
Argent trop cher|Téléphone|1980|2
Cendrillon|Téléphone|1982|1
Ça c'est vraiment toi|Téléphone|1982|2
New York avec toi|Téléphone|1984|2
Andy|Les Rita Mitsouko|1986|3
Étienne|Guesch Patti|1987|2
Le Mambo du décalco|Richard Gotainer|1982|3
Chacun fait|Chagrin d'amour|1981|2
Il est libre Max|Hervé Cristiani|1981|1
Quand la musique est bonne|Jean-Jacques Goldman|1982|1
Au bout de mes rêves|Jean-Jacques Goldman|1982|2
Envole-moi|Jean-Jacques Goldman|1984|1
Encore un matin|Jean-Jacques Goldman|1984|2
Je te donne|Jean-Jacques Goldman|1985|1
Débranche|France Gall|1984|2
Évidemment|France Gall|1987|2
Sauver l'amour|Daniel Balavoine|1985|2
Tous les cris les S.O.S.|Daniel Balavoine|1985|2
Mon fils ma bataille|Daniel Balavoine|1980|1
Le coup de folie|Thierry Pastor|1982|3
Confidence pour confidence|Jean Schultheis|1981|2
Un roman d'amitié|Elsa|1988|2
T'en va pas|Elsa|1986|1
Mise au point|Jakie Quartz|1983|2`,
"Chanson française":`Non, je ne regrette rien|Édith Piaf|1960|1
Les Champs-Élysées|Joe Dassin|1969|1
Alexandrie Alexandra|Claude François|1977|1
Allumer le feu|Johnny Hallyday|1998|1
Je marche seul|Jean-Jacques Goldman|1985|1
Une belle histoire|Michel Fugain|1972|2
Ella, elle l'a|France Gall|1987|2
Un autre monde|Téléphone|1984|2
La bohème|Charles Aznavour|1965|2
L'aventurier|Indochine|1982|2
Gaby oh Gaby|Alain Bashung|1980|3
Et moi, et moi, et moi|Jacques Dutronc|1966|3
Tous les garçons et les filles|Françoise Hardy|1962|3
Marcia Baïla|Les Rita Mitsouko|1984|3
L'amour à la plage|Niagara|1986|3
Que je t'aime|Johnny Hallyday|1969|1
Ne me quitte pas|Jacques Brel|1959|1
L'été indien|Joe Dassin|1975|1
Cette année-là|Claude François|1976|1
Les lacs du Connemara|Michel Sardou|1981|1
Mistral gagnant|Renaud|1985|2
Comme d'habitude|Claude François|1967|2
Paroles, paroles|Dalida|1973|2
Emmenez-moi|Charles Aznavour|1967|2
Résiste|France Gall|1981|2
La maladie d'amour|Michel Sardou|1973|3
Il est cinq heures, Paris s'éveille|Jacques Dutronc|1968|3
L'eau vive|Guy Béart|1958|3
Le Sud|Nino Ferrer|1975|3
Göttingen|Barbara|1964|3
Hymne à l'amour|Édith Piaf|1950|1
Padam padam|Édith Piaf|1951|2
La foule|Édith Piaf|1957|1
Milord|Édith Piaf|1959|1
Mon Dieu|Édith Piaf|1960|3
Amsterdam|Jacques Brel|1964|2
Quand on n'a que l'amour|Jacques Brel|1956|1
Les bourgeois|Jacques Brel|1962|2
Ces gens-là|Jacques Brel|1965|2
La valse à mille temps|Jacques Brel|1959|2
Vesoul|Jacques Brel|1968|2
Bruxelles|Jacques Brel|1962|3
Le plat pays|Jacques Brel|1962|2
Les bonbons|Jacques Brel|1964|3
Les copains d'abord|Georges Brassens|1964|1
Chanson pour l'Auvergnat|Georges Brassens|1954|2
Le gorille|Georges Brassens|1952|3
Les amoureux des bancs publics|Georges Brassens|1953|2
La mauvaise réputation|Georges Brassens|1952|2
Je me suis fait tout petit|Georges Brassens|1956|3
L'aigle noir|Barbara|1970|1
Dis, quand reviendras-tu ?|Barbara|1962|3
Nantes|Barbara|1964|3
Avec le temps|Léo Ferré|1971|2
C'est extra|Léo Ferré|1969|3
Jolie môme|Léo Ferré|1960|3
For me formidable|Charles Aznavour|1963|1
Hier encore|Charles Aznavour|1964|2
Je m'voyais déjà|Charles Aznavour|1960|2
Comme ils disent|Charles Aznavour|1972|3
Mes emmerdes|Charles Aznavour|1976|2
La mamma|Charles Aznavour|1963|3
Désormais|Charles Aznavour|1969|3
Et si tu n'existais pas|Joe Dassin|1975|1
Salut les amoureux|Joe Dassin|1973|2
Siffler sur la colline|Joe Dassin|1968|1
L'Amérique|Joe Dassin|1970|2
À toi|Joe Dassin|1976|2
Le petit pain au chocolat|Joe Dassin|1969|2
Magnolias for Ever|Claude François|1977|1
Belles ! Belles ! Belles !|Claude François|1962|2
Le lundi au soleil|Claude François|1972|1
Le téléphone pleure|Claude François|1974|2
Chanson populaire|Claude François|1973|2
Je vais à Rio|Claude François|1977|3
Gabrielle|Johnny Hallyday|1976|1
L'envie|Johnny Hallyday|1986|1
Quelque chose de Tennessee|Johnny Hallyday|1985|1
Laura|Johnny Hallyday|1986|2
Noir c'est noir|Johnny Hallyday|1966|2
Marie|Johnny Hallyday|2002|2
Ma gueule|Johnny Hallyday|1979|2
Requiem pour un fou|Johnny Hallyday|1976|3
Je te promets|Johnny Hallyday|1986|1
Je vais t'aimer|Michel Sardou|1976|2
Je vole|Michel Sardou|1978|2
La java de Broadway|Michel Sardou|1977|2
Être une femme|Michel Sardou|1981|2
Musulmanes|Michel Sardou|1986|3
Les bals populaires|Michel Sardou|1970|3
Hexagone|Renaud|1975|3
Laisse béton|Renaud|1977|2
Morgane de toi|Renaud|1983|2
Marche à l'ombre|Renaud|1980|3
En cloque|Renaud|1983|3
Allô maman bobo|Alain Souchon|1977|2
Y'a d'la rumba dans l'air|Alain Souchon|1977|3
Bidon|Alain Souchon|1976|3
J'ai dix ans|Alain Souchon|1974|1
Rockollection|Laurent Voulzy|1977|1
Belle-Île-en-Mer, Marie-Galante|Laurent Voulzy|1985|2
Le cœur grenadine|Laurent Voulzy|1979|2
San Francisco|Maxime Le Forestier|1972|1
Né quelque part|Maxime Le Forestier|1987|2
Mon frère|Maxime Le Forestier|1972|3
Il jouait du piano debout|France Gall|1980|1
Poupée de cire, poupée de son|France Gall|1965|1
La déclaration d'amour|France Gall|1974|2
Musique|France Gall|1977|3
Le paradis blanc|Michel Berger|1990|2
La groupie du pianiste|Michel Berger|1980|2
Seras-tu là|Michel Berger|1975|3
Quelques mots d'amour|Michel Berger|1980|3
Le chanteur|Daniel Balavoine|1978|1
La vie ne m'apprend rien|Daniel Balavoine|1980|2
Laisse-moi t'aimer|Mike Brant|1970|2
Qui saura|Mike Brant|1972|1
Je reviens te chercher|Gilbert Bécaud|1967|3
Nathalie|Gilbert Bécaud|1964|2
Et maintenant|Gilbert Bécaud|1961|2
L'important c'est la rose|Gilbert Bécaud|1967|3
Mourir sur scène|Dalida|1983|2
Laissez-moi danser|Dalida|1979|1
Il venait d'avoir 18 ans|Dalida|1973|2
Gigi l'amoroso|Dalida|1974|2
Bambino|Dalida|1956|3
Salma ya salama|Dalida|1977|3
Le poinçonneur des Lilas|Serge Gainsbourg|1958|2
La Javanaise|Serge Gainsbourg|1963|2
Je suis venu te dire que je m'en vais|Serge Gainsbourg|1973|2
Aux armes et cætera|Serge Gainsbourg|1979|3
Comment te dire adieu|Françoise Hardy|1968|2
Message personnel|Françoise Hardy|1973|3
La plus belle pour aller danser|Sylvie Vartan|1964|2
Comme un garçon|Sylvie Vartan|1967|2
L'école est finie|Sheila|1963|1
Les rois mages|Sheila|1971|3
Les cactus|Jacques Dutronc|1966|2
J'aime les filles|Jacques Dutronc|1967|1
La montagne|Jean Ferrat|1964|1
Que serais-je sans toi|Jean Ferrat|1964|3
Nuit et brouillard|Jean Ferrat|1963|3
Ma France|Jean Ferrat|1969|3
Toulouse|Claude Nougaro|1967|2
Armstrong|Claude Nougaro|1965|3
Le jazz et la java|Claude Nougaro|1962|3
Nougayork|Claude Nougaro|1987|2
La mer|Charles Trenet|1946|1
Douce France|Charles Trenet|1947|2
Y'a d'la joie|Charles Trenet|1937|1
Que reste-t-il de nos amours|Charles Trenet|1942|3
Aline|Christophe|1965|1
Les mots bleus|Christophe|1974|1
Les marionnettes|Christophe|1965|3
Capri c'est fini|Hervé Vilard|1965|1
Mexico|Luis Mariano|1951|3
Tombe la neige|Salvatore Adamo|1963|2
Les filles du bord de mer|Salvatore Adamo|1964|2
Mes mains sur tes hanches|Salvatore Adamo|1965|3
Le métèque|Georges Moustaki|1969|2
Ma liberté|Georges Moustaki|1970|3
Les mots d'amour|Édith Piaf|1960|3
Le chanteur malheureux|Claude François|1975|3
Big Bisou|Carlos|1977|2
Señor Météo|Carlos|1974|3
Pour un flirt|Michel Delpech|1971|1
Quand j'étais chanteur|Michel Delpech|1975|2
Le Loir-et-Cher|Michel Delpech|1977|2
Chez Laurette|Michel Delpech|1965|3
Le Chasseur|Michel Delpech|1974|3
Chante|Michel Fugain|1973|2
Fais comme l'oiseau|Michel Fugain|1972|1
Attention mesdames et messieurs|Michel Fugain|1972|3
Vivre ou survivre|Daniel Balavoine|1982|2
Mirza|Nino Ferrer|1965|2
Les cornichons|Nino Ferrer|1966|2
La maison près de la fontaine|Nino Ferrer|1971|3
La maison du bonheur|Francis Lalanne|1979|2
L'encre de tes yeux|Francis Cabrel|1980|2
Petite Marie|Francis Cabrel|1977|1
Je l'aime à mourir|Francis Cabrel|1979|1
La corrida|Francis Cabrel|1994|2
Encore et encore|Francis Cabrel|1985|1
La dame de Haute-Savoie|Francis Cabrel|1980|3
Femmes... je vous aime|Julien Clerc|1982|2
Ma préférence|Julien Clerc|1978|1
Ce n'est rien|Julien Clerc|1971|2
Mélissa|Julien Clerc|1984|2
Fais-moi une place|Julien Clerc|1990|3
Vertige de l'amour|Alain Bashung|1981|2
La nuit je mens|Alain Bashung|1998|3
Zou bisou bisou|Gillian Hills|1960|3
Le temps de l'amour|Françoise Hardy|1962|3
Un homme heureux|William Sheller|1991|2
Cœur de loup|Philippe Lafontaine|1989|2
Hélène|Roch Voisine|1989|1
J'ai encore rêvé d'elle|Il était une fois|1975|1
Mille colombes|Mireille Mathieu|1977|2
Une femme amoureuse|Mireille Mathieu|1980|3
Prendre un enfant par la main|Yves Duteil|1977|1
La langue de chez nous|Yves Duteil|1985|3
Besoin de personne|Véronique Sanson|1972|2
Chanson sur ma drôle de vie|Véronique Sanson|1972|1
Vancouver|Véronique Sanson|1976|3
Viens boire un p'tit coup à la maison|Licence IV|1987|1`,
"Dessins animés":`Libérée, délivrée|La Reine des neiges|2013|1|film
Hakuna Matata|Le Roi Lion|1994|1|film
Il en faut peu pour être heureux|Le Livre de la jungle|1967|1|film
Ce rêve bleu|Aladdin|1992|1|film
Sous l'océan|La Petite Sirène|1989|1|film
Le bleu lumière|Vaiana|2016|2|film
Comme un homme|Mulan|1998|2|film
Je suis ton ami|Toy Story|1995|2|film
Ne parlons pas de Bruno|Encanto|2021|2|film
Histoire éternelle|La Belle et la Bête|1991|2|film
Au bout du rêve|La Princesse et la Grenouille|2009|3|film
L'air du vent|Pocahontas|1995|3|film
De zéro en héros|Hercule|1997|3|film
Je veux y croire|Raiponce|2010|3|film
Tout le monde veut devenir un cat|Les Aristochats|1970|3|film
Prince Ali|Aladdin|1992|1|film
C'est la fête|La Belle et la Bête|1991|1|film
L'histoire de la vie|Le Roi Lion|1994|1|film
Je voudrais déjà être roi|Le Roi Lion|1994|1|film
Être un homme comme vous|Le Livre de la jungle|1967|1|film
Partir là-bas|La Petite Sirène|1989|2|film
Je voudrais un bonhomme de neige|La Reine des neiges|2013|2|film
Siffler en travaillant|Blanche-Neige|1937|2|film
Un jour mon prince viendra|Blanche-Neige|1937|2|film
L'amour brille sous les étoiles|Le Roi Lion|1994|2|film
Dans un autre monde|La Reine des neiges 2|2019|3|film
Réflexion|Mulan|1998|3|film
Jamais je n'avouerai|Hercule|1997|3|film
Un poco loco|Coco|2017|3|film
Ne m'oublie pas|Coco|2017|3|film
Le festin|Ratatouille|2007|2|film
How Far I'll Go|Vaiana|2016|3|film
Pour les hommes|Vaiana|2016|1|film
Bling-Bling|Vaiana|2016|3|film
Notre terre|Vaiana|2016|3|film
L'amour est un cadeau|La Reine des neiges|2013|2|film
En été|La Reine des neiges|2013|2|film
Le renouveau|La Reine des neiges|2013|3|film
Je te cherche|La Reine des neiges 2|2019|3|film
Soyez prêtes|Le Roi Lion|1994|3|film
Pauvres âmes en perdition|La Petite Sirène|1989|3|film
Embrasse-la|La Petite Sirène|1989|3|film
Belle|La Belle et la Bête|1991|2|film
Gaston|La Belle et la Bête|1991|2|film
Je suis ton meilleur ami|Aladdin|1992|2|film
Nuits d'Arabie|Aladdin|1992|2|film
Honneur à tous|Mulan|1998|3|film
Le monde qui est le mien|Hercule|1997|3|film
Moi, j'ai un rêve|Raiponce|2010|2|film
N'écoute que moi|Raiponce|2010|3|film
Où est la vraie vie|Raiponce|2010|3|film
Sous les apparences|Encanto|2021|3|film
Les cloches de Notre-Dame|Le Bossu de Notre-Dame|1996|3|film
Rien qu'un jour|Le Bossu de Notre-Dame|1996|3|film
Heigh-Ho|Blanche-Neige|1937|1|film
Tendre rêve|Cendrillon|1950|3|film
Bella Notte|La Belle et le Clochard|1955|2|film
La chanson des Siamois|La Belle et le Clochard|1955|3|film
Tu t'envoles|Peter Pan|1953|2|film
Aie confiance|Le Livre de la jungle|1967|2|film
Chem Cheminée|Mary Poppins|1964|2|film
Quand on prie la bonne étoile|Pinocchio|1940|2|film
Rox et Rouky|Rox et Rouky|1981|2|film
Au détour de la rivière|Pocahontas|1995|2|film
Entre deux mondes|Tarzan|1999|2|film
Enfant de l'homme|Tarzan|1999|2|film
Je veux savoir|Tarzan|1999|3|film`,
"Films et séries":`My Heart Will Go On|Céline Dion|1997|1|Titanic
Eye of the Tiger|Survivor|1982|1|Rocky III
Ghostbusters|Ray Parker Jr|1984|1|SOS Fantômes
Stayin' Alive|Bee Gees|1977|1|La Fièvre du samedi soir
I'll Be There for You|The Rembrandts|1995|1|Friends
The Power of Love|Huey Lewis|1985|2|Retour vers le futur
What a Feeling|Irene Cara|1983|2|Flashdance
I Will Always Love You|Whitney Houston|1992|2|Bodyguard
The Time of My Life|Bill Medley|1987|2|Dirty Dancing
Lose Yourself|Eminem|2002|2|8 Mile
Don't You|Simple Minds|1985|3|The Breakfast Club
Take My Breath Away|Berlin|1986|3|Top Gun
Misirlou|Dick Dale|1962|3|Pulp Fiction
Girl, You'll Be a Woman Soon|Urge Overkill|1992|3|Pulp Fiction
Footloose|Kenny Loggins|1984|3|Footloose
Hedwig's Theme|John Williams|2001|1|Harry Potter
Star Wars|John Williams|1977|1|Star Wars
He's a Pirate|Klaus Badelt|2003|1|Pirates des Caraïbes
You're the One That I Want|John Travolta|1978|1|Grease
Oh, Pretty Woman|Roy Orbison|1964|1|Pretty Woman
Skyfall|Adele|2012|1|Skyfall
Axel F|Harold Faltermeyer|1984|2|Le Flic de Beverly Hills
Shallow|Lady Gaga|2018|2|A Star Is Born
Gangsta's Paradise|Coolio|1995|2|Esprits rebelles
Bella ciao|Manu Pilas|2018|2|La Casa de Papel
Vois sur ton chemin|Bruno Coulais|2004|2|Les Choristes
Comptine d'un autre été|Yann Tiersen|2001|2|Le Fabuleux Destin d'Amélie Poulain
Running Up That Hill|Kate Bush|1985|3|Stranger Things
Time|Hans Zimmer|2010|3|Inception
Unchained Melody|The Righteous Brothers|1965|3|Ghost
Kiss Me|Sixpence None the Richer|1998|3|Elle est trop bien
Main Title|Ramin Djawadi|2011|3|Game of Thrones
Danger Zone|Kenny Loggins|1986|2|Top Gun
The Shoop Shoop Song|Cher|1990|3|Les Deux Sirènes
Fame|Irene Cara|1980|2|Fame
Summer Nights|John Travolta|1978|2|Grease
Hopelessly Devoted to You|Olivia Newton-John|1978|3|Grease
Night Fever|Bee Gees|1977|2|La Fièvre du samedi soir
You Never Can Tell|Chuck Berry|1964|2|Pulp Fiction
Son of a Preacher Man|Dusty Springfield|1968|3|Pulp Fiction
Bang Bang|Nancy Sinatra|1966|2|Kill Bill
Johnny B. Goode|Chuck Berry|1958|2|Retour vers le futur
Live and Let Die|Wings|1973|3|James Bond
Goldfinger|Shirley Bassey|1964|2|James Bond
GoldenEye|Tina Turner|1995|3|James Bond
A View to a Kill|Duran Duran|1985|3|James Bond
Writing's on the Wall|Sam Smith|2015|3|James Bond
No Time to Die|Billie Eilish|2020|2|James Bond
The Imperial March|John Williams|1980|1|Star Wars
Jurassic Park|John Williams|1993|1|Jurassic Park
Raiders March|John Williams|1981|1|Indiana Jones
Superman|John Williams|1978|2|Superman
Jaws|John Williams|1975|1|Les Dents de la mer
Gonna Fly Now|Bill Conti|1976|1|Rocky
Chariots of Fire|Vangelis|1981|2|Les Chariots de feu
Conquest of Paradise|Vangelis|1992|3|1492 : Christophe Colomb
The Ecstasy of Gold|Ennio Morricone|1966|3|Le Bon, la Brute et le Truand
Le vent, le cri|Ennio Morricone|1981|3|Le Professionnel
Chi Mai|Ennio Morricone|1981|2|Le Professionnel
Now We Are Free|Hans Zimmer|2000|2|Gladiator
Everything I Do|Bryan Adams|1991|2|Robin des Bois
Kiss from a Rose|Seal|1994|3|Batman Forever
Iris|The Goo Goo Dolls|1998|3|La Cité des anges
I Don't Want to Miss a Thing|Aerosmith|1998|1|Armageddon
Because You Loved Me|Céline Dion|1996|3|Personnellement vôtre
City of Stars|Ryan Gosling|2016|2|La La Land
Another Day of Sun|La La Land Cast|2016|3|La La Land
This Is Me|Keala Settle|2017|2|The Greatest Showman
A Million Dreams|Ziv Zaifman|2017|3|The Greatest Showman
See You Again|Wiz Khalifa|2015|1|Fast & Furious 7
A Thousand Years|Christina Perri|2011|2|Twilight
Decode|Paramore|2008|3|Twilight
Love Me Like You Do|Ellie Goulding|2015|3|Cinquante nuances de Grey
Purple People Eater|Sheb Wooley|1958|3|Nope
Mrs. Robinson|Simon & Garfunkel|1968|2|Le Lauréat
The Sound of Silence|Simon & Garfunkel|1964|2|Le Lauréat
Singin' in the Rain|Gene Kelly|1952|1|Chantons sous la pluie
Over the Rainbow|Judy Garland|1939|2|Le Magicien d'Oz
Moon River|Audrey Hepburn|1961|3|Diamants sur canapé
Mamma Mia|Meryl Streep|2008|1|Mamma Mia !
Dancing Queen|Meryl Streep|2008|2|Mamma Mia !
Stand by Me|Ben E. King|1961|1|Stand by Me
Bad to the Bone|George Thorogood|1982|2|Terminator 2
You Could Be Mine|Guns N' Roses|1991|3|Terminator 2
Reality|Richard Sanderson|1980|1|La Boum
Your Eyes|Cook Da Books|1982|2|La Boum 2
L'amour en héritage|Nana Mouskouri|1984|3|L'Amour en héritage
Flashdance|Giorgio Moroder|1983|3|Flashdance
Blue Suede Shoes|Elvis Presley|1956|3|Elvis
Hooked on a Feeling|Blue Swede|1974|2|Les Gardiens de la Galaxie
Come and Get Your Love|Redbone|1974|2|Les Gardiens de la Galaxie
Immigrant Song|Led Zeppelin|1970|3|Thor : Ragnarok
Back in Black|AC/DC|1980|2|Iron Man
Bloody Mary|Lady Gaga|2011|2|Mercredi
Goo Goo Muck|The Cramps|1981|3|Mercredi
Master of Puppets|Metallica|1986|3|Stranger Things
Mission: Impossible|Lalo Schifrin|1967|1|Mission: Impossible
The Pink Panther Theme|Henry Mancini|1963|1|La Panthère rose
The A-Team|Mike Post|1984|2|L'Agence tous risques
Knight Rider|Stu Phillips|1982|3|K 2000
The X-Files|Mark Snow|1996|2|X-Files
Miami Vice Theme|Jan Hammer|1985|3|Deux Flics à Miami
Crockett's Theme|Jan Hammer|1987|3|Deux Flics à Miami
Woke Up This Morning|Alabama 3|1997|3|Les Soprano
California|Phantom Planet|2002|2|Newport Beach
Bad Boys|Inner Circle|1987|2|Bad Boys
Always Look on the Bright Side of Life|Monty Python|1979|2|La Vie de Brian`};
