// categories_extra.js
// Appends 10 extra questions per level to each predefined category.
// Loaded after categories.js so window.predefinedCategories already exists.

(function () {
    if (typeof window.predefinedCategories === 'undefined') return;

    const extras = {
        general_knowledge: {
            200: [
                { question: "What is the capital of France?", answer: "Paris" },
                { question: "How many days are in a leap year?", answer: "366" },
                { question: "What is the boiling point of water in Celsius?", answer: "100°C" },
                { question: "What color is an emerald?", answer: "Green" },
                { question: "How many continents are there on Earth?", answer: "7" },
                { question: "What is the largest ocean on Earth?", answer: "Pacific Ocean" },
                { question: "What do bees produce?", answer: "Honey" },
                { question: "How many players are on a soccer team?", answer: "11" },
                { question: "What is the hardest natural substance on Earth?", answer: "Diamond" },
                { question: "What language is spoken in Brazil?", answer: "Portuguese" }
            ],
            400: [
                { question: "What is the chemical formula for water?", answer: "H₂O" },
                { question: "Who wrote 'Romeo and Juliet'?", answer: "William Shakespeare" },
                { question: "What is the smallest planet in the solar system?", answer: "Mercury" },
                { question: "Who painted the Mona Lisa?", answer: "Leonardo da Vinci" },
                { question: "What is the currency of Japan?", answer: "Yen" },
                { question: "What gas do plants absorb from the atmosphere?", answer: "Carbon dioxide (CO₂)" },
                { question: "How many hearts does an octopus have?", answer: "Three" },
                { question: "What is the capital of Australia?", answer: "Canberra" },
                { question: "What instrument has 88 keys?", answer: "Piano" },
                { question: "In what year did the Berlin Wall fall?", answer: "1989" }
            ],
            600: [
                { question: "What organ produces insulin?", answer: "Pancreas" },
                { question: "Which country gifted the Statue of Liberty to the USA?", answer: "France" },
                { question: "What is the most abundant gas in Earth's atmosphere?", answer: "Nitrogen" },
                { question: "What is the longest river in the world?", answer: "Nile (or Amazon, depending on measurement)" },
                { question: "What is the SI unit of electric current?", answer: "Ampere" },
                { question: "What disease is caused by a lack of Vitamin C?", answer: "Scurvy" },
                { question: "Who invented the telephone?", answer: "Alexander Graham Bell" },
                { question: "What planet has rings visible with a basic telescope?", answer: "Saturn" },
                { question: "What is the largest bone in the human body?", answer: "Femur" },
                { question: "What country has the most natural lakes?", answer: "Canada" }
            ],
            800: [
                { question: "What is the Coriolis Effect?", answer: "The deflection of moving objects due to Earth's rotation" },
                { question: "What element has the atomic number 79?", answer: "Gold (Au)" },
                { question: "What is the rarest blood type?", answer: "AB negative" },
                { question: "What treaty ended World War I?", answer: "Treaty of Versailles" },
                { question: "What is the powerhouse of the cell?", answer: "Mitochondria" },
                { question: "What is the speed of light in a vacuum?", answer: "299,792,458 m/s (approx. 3×10⁸ m/s)" },
                { question: "What is the Mohs scale used for?", answer: "Measuring the hardness of minerals" },
                { question: "Who proposed the theory of natural selection?", answer: "Charles Darwin" },
                { question: "What is the chemical symbol for iron?", answer: "Fe" },
                { question: "What is the longest bone in the human hand?", answer: "Third metacarpal" }
            ],
            1000: [
                { question: "What is the Heisenberg Uncertainty Principle?", answer: "You cannot simultaneously know a particle's exact position and momentum" },
                { question: "What is the half-life of Carbon-14?", answer: "~5,730 years" },
                { question: "What are the four fundamental forces of nature?", answer: "Gravity, electromagnetism, strong nuclear, weak nuclear" },
                { question: "What is the Krebs cycle?", answer: "A series of chemical reactions in cells producing energy (ATP)" },
                { question: "What element was discovered by Marie Curie?", answer: "Polonium (and Radium)" },
                { question: "What is the Drake Equation used to estimate?", answer: "The number of active communicating extraterrestrial civilizations in the Milky Way" },
                { question: "What is the Chandrasekhar Limit?", answer: "The maximum mass of a stable white dwarf star (~1.4 solar masses)" },
                { question: "What field of science studies the origins of the universe?", answer: "Cosmology" },
                { question: "What is the primary purpose of the Large Hadron Collider?", answer: "To accelerate particles and study fundamental physics" },
                { question: "What is quantum entanglement?", answer: "A phenomenon where particles become correlated such that one's state instantly influences the other, regardless of distance" }
            ]
        },

        indonesia: {
            200: [
                { question: "What is the capital city of Indonesia?", answer: "Jakarta" },
                { question: "What is the official language of Indonesia?", answer: "Bahasa Indonesia" },
                { question: "What is the name of Indonesia's national airline?", answer: "Garuda Indonesia" },
                { question: "Which island in Indonesia is home to Komodo dragons?", answer: "Komodo Island" },
                { question: "What is the currency of Indonesia?", answer: "Indonesian Rupiah (IDR)" },
                { question: "What ocean borders Indonesia to the south?", answer: "Indian Ocean" },
                { question: "What is the traditional Indonesian fabric known for its wax-resist dyeing?", answer: "Batik" },
                { question: "What is the name of the famous Balinese dance involving fire?", answer: "Kecak dance" },
                { question: "What is Indonesia's most popular sport?", answer: "Badminton" },
                { question: "What is the name of the shadow puppet theater in Indonesia?", answer: "Wayang" }
            ],
            400: [
                { question: "How many provinces does Indonesia have?", answer: "38" },
                { question: "What year did Indonesia declare independence?", answer: "1945" },
                { question: "What is the name of the world's largest Buddhist temple, located in Indonesia?", answer: "Borobudur" },
                { question: "What is the name of the active volcano on Java that erupted catastrophically in 1883?", answer: "Krakatau (Krakatoa)" },
                { question: "What is the name of Indonesia's legislature?", answer: "People's Representative Council (DPR)" },
                { question: "What is the traditional Indonesian martial art called?", answer: "Pencak Silat" },
                { question: "What is the largest city in Indonesia?", answer: "Jakarta" },
                { question: "What is Indonesia's national motto, meaning 'Unity in Diversity'?", answer: "Bhinneka Tunggal Ika" },
                { question: "What is the name of the Hindu temple complex in Yogyakarta, Indonesia?", answer: "Prambanan" },
                { question: "What is the name of the strait between Java and Sumatra?", answer: "Sunda Strait" }
            ],
            600: [
                { question: "Who read the Proclamation of Indonesian Independence on August 17, 1945?", answer: "Sukarno (and Mohammad Hatta)" },
                { question: "What is the name of Indonesia's state philosophy of Five Principles?", answer: "Pancasila" },
                { question: "What lake in Sumatra is considered the world's largest volcanic lake?", answer: "Lake Toba" },
                { question: "What is the name of Indonesia's planned new capital city?", answer: "Nusantara" },
                { question: "What is the name of the traditional Indonesian fermented soybean product?", answer: "Tempeh" },
                { question: "Which Indonesian island is a UNESCO World Heritage Site known for its cultural landscape?", answer: "Bali" },
                { question: "What is the name of the main mountain range running through Java?", answer: "Sewu Mountains (or Central Java mountains)" },
                { question: "What is the name of the Balinese New Year celebration?", answer: "Nyepi (Day of Silence)" },
                { question: "What is the name of the rainforest that covers much of Borneo (Kalimantan)?", answer: "Borneo Rainforest" },
                { question: "Who was Indonesia's first president?", answer: "Sukarno" }
            ],
            800: [
                { question: "What is the name of the treaty that recognized Indonesian independence, signed in 1949?", answer: "Dutch-Indonesian Round Table Conference Agreement" },
                { question: "What is the name of the Indonesian economic region near Batam, established for industrial development?", answer: "Batam Free Trade Zone" },
                { question: "What is Suharto's New Order (Orde Baru) period known for?", answer: "Three decades of authoritarian rule and significant economic growth (1966–1998)" },
                { question: "What is the name of the fish sauce widely used in Indonesian cooking?", answer: "Kecap ikan (or petis)" },
                { question: "What percentage of the world's species are found in Indonesia?", answer: "Approximately 10-17% (one of the world's megadiverse countries)" },
                { question: "What is the name of Indonesia's outer island development program?", answer: "Transmigration Program (Transmigrasi)" },
                { question: "What is the name of the traditional Indonesian house in West Sumatra, known for its curved roof?", answer: "Rumah Gadang" },
                { question: "What is the name of the major earthquake and tsunami event in December 2004 that struck Aceh?", answer: "Indian Ocean Tsunami (Boxing Day Tsunami)" },
                { question: "What is the Dayak people's traditional longhouse called?", answer: "Rumah Betang (Lamin)" },
                { question: "What is the name of the Indonesian archipelago region that includes Raja Ampat?", answer: "West Papua" }
            ],
            1000: [
                { question: "What is the name of the linguistic classification that Indonesian belongs to?", answer: "Austronesian language family, Malayo-Polynesian branch" },
                { question: "What was the name of the colonial period Dutch company that controlled Indonesia?", answer: "VOC (Vereenigde Oost-Indische Compagnie / Dutch East India Company)" },
                { question: "What is the Indonesian term for the period of 1998 political reform?", answer: "Reformasi" },
                { question: "What is the name of the volcanic caldera in North Sumatra that is thought to have caused a global volcanic winter ~74,000 years ago?", answer: "Toba Supervolcano" },
                { question: "What is the per capita GDP of Indonesia approximately (2024)?", answer: "~$5,000–$6,000 USD" },
                { question: "What is the name of the Majapahit Empire's most famous prime minister who united the archipelago?", answer: "Gajah Mada" },
                { question: "What is the name of the international strait that connects the South China Sea to the Indian Ocean through Indonesia?", answer: "Malacca Strait" },
                { question: "What is the name of Indonesia's Constitutional Court?", answer: "Mahkamah Konstitusi (MK)" },
                { question: "What is Indonesia's coastline length approximately?", answer: "~54,716 km (second longest in the world)" },
                { question: "What is the name of the Javanese literary tradition of spiritual philosophy that blends Hindu-Buddhist and Islamic elements?", answer: "Kejawen" }
            ]
        },

        astronomy: {
            200: [
                { question: "What is the closest star to Earth?", answer: "The Sun" },
                { question: "What is the name of Earth's natural satellite?", answer: "The Moon" },
                { question: "How many planets are in our solar system?", answer: "8" },
                { question: "What is the red planet?", answer: "Mars" },
                { question: "What is the name of the galaxy we live in?", answer: "The Milky Way" },
                { question: "What is a shooting star?", answer: "A meteor (a piece of rock burning up in Earth's atmosphere)" },
                { question: "What is the largest planet in our solar system?", answer: "Jupiter" },
                { question: "What tool do astronomers use to observe distant objects?", answer: "Telescope" },
                { question: "What are the frozen cores of comets made of?", answer: "Ice and dust" },
                { question: "What is the Sun made of?", answer: "Hydrogen and helium" }
            ],
            400: [
                { question: "What is a light-year?", answer: "The distance light travels in one year (~9.46 trillion km)" },
                { question: "What is the name of the force that keeps planets in orbit?", answer: "Gravity" },
                { question: "What are the two small moons of Mars called?", answer: "Phobos and Deimos" },
                { question: "What is a nebula?", answer: "A cloud of gas and dust in space, often a stellar nursery" },
                { question: "What is the difference between a meteor and a meteorite?", answer: "A meteor burns in the atmosphere; a meteorite lands on Earth" },
                { question: "What space telescope was launched in 1990?", answer: "Hubble Space Telescope" },
                { question: "What is the Great Red Spot on Jupiter?", answer: "A giant, long-lasting storm" },
                { question: "What is the name of the first human-made object to reach interstellar space?", answer: "Voyager 1" },
                { question: "What is the Oort Cloud?", answer: "A distant spherical shell of icy objects surrounding the solar system" },
                { question: "What is the astronomical term for a planet outside our solar system?", answer: "Exoplanet" }
            ],
            600: [
                { question: "What is a pulsar?", answer: "A rapidly rotating neutron star that emits beams of electromagnetic radiation" },
                { question: "What is the Hertzsprung-Russell diagram used for?", answer: "Classifying stars by temperature and luminosity" },
                { question: "What is the name of the point of no return around a black hole?", answer: "Event horizon" },
                { question: "What is the cosmic microwave background?", answer: "Thermal radiation left over from the Big Bang, filling the universe" },
                { question: "What is the Doppler effect in astronomy?", answer: "The shift in wavelength of light or sound from a moving source; used to measure stellar motion" },
                { question: "What is a magnetar?", answer: "A type of neutron star with an extremely powerful magnetic field" },
                { question: "What is the Hubble constant used to measure?", answer: "The rate of expansion of the universe" },
                { question: "What is the name of the largest moon of Saturn?", answer: "Titan" },
                { question: "What are stellar parallax measurements used for?", answer: "Measuring the distance to nearby stars" },
                { question: "What is the theoretical fate of the universe according to the Big Freeze scenario?", answer: "Stars burn out, entropy increases until the universe reaches maximum thermodynamic equilibrium" }
            ],
            800: [
                { question: "What is the Chandrasekhar limit used to determine?", answer: "The maximum mass a white dwarf can have before collapsing (~1.4 solar masses)" },
                { question: "What type of radiation is produced by the accretion disk of a black hole?", answer: "X-rays" },
                { question: "What is the difference between Type Ia and Type II supernovae?", answer: "Type Ia involves a white dwarf in a binary system; Type II is a core-collapse of a massive star" },
                { question: "What is quasar?", answer: "An extremely luminous active galactic nucleus powered by a supermassive black hole" },
                { question: "What is the Fermi Paradox?", answer: "The contradiction between the high probability of extraterrestrial life and the lack of evidence for it" },
                { question: "What is gravitational lensing?", answer: "The bending of light by gravity, causing distant objects to appear distorted" },
                { question: "What is the name of the first image ever taken of a black hole?", answer: "M87* (in galaxy Messier 87)" },
                { question: "What is the period-luminosity relation in Cepheid variables used for?", answer: "Measuring distances to galaxies (a 'standard candle')" },
                { question: "What is the Roche limit?", answer: "The minimum distance at which tidal forces exceed gravity, pulling a satellite apart" },
                { question: "What is the name of the proposed telescope designed to detect gravitational waves from space?", answer: "LISA (Laser Interferometer Space Antenna)" }
            ],
            1000: [
                { question: "What is the difference between dark matter and dark energy?", answer: "Dark matter has gravitational effects; dark energy is responsible for the accelerating expansion of the universe" },
                { question: "What is the Tolman-Oppenheimer-Volkoff limit?", answer: "The maximum mass of a neutron star before it collapses into a black hole (~3 solar masses)" },
                { question: "What year were gravitational waves first directly detected?", answer: "2015 (announced 2016) by LIGO" },
                { question: "What is a white hole in theoretical physics?", answer: "The time-reverse of a black hole; a region that expels matter but cannot absorb it" },
                { question: "What is the holographic principle?", answer: "The idea that the information in a volume of space can be encoded on its boundary" },
                { question: "What is the name of the long-baseline neutrino experiment at IceCube?", answer: "IceCube Neutrino Observatory (Antarctica)" },
                { question: "What is the epoch of reionization?", answer: "The period ~380 million to 1 billion years after the Big Bang when the first stars ionized hydrogen" },
                { question: "What is the Sunyaev-Zel'dovich effect?", answer: "The distortion of the cosmic microwave background by high-energy electrons in galaxy clusters" },
                { question: "What is the angular momentum of a black hole described by?", answer: "The Kerr metric (for a rotating black hole)" },
                { question: "What is the Eddington luminosity?", answer: "The maximum luminosity at which radiation pressure balances gravity for a given mass" }
            ]
        },

        geography: {
            200: [
                { question: "What is the longest mountain range in the world?", answer: "Andes" },
                { question: "What is the largest desert in the world?", answer: "Antarctic Desert (or Sahara if hot deserts only)" },
                { question: "What is the tallest mountain in the world?", answer: "Mount Everest" },
                { question: "What is the smallest country in the world?", answer: "Vatican City" },
                { question: "What continent is Egypt in?", answer: "Africa" },
                { question: "What country has the most people in the world?", answer: "India" },
                { question: "What is the capital of Canada?", answer: "Ottawa" },
                { question: "What is the largest country by area?", answer: "Russia" },
                { question: "What ocean is between Europe and America?", answer: "Atlantic Ocean" },
                { question: "What is the river that flows through London?", answer: "The Thames" }
            ],
            400: [
                { question: "What is the deepest lake in the world?", answer: "Lake Baikal" },
                { question: "What is the capital of Argentina?", answer: "Buenos Aires" },
                { question: "What strait separates Europe from Africa?", answer: "Strait of Gibraltar" },
                { question: "What is the driest place on Earth?", answer: "Atacama Desert, Chile" },
                { question: "What sea is bordered by Israel, Jordan, and Palestine?", answer: "Dead Sea" },
                { question: "What country has the most time zones?", answer: "France" },
                { question: "What is the name of the largest rainforest in the world?", answer: "Amazon Rainforest" },
                { question: "What country contains the Gobi Desert?", answer: "China and Mongolia" },
                { question: "What mountain range divides Europe and Asia?", answer: "Ural Mountains" },
                { question: "What country has the most volcanoes?", answer: "Indonesia" }
            ],
            600: [
                { question: "What is the name of the tectonic plate under the Pacific Ocean?", answer: "Pacific Plate" },
                { question: "What is the capital of Kazakhstan?", answer: "Astana" },
                { question: "What is the Ring of Fire?", answer: "A region around the Pacific Ocean with high volcanic and seismic activity" },
                { question: "What is the name of the country that is both an island and a continent?", answer: "Australia" },
                { question: "What is the largest freshwater lake in the world by surface area?", answer: "Lake Superior" },
                { question: "What geographical feature separates North and South America?", answer: "Isthmus of Panama" },
                { question: "What is the name of the current that warms Western Europe?", answer: "Gulf Stream" },
                { question: "What mountain range runs along the border of France and Spain?", answer: "Pyrenees" },
                { question: "What is the name of the phenomenon where hot spots form volcanic island chains?", answer: "Hotspot volcanism" },
                { question: "What country has the longest coastline in the world?", answer: "Canada" }
            ],
            800: [
                { question: "What is the name of the process by which sediment is deposited at a river's mouth?", answer: "Deltaic deposition (forming a river delta)" },
                { question: "What is an atoll?", answer: "A ring-shaped coral island enclosing a lagoon" },
                { question: "What is the concept of 'continental drift'?", answer: "The theory that continents move over geological time, proposed by Alfred Wegener" },
                { question: "What is the name of the supercontinent that existed before Pangaea?", answer: "Rodinia" },
                { question: "What is a rain shadow?", answer: "A dry area on the leeward side of a mountain range" },
                { question: "What is the difference between weather and climate?", answer: "Weather is short-term atmospheric conditions; climate is the average long-term pattern" },
                { question: "What is the name of the phenomenon that causes periodic climate shifts in the Pacific?", answer: "El Niño / La Niña (ENSO)" },
                { question: "What is the elevation of the 'death zone' in mountaineering?", answer: "Above 8,000 metres (26,247 ft)" },
                { question: "What is the Wallace Line?", answer: "A faunal boundary separating Asian and Australian ecological zones" },
                { question: "What is the name of the geographic boundary separating Siberia from polar ice?", answer: "Permafrost line" }
            ],
            1000: [
                { question: "What is the Mercator projection known for distorting?", answer: "The size of landmasses, making areas far from the equator appear much larger" },
                { question: "What is isostasy in geology?", answer: "The state of gravitational equilibrium between Earth's lithosphere and asthenosphere" },
                { question: "What is the name of the theory that describes the movement of Earth's lithospheric plates?", answer: "Plate tectonics" },
                { question: "What is the name of the deep-ocean trench that is the lowest point on Earth?", answer: "Challenger Deep (in the Mariana Trench)" },
                { question: "What is the difference between a fjord and an estuary?", answer: "A fjord is a glacially carved inlet; an estuary is where a river meets the sea" },
                { question: "What is the name of the African tectonic plate currently splitting apart?", answer: "Somali Plate (splitting from the Nubian Plate along the East African Rift)" },
                { question: "What is the thermohaline circulation?", answer: "A global ocean circulation driven by differences in temperature and salinity" },
                { question: "What is the name of the Earth's inner boundary between the mantle and the liquid outer core?", answer: "Gutenberg Discontinuity" },
                { question: "What is an oxbow lake?", answer: "A crescent-shaped lake formed when a river meander is cut off" },
                { question: "What is the approximate thickness of Earth's crust under the ocean?", answer: "~5-10 km" }
            ]
        },

        biology: {
            200: [
                { question: "What is the basic unit of life?", answer: "Cell" },
                { question: "What do plants use to make food?", answer: "Sunlight (photosynthesis)" },
                { question: "What part of a flower produces pollen?", answer: "Anther (stamen)" },
                { question: "What do carnivores eat?", answer: "Meat" },
                { question: "What is the largest organ of the human body?", answer: "Skin" },
                { question: "What body system is responsible for breathing?", answer: "Respiratory system" },
                { question: "What is the common name for the trachea?", answer: "Windpipe" },
                { question: "What pigment makes plants green?", answer: "Chlorophyll" },
                { question: "What is the scientific study of fungi called?", answer: "Mycology" },
                { question: "What part of a plant absorbs water from the soil?", answer: "Roots" }
            ],
            400: [
                { question: "What are the four bases in DNA?", answer: "Adenine, Thymine, Cytosine, Guanine" },
                { question: "What is osmosis?", answer: "Movement of water across a semi-permeable membrane from low to high solute concentration" },
                { question: "What is the function of the ribosomes?", answer: "Protein synthesis" },
                { question: "What is the difference between mitosis and meiosis?", answer: "Mitosis produces 2 identical cells; meiosis produces 4 genetically unique sex cells" },
                { question: "What is the role of the lymphatic system?", answer: "Immune defense and fluid balance" },
                { question: "What is an ecosystem?", answer: "A community of living organisms interacting with their physical environment" },
                { question: "What is an autotroph?", answer: "An organism that produces its own food (like plants)" },
                { question: "What is the function of platelets?", answer: "Blood clotting" },
                { question: "What is the difference between aerobic and anaerobic respiration?", answer: "Aerobic uses oxygen; anaerobic doesn't" },
                { question: "What is a reflex arc?", answer: "An automatic neural pathway that controls reflexes without brain involvement" }
            ],
            600: [
                { question: "What is epigenetics?", answer: "Changes in gene expression not caused by alterations in DNA sequence" },
                { question: "What is the role of the corpus luteum?", answer: "Produces progesterone after ovulation to maintain early pregnancy" },
                { question: "What are the three domains of life?", answer: "Archaea, Bacteria, Eukarya" },
                { question: "What is the Hardy-Weinberg principle?", answer: "Allele frequencies in a population stay constant unless disturbed by specific forces" },
                { question: "What is apoptosis?", answer: "Programmed cell death" },
                { question: "What is the difference between innate and adaptive immunity?", answer: "Innate is non-specific and immediate; adaptive is specific and builds memory" },
                { question: "What is a codon?", answer: "A sequence of three nucleotides in mRNA that codes for an amino acid" },
                { question: "What is the function of tRNA?", answer: "Transfers amino acids to the ribosome during protein synthesis" },
                { question: "What is the name of the enzyme that unzips DNA during replication?", answer: "Helicase" },
                { question: "What is the Krebs cycle?", answer: "A series of reactions in mitochondria that generate ATP from acetyl-CoA" }
            ],
            800: [
                { question: "What is horizontal gene transfer?", answer: "Transfer of genetic material between organisms other than parent-to-offspring" },
                { question: "What is the lac operon?", answer: "A set of genes in E. coli regulated by the presence of lactose" },
                { question: "What is telomere shortening associated with?", answer: "Cellular aging and senescence" },
                { question: "What is CRISPR-Cas9?", answer: "A gene-editing tool that uses a guide RNA to target and cut specific DNA sequences" },
                { question: "What is the difference between homologous and analogous structures?", answer: "Homologous share a common ancestry; analogous share a common function but not ancestry" },
                { question: "What are retroviruses?", answer: "Viruses (like HIV) that use RNA as genetic material and reverse-transcribe it into DNA" },
                { question: "What is the endosymbiotic theory?", answer: "The theory that mitochondria and chloroplasts were once free-living bacteria engulfed by a host cell" },
                { question: "What is the role of B cells in immunity?", answer: "Produce antibodies (immunoglobulins) against specific antigens" },
                { question: "What is RNA interference (RNAi)?", answer: "A process where small RNA molecules silence gene expression" },
                { question: "What is the significance of the FOXP2 gene?", answer: "Associated with language and speech development in humans" }
            ],
            1000: [
                { question: "What is allosteric regulation?", answer: "Regulation of enzyme activity by a molecule binding to a site other than the active site" },
                { question: "What is the quorum sensing?", answer: "A bacterial communication mechanism that coordinates behavior based on population density" },
                { question: "What is the difference between a proteome and a genome?", answer: "The genome is all of an organism's DNA; the proteome is all the proteins it produces" },
                { question: "What is methylation's role in epigenetics?", answer: "DNA methylation typically silences gene expression" },
                { question: "What is synthetic biology?", answer: "A field that designs and constructs new biological parts, devices, and systems" },
                { question: "What is the significance of the CpG island in genetics?", answer: "Regions with high CpG dinucleotide content, important for gene regulation and epigenetic silencing" },
                { question: "What is cryptic speciation?", answer: "The existence of distinct species that are morphologically identical but genetically different" },
                { question: "What is the 'RNA World' hypothesis?", answer: "The theory that early life used RNA for both genetic storage and catalysis before DNA" },
                { question: "What is the role of miRNA (microRNA)?", answer: "Regulates gene expression by binding to complementary mRNA sequences" },
                { question: "What is evo-devo?", answer: "Evolutionary developmental biology — studying how developmental processes drive evolution" }
            ]
        },

        physics: {
            200: [
                { question: "What is the unit of force?", answer: "Newton (N)" },
                { question: "What is the formula for speed?", answer: "Speed = Distance / Time" },
                { question: "What type of energy does a moving object have?", answer: "Kinetic energy" },
                { question: "What is the unit of electric resistance?", answer: "Ohm (Ω)" },
                { question: "What is the law that states energy cannot be created or destroyed?", answer: "Law of Conservation of Energy" },
                { question: "What is the unit of power?", answer: "Watt (W)" },
                { question: "What is gravity?", answer: "A fundamental force that attracts objects with mass toward each other" },
                { question: "What is the speed of sound approximately in air?", answer: "~343 m/s" },
                { question: "What type of wave does light travel as?", answer: "Electromagnetic wave" },
                { question: "What is absolute zero?", answer: "-273.15°C (0 Kelvin) — the lowest possible temperature" }
            ],
            400: [
                { question: "What is Newton's third law of motion?", answer: "For every action, there is an equal and opposite reaction" },
                { question: "What is the formula for kinetic energy?", answer: "KE = ½mv²" },
                { question: "What is the difference between scalar and vector quantities?", answer: "Scalars have magnitude only; vectors have magnitude and direction" },
                { question: "What is refraction?", answer: "The bending of light when it passes from one medium to another" },
                { question: "What is Ohm's Law?", answer: "V = IR (Voltage = Current × Resistance)" },
                { question: "What is the unit of magnetic flux density?", answer: "Tesla (T)" },
                { question: "What is the Doppler effect?", answer: "The change in frequency of a wave as its source moves relative to the observer" },
                { question: "What is terminal velocity?", answer: "The constant speed reached when drag force equals gravity" },
                { question: "What is torque?", answer: "A rotational force — the product of force and the perpendicular distance from the pivot" },
                { question: "What is the photoelectric effect?", answer: "The emission of electrons from a surface when struck by light above a threshold frequency" }
            ],
            600: [
                { question: "What is the principle of superposition in wave physics?", answer: "When two waves overlap, the resulting displacement is the sum of both waves" },
                { question: "What is Bernoulli's principle?", answer: "As fluid speed increases, its pressure decreases" },
                { question: "What is the formula for gravitational potential energy?", answer: "GPE = mgh" },
                { question: "What is the Carnot efficiency?", answer: "The maximum efficiency any heat engine can achieve, 1 - (Tc/Th)" },
                { question: "What is entropy?", answer: "A measure of disorder or randomness in a system" },
                { question: "What are standing waves?", answer: "Waves formed by the superposition of two waves of equal frequency moving in opposite directions" },
                { question: "What is the difference between conduction, convection, and radiation?", answer: "Conduction: heat through solid contact; Convection: through fluid movement; Radiation: through electromagnetic waves" },
                { question: "What is the work function in quantum mechanics?", answer: "The minimum energy needed to free an electron from a material's surface" },
                { question: "What is the de Broglie wavelength?", answer: "The wavelength associated with a particle, λ = h/p" },
                { question: "What is nuclear fission?", answer: "Splitting a heavy atomic nucleus into smaller nuclei, releasing energy" }
            ],
            800: [
                { question: "What is the Schrödinger equation used for?", answer: "Describing how the quantum state of a system evolves over time" },
                { question: "What is the uncertainty principle?", answer: "Δx·Δp ≥ ℏ/2 — position and momentum cannot both be precisely known simultaneously" },
                { question: "What is spin in quantum mechanics?", answer: "An intrinsic angular momentum of a particle, taking values like +½ or -½ for fermions" },
                { question: "What is pair production?", answer: "Creation of a particle and its antiparticle from energy (e.g., photon → electron + positron)" },
                { question: "What is the Standard Model of particle physics?", answer: "The theory describing fundamental particles and forces (except gravity)" },
                { question: "What is the Pauli Exclusion Principle?", answer: "No two identical fermions can occupy the same quantum state simultaneously" },
                { question: "What is plasma?", answer: "The fourth state of matter — a gas of ionized particles" },
                { question: "What is superconductivity?", answer: "Zero electrical resistance exhibited by certain materials below a critical temperature" },
                { question: "What is the Lorentz transformation?", answer: "Equations relating space and time coordinates between two inertial frames in special relativity" },
                { question: "What is critical mass in nuclear physics?", answer: "The minimum mass of fissile material needed to sustain a nuclear chain reaction" }
            ],
            1000: [
                { question: "What is the CPT symmetry in particle physics?", answer: "The combination of Charge conjugation, Parity, and Time reversal is conserved in all interactions" },
                { question: "What is the Casimir effect?", answer: "An attractive force between two uncharged metal plates due to quantum vacuum fluctuations" },
                { question: "What is quantum tunneling?", answer: "The quantum phenomenon where a particle passes through a barrier it classically couldn't" },
                { question: "What is the fine-structure constant?", answer: "A dimensionless constant (~1/137) characterizing the strength of electromagnetic interactions" },
                { question: "What is the difference between bosons and fermions?", answer: "Bosons have integer spin and can share a quantum state; fermions have half-integer spin and cannot" },
                { question: "What is the Bose-Einstein condensate?", answer: "A state of matter where bosons cool to near absolute zero and collapse into the same ground state" },
                { question: "What is string theory?", answer: "A theoretical framework proposing that fundamental particles are one-dimensional vibrating strings" },
                { question: "What is the holographic principle?", answer: "The idea that a volume of space can be described by information on its boundary surface" },
                { question: "What is the Haag-Kastler axiom system?", answer: "A mathematical framework for quantum field theory based on local observable algebras" },
                { question: "What does the weak force mediate?", answer: "Radioactive decay and nuclear transmutation via W and Z bosons" }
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
