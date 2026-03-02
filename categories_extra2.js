// categories_extra2.js
// Batch 2: Chemistry, Movies, Celebrities, Music, Brands, Broadway (London West End)

(function () {
    if (typeof window.predefinedCategories === 'undefined') return;

    const extras = {
        chemistry: {
            200: [
                { question: "What is the chemical symbol for gold?", answer: "Au" },
                { question: "What does pH stand for?", answer: "Power of Hydrogen" },
                { question: "What is the most abundant element in the universe?", answer: "Hydrogen" },
                { question: "What state of matter has no definite shape or volume?", answer: "Gas" },
                { question: "What is the chemical formula for table salt?", answer: "NaCl" },
                { question: "What type of bond involves sharing electrons?", answer: "Covalent bond" },
                { question: "What is rust?", answer: "Iron oxide (Fe₂O₃)" },
                { question: "What is the atomic number of carbon?", answer: "6" },
                { question: "What element is liquid at room temperature?", answer: "Mercury (and Bromine)" },
                { question: "What gas is released during photosynthesis?", answer: "Oxygen" }
            ],
            400: [
                { question: "What is an isotope?", answer: "Atoms of the same element with different numbers of neutrons" },
                { question: "What is a catalyst?", answer: "A substance that speeds up a reaction without being consumed" },
                { question: "What is the difference between an acid and a base?", answer: "Acids donate protons (H⁺); bases accept protons" },
                { question: "What is the molar mass of water (H₂O)?", answer: "18 g/mol" },
                { question: "What is electrolysis?", answer: "Using electricity to drive a non-spontaneous chemical reaction" },
                { question: "What is a polymer?", answer: "A large molecule made of repeating monomer units" },
                { question: "What is saponification?", answer: "The reaction of a fat/ester with a base to produce soap" },
                { question: "What is the name of the unit used to measure the amount of a substance?", answer: "Mole" },
                { question: "What is the Avogadro constant?", answer: "6.022 × 10²³ particles per mole" },
                { question: "What is sublimation?", answer: "The direct phase change from solid to gas without passing through liquid" }
            ],
            600: [
                { question: "What is Le Chatelier's Principle?", answer: "When a system is disturbed, it shifts to oppose the change and re-establish equilibrium" },
                { question: "What is the difference between an exothermic and endothermic reaction?", answer: "Exothermic releases heat; endothermic absorbs heat" },
                { question: "What is hybridization in organic chemistry?", answer: "The mixing of atomic orbitals to form new hybrid orbitals for bonding" },
                { question: "What are enantiomers?", answer: "Mirror-image stereoisomers that are non-superimposable" },
                { question: "What is activation energy?", answer: "The minimum energy required to start a chemical reaction" },
                { question: "What is the Born-Haber cycle used for?", answer: "Calculating lattice energy of ionic compounds" },
                { question: "What is a buffer solution?", answer: "A solution that resists changes in pH when small amounts of acid or base are added" },
                { question: "What is the Nernst equation used for?", answer: "Calculating the electrode potential under non-standard conditions" },
                { question: "What is a racemic mixture?", answer: "An equal mix of two enantiomers, with zero net optical activity" },
                { question: "What is the principle of mass action?", answer: "The rate of a reaction is proportional to the product of reactant concentrations" }
            ],
            800: [
                { question: "What are lanthanides?", answer: "The series of 15 metallic elements from lanthanum (57) to lutetium (71)" },
                { question: "What is the VSEPR theory?", answer: "Valence Shell Electron Pair Repulsion — predicts molecular geometry based on electron pairs" },
                { question: "What is Gibbs Free Energy?", answer: "A thermodynamic potential that predicts spontaneity: ΔG = ΔH - TΔS" },
                { question: "What is quantum chemistry?", answer: "Application of quantum mechanics to chemical systems" },
                { question: "What is retrosynthetic analysis?", answer: "Working backwards from a target molecule to identify simpler starting materials" },
                { question: "What is the Hall-Heroult process?", answer: "Electrolytic production of aluminium from aluminium oxide" },
                { question: "What is the Haber process?", answer: "Industrial synthesis of ammonia from nitrogen and hydrogen under high pressure and temperature" },
                { question: "What are alkyl halides?", answer: "Organic compounds where a halogen atom replaces a hydrogen on an alkane" },
                { question: "What is the significance of pKa?", answer: "A measure of acid strength — lower pKa = stronger acid" },
                { question: "What is the concept of electronegativity?", answer: "The tendency of an atom to attract electrons in a bond (Pauling scale)" }
            ],
            1000: [
                { question: "What is the Woodward-Hoffmann rules?", answer: "Rules predicting the stereochemistry of pericyclic reactions based on orbital symmetry" },
                { question: "What is density functional theory (DFT)?", answer: "A computational method for investigating the electronic structure of matter" },
                { question: "What is a Grignard reagent?", answer: "An organomagnesium halide (RMgX) used in organic synthesis" },
                { question: "What is the Marcus theory?", answer: "A theory describing the rate of electron transfer reactions" },
                { question: "What is hyperconjugation?", answer: "Delocalization of electrons from a filled bonding orbital into an adjacent empty orbital" },
                { question: "What is the Diels-Alder reaction?", answer: "A [4+2] cycloaddition between a diene and a dienophile" },
                { question: "What is the difference between SN1 and SN2 reactions?", answer: "SN1 is two-step with a carbocation intermediate; SN2 is concerted with backside attack" },
                { question: "What is the significance of the Frost circle?", answer: "It predicts the relative energies of molecular orbitals in cyclic conjugated systems" },
                { question: "What is a dendrimer?", answer: "A highly branched, synthetic macromolecule with a tree-like structure" },
                { question: "What is the Born-Oppenheimer approximation?", answer: "Nuclei are much heavier than electrons, so their motion can be treated separately in quantum chemistry" }
            ]
        },

        movies: {
            200: [
                { question: "Who directed 'Jurassic Park'?", answer: "Steven Spielberg" },
                { question: "What film features the line 'You talking to me?'", answer: "Taxi Driver" },
                { question: "What movie follows a clownfish searching for his son?", answer: "Finding Nemo" },
                { question: "What animated film features the song 'Hakuna Matata'?", answer: "The Lion King" },
                { question: "Who plays Captain Jack Sparrow in Pirates of the Caribbean?", answer: "Johnny Depp" },
                { question: "What was the first MCU film?", answer: "Iron Man (2008)" },
                { question: "In what movie does Tom Hanks say 'Life is like a box of chocolates'?", answer: "Forrest Gump" },
                { question: "What is the name of the kingdom in Frozen?", answer: "Arendelle" },
                { question: "What film features a spinning top used to distinguish dreams from reality?", answer: "Inception" },
                { question: "What movie franchise features the character 'Vin Diesel' as Dominic Toretto?", answer: "Fast & Furious" }
            ],
            400: [
                { question: "Who directed 'Pulp Fiction'?", answer: "Quentin Tarantino" },
                { question: "What is the highest-grossing animated movie of all time?", answer: "The Lion King (2019)" },
                { question: "What 1994 film won six Oscars including Best Picture?", answer: "Forrest Gump" },
                { question: "What movie features the fictional African country Wakanda?", answer: "Black Panther" },
                { question: "Who plays Hermione Granger in the Harry Potter films?", answer: "Emma Watson" },
                { question: "What film starred Audrey Hepburn as Holly Golightly?", answer: "Breakfast at Tiffany's" },
                { question: "What studio produced the Toy Story franchise?", answer: "Pixar (distributed by Disney)" },
                { question: "What is the name of the villain in 'The Dark Knight'?", answer: "The Joker" },
                { question: "What Ridley Scott film is set on Mars?", answer: "The Martian" },
                { question: "What movie won the first ever Best Animated Feature Oscar?", answer: "Shrek (2002)" }
            ],
            600: [
                { question: "Who played the Joker in 2008's The Dark Knight?", answer: "Heath Ledger" },
                { question: "What Kubrick film adapts a novel by Anthony Burgess?", answer: "A Clockwork Orange" },
                { question: "What film is known for the shower scene and is considered the first modern slasher?", answer: "Psycho (1960)" },
                { question: "What Italian director made 'La Dolce Vita'?", answer: "Federico Fellini" },
                { question: "What is the name of the fictional detective agency in 'Chinatown'?", answer: "J.J. Gittes Private Investigations" },
                { question: "What Christopher Nolan film features an inverted timeline?", answer: "Tenet" },
                { question: "What Coen Brothers film is based on the Cormac McCarthy novel?", answer: "No Country for Old Men" },
                { question: "What is the 'MacGuffin' in Hitchcock's Psycho?", answer: "The $40,000 Marion Crane steals" },
                { question: "What movie used the first digital character in a lead role (Gollum)?", answer: "Lord of the Rings: The Two Towers" },
                { question: "Who composed the score for 'Schindler's List'?", answer: "John Williams" }
            ],
            800: [
                { question: "What is the French New Wave (Nouvelle Vague)?", answer: "A 1960s French film movement emphasizing naturalistic style, jump cuts, and auteur theory" },
                { question: "What experimental film runs 24 hours long?", answer: "Empire by Andy Warhol (1964)" },
                { question: "Who was the 'Girl with the Dragon Tattoo' in the original Swedish film?", answer: "Noomi Rapace" },
                { question: "What does the term 'auteur theory' mean in cinema?", answer: "The director is the primary creative force and author of a film" },
                { question: "What Fritz Lang film depicts a dystopian mechanized city?", answer: "Metropolis (1927)" },
                { question: "What Soviet filmmaker made 'Battleship Potemkin'?", answer: "Sergei Eisenstein" },
                { question: "What is the 'Kuleshov Effect'?", answer: "Montage effect where the same neutral face changes meaning depending on adjacent cuts" },
                { question: "What Academy Award category did 'Parasite' win in 2020?", answer: "Best Picture (and Best International Feature Film)" },
                { question: "What is neo-noir?", answer: "A film genre that revisits and subverts classic noir conventions" },
                { question: "What 1919 German Expressionist film is considered a forerunner of horror?", answer: "The Cabinet of Dr. Caligari" }
            ],
            1000: [
                { question: "Who coined the term 'mise en scène' as used in film criticism?", answer: "French film critics (particularly Alexandre Astruc) popularized it; rooted in theater staging" },
                { question: "What is the 180-degree rule in filmmaking?", answer: "The camera stays on one side of an imaginary axis to preserve spatial consistency" },
                { question: "What is trompe-l'œil in cinema?", answer: "A visual technique that tricks the eye into perceiving depth or effects that aren't there" },
                { question: "What film school developed Soviet montage theory in the 1920s?", answer: "VGIK (All-Union State Institute of Cinematography, Moscow)" },
                { question: "What Akira Kurosawa film directly inspired 'Star Wars'?", answer: "The Hidden Fortress (1958)" },
                { question: "What is the cinematographic term for a slow zoom while the background remains stable?", answer: "Dolly zoom (Vertigo effect)" },
                { question: "What is the name of the oldest surviving narrative film?", answer: "The Story of the Kelly Gang (1906)" },
                { question: "What is cinéma vérité?", answer: "A documentary style using naturalistic techniques, handheld cameras, and real people" },
                { question: "What is dogme 95?", answer: "A filmmaking movement by Lars von Trier and Thomas Vinterberg rejecting artifice" },
                { question: "What is the Bechdel Test?", answer: "A test for female representation: 2 named women must speak to each other about something other than a man" }
            ]
        },

        celebrities: {
            200: [
                { question: "What singer is known for the album 'Anti'?", answer: "Rihanna" },
                { question: "What actor plays Thor in the MCU?", answer: "Chris Hemsworth" },
                { question: "What celebrity is known for hosting 'The Ellen DeGeneres Show'?", answer: "Ellen DeGeneres" },
                { question: "What pop star is known as 'Selena'?", answer: "Selena Gomez" },
                { question: "What British actor plays Iron Man?", answer: "Robert Downey Jr. (American, not British)" },
                { question: "What singer is married to Jay-Z?", answer: "Beyoncé" },
                { question: "Who is known as the 'Queen of Pop'?", answer: "Madonna" },
                { question: "What actor played James Bond most recently?", answer: "Daniel Craig" },
                { question: "What celebrity couple was known as 'Brangelina'?", answer: "Brad Pitt and Angelina Jolie" },
                { question: "What musician is known as 'The Weeknd'?", answer: "Abel Makkonen Tesfaye" }
            ],
            400: [
                { question: "What tennis player has won the most Grand Slam titles?", answer: "Novak Djokovic" },
                { question: "What celebrity founded the cosmetics brand 'Fenty Beauty'?", answer: "Rihanna" },
                { question: "What is Demi Moore's real last name?", answer: "Guynes (born Demi Gene Guynes)" },
                { question: "What athlete is known as 'King James'?", answer: "LeBron James" },
                { question: "What singer was formerly part of Destiny's Child?", answer: "Beyoncé (also Kelly Rowland, Michelle Williams)" },
                { question: "What celebrity chef is famous for British cooking shows and restaurants?", answer: "Gordon Ramsay" },
                { question: "What model is known as 'Gigi'?", answer: "Gigi Hadid (Jelena Noura Hadid)" },
                { question: "What actor starred in 'The Revenant' and won his first Oscar for it?", answer: "Leonardo DiCaprio" },
                { question: "What is Eminem's real name?", answer: "Marshall Bruce Mathers III" },
                { question: "What celebrity is the mother of North West?", answer: "Kim Kardashian" }
            ],
            600: [
                { question: "What is Lady Gaga's real name?", answer: "Stefani Joanne Angelina Germanotta" },
                { question: "What British singer won the 2012 'Voice' competition in the US?", answer: "Jermaine Paul (not British — this is a trick question; answer: it's a US show)" },
                { question: "Who is the highest-paid actress in Hollywood as of 2023?", answer: "Margot Robbie or Scarlett Johansson (varies by year)" },
                { question: "What is the net worth of Elon Musk approximately?", answer: "~$200–250 billion USD (as of 2024)" },
                { question: "What singer performed 'Despacito' with Luis Fonsi?", answer: "Daddy Yankee" },
                { question: "What actress and humanitarian is a UN Goodwill Ambassador Emeritus?", answer: "Angelina Jolie" },
                { question: "What celebrity is known for the book 'Becoming'?", answer: "Michelle Obama" },
                { question: "What rapper's real name is Shawn Corey Carter?", answer: "Jay-Z" },
                { question: "What actor played the lead in 'Bohemian Rhapsody'?", answer: "Rami Malek" },
                { question: "Who is dubbed 'America's Sweetheart' after starring in romantic comedies?", answer: "Julia Roberts (or Jennifer Aniston)" }
            ],
            800: [
                { question: "What actor has won the most Academy Awards?", answer: "Katharine Hepburn (4 Best Actress wins)" },
                { question: "What celebrity is known for founding Goop?", answer: "Gwyneth Paltrow" },
                { question: "What musician released 73 songs to compete with Taylor Swift's release strategy?", answer: "Drake (and 21 Savage, 'Her Loss')" },
                { question: "What model and businesswoman was the first Black woman to appear on the cover of Sports Illustrated Swimsuit?", answer: "Tyra Banks" },
                { question: "What actor has won both an Emmy and an Oscar?", answer: "Many, including Cate Blanchett, Helen Mirren, and Robin Williams" },
                { question: "Who is the world's highest-paid DJ as of 2024?", answer: "Calvin Harris" },
                { question: "What is the name of Adele's album named after her year of birth?", answer: "19" },
                { question: "What celebrity chef went to culinary school in France and revolutionized American cooking?", answer: "Julia Child" },
                { question: "What pop star's legal team copyright-claimed the phrase 'This Sick Beat'?", answer: "Taylor Swift" },
                { question: "What actor holds the record for most lead roles in #1 box office hits?", answer: "Tom Hanks (or Samuel L. Jackson depending on the metric)" }
            ],
            1000: [
                { question: "What is Zendaya's last name?", answer: "Coleman (Zendaya Maree Stoermer Coleman)" },
                { question: "What comedian's 1970 stand-up album is considered the best of all time by Rolling Stone?", answer: "Richard Pryor ('That N****r's Crazy')" },
                { question: "What rapper coined the word 'bling-bling'?", answer: "BG (Cash Money Records)" },
                { question: "Who is the only person to have won EGOT (Emmy, Grammy, Oscar, Tony) twice?", answer: "Jonathan Tunick (and others)" },
                { question: "What is the stage name of the rapper born Brandon Lacour?", answer: "Young Jeezy" },
                { question: "What celebrity won the Nobel Peace Prize in 2014?", answer: "Malala Yousafzai" },
                { question: "What is the rank of Taylor Swift's 'Eras Tour' among the highest-grossing tours ever?", answer: "First — it surpassed $1 billion, the highest-grossing tour in history" },
                { question: "What actor plays himself in 'Being John Malkovich'?", answer: "John Malkovich" },
                { question: "Who is the richest musician in the world?", answer: "Jay-Z (as of 2024, first musician to become a billionaire)" },
                { question: "What celebrity auctioned their Twitter account name as a digital asset?", answer: "Jack Dorsey (auctioned his first tweet as an NFT)" }
            ]
        },

        music: {
            200: [
                { question: "What instrument has 6 strings and a body made of wood?", answer: "Guitar" },
                { question: "What is the fastest genre of electronic music?", answer: "Drum and Bass (or Gabber)" },
                { question: "What do the letters 'DJ' stand for?", answer: "Disc Jockey" },
                { question: "What singer is known for 'Shallow' from A Star is Born?", answer: "Lady Gaga (and Bradley Cooper)" },
                { question: "What band sings 'Hotel California'?", answer: "Eagles" },
                { question: "What musical key has no sharps or flats?", answer: "C major (or A minor)" },
                { question: "What is a cappella music?", answer: "Vocal music performed without instrumental accompaniment" },
                { question: "Who wrote 'Für Elise'?", answer: "Ludwig van Beethoven" },
                { question: "What is the name of the highest female singing voice?", answer: "Soprano" },
                { question: "What instrument does Yo-Yo Ma play?", answer: "Cello" }
            ],
            400: [
                { question: "What is the time signature in most pop and rock songs?", answer: "4/4" },
                { question: "What is syncopation in music?", answer: "Placing rhythmic emphasis on off-beats or between beats" },
                { question: "What is the difference between a major and minor key?", answer: "Major sounds bright/happy; minor sounds dark/sad — due to different scale intervals" },
                { question: "What era of music is characterized by strict forms like sonata and symphony?", answer: "Classical period (c. 1750–1820)" },
                { question: "What is a pentatonic scale?", answer: "A 5-note scale common in folk, blues, and rock music" },
                { question: "What is the name of the famous opera house in Milan?", answer: "La Scala" },
                { question: "What is a chord progression?", answer: "A sequence of chords that forms the harmonic foundation of a piece" },
                { question: "What musical genre originated in New Orleans in the early 20th century?", answer: "Jazz" },
                { question: "What is perfect pitch?", answer: "The ability to identify or reproduce a musical note without an external reference" },
                { question: "What key signature has 4 sharps?", answer: "E major (or C# minor)" }
            ],
            600: [
                { question: "What is serialism in music composition?", answer: "A method using a series (usually all 12 tones) as the basis for a composition" },
                { question: "What is the Golden Ratio's connection to music?", answer: "Some composers and theorists use it to structure timing and climaxes" },
                { question: "What is minimalism in music?", answer: "A style using repetitive patterns and gradual changes, pioneered by Philip Glass and Steve Reich" },
                { question: "What is the difference between polyphony and homophony?", answer: "Polyphony has independent melodic lines; homophony has melody with chordal accompaniment" },
                { question: "What is a leitmotif?", answer: "A recurrent musical theme associated with a character or idea" },
                { question: "What is the 'blue note' in jazz?", answer: "A slightly flattened 3rd, 5th, or 7th note that gives blues its characteristic sound" },
                { question: "What is a fugue?", answer: "A contrapuntal composition where a theme is introduced and elaborated across multiple voices" },
                { question: "What is the Circle of Fifths?", answer: "A visual tool showing the relationship between musical keys based on intervals of a perfect fifth" },
                { question: "What is musique concrète?", answer: "A form of electroacoustic music using recorded sounds as raw material" },
                { question: "What is the Neapolitan chord?", answer: "A major chord built on the flattened 2nd degree of the scale (♭II)" }
            ],
            800: [
                { question: "What music theorist developed the concept of 'tonal centres'?", answer: "Heinrich Schenker" },
                { question: "What is meant by 'idée fixe' in Berlioz's Symphonie Fantastique?", answer: "A recurring melodic theme representing the beloved — an early leitmotif" },
                { question: "What is the difference between equal temperament and just intonation?", answer: "Equal temperament has mathematically even intervals; just intonation uses pure harmonic ratios" },
                { question: "What is sound spatialization in electronic music?", answer: "Placing sounds in three-dimensional space to create spatial depth and movement" },
                { question: "What is microtonal music?", answer: "Music that uses intervals smaller than a semitone" },
                { question: "What is spectral music?", answer: "A compositional approach based on the acoustic properties of sound spectra" },
                { question: "Who invented the prepared piano?", answer: "John Cage" },
                { question: "What is Stravinsky's 'The Rite of Spring' famous for?", answer: "Its dissonant, complex rhythms caused a riot at its 1913 premiere" },
                { question: "What is polytonality?", answer: "The simultaneous use of two or more keys" },
                { question: "What is the term for the study of how music creates emotion?", answer: "Music psychology (or affective musicology)" }
            ],
            1000: [
                { question: "What is the Schenkerian analysis?", answer: "A music theory method that shows how tonal works derive from a fundamental deep structure" },
                { question: "What is a tone row in twelve-tone music?", answer: "A specific ordering of all 12 chromatic pitches that forms the basis of a serial composition" },
                { question: "Who created the concept of total serialism?", answer: "Olivier Messiaen (and later Pierre Boulez and Karlheinz Stockhausen)" },
                { question: "What is the Tristan chord?", answer: "An ambiguous chord in Wagner's 'Tristan und Isolde' that broke with traditional tonal harmony" },
                { question: "What is formant in vocal acoustics?", answer: "A resonant frequency of the vocal tract that shapes the timbre of voice sounds" },
                { question: "What year was the synthesizer invented, and by whom?", answer: "1964, by Robert Moog (Moog synthesizer)" },
                { question: "What is MIDI?", answer: "Musical Instrument Digital Interface — a protocol for communicating musical data between devices" },
                { question: "What is the relationship between overtones and timbre?", answer: "Timbre is defined by the pattern of overtones (harmonics) above the fundamental frequency" },
                { question: "Who composed 'The Well-Tempered Clavier' and why is it important?", answer: "Johann Sebastian Bach; it demonstrated equal temperament by playing in all 24 major and minor keys" },
                { question: "What is acoustic phonetics' role in singing?", answer: "Understanding how vocal tract shaping affects pitch, vowel quality, and projection" }
            ]
        },

        brands: {
            200: [
                { question: "What brand does the swoosh logo belong to?", answer: "Nike" },
                { question: "What company makes the Big Mac?", answer: "McDonald's" },
                { question: "What soda brand has the slogan 'Open Happiness'?", answer: "Coca-Cola" },
                { question: "What brand is known for its Frappuccino?", answer: "Starbucks" },
                { question: "What company makes the iPad?", answer: "Apple" },
                { question: "What car brand has a prancing horse logo?", answer: "Ferrari" },
                { question: "What brand makes the Xbox?", answer: "Microsoft" },
                { question: "What fashion brand is known for red-soled shoes?", answer: "Christian Louboutin" },
                { question: "What company makes Oreo cookies?", answer: "Nabisco (Mondelez International)" },
                { question: "What tech company makes the Galaxy smartphone?", answer: "Samsung" }
            ],
            400: [
                { question: "What automotive brand has the slogan 'The Ultimate Driving Machine'?", answer: "BMW" },
                { question: "What brand owns Zara?", answer: "Inditex" },
                { question: "What company makes Lay's chips?", answer: "PepsiCo (Frito-Lay)" },
                { question: "What luxury fashion brand is famous for its LV monogram?", answer: "Louis Vuitton" },
                { question: "What company was formerly known as 'Blue Ribbon Sports'?", answer: "Nike" },
                { question: "What brand markets products using 'Just Do It'?", answer: "Nike" },
                { question: "What pharma brand invented aspirin?", answer: "Bayer" },
                { question: "What tech company's logo was once an apple with rainbow stripes?", answer: "Apple" },
                { question: "What company created the Post-it Note?", answer: "3M" },
                { question: "What company makes Nutella?", answer: "Ferrero" }
            ],
            600: [
                { question: "What brand created the first commercially successful programmable thermostat?", answer: "Honeywell" },
                { question: "What company owns Bugatti, Lamborghini, and Audi?", answer: "Volkswagen Group" },
                { question: "What supermarket chain introduced the concept of self-checkout?", answer: "Price Chopper (or NCR, the technology company in 1986)" },
                { question: "What is the brand value of Apple as of 2024?", answer: "~$1 trillion (most valuable brand globally)" },
                { question: "What company invented the QR code?", answer: "Denso Wave (a Toyota subsidiary)" },
                { question: "What company makes Dove soap and Ben & Jerry's ice cream?", answer: "Unilever" },
                { question: "What fast food chain pioneered drive-throughs in 1947?", answer: "Red's Giant Hamburg (Missouri)" },
                { question: "What brand was the first to sell a smartphone?", answer: "IBM (Simon Personal Communicator, 1994)" },
                { question: "What is the parent company of Instagram, WhatsApp, and Facebook?", answer: "Meta" },
                { question: "What brand was founded by Dietrich Mateschitz and a Thai businessman?", answer: "Red Bull" }
            ],
            800: [
                { question: "What company pioneered the 'razor and blades' business model?", answer: "Gillette (King Camp Gillette)" },
                { question: "What is the brand behind the Dyson vacuum and its inventor?", answer: "Dyson, invented by James Dyson" },
                { question: "What company controls roughly half of the global smartphone chip market?", answer: "Qualcomm (for Android) or TSMC (for manufacturing)" },
                { question: "What brand invented the first commercial microwave oven?", answer: "Raytheon (Tappan sold first consumer version in 1955)" },
                { question: "What luxury conglomerate owns Dior, Givenchy, and Bulgari?", answer: "LVMH (Moët Hennessy Louis Vuitton)" },
                { question: "What is Procter & Gamble's most profitable brand category?", answer: "Fabric and Home Care (e.g., Tide, Ariel)" },
                { question: "What company launched 'Project Loon' to provide internet via balloons?", answer: "Google (Alphabet)" },
                { question: "What shoe brand once sued Nike and lost, then was purchased by Nike?", answer: "Converse" },
                { question: "What food brand holds the Guinness Record for the world's best-selling cookie?", answer: "Oreo" },
                { question: "What company invented the first consumer digital camera?", answer: "Kodak" }
            ],
            1000: [
                { question: "What brand originated from 'Sound of Music' stores before rebranding?", answer: "Best Buy" },
                { question: "What is the marketing term 'loss leader' and which brand famously used it?", answer: "A product sold below cost to attract customers; Amazon Kindle is a famous example" },
                { question: "What company's HQ is called 'The Googleplex'?", answer: "Google (Alphabet)" },
                { question: "What is the Lindy Effect and how does it apply to brands?", answer: "Things that have survived a long time are likely to continue — older, long-running brands suggest robust endurance" },
                { question: "What brand was the first to achieve a $1 trillion market capitalization?", answer: "Apple (2018)" },
                { question: "What is 'brand equity'?", answer: "The commercial value of a brand's reputation and recognition, independent of the product itself" },
                { question: "What company invented the 'category killer' retail format?", answer: "Toys 'R' Us (or Circuit City) in the 1980s" },
                { question: "What company coined the phrase ' Think Different'?", answer: "Apple" },
                { question: "What bottled water brand is owned by Nestlé/BlueTriton?", answer: "Poland Spring (and many others like Perrier, S.Pellegrino)" },
                { question: "What is the world's most counterfeited brand?", answer: "Nike" }
            ]
        },

        broadway: {
            200: [
                { question: "What London West End musical features the songs 'Memory' and 'Mr. Mistoffelees'?", answer: "Cats" },
                { question: "What long-running London musical is based on a Gaston Leroux novel?", answer: "The Phantom of the Opera" },
                { question: "What West End musical tells the story of a lion cub named Simba?", answer: "The Lion King" },
                { question: "What London musical features the song 'Defying Gravity'?", answer: "Wicked" },
                { question: "What classic West End show features an orphan named Annie?", answer: "Annie" },
                { question: "What musical at London's Victoria Palace Theatre is set in the world of Hamilton?", answer: "Hamilton" },
                { question: "What West End musical features ABBA songs?", answer: "Mamma Mia!" },
                { question: "What musical is based on Charles Dickens' novel about a boy asking for more food?", answer: "Oliver!" },
                { question: "What London show centres on the Jellicle cats?", answer: "Cats" },
                { question: "What musical features the character Elphaba?", answer: "Wicked" }
            ],
            400: [
                { question: "At which London theatre did 'The Phantom of the Opera' run for over 35 years?", answer: "Her Majesty's Theatre" },
                { question: "What West End musical features the songs 'Do You Hear the People Sing?' and 'One Day More'?", answer: "Les Misérables" },
                { question: "What musical about a Glaswegian dance troupe originated in London?", answer: "Billy Elliot the Musical" },
                { question: "What West End hit features the story of the Jersey Boys?", answer: "Jersey Boys" },
                { question: "What London musical is based on Roald Dahl's novel about a gifted girl?", answer: "Matilda the Musical" },
                { question: "What London show features Mary Shelley's monster?", answer: "Frankenstein (National Theatre)" },
                { question: "What musical depicts Queen Elizabeth II's life and reign?", answer: "The Crown (not a musical) / Charles III is a play; 'Queen' shows include 'We Will Rock You'" },
                { question: "What musical opened at the Savoy Theatre in 1881 and is still performed today?", answer: "Gilbert & Sullivan operettas (e.g., Patience)" },
                { question: "What West End musical is based on Charles Dickens and follows orphan characters?", answer: "Oliver!" },
                { question: "What musical features the song 'Good Morning Baltimore' from the London West End run?", answer: "Hairspray" }
            ],
            600: [
                { question: "What Andrew Lloyd Webber musical debuted in the West End and tells the story of Eva Perón?", answer: "Evita" },
                { question: "What Sondheim musical set in Victorian London features a murderous barber?", answer: "Sweeney Todd: The Demon Barber of Fleet Street" },
                { question: "What West End musical received 7 Laurence Olivier Awards in 2012?", answer: "Matilda the Musical" },
                { question: "What critically acclaimed play by Tom Stoppard ran at London's National Theatre in 1995?", answer: "Arcadia" },
                { question: "What West End musical is set around the LGBTQ+ community and features drag characters?", answer: "Kinky Boots" },
                { question: "What is the longest-running musical in West End history?", answer: "Les Misérables" },
                { question: "What musical about a 1950s rock-and-roll era debuted at the Piccadilly Theatre, London?", answer: "Grease" },
                { question: "What West End show set to the music of Abba is set on a Greek island?", answer: "Mamma Mia!" },
                { question: "What play by Alan Bennett about a gifted history class won the Olivier Award in 2004?", answer: "The History Boys" },
                { question: "What West End musical tells the story of 'Bat Out of Hell' rock songs?", answer: "Bat Out of Hell the Musical" }
            ],
            800: [
                { question: "What controversial West End production by Rufus Norris depicted global migration in 2016?", answer: "Mosquitoes (no) — 'The Jungle' at the Young Vic (2017)" },
                { question: "What West End theatre launched 'War Horse' using life-size puppet horses?", answer: "The National Theatre (transferred to the New London Theatre)" },
                { question: "What award is the UK equivalent of the Tony Award?", answer: "Olivier Award" },
                { question: "What landmark West End music venue opened in 1663 and is the oldest theatre still in use?", answer: "Theatre Royal, Drury Lane" },
                { question: "What Agatha Christie play has run continuously in the West End since 1952?", answer: "The Mousetrap" },
                { question: "What West End venue at the South Bank is known for staging high-quality new writing?", answer: "National Theatre (Royal National Theatre)" },
                { question: "What West End musical based on a fairy tale stars Imelda Staunton in its 2019 revival?", answer: "Gypsy" },
                { question: "What production directed by Sam Mendes was criticised and celebrated for 'Cabaret' at the Roundhouse?", answer: "Cabaret (Kander & Ebb) — Mendes directed at the Kit Kat Club (2021)" },
                { question: "What 2013 West End musical about a dancing coal-miner's son won Olivier Awards?", answer: "Billy Elliot the Musical" },
                { question: "What Lloyd Webber musical opened at the London Palladium in 2021 with Nicole Scherzinger?", answer: "Cinderella" }
            ],
            1000: [
                { question: "What experimental theatre company is based at London's Barbican Centre?", answer: "RSC (Royal Shakespeare Company) has a residency; Complicité and others are associated" },
                { question: "Who wrote 'Look Back in Anger', which launched British kitchen-sink realism in the West End?", answer: "John Osborne (1956, Royal Court Theatre)" },
                { question: "What production company founded in 1977 has produced nearly every major West End hit including Phantom, Cats, and Les Mis?", answer: "Cameron Mackintosh Ltd" },
                { question: "What West End venue in Waterloo hosts National Theatre performances and free outdoor shows?", answer: "The National Theatre / Lyttelton, Olivier, and Dorfman stages" },
                { question: "What production revived at the Lyric Hammersmith featured gender-fluid reworkings of Shakespeare?", answer: "Globe / National Theatre productions vary — 'The Normal Heart' or 'Angels in America' are key West End queer milestones" },
                { question: "What is the 'in-the-round' staging configuration, used famously at the Royal Exchange Manchester?", answer: "Seats surrounding the stage on all sides" },
                { question: "What musical started at the Royal Court Theatre before transferring to Broadway and winning the Tony?", answer: "Once (started as a film; Curious Incident of the Dog in the Night-Time won Tonys from the West End)" },
                { question: "What was the first West End stage adaptation of a Disney animated film?", answer: "Beauty and the Beast (London Palladium, 1997)" },
                { question: "What is site-specific theatre?", answer: "Theatre performed in non-traditional venues that form part of the artistic experience" },
                { question: "What ground-breaking production by Punchdrunk is based on Macbeth and uses an entire building?", answer: "Sleep No More (New York) / The Drowned Man (London)" }
            ]
        }
    };

    // Merge extras, skipping any duplicate questions
    Object.keys(extras).forEach(key => {
        if (window.predefinedCategories[key]) {
            Object.keys(extras[key]).forEach(level => {
                const lvlNum = parseInt(level);
                const pool = window.predefinedCategories[key].questions[lvlNum];
                if (pool) {
                    const existing = new Set(pool.map(q => q.question.toLowerCase().trim()));
                    extras[key][level].forEach(q => {
                        const key2 = q.question.toLowerCase().trim();
                        if (!existing.has(key2)) {
                            pool.push(q);
                            existing.add(key2);
                        }
                    });
                }
            });
        }
    });

})();
