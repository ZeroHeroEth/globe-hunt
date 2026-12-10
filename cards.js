// Space Album cards: real facts, read aloud. r:1 marks a rare card.
window.ALBUM={
pages:[
 {id:'planets',name:'Planets and Moons',color:'#5f3dc4',prize:{game:'fuel',kind:'rockets',id:'golden',name:'Golden Rocket for Rocket Fuel'}},
 {id:'earth',name:'Earth Wonders',color:'#2b8a3e',prize:{game:'globe',kind:'bgs',id:'rainforest',name:'Rainforest background for Globe Hunt'}},
 {id:'stars',name:'Star Pictures',color:'#1c3fb0',prize:{game:'globe',kind:'maps',id:'constellation',name:'Constellation map for Globe Hunt'}},
 {id:'craft',name:'Rockets and Spacecraft',color:'#c2410c',prize:{game:'fuel',kind:'trails',id:'comet',name:'Comet Tail trail for Rocket Fuel'}},
],
cards:[
 {id:'sun',page:'planets',name:'The Sun',r:1,fact:'The Sun is a star. It is so big that more than one million Earths could fit inside it.'},
 {id:'mercury',page:'planets',name:'Mercury',fact:'Mercury is the smallest planet and the closest one to the Sun. A year on Mercury lasts only 88 days.'},
 {id:'venus',page:'planets',name:'Venus',fact:'Venus is the hottest planet, even hotter than Mercury. Its thick clouds trap the heat like a blanket.'},
 {id:'earth',page:'planets',name:'Earth',fact:'Earth is the only planet where we know there is life. Water covers most of it, about 7 out of every 10 parts.'},
 {id:'moon',page:'planets',name:'The Moon',fact:'The Moon travels all the way around Earth in about 27 days. Twelve astronauts have walked on it.'},
 {id:'mars',page:'planets',name:'Mars',fact:'Mars looks red because its ground is covered in rusty dust. It has the tallest volcano in the solar system, called Olympus Mons.'},
 {id:'jupiter',page:'planets',name:'Jupiter',r:1,fact:'Jupiter is the biggest planet. Its Great Red Spot is a giant storm that is bigger than the whole Earth.'},
 {id:'saturn',page:'planets',name:'Saturn',r:1,fact:'Saturn has beautiful rings. They are made of billions of pieces of ice and rock.'},
 {id:'uranus',page:'planets',name:'Uranus',fact:'Uranus spins on its side, so it looks like a ball rolling around the Sun.'},
 {id:'neptune',page:'planets',name:'Neptune',fact:'Neptune is the farthest planet from the Sun. It has the fastest winds in the solar system, faster than a jet plane.'},
 {id:'pluto',page:'planets',name:'Pluto',fact:'Pluto is a dwarf planet. It has a big patch of ice shaped like a heart.'},
 {id:'comet',page:'planets',name:'Comets',fact:'A comet is a ball of ice and dust. When it comes close to the Sun, it grows a long, glowing tail.'},

 {id:'everest',page:'earth',name:'Mount Everest',r:1,fact:'Mount Everest is the tallest mountain above the sea. It is in Asia, on the border of Nepal and China.'},
 {id:'amazon',page:'earth',name:'Amazon Rainforest',fact:'The Amazon is the biggest rainforest on Earth. It is in South America, and more kinds of plants and animals live there than almost anywhere else.'},
 {id:'reef',page:'earth',name:'Great Barrier Reef',r:1,fact:'The Great Barrier Reef in Australia is the biggest coral reef in the world. It is so big that astronauts can see it from space.'},
 {id:'sahara',page:'earth',name:'Sahara Desert',fact:'The Sahara in Africa is the biggest hot desert on Earth. It is almost as big as the whole United States.'},
 {id:'aurora',page:'earth',name:'Northern Lights',fact:'The Northern Lights are glowing colours in the night sky near the North Pole. They happen when tiny bits from the Sun crash into the air around Earth.'},
 {id:'volcano',page:'earth',name:'Volcanoes',fact:'A volcano is a mountain where melted rock from deep inside Earth comes out. When it comes out, the melted rock is called lava.'},
 {id:'pacific',page:'earth',name:'Pacific Ocean',fact:'The Pacific is the biggest and deepest ocean. It is bigger than all the land on Earth put together.'},
 {id:'canyon',page:'earth',name:'Grand Canyon',fact:'The Grand Canyon is in the United States. The Colorado River carved it out of rock over millions of years.'},
 {id:'angelfalls',page:'earth',name:'Angel Falls',fact:'Angel Falls in Venezuela is the tallest waterfall in the world. The water falls almost one kilometre.'},
 {id:'antarctica',page:'earth',name:'Antarctica',r:1,fact:'Antarctica is the coldest place on Earth. It is covered by a thick sheet of ice, and penguins live on its coasts.'},
 {id:'nile',page:'earth',name:'Nile River',fact:'The Nile in Africa is one of the longest rivers in the world. People in ancient Egypt built their cities and pyramids near it.'},

 {id:'bigdipper',page:'stars',name:'The Big Dipper',fact:'The Big Dipper is seven bright stars shaped like a big spoon. The two stars at the end of the spoon point to the North Star.'},
 {id:'littledipper',page:'stars',name:'The Little Dipper',r:1,fact:'The North Star is at the end of the Little Dipper\'s handle. It stays in almost the same spot all night, so travellers used it to find north.'},
 {id:'orion',page:'stars',name:'Orion the Hunter',fact:'Orion is a hunter made of stars. Look for three bright stars in a row. They are his belt.'},
 {id:'cassiopeia',page:'stars',name:'Cassiopeia',fact:'Cassiopeia is five bright stars that make the shape of a letter W, or an M when it turns around.'},
 {id:'southerncross',page:'stars',name:'Southern Cross',fact:'The Southern Cross is a small cross of stars seen from the southern half of the world. It is on the flags of Australia and New Zealand.'},
 {id:'leo',page:'stars',name:'Leo the Lion',fact:'Leo is a lion made of stars. The stars of his head and mane look like a backwards question mark.'},

 {id:'saturnv',page:'craft',name:'Saturn V Rocket',r:1,fact:'The Saturn V rocket carried astronauts to the Moon. It was taller than a 30-storey building.'},
 {id:'apollo11',page:'craft',name:'Apollo 11',r:1,fact:'In 1969, Apollo 11 landed on the Moon. Neil Armstrong was the first person to walk on it.'},
 {id:'shuttle',page:'craft',name:'Space Shuttle',fact:'The Space Shuttle blasted off like a rocket and landed like an airplane. It flew 135 missions.'},
 {id:'iss',page:'craft',name:'Space Station',fact:'Astronauts live on the International Space Station. It goes all the way around Earth about every 90 minutes.'},
 {id:'hubble',page:'craft',name:'Hubble Telescope',fact:'The Hubble Space Telescope has been taking pictures of space since 1990. It has photographed thousands of galaxies.'},
 {id:'webb',page:'craft',name:'James Webb Telescope',r:1,fact:'The James Webb Space Telescope has a giant mirror covered in gold. It looks at stars and galaxies very, very far away.'},
 {id:'voyager',page:'craft',name:'Voyager 1',fact:'Voyager 1 launched in 1977. It is the spacecraft that has travelled the farthest from Earth.'},
 {id:'perseverance',page:'craft',name:'Perseverance Rover',fact:'The Perseverance rover explores Mars. It carried a small helicopter called Ingenuity that flew on Mars.'},
 {id:'sputnik',page:'craft',name:'Sputnik 1',fact:'Sputnik 1 was the very first satellite sent into space, in 1957. It was about the size of a beach ball.'},
 {id:'parker',page:'craft',name:'Parker Solar Probe',fact:'The Parker Solar Probe is the fastest spacecraft ever built. It flies closer to the Sun than anything else people have made.'},
]};
// Cards that use a real photo (photos/<id>.jpg). Cards not listed keep their drawing.
window.ALBUM.photos=["amazon", "angelfalls", "antarctica", "apollo11", "aurora", "canyon", "comet", "earth", "everest", "hubble", "iss", "jupiter", "mars", "mercury", "moon", "neptune", "nile", "pacific", "parker", "perseverance", "pluto", "saturn", "saturnv", "shuttle", "sputnik", "sun", "uranus", "venus", "volcano", "voyager", "webb"];
// Photo credit lines, printed under the fact: {id:'NASA/JPL-Caltech'}
window.ALBUM.credits={};
