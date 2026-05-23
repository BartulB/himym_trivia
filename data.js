const QUESTIONS = [
  {
    "question": "In 'The Pineapple Incident', what is the name of the woman Ted wakes up with after his drunken night?",
    "answer": "Trudy",
    "season": 1,
    "episode": 10,
    "source": null
  },
  {
    "question": "Which potent shot do the gang order in 'The Pineapple Incident' that contributes to Ted's blackout?",
    "answer": "Red Dragon",
    "season": 1,
    "episode": 10,
    "source": null
  },
  {
    "question": "What is the title of Barney’s high‑energy mix CD that he plays on New Year’s Eve in 'The Limo'?",
    "answer": "The Get Psyched Mix",
    "season": 1,
    "episode": 11,
    "source": null
  },
  {
    "question": "How many parties does Ted throw in 'Purple Giraffe' to try to see Robin again?",
    "answer": "Three",
    "season": 1,
    "episode": 2,
    "source": null
  },
  {
    "question": "In 'Sweet Taste of Liberty', Ted and Barney pick up women at the airport and spontaneously fly to which city?",
    "answer": "Philadelphia",
    "season": 1,
    "episode": 4,
    "source": null
  },
  {
    "question": "What is the name of the bakery where Victoria works and where Ted tracks her down after meeting at a wedding?",
    "answer": "Buttercup Bakery",
    "season": 1,
    "episode": 13,
    "source": null
  },
  {
    "question": "According to Marshall’s calculation in 'The Naked Man', what percentage success rate does the move have?",
    "answer": "66 percent",
    "season": 4,
    "episode": 9,
    "source": null
  },
  {
    "question": "In 'How I Met Everyone Else', what nickname does the gang give Ted’s date whose name he cannot remember?",
    "answer": "Blah-Blah",
    "season": 3,
    "episode": 5,
    "source": null
  },
  {
    "question": "During 'Spoiler Alert', what annoying habit of Marshall’s do his friends point out once the 'bad news' is revealed?",
    "answer": "He sings about everything he does",
    "season": 3,
    "episode": 8,
    "source": null
  },
  {
    "question": "What dating guideline introduced in Season 3 warns the group not to date someone they see all the time?",
    "answer": "The Platinum Rule",
    "season": 3,
    "episode": 11,
    "source": null
  },
  {
    "question": "Who is the receptionist at Stella’s clinic who becomes obsessed with Ted and later plots against Barney in 'The Bracket'?",
    "answer": "Abby",
    "season": 3,
    "episode": 14,
    "source": null
  },
  {
    "question": "What fictional Canadian sex act does Robin describe in the episode titled after it?",
    "answer": "Old King Clancy",
    "season": 4,
    "episode": 19,
    "source": null
  },
  {
    "question": "What test does Lily apply in 'The Front Porch' to see if Ted’s girlfriends will fit into their future?",
    "answer": "The Front Porch Test",
    "season": 4,
    "episode": 17,
    "source": null
  },
  {
    "question": "Which portmanteau word does Robin coin in her video résumé, blending 'possible' and 'impossible'?",
    "answer": "Possimpible",
    "season": 4,
    "episode": 14,
    "source": null
  },
  {
    "question": "In which fictional New York neighborhood do Marshall and Lily buy an apartment, later realizing it is downwind of a sewage plant?",
    "answer": "Dowisetrepla",
    "season": 3,
    "episode": 7,
    "source": null
  },
  {
    "question": "What Minnesota‑themed bar does Marshall take Robin to when she feels homesick in 'Little Minnesota'?",
    "answer": "Walleye Saloon",
    "season": 4,
    "episode": 11,
    "source": null
  },
  {
    "question": "At the Walleye Saloon, which arcade game does Robin beat Marshall’s high score on?",
    "answer": "Fisherman's Quest",
    "season": 4,
    "episode": 11,
    "source": null
  },
  {
    "question": "When blending in at the Walleye Saloon, from which town does Robin claim to be?",
    "answer": "Bemidji",
    "season": 4,
    "episode": 11,
    "source": null
  },
  {
    "question": "What keytar‑playing children’s show character from Robin’s past returns in the episode 'Glitter'?",
    "answer": "Keytar",
    "season": 6,
    "episode": 9,
    "source": null
  },
  {
    "question": "In 'Blitzgiving', what is the name of Ted’s turkey inside a turkey creation for Thanksgiving dinner?",
    "answer": "Turturkeykey",
    "season": 6,
    "episode": 10,
    "source": null
  },
  {
    "question": "Which actor guest‑stars as Steve 'The Blitz' Henry in 'Blitzgiving'?",
    "answer": "Jorge Garcia",
    "season": 6,
    "episode": 10,
    "source": null
  },
  {
    "question": "What hidden feature of the episode 'Bad News' counts down in the background from 50 to 1 before the tragedy strikes?",
    "answer": "Countdown",
    "season": 6,
    "episode": 13,
    "source": null
  },
  {
    "question": "Which type of sandwich does Lily blow up as payback for Marshall quitting his job in 'The Exploding Meatball Sub'?",
    "answer": "Meatball sub",
    "season": 6,
    "episode": 20,
    "source": null
  },
  {
    "question": "What scuba‑themed play in Barney’s playbook requires him to wear diving gear around MacLaren’s?",
    "answer": "Scuba Diver",
    "season": 5,
    "episode": 8,
    "source": null
  },
  {
    "question": "In 'The Playbook', which play has Barney disguise himself as an elderly nanny to seduce a target?",
    "answer": "Mrs. Stinsfire",
    "season": 5,
    "episode": 8,
    "source": null
  },
  {
    "question": "Who is the elusive girl next door that is always in a relationship when Ted reconnects with her in 'The Window'?",
    "answer": "Maggie Wilks",
    "season": 5,
    "episode": 10,
    "source": null
  },
  {
    "question": "What Spanish slogan appears on the bus ad featuring Marshall’s mustached doppelgänger in 'Double Date'?",
    "answer": "Señor Justicia",
    "season": 5,
    "episode": 2,
    "source": null
  },
  {
    "question": "When the gang see Robin’s doppelgänger in 'Double Date', what item is she casually carrying?",
    "answer": "Baseball glove",
    "season": 5,
    "episode": 2,
    "source": null
  },
  {
    "question": "In which over‑the‑top event do the gang discover Ted’s Mexican‑wrestler doppelgänger?",
    "answer": "Robots Versus Wrestlers",
    "season": 5,
    "episode": 22,
    "source": null
  },
  {
    "question": "What is the name of the Estonian street performer that Lily and Marshall initially mistake for Barney’s look‑alike in 'Bad News'?",
    "answer": "Kristoff Doppelgänger",
    "season": 6,
    "episode": 13,
    "source": null
  },
  {
    "question": "Besides a cab driver and a street performer, what kind of vendor do Lily and Marshall briefly think is Barney’s doppelgänger in 'Bad News'?",
    "answer": "Pretzel vendor",
    "season": 6,
    "episode": 13,
    "source": null
  },
  {
    "question": "What type of old‑fashioned sleepwear does Marshall convince Barney to wear instead of his suitjamas in 'The Front Porch'?",
    "answer": "Nightshirt",
    "season": 4,
    "episode": 17,
    "source": null
  },
  {
    "question": "Before Marshall persuades him otherwise, what hybrid nightwear does Barney proudly wear in 'The Front Porch'?",
    "answer": "Suitjamas",
    "season": 4,
    "episode": 17,
    "source": null
  },
  {
    "question": "What is the title of Robin’s 4 a.m. talk show that the gang watches in 'The Front Porch'?",
    "answer": "Come On, Get Up New York!",
    "season": 4,
    "episode": 17,
    "source": null
  },
  {
    "question": "After breaking up with Karen, what term does Ted use when asking Robin to be his fallback partner in 'The Front Porch'?",
    "answer": "Backup wife",
    "season": 4,
    "episode": 17,
    "source": null
  },
  {
    "question": "During 'Subway Wars', which celebrity are the gang racing across New York City to catch a glimpse of?",
    "answer": "Woody Allen",
    "season": 6,
    "episode": 4,
    "source": null
  },
  {
    "question": "In the flashback where Ted meets Barney at MacLaren’s, what distinctive facial hair is Ted sporting?",
    "answer": "Handlebar moustache",
    "season": 3,
    "episode": 5,
    "source": null
  },
  {
    "question": "What is the title of the fictional romantic comedy that portrays Ted as the villain, written by Stella’s ex‑fiancé?",
    "answer": "The Wedding Bride",
    "season": 5,
    "episode": 23,
    "source": null
  },
  {
    "question": "In 'Dowisetrepla', what does the neighborhood name actually stand for, revealing its proximity to a sewage plant?",
    "answer": "Downwind of the sewage treatment plant",
    "season": 3,
    "episode": 7,
    "source": null
  },
  {
    "question": "What embarrassing college nickname of Marshall’s resurfaces in 'The Naked Truth' when a video of him streaking goes viral?",
    "answer": "Beercules",
    "season": 7,
    "episode": 2,
    "source": null
  },
  {
    "question": "When Marshall recounts his slam‑dunk champion days, what self‑given basketball nickname does he use?",
    "answer": "Vanilla Thunder",
    "season": 4,
    "episode": 14,
    "source": null
  },
  {
    "question": "What was Tracy’s university major, revealed when Ted tells her story?",
    "answer": "Economics",
    "season": 9,
    "episode": 16,
    "source": null
  },
  {
    "question": "To which city does Lily move for an art fellowship at the end of Season 1, causing her and Marshall to break up?",
    "answer": "San Francisco",
    "season": 1,
    "episode": 22,
    "source": null
  },
  {
    "question": "What is the first name of Marshall’s generous, over‑feeding mother from St. Cloud?",
    "answer": "Judy",
    "season": 1,
    "episode": 9,
    "source": null
  },
  {
    "question": "What is the name of Marshall’s lumberjack older brother who occasionally visits the gang?",
    "answer": "Marcus",
    "season": 2,
    "episode": 15,
    "source": null
  },
  {
    "question": "What is the first name of Robin’s teenage sister who visits New York in 'First Time in New York'?",
    "answer": "Katie",
    "season": 2,
    "episode": 12,
    "source": null
  },
  {
    "question": "What is the name of Lily’s estranged father who later reappears and becomes close with the gang?",
    "answer": "Mickey",
    "season": 2,
    "episode": 5,
    "source": null
  },
  {
    "question": "Which veteran soap‑opera actor portrays Robin’s stern father, Robin Scherbatsky Sr.?",
    "answer": "Eric Braeden",
    "season": null,
    "episode": null,
    "source": null
  },
  {
    "question": "What is the name of Barney’s hapless coworker who briefly becomes his new wingman in 'Rebound Bro'?",
    "answer": "Randy",
    "season": 4,
    "episode": 18,
    "source": null
  },
  {
    "question": "Which supermodel cameo helps Barney regain his confidence during Victoria’s Secret Fashion Show in 'The Yips'?",
    "answer": "Heidi Klum",
    "season": 3,
    "episode": 10,
    "source": null
  },
  {
    "question": "What is the name of Ted’s doomed architecture firm, showcased when he designs a building in 'Mosbius Designs'?",
    "answer": "Mosbius Designs",
    "season": 4,
    "episode": 20,
    "source": null
  },
  {
    "question": "Which song is stuck on repeat in Marshall’s Fiero, playing during every college road trip?",
    "answer": "I'm Gonna Be (500 Miles)",
    "season": 2,
    "episode": 17,
    "source": null
  },
  {
    "question": "What is the name of Barney’s British girlfriend first introduced on Valentine’s Day who he later falls for?",
    "answer": "Nora",
    "season": 6,
    "episode": 16,
    "source": null
  },
  {
    "question": "Which strip‑club dancer becomes engaged to Barney before they break up over a prenup disagreement?",
    "answer": "Quinn",
    "season": 7,
    "episode": 18,
    "source": null
  },
  {
    "question": "What is the name of the GNB employee whose going‑away party in Season 9 prompts Ted to recall how everyone’s stories ended?",
    "answer": "Gary Blauman",
    "season": 9,
    "episode": 21,
    "source": null
  },
  {
    "question": "In 'The Mermaid Theory', what metaphor suggests women that annoy you eventually become attractive, like mermaids turning into manatees?",
    "answer": "The Mermaid Theory",
    "season": 6,
    "episode": 11,
    "source": null
  },
  {
    "question": "What heavy‑metal song by The Foreskins underscores the brawl in 'The Fight'?",
    "answer": "Murder Train",
    "season": 4,
    "episode": 10,
    "source": null
  },
  {
    "question": "What concoction does Barney claim will instantly cure a hangover, though its ingredients remain secret?",
    "answer": "Stinson's Hangover Fixer Elixir",
    "season": null,
    "episode": null,
    "source": null
  },
  {
    "question": "Which poem‑worthy nickname do Marshall and Lily earn in 'The Sexless Innkeeper' when friends refuse to double‑date with them?",
    "answer": "The Sexless Innkeeper",
    "season": 5,
    "episode": 4,
    "source": null
  },
  {
    "question": "Who is Ted’s childhood friend and Cleveland sportscaster whose wedding Ted is best man at?",
    "answer": "Punchy",
    "season": 6,
    "episode": 4,
    "source": null
  },
  {
    "question": "What tradition do Ted and Marshall observe every three years to watch the Star Wars trilogy and envision their futures?",
    "answer": "Trilogy Time",
    "season": 7,
    "episode": 20,
    "source": null
  },
  {
    "question": "What detective club do Ted and his sister form as kids, referenced when Ted tries to solve a mystery in 'Dowisetrepla'?",
    "answer": "Mosby Boys",
    "season": 3,
    "episode": 7,
    "source": null
  },
  {
    "question": "Which sobering play that the Mother cries at shares its name with an episode in Season 9?",
    "answer": "Vesuvius",
    "season": 9,
    "episode": 19,
    "source": null
  },
  {
    "question": "At what scenic structure does Ted propose to Tracy in the episode titled after it?",
    "answer": "The Lighthouse",
    "season": 9,
    "episode": 8,
    "source": null
  },
  {
    "question": "Who is the manipulative bass player that tries to break up the wedding band in 'Bass Player Wanted'?",
    "answer": "Darren",
    "season": 9,
    "episode": 13,
    "source": null
  },
  {
    "question": "What hybrid creature do Marshall and Lily discover in their apartment in 'Matchmaker'?",
    "answer": "Cockamouse",
    "season": 1,
    "episode": 7,
    "source": null
  },
  {
    "question": "What song does Marshall compose and perform for Barney during 'Slapsgiving'?",
    "answer": "You Just Got Slapped",
    "season": 3,
    "episode": 9,
    "source": null
  },
  {
    "question": "According to the matchmaking service in 'Matchmaker', what compatibility score does Ted get with the doctor he tries to date?",
    "answer": "9.6",
    "season": 1,
    "episode": 7,
    "source": null
  },
  {
    "question": "Which country does Victoria move to for a pastry‑chef scholarship at the end of 'Cupcake'?",
    "answer": "Germany",
    "season": 1,
    "episode": 16,
    "source": null
  },
  {
    "question": "In '46 Minutes', how long does it take for the group to descend into chaos after Marshall and Lily leave the bar?",
    "answer": "46 Minutes",
    "season": 7,
    "episode": 14,
    "source": null
  },
  {
    "question": "In 'The Fight', what is the name of the MacLaren’s bartender who instigates a brawl and later gets fired?",
    "answer": "Doug",
    "season": 4,
    "episode": 10,
    "source": null
  },
  {
    "question": "During Marshall and Lily’s first wedding venue search in 'Shelter Island', what two items does the venue forbid?",
    "answer": "Alcohol and meat",
    "season": 4,
    "episode": 5,
    "source": null
  },
  {
    "question": "Which New Year’s song does the Arizona Tech marching band play when Marshall greets Lily at the airport in 'Three Days of Snow'?",
    "answer": "Auld Lang Syne",
    "season": 4,
    "episode": 13,
    "source": null
  },
  {
    "question": "Where do Marshall and Lily elope in 'Atlantic City', marrying before their formal ceremony?",
    "answer": "Atlantic City",
    "season": 2,
    "episode": 8,
    "source": null
  },
  {
    "question": "What ritual does Ted perform on the roof in 'Come On' to try to stop Robin from leaving on a camping trip?",
    "answer": "Rain dance",
    "season": 1,
    "episode": 22,
    "source": null
  },
  {
    "question": "On Barney’s 'Murtaugh List' of things he’s too old to do, what is the final item that he attempts?",
    "answer": "Beer bong",
    "season": 4,
    "episode": 19,
    "source": null
  },
  {
    "question": "Which actor plays Lily’s eccentric father, Mickey Aldrin?",
    "answer": "Chris Elliott",
    "season": 2,
    "episode": 5,
    "source": null
  },
  {
    "question": "What is the name of Barney’s younger half‑brother, introduced when he meets his dad?",
    "answer": "JJ",
    "season": 6,
    "episode": 19,
    "source": null
  },
  {
    "question": "What nickname does the gang give the extremely naive woman played by Katy Perry in 'Oh Honey'?",
    "answer": "Honey",
    "season": 6,
    "episode": 15,
    "source": null
  },
  {
    "question": "What stolen object do the gang return to the Captain in the episode appropriately titled after it?",
    "answer": "Ashtray",
    "season": 8,
    "episode": 17,
    "source": null
  },
  {
    "question": "In 'Something Old', which piece of jewelry does Robin bury in Central Park as her 'something old'?",
    "answer": "Locket",
    "season": 8,
    "episode": 22,
    "source": null
  },
  {
    "question": "What catchphrase does Becky chant in her boat‑show commercial that drives Robin crazy?",
    "answer": "Boats, Boats, Boats!",
    "season": 6,
    "episode": 5,
    "source": null
  },
  {
    "question": "What is the name of the club where Barney tries to prove to his dad that he is still wild in 'Hopeless'?",
    "answer": "Hopeless",
    "season": 6,
    "episode": 21,
    "source": null
  },
  {
    "question": "What is the first name of Ted’s mother, who later marries Clint?",
    "answer": "Virginia",
    "season": 2,
    "episode": 3,
    "source": null
  },
  {
    "question": "What is the first name of the bride Ted meets at a wedding who argues with him about seat assignments?",
    "answer": "Claudia",
    "season": 1,
    "episode": 13,
    "source": null
  },
  {
    "question": "What is the first name of the groom at the wedding where Ted and Victoria meet?",
    "answer": "Stuart",
    "season": 1,
    "episode": 13,
    "source": null
  },
  {
    "question": "Which singer plays Robin’s Argentinian rebound boyfriend Gael in 'Wait for It'?",
    "answer": "Enrique Iglesias",
    "season": 3,
    "episode": 1,
    "source": null
  },
  {
    "question": "Which actor portrays Barney’s estranged father, Jerry Whitaker, when he is finally introduced?",
    "answer": "John Lithgow",
    "season": 6,
    "episode": 19,
    "source": null
  },
  {
    "question": "Which game‑show host does Barney mistakenly believe is his biological father, prompting him to appear on The Price Is Right?",
    "answer": "Bob Barker",
    "season": 2,
    "episode": 20,
    "source": null
  },
  {
    "question": "Which actor does Barney consider the true villain of The Karate Kid and invite to his bachelor party, only to have his friends hire the other actor?",
    "answer": "Ralph Macchio",
    "season": 8,
    "episode": 22,
    "source": null
  },
  {
    "question": "Who disguises himself as a clown at Barney’s bachelor party and later attends the wedding as one of the groomsmen?",
    "answer": "William Zabka",
    "season": 8,
    "episode": 22,
    "source": null
  },
  {
    "question": "What is the name of the environmental activist and mother whom Marshall befriends on his road trip to Farhampton?",
    "answer": "Daphne",
    "season": 9,
    "episode": 2,
    "source": null
  },
  {
    "question": "Which bartender at the Farhampton Inn keeps bringing Lily cocktails whenever she says 'Thank you'?",
    "answer": "Linus",
    "season": 9,
    "episode": 1,
    "source": null
  },
  {
    "question": "What sworn oath do Barney and his friends take in 'The Broath' as part of an absurd ceremony?",
    "answer": "Broath",
    "season": 7,
    "episode": 19,
    "source": null
  },
  {
    "question": "What number does Barney habitually use whenever he makes up statistics in his stories?",
    "answer": "83",
    "season": null,
    "episode": null,
    "source": null
  },
  {
    "question": "By the end of the series, how many total slaps does Marshall deliver to Barney under the Slap Bet?",
    "answer": "Eight",
    "season": 9,
    "episode": 14,
    "source": null
  },
  {
    "question": "What is the name of Robin’s Argentinian boyfriend who plays the guitar and travels with her after she moves out of Ted’s apartment?",
    "answer": "Gael",
    "season": 3,
    "episode": 1,
    "source": null
  },
  {
    "question": "When a young boy unexpectedly gropes Lily while she is babysitting, which side does he grab?",
    "answer": "Left",
    "season": 2,
    "episode": 15,
    "source": null
  },
  {
    "question": "During Ted’s two‑minute date with Stella, what unconventional object does he use in place of an engagement ring?",
    "answer": "Orange giraffe",
    "season": 3,
    "episode": 13,
    "source": null
  },
  {
    "question": "In 'Daisy', what floral item leads the gang to discover where Lily hid her pregnancy test?",
    "answer": "Daisy",
    "season": 9,
    "episode": 20,
    "source": null
  },
  {
    "question": "What’s Ted’s middle name?",
    "answer": "Evelyn",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "What’s Barney’s catchphrase?",
    "answer": "Legendary",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "What instrument does Ted steal for Robin?",
    "answer": "Blue French horn",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "What is Lily’s profession?",
    "answer": "Kindergarten teacher and artist",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "Where do Marshall and Lily get married?",
    "answer": "In a park",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "Who is Barney’s real father?",
    "answer": "Jerome Whittaker",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "What’s the name of the bar the gang frequents?",
    "answer": "MacLaren’s Pub",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "What was Robin’s teenage pop star name?",
    "answer": "Robin Sparkles",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "What’s the name of Ted’s daughter?",
    "answer": "Penny",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "What song does Robin Sparkles sing?",
    "answer": "Let’s Go to the Mall",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "What’s Barney’s job?",
    "answer": "He works at GNB ('Please…')",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "What’s Marshall’s nickname for his childhood ghost?",
    "answer": "The Blitz",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "What’s the name of the club Barney accidentally buys?",
    "answer": "Puzzles",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "Which character has a fear of commitment?",
    "answer": "Barney",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "What does Ted want to become?",
    "answer": "An architect",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "What’s Lily’s doppelganger’s job?",
    "answer": "Stripper",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "Where do Ted and Marshall first meet?",
    "answer": "Wesleyan University",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "What does Barney always carry with him?",
    "answer": "A suit",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "What’s Robin’s favorite drink?",
    "answer": "Scotch",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "What’s Ted’s favorite movie?",
    "answer": "Star Wars",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "Who slaps Barney in the infamous Slap Bet?",
    "answer": "Marshall",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "What was Marshall’s nickname in college?",
    "answer": "Big Fudge",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "What’s the name of Ted’s future wife?",
    "answer": "Tracy McConnell",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "Which couple has a baby named Marvin?",
    "answer": "Marshall and Lily",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "Who ends up with the yellow umbrella?",
    "answer": "Tracy (The Mother)",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "Which city does Robin hail from?",
    "answer": "Vancouver, Canada",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "What’s the name of Barney’s brother?",
    "answer": "James",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "What career does Robin pursue?",
    "answer": "Journalist/News anchor",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "Which college did Ted and Marshall attend?",
    "answer": "Wesleyan University",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "How many times does Ted get left at the altar?",
    "answer": "Once",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "Who says, 'Challenge accepted'?",
    "answer": "Barney",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "What is Ted’s dream project?",
    "answer": "Designing a skyscraper",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "Who is Robin’s main rival in her career?",
    "answer": "Patrice",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "What does Barney say is the key to his success with women?",
    "answer": "The Playbook",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "Who introduces Ted to Tracy?",
    "answer": "Cindy",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "What holiday does Barney create?",
    "answer": "Not a Father’s Day",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "What is Ted’s occupation in Season 1?",
    "answer": "Architect",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "What food does Marshall love?",
    "answer": "Pancakes",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "Which superhero does Barney often reference?",
    "answer": "The Flash",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "What was Robin’s big secret that Barney discovers in Season 2?",
    "answer": "Her past as a teenage pop star",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "What kind of animal does Marshall accidentally hit with his car?",
    "answer": "A deer",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "Which friend is obsessed with ghost stories?",
    "answer": "Marshall",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "What event does Ted design for the New York GNB building?",
    "answer": "The dedication",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "What was Barney’s mission with ‘Operation Get Lily Laid’?",
    "answer": "To set Lily up with a man after her breakup with Marshall",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "What’s the name of Marshall’s law school rival?",
    "answer": "Brad",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "Who is the Slutty Pumpkin?",
    "answer": "Naomi",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "What was Robin’s favorite Canadian TV show?",
    "answer": "Space Teens",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "What did Ted once dye his hair?",
    "answer": "Blonde",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "What city does Ted move to in Season 8?",
    "answer": "Chicago",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "What’s Barney’s favorite magic trick?",
    "answer": "The “Haaaaave you met Ted?” trick",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "Who helps Ted prepare for his wedding?",
    "answer": "The gang (Marshall, Lily, Robin, and Barney)",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "What’s the theme song for How I Met Your Mother?",
    "answer": "Hey Beautiful",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "Which character is Canadian?",
    "answer": "Robin",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "Who does Ted almost marry in Season 4?",
    "answer": "Stella",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "What city did Tracy live in before meeting Ted?",
    "answer": "New York City",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "What is Barney’s full name?",
    "answer": "Barnabus Stinson",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "Who plays the role of Ted Mosby?",
    "answer": "Josh Radnor",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "What fruit does Ted wake up next to after a crazy night out?",
    "answer": "A pineapple",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "What song do Barney and Robin dance to at their wedding?",
    "answer": "Sandcastles in the Sand",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "What’s the name of the bar Marshall opens?",
    "answer": "MacLaren’s Pub / Puzzles",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "Who is Ted’s main romantic interest in Season 1?",
    "answer": "Robin",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "Which character doesn’t want kids?",
    "answer": "Robin",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "What’s Ted’s profession?",
    "answer": "Architect",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "What’s Barney’s number one rule?",
    "answer": "Suit up",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "Who gets ‘showered’ by Ted in a Halloween costume mix-up?",
    "answer": "Lily",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "Who does Marshall propose to?",
    "answer": "Lily",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "What game does Barney always win at?",
    "answer": "Laser tag",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "Who does Ted marry at the end of the series?",
    "answer": "Tracy McConnell",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "Who performs the slap bet officiating?",
    "answer": "Marshall",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "Where did Robin move after the series finale?",
    "answer": "Los Angeles",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "What was Marshall’s childhood dream?",
    "answer": "Becoming a lawyer",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "What did Ted’s parents do when he was a child?",
    "answer": "Divorced",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "What is Lily’s favorite flower?",
    "answer": "Lilies",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "Who is Barney’s main wingman?",
    "answer": "Ted",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "Where is Ted from?",
    "answer": "Ohio",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "Who does Robin date before Ted?",
    "answer": "Derek",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "What’s the first job Barney ever had?",
    "answer": "A coffee shop employee",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "Where does Marshall propose to Lily?",
    "answer": "At the Natural History Museum",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "Who officiates Barney’s wedding?",
    "answer": "Ted",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "What animal does Robin fear?",
    "answer": "Dogs",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "What job did Barney take after his relationship with Robin?",
    "answer": "Corporate consultant",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "Which of Ted’s girlfriends does Barney also date?",
    "answer": "Robin",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "What hobby does Marshall love?",
    "answer": "Fantasy football",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "What career does Robin’s dad want her to pursue?",
    "answer": "Hockey",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "What does Barney have framed in his apartment?",
    "answer": "Suits",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "What’s the name of Marshall and Lily’s first son?",
    "answer": "Marvin",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "Where did Robin work as a journalist?",
    "answer": "World Wide News",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "What’s Ted’s favorite book?",
    "answer": "Love in the Time of Cholera",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "What is Barney’s dad’s name?",
    "answer": "Jerome Whittaker",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "What’s the name of Ted’s high school girlfriend?",
    "answer": "Karen",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "What’s the first thing Barney tells his friends about his Playbook?",
    "answer": "I’ve done every play",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "Which character becomes a judge?",
    "answer": "Marshall",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "Who has a crush on Lily?",
    "answer": "Hammond Druthers",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "What holiday does Ted hate?",
    "answer": "Halloween",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "What does Barney say every time he does something awesome?",
    "answer": "Wait for it…",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "Who was Marshall’s first kiss?",
    "answer": "A girl named Tracy",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "Which superhero did Robin once interview?",
    "answer": "Superman",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "Which of Ted’s girlfriends was obsessed with his professor?",
    "answer": "Cathy",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "Who is known for saying 'Major Problem!'?",
    "answer": "Barney",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "What’s the name of Marshall’s favorite law school professor?",
    "answer": "Professor Vinick",
    "season": null,
    "episode": null,
    "source": "https://www.iconobrain.com/how-i-met-your-mother-trivia-quiz/"
  },
  {
    "question": "In what season was the first name of Ted’s future wife revealed?",
    "answer": "Season 1",
    "season": null,
    "episode": null,
    "source": "https://psycatgames.com/magazine/party-games/how-i-met-your-mother-trivia/"
  },
  {
    "question": "How is Barney’s favorite strip club called?",
    "answer": "Lusty Leopard",
    "season": null,
    "episode": null,
    "source": "https://psycatgames.com/magazine/party-games/how-i-met-your-mother-trivia/"
  },
  {
    "question": "What song did Tracy play on her ukulele on the balcony?",
    "answer": "La Vie en Rose",
    "season": null,
    "episode": null,
    "source": "https://psycatgames.com/magazine/party-games/how-i-met-your-mother-trivia/"
  },
  {
    "question": "Where is Marshall from?",
    "answer": "Minnesota",
    "season": null,
    "episode": null,
    "source": "https://psycatgames.com/magazine/party-games/how-i-met-your-mother-trivia/"
  },
  {
    "question": "What color is the french horn that Ted stole for Robin?",
    "answer": "Blue",
    "season": null,
    "episode": null,
    "source": "https://psycatgames.com/magazine/party-games/how-i-met-your-mother-trivia/"
  },
  {
    "question": "What incident happened when Marshall proposed to Lily?",
    "answer": "She got hit in the eye with a champagne cork",
    "season": null,
    "episode": null,
    "source": "https://psycatgames.com/magazine/party-games/how-i-met-your-mother-trivia/"
  },
  {
    "question": "Where did Ted and Marshall meet?",
    "answer": "At college",
    "season": null,
    "episode": null,
    "source": "https://psycatgames.com/magazine/party-games/how-i-met-your-mother-trivia/"
  },
  {
    "question": "Where was Barney’s and Robin’s wedding?",
    "answer": "Farhampton Inn",
    "season": null,
    "episode": null,
    "source": "https://psycatgames.com/magazine/party-games/how-i-met-your-mother-trivia/"
  },
  {
    "question": "What is Ted’s name in “The Wedding Bride”?",
    "answer": "Jed Mosely",
    "season": null,
    "episode": null,
    "source": "https://psycatgames.com/magazine/party-games/how-i-met-your-mother-trivia/"
  },
  {
    "question": "What famous singers starred in the series?",
    "answer": "Britney Spears, Katy Perry, Jennifer Lopez",
    "season": null,
    "episode": null,
    "source": "https://psycatgames.com/magazine/party-games/how-i-met-your-mother-trivia/"
  },
  {
    "question": "At the end of which season did Lily and Marshall break up?",
    "answer": "Season 1",
    "season": null,
    "episode": null,
    "source": "https://psycatgames.com/magazine/party-games/how-i-met-your-mother-trivia/"
  },
  {
    "question": "What animal did beat up Ted?",
    "answer": "A goat",
    "season": null,
    "episode": null,
    "source": "https://psycatgames.com/magazine/party-games/how-i-met-your-mother-trivia/"
  },
  {
    "question": "What’s the name of Ted’s sister?",
    "answer": "Heather",
    "season": null,
    "episode": null,
    "source": "https://psycatgames.com/magazine/party-games/how-i-met-your-mother-trivia/"
  },
  {
    "question": "What’s Barney’s full name?",
    "answer": "Barnabus Stinson",
    "season": null,
    "episode": null,
    "source": "https://psycatgames.com/magazine/party-games/how-i-met-your-mother-trivia/"
  },
  {
    "question": "What are the names of Ted’s children?",
    "answer": "Luke and Penny",
    "season": null,
    "episode": null,
    "source": "https://psycatgames.com/magazine/party-games/how-i-met-your-mother-trivia/"
  },
  {
    "question": "What famous actor was the narrator of the older Ted?",
    "answer": "Bob Saget",
    "season": null,
    "episode": null,
    "source": "https://psycatgames.com/magazine/party-games/how-i-met-your-mother-trivia/"
  },
  {
    "question": "Where did Ted grow up?",
    "answer": "Ohio",
    "season": null,
    "episode": null,
    "source": "https://psycatgames.com/magazine/party-games/how-i-met-your-mother-trivia/"
  },
  {
    "question": "What is the only rule in the bar ‘Puzzles’ that Barney and Ted opened for one night?",
    "answer": "No last calls",
    "season": null,
    "episode": null,
    "source": "https://psycatgames.com/magazine/party-games/how-i-met-your-mother-trivia/"
  },
  {
    "question": "What fruit did Ted find in his apartment after a drunken night out?",
    "answer": "Pineapple",
    "season": null,
    "episode": null,
    "source": "https://psycatgames.com/magazine/party-games/how-i-met-your-mother-trivia/"
  },
  {
    "question": "Why did Robin meet her temporary boyfriend Kevin Venkataraghavan?",
    "answer": "Because he was her psychiatrist",
    "season": null,
    "episode": null,
    "source": "https://psycatgames.com/magazine/party-games/how-i-met-your-mother-trivia/"
  },
  {
    "question": "What tattoo did Ted get?",
    "answer": "A butterfly",
    "season": null,
    "episode": null,
    "source": "https://psycatgames.com/magazine/party-games/how-i-met-your-mother-trivia/"
  },
  {
    "question": "How many kids did Ted and Tracy have together?",
    "answer": "Two",
    "season": null,
    "episode": null,
    "source": "https://psycatgames.com/magazine/party-games/how-i-met-your-mother-trivia/"
  },
  {
    "question": "In what season do Lily and Marshall get married?",
    "answer": "Season 2",
    "season": null,
    "episode": null,
    "source": "https://psycatgames.com/magazine/party-games/how-i-met-your-mother-trivia/"
  },
  {
    "question": "Where did Ted and Robin meet?",
    "answer": "Maclaren’s Pub",
    "season": null,
    "episode": null,
    "source": "https://psycatgames.com/magazine/party-games/how-i-met-your-mother-trivia/"
  },
  {
    "question": "What word does Lily hate?",
    "answer": "Moist",
    "season": null,
    "episode": null,
    "source": "https://psycatgames.com/magazine/party-games/how-i-met-your-mother-trivia/"
  },
  {
    "question": "Who of the main characters never lived in the apartment?",
    "answer": "Barney",
    "season": null,
    "episode": null,
    "source": "https://psycatgames.com/magazine/party-games/how-i-met-your-mother-trivia/"
  },
  {
    "question": "Where did Ted and Barney meet?",
    "answer": "Maclaren’s",
    "season": null,
    "episode": null,
    "source": "https://psycatgames.com/magazine/party-games/how-i-met-your-mother-trivia/"
  },
  {
    "question": "What’s the name of Robin Sparkle’s first great hit?",
    "answer": "Let’s Go to the Mall",
    "season": null,
    "episode": null,
    "source": "https://psycatgames.com/magazine/party-games/how-i-met-your-mother-trivia/"
  },
  {
    "question": "How old was Barney when he lost his virginity?",
    "answer": "23",
    "season": null,
    "episode": null,
    "source": "https://psycatgames.com/magazine/party-games/how-i-met-your-mother-trivia/"
  },
  {
    "question": "At whose wedding did Ted first overhear Tracy’s ukulele performance?",
    "answer": "Barney & Robin",
    "season": null,
    "episode": null,
    "source": "https://www.triviaduel.com/how-i-met-your-mother-trivia"
  },
  {
    "question": "What is the name of the iconic bar where Ted and his friends hang out?",
    "answer": "MacLaren’s Pub",
    "season": null,
    "episode": null,
    "source": "https://www.triviaduel.com/how-i-met-your-mother-trivia"
  },
  {
    "question": "In the pilot episode, at which restaurant did Ted steal the blue French horn?",
    "answer": "Carmichaels",
    "season": null,
    "episode": null,
    "source": "https://www.triviaduel.com/how-i-met-your-mother-trivia"
  },
  {
    "question": "What is Barney Stinson’s catchphrase that he shouts to inspire his friends to dress in formal style?",
    "answer": "Suit up!",
    "season": null,
    "episode": null,
    "source": "https://www.triviaduel.com/how-i-met-your-mother-trivia"
  }
];
