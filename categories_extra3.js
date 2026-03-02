// categories_extra3.js
// Batch 3: Shows/TV, Disney, Animals, Pop Culture, Math, Technology

(function () {
    if (typeof window.predefinedCategories === 'undefined') return;

    const extras = {
        shows: {
            200: [
                { question: "What show follows the Bluth family and their dysfunctional business?", answer: "Arrested Development" },
                { question: "What animated show is set in the fictional town of Springfield?", answer: "The Simpsons" },
                { question: "What Netflix show stars Millie Bobby Brown as Eleven?", answer: "Stranger Things" },
                { question: "What HBO show is set in a theme park full of lifelike robots?", answer: "Westworld" },
                { question: "What show features Walter White cooking methamphetamine?", answer: "Breaking Bad" },
                { question: "What long-running medical drama is set at Seattle Grace Hospital?", answer: "Grey's Anatomy" },
                { question: "What reality competition show has judges called the 'Golden Buzzer'?", answer: "America's Got Talent" },
                { question: "What British crime drama features DCI Tom Barnaby?", answer: "Midsomer Murders" },
                { question: "What Netflix show is set in a women's prison and premiered in 2013?", answer: "Orange is the New Black" },
                { question: "What BBC show features a call centre in Slough?", answer: "The Office (UK version)" }
            ],
            400: [
                { question: "What HBO limited series about the Chernobyl disaster won 10 Emmy Awards?", answer: "Chernobyl" },
                { question: "What show follows a New Mexico DEA agent and a meth cook?", answer: "Breaking Bad" },
                { question: "What show stars Bryan Cranston as a chemistry teacher turned criminal?", answer: "Breaking Bad" },
                { question: "What Hulu show is based on Margaret Atwood's dystopian novel?", answer: "The Handmaid's Tale" },
                { question: "What Netflix Korean drama became a global phenomenon in 2021?", answer: "Squid Game" },
                { question: "What animated adult show features Stan, Kyle, Cartman, and Kenny?", answer: "South Park" },
                { question: "What show features six friends living in New York City?", answer: "Friends" },
                { question: "What HBO show depicts the lives of Baltimore drug dealers and police?", answer: "The Wire" },
                { question: "What show features the Shelton family in Texas and is a prequel to The Big Bang Theory?", answer: "Young Sheldon" },
                { question: "What period drama set in Regency England features the Bridgerton family?", answer: "Bridgerton" }
            ],
            600: [
                { question: "What show won the most Emmy Awards in history?", answer: "Game of Thrones" },
                { question: "What streaming series depicts Princess Diana's life and sparked controversy?", answer: "The Crown (Netflix)" },
                { question: "What show used a live studio audience and was filmed before an audience every week for 10+ years?", answer: "Friends (or Cheers, Seinfeld, etc.)" },
                { question: "What HBO show by David Simon is often called the greatest TV ever made?", answer: "The Wire" },
                { question: "What show features Don Draper at a New York advertising agency?", answer: "Mad Men" },
                { question: "In what TV show did the phrase 'Winter is Coming' originate?", answer: "Game of Thrones" },
                { question: "What BBC One crime drama features Sherlock in a modern setting?", answer: "Sherlock" },
                { question: "What prestige crime drama features Tony Soprano seeing a psychiatrist?", answer: "The Sopranos" },
                { question: "What show follows survivors of a plane crash on a mysterious island?", answer: "Lost" },
                { question: "What anthology show features a different Black Mirror story each episode?", answer: "Black Mirror" }
            ],
            800: [
                { question: "What Peak TV series is credited with reviving interest in slow-burn storytelling?", answer: "Mad Men (or Sopranos, Wire, depending on context)" },
                { question: "What spin-off series takes place before Breaking Bad?", answer: "Better Call Saul" },
                { question: "What criticism of Game of Thrones Season 8 centred on?", answer: "Rushed pacing, character consistency issues, and the Starbucks cup in a scene" },
                { question: "What is the Bechdel Test and which popular TV show fails it regularly?", answer: "Two named women must talk about something other than a man; many procedurals fail it" },
                { question: "What British show holds the record for the longest-running soap opera?", answer: "Coronation Street (since 1960)" },
                { question: "What Netflix competition show features bakers competing through challenges?", answer: "Nailed It! (or The Great British Bake Off on Channel 4 / Netflix internationally)" },
                { question: "What is the name of the fictional town in 'Twin Peaks'?", answer: "Twin Peaks, Washington" },
                { question: "What HBO show depicts a succession battle within a media dynasty?", answer: "Succession" },
                { question: "What British show featuring detectives in 1920s Birmingham won global acclaim?", answer: "Peaky Blinders" },
                { question: "What is meant by 'showrunner' in US television?", answer: "The author/executive producer who has creative and production authority over a show" }
            ],
            1000: [
                { question: "What TV-film format pioneered in 1990s HBO was called 'prestige television'?", answer: "Long-form serialized drama with cinematic production values (Oz, Sopranos, etc.)" },
                { question: "What is second-screen behaviour in TV viewing?", answer: "Using a smartphone or tablet while watching TV, often live-tweeting or searching" },
                { question: "What sociological term describes 'binge-watching' fatigue after too much content?", answer: "Content fatigue or decision fatigue (analysis paralysis)" },
                { question: "What experimental anthology series by Charlie Brooker explores technology's dark side?", answer: "Black Mirror" },
                { question: "What is TV's SVOD model?", answer: "Subscription Video on Demand (e.g., Netflix, Disney+) — pay monthly, watch anything" },
                { question: "What is the 'Golden Age of Television' and when did it begin?", answer: "A period of high-quality serialized drama beginning roughly with The Sopranos (1999)" },
                { question: "What is the SAG-AFTRA union and why did its 2023 strike matter?", answer: "Screen Actors Guild / members struck over AI rights and streaming residuals" },
                { question: "What show was the first to be released all at once, pioneering binge-watching on Netflix?", answer: "House of Cards (2013)" },
                { question: "What British show featured the first ever gay kiss on prime-time TV?", answer: "EastEnders (1989, UK prime-time soap)" },
                { question: "What is FAST (TV) and how does it differ from SVOD?", answer: "Free Ad-Supported Streaming TV (e.g., Pluto TV) — free with ads, no subscription" }
            ]
        },

        disney: {
            200: [
                { question: "What is the name of Cinderella's carriage maker (the fairy godmother's magic)?", answer: "Fairy Godmother" },
                { question: "What is the name of Snow White's prince?", answer: "Prince Florian (or simply 'The Prince')" },
                { question: "What Disney character says 'Oh boy, oh boy, oh boy'?", answer: "Goofy" },
                { question: "What is the name of Mickey Mouse's dog?", answer: "Pluto" },
                { question: "What animal is Dumbo?", answer: "Elephant" },
                { question: "What Disney film is set in ancient China?", answer: "Mulan" },
                { question: "What is Anna's sister's name in Frozen?", answer: "Elsa" },
                { question: "What Disney character lives undersea and collects human objects?", answer: "Ariel" },
                { question: "What is the name of the seven dwarfs' house in Snow White?", answer: "The Cottage in the Woods" },
                { question: "What is Simba's love interest in The Lion King?", answer: "Nala" }
            ],
            400: [
                { question: "What is the name of the genie's lamp's owner before Aladdin?", answer: "Jafar (seeks to own it)" },
                { question: "What is Moana's island called?", answer: "Motunui" },
                { question: "What animal is Pegasus in Hercules?", answer: "A winged horse" },
                { question: "What is the name of Sleeping Beauty's true name?", answer: "Aurora (also called Briar Rose)" },
                { question: "What Disney resort is located in Orlando, Florida?", answer: "Walt Disney World" },
                { question: "What is the name of the crab character in 'The Little Mermaid'?", answer: "Sebastian" },
                { question: "What is the name of the snowman's carrot nose in Frozen?", answer: "Olaf's nose is a carrot" },
                { question: "What is the name of the fairy tale book in 'Into the Woods' (Disney version)?", answer: "It's a stage musical adapted by Disney; no specific book is named" },
                { question: "What is the name of Rapunzel's kingdom in Tangled?", answer: "Corona" },
                { question: "What is the name of the villain in Aladdin?", answer: "Jafar" }
            ],
            600: [
                { question: "What year did Disneyland open?", answer: "1955" },
                { question: "What is the name of the dinosaur in 'The Good Dinosaur'?", answer: "Arlo" },
                { question: "What Pixar film features a rat who becomes a chef in Paris?", answer: "Ratatouille" },
                { question: "Who voices the character WALL-E?", answer: "Ben Burtt (created the sounds rather than speaking)" },
                { question: "What is the name of the dog in 'Bolt'?", answer: "Bolt" },
                { question: "What is Carl Fredricksen's wife's name in 'Up'?", answer: "Ellie" },
                { question: "What Disney film features the song 'Circle of Life'?", answer: "The Lion King" },
                { question: "Who is the villain in 'Treasure Planet'?", answer: "Long John Silver" },
                { question: "What is the name of Lilo's alien friend?", answer: "Stitch (Experiment 626)" },
                { question: "What is the name of the dog companion in 'The Fox and the Hound'?", answer: "Copper" }
            ],
            800: [
                { question: "What Disney theme park attraction is based on Pirates of the Caribbean?", answer: "Pirates of the Caribbean ride (opened Disneyland 1967)" },
                { question: "What Pixar film's concept was rejected 5 times before being greenlit?", answer: "WALL-E (and others, but WALL-E's pitch was notably challenging)" },
                { question: "What was the first Disney/Pixar film to win the Academy Award for Best Animated Feature?", answer: "Finding Nemo (Pixar won; Monsters, Inc. was nominated earlier)" },
                { question: "What is the name of the imagineer who designed Disney's Haunted Mansion?", answer: "Claude Coats, Ken Anderson, and Marc Davis collaborated on it" },
                { question: "What Disney project almost bankrupted the studio in the 1940s?", answer: "Fantasia (1940) — very expensive and commercially disappointing initially" },
                { question: "What is the name of the secret club found inside Disneyland's main buildings?", answer: "Club 33" },
                { question: "What is the name of the art style Walt Disney pioneered in animation?", answer: "Multiplane camera technique (creating depth by layering art cells)" },
                { question: "What was Walt Disney's last project before his death in 1966?", answer: "The Florida Project (planning Walt Disney World, which opened 1971)" },
                { question: "Who composed the music for the original 'The Little Mermaid'?", answer: "Alan Menken" },
                { question: "What Disney animated film was the first to use CGI crowd scenes?", answer: "The Lion King (1994)" }
            ],
            1000: [
                { question: "What is the 'Disney Vault' concept and how did it work?", answer: "Disney periodically withdrew classic films from circulation to create scarcity, then re-released them" },
                { question: "What was the financial impact of Disney acquiring Pixar in 2006?", answer: "Paid $7.4 billion; Pixar became the engine of Disney's animation renaissance" },
                { question: "What is 'Disney's Nine Old Men'?", answer: "The core group of 9 animators who defined Disney's animation style (Ollie Johnston, Frank Thomas, etc.)" },
                { question: "What is the name of Disney's internal research and development lab?", answer: "Walt Disney Imagineering" },
                { question: "What was significant about 'Fantasia' (1940) in terms of cinema technology?", answer: "It used Fantasound, an early form of surround sound" },
                { question: "What Disney park attraction was the first to use the Omnimover vehicle system?", answer: "The Haunted Mansion (1969)" },
                { question: "What is the estimated value of Disney's intellectual property as of 2024?", answer: "Hundreds of billions — Disney's IP portfolio (Marvel, Lucas, Pixar, Disney) is unmatched" },
                { question: "What Disney film broke the cultural barrier by including the first Black Disney Princess?", answer: "The Princess and the Frog (2009) — Princess Tiana" },
                { question: "What is the significance of Walt Disney's hand-drawn 'Mickey Mouse' patent?", answer: "Mickey's image was trademarked, not patented; the Steamboat Willie version entered public domain in 2024" },
                { question: "What is the EPCOT concept Walt Disney originally envisioned?", answer: "A planned city of the future, not a theme park; it stood for Experimental Prototype Community of Tomorrow" }
            ]
        },

        animals: {
            200: [
                { question: "What is the world's loudest animal?", answer: "Sperm whale (produces clicks up to 230 dB)" },
                { question: "What do you call a group of wolves?", answer: "A pack" },
                { question: "What is the only mammal that lays eggs?", answer: "Platypus (and echidna)" },
                { question: "What is the largest land predator?", answer: "Polar bear" },
                { question: "What is a group of geese called?", answer: "A gaggle (on the ground) or a skein (in flight)" },
                { question: "What type of animal is a Komodo dragon?", answer: "A lizard (the world's largest)" },
                { question: "What is the smallest bird in the world?", answer: "Bee Hummingbird" },
                { question: "What nocturnal animal uses echolocation?", answer: "Bat" },
                { question: "What is the name for a group of elephants?", answer: "A herd" },
                { question: "What is the lifespan of a mayfly?", answer: "As an adult, about 1 day" }
            ],
            400: [
                { question: "What is the only snake that builds a nest?", answer: "King Cobra" },
                { question: "What animal has a prehensile tail and hangs from trees?", answer: "Spider monkey (or opossum)" },
                { question: "What is unique about the tardigrade (water bear)?", answer: "Extremophile — can survive extreme heat, cold, radiation, and the vacuum of space" },
                { question: "What sea creature shoots ink as a defense mechanism?", answer: "Octopus (and squid, cuttlefish)" },
                { question: "What is a pheromone?", answer: "A chemical signal released by an animal to communicate with others of its species" },
                { question: "What bird migrates the farthest annually?", answer: "Arctic Tern (round trip of ~90,000 km)" },
                { question: "What is a marsupial?", answer: "A mammal that carries its young in a pouch (e.g., kangaroo, koala)" },
                { question: "What is the gestation period of an African elephant?", answer: "~22 months (longest of any land animal)" },
                { question: "What organ do sharks use to detect electrical fields?", answer: "Ampullae of Lorenzini" },
                { question: "What is the difference between a tortoise and a turtle?", answer: "Tortoises live on land; turtles live in water" }
            ],
            600: [
                { question: "What is aposematism?", answer: "Warning coloration — bright colors that signal toxicity or danger to predators" },
                { question: "What is the name for the annual wildebeest migration in Africa?", answer: "The Great Migration (Serengeti to Masai Mara)" },
                { question: "What is camouflage called when an animal mimics another species?", answer: "Batesian mimicry" },
                { question: "What is a symbiotic relationship where both species benefit?", answer: "Mutualism" },
                { question: "What is the process by which some animals can regenerate lost body parts?", answer: "Regeneration (most notably in axolotls and planarians)" },
                { question: "What is a flock of starlings performing aerial patterns called?", answer: "A murmuration" },
                { question: "What is the name for animals that are active at dawn and dusk?", answer: "Crepuscular" },
                { question: "What sea animal has the longest lifespan among vertebrates?", answer: "Greenland Shark (~400 years)" },
                { question: "What is unique about the axolotl's development?", answer: "It exhibits neoteny — retaining juvenile features (gills) into adulthood" },
                { question: "What is the name of the communication dance performed by honeybees?", answer: "Waggle dance" }
            ],
            800: [
                { question: "What is the concept of 'keystone species'?", answer: "A species with a disproportionately large effect on its ecosystem relative to its abundance" },
                { question: "What is convergent evolution?", answer: "The independent evolution of similar traits in unrelated lineages (e.g., wings in bats and birds)" },
                { question: "What is r/K selection theory?", answer: "r-strategists have many offspring with little parental care; K-strategists have fewer offspring with high parental investment" },
                { question: "What is the name of the chemical used by clownfish to avoid anemone stings?", answer: "A mucus coating that masks the fish's chemical signature" },
                { question: "What phenomenon causes periodic mass die-offs of lemmings?", answer: "Population cycling due to food scarcity — the 'lemming suicide' myth is false" },
                { question: "What is kin selection in evolutionary biology?", answer: "Natural selection that favors traits benefiting relatives who share genes" },
                { question: "What is the difference between a food chain and a food web?", answer: "A food chain is linear; a food web shows the complex network of feeding relationships" },
                { question: "What is the role of decomposers in an ecosystem?", answer: "They break down dead organic matter, recycling nutrients" },
                { question: "What is the term for animals that can change their sex?", answer: "Sequential hermaphrodites (e.g., clownfish, parrotfish)" },
                { question: "What triggers bioluminescence in deep-sea creatures?", answer: "A chemical reaction between luciferin and the enzyme luciferase" }
            ],
            1000: [
                { question: "What is telomerase and why is it important in aging?", answer: "An enzyme that extends telomeres, preventing cellular aging — highly active in cancer cells" },
                { question: "What is the 'Red Queen Hypothesis'?", answer: "Species must constantly evolve to survive against co-evolving parasites, predators, and competitors" },
                { question: "What is the neutral theory of molecular evolution?", answer: "Most genetic variation at the molecular level is selectively neutral, driven by drift not selection" },
                { question: "What is Hamilton's rule in evolutionary biology?", answer: "Altruism evolves when rB > C (benefit to relative × relatedness > cost to actor)" },
                { question: "What is the biological species concept?", answer: "A species is a group of organisms that can interbreed and produce fertile offspring" },
                { question: "What is the significance of the Cambrian Explosion?", answer: "~541 million years ago, most major animal phyla appeared in the fossil record in a short geological period" },
                { question: "What is eusociality?", answer: "The highest level of social organisation, with reproductive division of labour (e.g., ants, bees, naked mole rats)" },
                { question: "What is the Allee effect?", answer: "A positive relationship between population density and individual fitness at low densities" },
                { question: "What drives the 11-year cycle in predator-prey dynamics of lynx and snowshoe hares?", answer: "Food availability for hares, followed by predator population collapse" },
                { question: "What is the genetic mechanism behind the peacock's elaborate tail despite survival costs?", answer: "Zahavian handicap principle / runaway sexual selection (Fisher's hypothesis)" }
            ]
        },

        pop_culture: {
            200: [
                { question: "What is 'stan' culture?", answer: "Extremely devoted fans, often organized online, who support a celebrity passionately" },
                { question: "What phrase went viral from 'Mean Girls' and is celebrated on October 3rd?", answer: "'On Wednesdays we wear pink' / October 3rd — 'It's October 3rd'" },
                { question: "What is FOMO?", answer: "Fear Of Missing Out" },
                { question: "What show popularized the phrase 'That's what she said'?", answer: "The Office (Michael Scott)" },
                { question: "What viral challenge involved pouring ice water over one's head in 2014?", answer: "ALS Ice Bucket Challenge" },
                { question: "What social media trend involves placing a filter on a photo to show an 'opposite'?", answer: "Face swap / AR filter trends (various)" },
                { question: "What platform is known for '#FYP' (For You Page)?", answer: "TikTok" },
                { question: "What meme features a dog surrounded by fire saying 'This is fine'?", answer: "'This is fine' dog (KC Green)" },
                { question: "What year did Instagram launch?", answer: "2010" },
                { question: "What does 'slay' mean in pop culture slang?", answer: "To do something exceptionally well or to look great" }
            ],
            400: [
                { question: "What is a 'ship' in fandom culture?", answer: "A relationship between two characters (or real people) that fans desire or support" },
                { question: "What show launched the 'Netflix and chill' cultural phrase?", answer: "No specific show — it became a euphemism for romantic hooking up using Netflix as a pretext" },
                { question: "What is 'cancel culture'?", answer: "The practice of withdrawing support from public figures after they say or do something offensive" },
                { question: "What music genre blending hip-hop and rock became popular in the 2000s?", answer: "Nu-metal (e.g., Linkin Park, Limp Bizkit)" },
                { question: "What is 'soft launching' in celebrity culture?", answer: "Gradually revealing a new relationship on social media without directly confirming it" },
                { question: "What Vine creator became famous for the 'damn, Daniel' meme?", answer: "Josh Holz (videoing his friend Daniel Lara)" },
                { question: "What is 'dark academia' as a subculture?", answer: "An aesthetic centered on literature, classic education, moody settings, and dark fashion" },
                { question: "What phrase 'on fleek' means?", answer: "Perfectly groomed or styled (originated 2014 on Vine)" },
                { question: "What is 'parasocial relationship'?", answer: "A one-sided emotional bond a person forms with a media figure who doesn't know they exist" },
                { question: "What TV character coined the phrase 'How you doin'?'", answer: "Joey Tribbiani from Friends" }
            ],
            600: [
                { question: "What is 'cottagecore' aesthetic?", answer: "A romanticized rural aesthetic featuring natural settings, crafts, and simple living" },
                { question: "What year did the first meme go viral on the internet?", answer: "Generally considered 'Dancing Baby' (1996) or 'All Your Base Are Belong to Us' (2001)" },
                { question: "What is 'gaslight' in modern pop culture usage?", answer: "To manipulate someone into questioning their own reality or memory" },
                { question: "What is the cultural significance of Coachella?", answer: "A major annual music and arts festival in California synonymous with trendsetting fashion and celebrity" },
                { question: "What is 'main character energy'?", answer: "Acting as though you're the protagonist of your own life story — confident, dramatic, self-focused" },
                { question: "What is the 'fear of missing out' (FOMO) opposite called?", answer: "JOMO — Joy Of Missing Out" },
                { question: "What is 'vaporwave' as a cultural aesthetic?", answer: "A music and visual art genre nostalgically referencing 1980s/90s technology and consumer culture" },
                { question: "What is 'green flags' and 'red flags' in dating culture?", answer: "Green = positive signs; Red = warning signs in a romantic partner" },
                { question: "What was the cultural impact of 'Game of Thrones' Season 8?", answer: "Sparked intense backlash over narrative choices, changing how fans consume and critique prestige TV" },
                { question: "What is a 'thirst trap'?", answer: "A provocative social media post designed to attract attention and admiration" }
            ],
            800: [
                { question: "What is 'chronically online' and what does it describe?", answer: "Spending so much time online that internet culture warps one's perception of real-world norms" },
                { question: "What sociological concept explains why certain TikTok sounds go viral?", answer: "Social contagion / mimetic spread — content is imitated and spread through social networks" },
                { question: "What is 'reality privilege' in cultural criticism?", answer: "The ability to disengage from the internet and live comfortably in the physical world" },
                { question: "What is 'girlboss' feminism and why has it been critiqued?", answer: "A form of lean-in feminism focused on career success; critiqued for ignoring systemic inequities" },
                { question: "What term describes the blending of high and low culture in postmodernism?", answer: "Pastiche or cultural bricolage" },
                { question: "What is 'celebrity CEO' culture and who exemplifies it?", answer: "Cultivating a celebrity-like public persona as a company leader; exemplified by Elon Musk, Steve Jobs" },
                { question: "What is 'cringe culture' and why has it faded?", answer: "Mocking others for being earnest or unfashionable; faded as authenticity became valued" },
                { question: "What is 'parasocial grief'?", answer: "Mourning the death of a public figure as if they were a personal friend" },
                { question: "What is 'doom scrolling'?", answer: "Continuing to scroll through negative news despite the resulting distress" },
                { question: "What is the 'attention economy'?", answer: "Economic concept where human attention is scarce and valuable — exploited by social media platforms" }
            ],
            1000: [
                { question: "What is Guy Debord's concept of 'the spectacle'?", answer: "A theory from 'The Society of the Spectacle' (1967) describing how modern capitalism reduces all life to representation" },
                { question: "What is 'hyperreality' as defined by Jean Baudrillard?", answer: "The condition where simulations replace and become more 'real' than reality itself" },
                { question: "What is cultural hegemony as described by Antonio Gramsci?", answer: "The dominance of a ruling class through cultural norms and values rather than direct force" },
                { question: "What is the 'culture industry' thesis from the Frankfurt School?", answer: "Adorno and Horkheimer's argument that mass culture commodifies art and produces social conformity" },
                { question: "What is 'digital colonialism'?", answer: "The extension of power by Western tech companies over developing nations' data and digital infrastructure" },
                { question: "What is 'algorithmic bias' and why does it matter in pop culture?", answer: "Biases encoded in recommendation algorithms that reinforce existing disparities in visibility and representation" },
                { question: "What sociologist coined the term 'social capital'?", answer: "Pierre Bourdieu (or Robert Putnam — both contributed different frameworks)" },
                { question: "What does 'post-irony' mean in contemporary culture?", answer: "Sincere engagement with ideas or aesthetics that would previously have been ironic — earnestness returned" },
                { question: "What is 'platform capitalism'?", answer: "An economic model where digital platforms extract value from user interactions and data" },
                { question: "What is 'influencer fatigue' and what caused it?", answer: "Consumer exhaustion with influencer marketing due to oversaturation and perceived inauthenticity" }
            ]
        },

        math: {
            200: [
                { question: "What is 12 squared?", answer: "144" },
                { question: "What is the perimeter of a square with sides of 5?", answer: "20" },
                { question: "What is the median of 3, 7, 9, 11, 15?", answer: "9" },
                { question: "How many degrees are in a circle?", answer: "360" },
                { question: "What is the next number in the sequence 1, 4, 9, 16, ...?", answer: "25" },
                { question: "What is the reciprocal of 4?", answer: "1/4 (0.25)" },
                { question: "What is 3³?", answer: "27" },
                { question: "What fraction is equivalent to 75%?", answer: "3/4" },
                { question: "What do you call the answer to a multiplication problem?", answer: "Product" },
                { question: "What is the LCM of 4 and 6?", answer: "12" }
            ],
            400: [
                { question: "What is the sum of interior angles of a quadrilateral?", answer: "360 degrees" },
                { question: "What is the distance formula in 2D?", answer: "√((x₂-x₁)² + (y₂-y₁)²)" },
                { question: "What does PEMDAS stand for in order of operations?", answer: "Parentheses, Exponents, Multiplication, Division, Addition, Subtraction" },
                { question: "What is the logarithm of 1000 to base 10?", answer: "3" },
                { question: "What is the probability of flipping heads three times in a row?", answer: "1/8" },
                { question: "What is a complex number?", answer: "A number with a real part and an imaginary part (a + bi)" },
                { question: "What is the sum of the first 100 natural numbers?", answer: "5050 (Gauss's formula: n(n+1)/2)" },
                { question: "What is the exterior angle of a regular hexagon?", answer: "60 degrees" },
                { question: "What is the derivative of x³?", answer: "3x²" },
                { question: "What is the volume of a sphere with radius r?", answer: "(4/3)πr³" }
            ],
            600: [
                { question: "What is a matrix determinant used for?", answer: "Testing invertibility of a matrix and calculating area/volume transformations" },
                { question: "What is the divergence theorem?", answer: "The integral of a vector field's divergence over a volume equals its flux through the boundary" },
                { question: "What is a differential equation?", answer: "An equation involving derivatives of a function" },
                { question: "What is the binomial theorem?", answer: "(a+b)ⁿ = Σ C(n,k) aⁿ⁻ᵏ bᵏ" },
                { question: "What is a harmonic series?", answer: "The divergent series 1 + 1/2 + 1/3 + 1/4 + ..." },
                { question: "What is Stokes' theorem?", answer: "Relates the surface integral of a curl to the line integral around the boundary" },
                { question: "What is the Fundamental Theorem of Calculus?", answer: "Integration and differentiation are inverse operations; definite integral given by antiderivative" },
                { question: "What is convexity in mathematics?", answer: "A set is convex if every point on the line segment between any two points in the set also lies in the set" },
                { question: "What is a Taylor series?", answer: "An infinite sum representing a function as powers of (x - a)" },
                { question: "What is the epsilon-delta definition of a limit?", answer: "∀ε>0, ∃δ>0 such that 0 < |x-a| < δ implies |f(x)-L| < ε" }
            ],
            800: [
                { question: "What is a compact set in topology?", answer: "A set where every open cover has a finite subcover" },
                { question: "What is the Banach-Tarski paradox?", answer: "A solid ball can be decomposed and reassembled into two identical copies using the axiom of choice" },
                { question: "What is the difference between a ring and a field?", answer: "A field has multiplicative inverses for all nonzero elements; a ring does not require this" },
                { question: "What is measure theory?", answer: "A branch of mathematics generalizing the concepts of length, area, and volume" },
                { question: "What is the Cauchy integral theorem?", answer: "If f is analytic in a simply connected domain, its contour integral is zero" },
                { question: "What is a Fourier transform?", answer: "Decomposes a function into its constituent frequencies" },
                { question: "What is the Hairy Ball theorem?", answer: "You cannot comb a hairy ball flat without creating a cowlick — no smooth, nonzero tangent vector field on a sphere" },
                { question: "What is an eigenvalue?", answer: "A scalar λ such that Av = λv for a vector v (eigenvector) of matrix A" },
                { question: "What is topological equivalence (homeomorphism)?", answer: "A continuous bijection with a continuous inverse — preserves topological properties" },
                { question: "What is the p-adic number system?", answer: "A system of numbers based on a prime p, fundamental in number theory and algebraic geometry" }
            ],
            1000: [
                { question: "What is the Poincaré conjecture?", answer: "Every simply connected, closed 3-manifold is homeomorphic to a 3-sphere — proved by Perelman (2003)" },
                { question: "What is algebraic K-theory?", answer: "A branch studying algebraic structures using tools from topology and algebra" },
                { question: "What is the Langlands program?", answer: "A set of conjectures connecting number theory, representation theory, and geometry" },
                { question: "What is the abc conjecture?", answer: "For coprime integers a+b=c, the product of distinct prime factors of abc is usually larger than c" },
                { question: "What is an étale cohomology?", answer: "A cohomology theory for algebraic varieties, key in proving the Weil conjectures" },
                { question: "What is the Weil conjectures?", answer: "Statements about the number of points on algebraic varieties over finite fields, proved by Deligne" },
                { question: "What is the difference between ZF and ZFC set theory?", answer: "ZFC adds the Axiom of Choice to Zermelo-Fraenkel axioms" },
                { question: "What is non-Euclidean geometry?", answer: "Geometry in which the parallel postulate is replaced — includes hyperbolic and elliptic geometry" },
                { question: "What is the Millennium Prize Problems list?", answer: "Seven unsolved problems each with a $1M prize: P vs NP, Riemann Hypothesis, Yang-Mills, etc." },
                { question: "What is forcing in set theory?", answer: "A technique invented by Paul Cohen to prove the independence of the Continuum Hypothesis from ZFC" }
            ]
        },

        technology: {
            200: [
                { question: "What does 'GPS' stand for?", answer: "Global Positioning System" },
                { question: "What is the most popular web browser?", answer: "Google Chrome" },
                { question: "What does 'PDF' stand for?", answer: "Portable Document Format" },
                { question: "What app is used for video conferencing and became popular during COVID?", answer: "Zoom" },
                { question: "What is a firewall?", answer: "A security system that monitors and controls network traffic" },
                { question: "What does 'GB' stand for in storage?", answer: "Gigabyte" },
                { question: "What is the name of Apple's voice assistant?", answer: "Siri" },
                { question: "What does 'URL' stand for?", answer: "Uniform Resource Locator" },
                { question: "What is the name of Amazon's smart speaker?", answer: "Amazon Echo (Alexa)" },
                { question: "What is cloud storage?", answer: "Storing data on remote servers accessed via the internet rather than local hardware" }
            ],
            400: [
                { question: "What is open source software?", answer: "Software with publicly available source code that anyone can use, modify, or distribute" },
                { question: "What is a version control system commonly used in software development?", answer: "Git" },
                { question: "What is machine learning?", answer: "A subset of AI where systems learn from data without being explicitly programmed" },
                { question: "What is the difference between IPv4 and IPv6?", answer: "IPv4 uses 32-bit addresses; IPv6 uses 128-bit addresses, allowing far more unique addresses" },
                { question: "What is Docker used for in software?", answer: "Containerizing applications for consistent deployment across environments" },
                { question: "What is latency in computing?", answer: "The delay between input and response in a system" },
                { question: "What is the Internet of Things (IoT)?", answer: "The network of everyday physical devices connected to the internet" },
                { question: "What is a neural network?", answer: "A computational model inspired by the human brain, consisting of interconnected nodes" },
                { question: "What is the purpose of a CDN (Content Delivery Network)?", answer: "Distributes content across servers globally to reduce latency and improve load times" },
                { question: "What is 'agile' software development?", answer: "An iterative approach to software development emphasizing collaboration and flexibility" }
            ],
            600: [
                { question: "What is the difference between a compiled and an interpreted language?", answer: "Compiled languages (C++) are translated fully before execution; interpreted (Python) are translated line by line at runtime" },
                { question: "What is immutability in programming?", answer: "An object's state cannot be modified after it is created" },
                { question: "What is the von Neumann architecture?", answer: "A computer design with a shared memory for instructions and data, processed by a CPU" },
                { question: "What is garbage collection in programming?", answer: "Automatic memory management that frees memory no longer in use" },
                { question: "What is a binary search tree?", answer: "A tree where each node's left subtree has smaller values and right subtree has larger values" },
                { question: "What is a deadlock in computing?", answer: "A situation where two or more processes are blocked, each waiting for the other to release a resource" },
                { question: "What is cache coherency?", answer: "Ensuring all processor caches contain consistent data" },
                { question: "What is functional programming?", answer: "A paradigm treating computation as the evaluation of mathematical functions, avoiding state changes" },
                { question: "What is the difference between concurrency and parallelism?", answer: "Concurrency is dealing with multiple tasks; parallelism is doing multiple tasks simultaneously" },
                { question: "What is SOLID in software engineering?", answer: "Five principles: Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, Dependency Inversion" }
            ],
            800: [
                { question: "What is a transformer model in AI?", answer: "A neural network architecture using self-attention, foundational to LLMs like GPT" },
                { question: "What is the difference between symmetric and asymmetric encryption?", answer: "Symmetric uses one shared key; asymmetric uses a public-private key pair" },
                { question: "What is Amdahl's Law?", answer: "The speedup of a program using parallel processing is limited by its sequential fraction" },
                { question: "What is formal verification?", answer: "Using mathematical proofs to verify that software meets its specification" },
                { question: "What is a Merkle tree and where is it used?", answer: "A tree of hashes used to efficiently verify data integrity; fundamental to blockchain" },
                { question: "What is the CAP theorem?", answer: "In distributed systems, you can only guarantee two of: Consistency, Availability, Partition tolerance" },
                { question: "What is a zero-day vulnerability?", answer: "A security flaw unknown to the vendor with no available patch" },
                { question: "What is homomorphic encryption?", answer: "Encryption that allows computations on encrypted data without decrypting it first" },
                { question: "What is the name of the programming language designed for safe systems programming, developed at Mozilla?", answer: "Rust" },
                { question: "What is microservices architecture?", answer: "Designing an application as a collection of loosely coupled, independently deployable services" }
            ],
            1000: [
                { question: "What is Gödel's incompleteness theorem's relevance to computing?", answer: "Some mathematical truths cannot be proven within a formal system — related to the limits of computation" },
                { question: "What is the difference between NP-hard and NP-complete?", answer: "NP-complete are in NP and NP-hard; NP-hard problems are at least as hard as NP-complete but may not be in NP" },
                { question: "What is quantum supremacy and when was it first claimed?", answer: "Google claimed it in 2019 when their quantum computer solved a problem faster than classical supercomputers" },
                { question: "What is the Y combinator in functional programming?", answer: "A higher-order function enabling anonymous recursion without named functions" },
                { question: "What is the Curry-Howard correspondence?", answer: "A correspondence between logical proofs and computer programs — types are propositions, programs are proofs" },
                { question: "What is gradient descent?", answer: "An optimization algorithm that minimizes a loss function by iteratively moving toward the steepest descent" },
                { question: "What is the difference between supervised, unsupervised, and reinforcement learning?", answer: "Supervised: labeled data; Unsupervised: no labels; Reinforcement: reward-based trial and error" },
                { question: "What is a lattice in cryptography?", answer: "A mathematical structure used in post-quantum cryptography algorithms (e.g., NTRU, CRYSTALS-Kyber)" },
                { question: "What is idempotency in computing?", answer: "An operation is idempotent if applying it multiple times has the same result as applying it once" },
                { question: "What is the significance of the 'Two Generals Problem' in distributed computing?", answer: "It demonstrates the impossibility of guaranteed consensus over an unreliable channel" }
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
