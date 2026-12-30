// The Woodcock Awards 2023, ported from Notion.
// Text supports *italic*, **bold** and [links](https://...).
// Images and clips are file names inside site/media/2023/.

export default {
  year: 2023,
  films: 'Honoring the films of 2022',
  summary: 'Nine awards, two moments, one tie.',
  cover: 'northman-poster.jpg',

  program: [
    {
      id: 'non-verbal',
      title: 'Best Non-Verbal Acting Scene',
      intro: [
        'The first award of the night is devoted to those scenes Chaplin and Keaton drew up. Convey meaning in a way only the movies really can. *All Quiet* gave us what felt like the longest scene of year as we were forced to watch a French soldier suffer and slowly die while staring directly at us, EEAAO helped us with our existential dread and EO described his intensions with a just a second look (seeing as how he is a donkey). This year’s nominees for the Woodcock are:',
      ],
      nominees: [
        { film: 'All Quiet on the Western Front', note: 'Realizing French people are also real people', image: 'all-quiet.jpg' },
        { film: 'EEAAO', note: 'The rocks and nihilism', image: 'everything.jpg' },
        { film: 'EO', note: 'EO makes a break for it', image: 'eo.jpg' },
        { film: 'The Fabelmans', note: 'Reviewing the footage', image: 'fabelmans.jpg' },
        { film: 'Triangle of Sadness', note: 'H&M / Balenciaga', image: 'triangle.jpg' },
      ],
      winners: ['Everything Everywhere All at Once'],
      announcement: [
        'In spite of campaigning my heart out for EO, *Everything Everywhere All at Once* is going home with their first Woodcock. The Daniels sophomore feature film set an unreasonably high bar for everyone going forward. Flying through a number of multiverses, getting whiplash from the duos creativity in hand-crafting each, we ultimately get dealt the final emotional blow with two rocks and some text on the screen. I remain baffled how they did it.',
      ],
      media: [{ image: 'everything-rocks.jpg', alt: 'Two rocks on a cliff edge in Everything Everywhere All at Once' }],
      notes: [
        '*(It’s also worth noting that [in an interview](https://twitter.com/Variety/status/1601660520779620352?s=20) Colin Farrell inadvertently revealed that he thought the scene was CGI and could not wrap his head around the fact that it was just a shot of two real rocks)*',
      ],
    },
    {
      id: 'needle-drop',
      title: 'Best Needle Drop',
      intro: [
        'A *needle drop* is the use of an existing piece of music in place of score in a film. Quentin Tarantino is the self-proclaimed master of this art but, as is often the case, we’re all chasing Martin Scorsese. This year featured some masterclasses, more-so than a year in recent memory. From the Mitski cover during Yang’s tender memories of a woman he may have loved in *After Yang,* to the violent shitting set to Refused’s heavy-metal banger New Noise in *Triangle of Sadness* — we hit the necessary highs and lows.',
        'The nominees for the Woodcock are:',
      ],
      nominees: [
        { film: 'After Yang', note: 'Glide (Mitski)', image: 'after-yang.jpg' },
        { film: 'Aftersun', note: 'Under Pressure (Queen x Bowie)', image: 'aftersun.jpg' },
        { film: 'Barbarian', note: 'Riki Tiki Tavi (Donovan)', image: 'barbarian.jpg' },
        { film: 'RRR', note: 'Naatu Naatu', image: 'rrr.jpg' },
        { film: 'Triangle of Sadness', note: 'New Noise (Refused)', image: 'triangle.jpg' },
      ],
      winners: ['Aftersun'],
      announcement: [
        'In a *highly* contested race, with Justin Long’s character introduction achieving a runner-up position — the winner is *Aftersun*.',
      ],
      media: [{ clip: 'aftersun-under-pressure', title: 'Aftersun, “Under Pressure”' }],
      notes: ['This scene messed me up and has permanently ruined the song. Thanks Charlotte Wells.'],
    },
    {
      id: 'action',
      title: 'Best Action Scene',
      intro: [
        'This one needs no explanation. We’re looking for the adrenaline pulsing, heightened heart rate, over-dosing on testosterone kind of action scenes. I watch Batman emerging on the subway and breaking that guys arm at least once a day. The predator nuking French kids in the most brutal way imaginable brings me euphoria. My entire body was clenched all SIX times I watched Top Gun in the theater. This was a year to remember for big blockbusters and unrestrained action. The nominees for the Woodcock for Best Action are:',
      ],
      nominees: [
        { film: 'The Batman', note: 'Batman introduction on subway', image: 'the-batman.jpg' },
        { film: 'The Northman', note: 'Two dudes fighting in a volcano (nude)', image: 'northman.jpg' },
        { film: 'Prey', note: 'The predator demolishes the French', image: 'prey.jpg' },
        { film: 'Top Gun - Maverick', note: 'Maverick proves it can be done', image: 'top-gun.jpg' },
        { film: 'RRR', note: 'Prince Ram emerges', image: 'rrr.jpg' },
      ],
      winners: ['Top Gun - Maverick'],
      announcement: [
        'This was objectively the hardest one for me. I could have picked essentially any scene in the Northman for this category but my sweaty palms each and every time I watch Maverick make the solo run deservedly give it the Woodcock. I made my poor mother fly to New York City for a weekend just to watch Top Gun in the theater. Tom Cruise saved movies. I digress.',
      ],
      media: [{ clip: 'maverick', title: 'Top Gun - Maverick, the solo run' }],
      notes: [
        '*(I ultimately ruled out RRR due to the overwhelming / suboptimal political undertones with the scene I selected. Fuck you Modi and your goons.)*',
      ],
    },
    {
      id: 'comedy',
      title: 'Best Comedy Scene',
      intro: [
        'The number of movies this year that blended heavy topics with pitch perfect dark comedy was staggering. Everyone came out and pulled a Martin McDonagh (including Martin McDonagh). That being said there were a *lot* of duds comedically this year, but when it was done well it worked extremely well. Here are the nominees (with an honorable mention going to most of Barbarian and, unintentionally, Dr. Michael Morbius):',
      ],
      nominees: [
        { film: 'The Banshees of Inisherin', note: '“He should just suppress his depression.”', image: 'banshees.jpg' },
        { film: 'Bodies Bodies Bodies', note: 'Every scene involving Rachel Sennott', image: 'bodies.jpg' },
        { film: 'EO', note: 'EO wins the soccer match', image: 'eo.jpg' },
        { film: 'The Fabelmans', note: 'Losing virginity and religion', image: 'fabelmans.jpg' },
        { film: 'NOPE', note: 'The sibling handshake', image: 'nope.jpg' },
      ],
      winners: ['Rachel Sennott'],
      announcement: [
        'If it’s not clear from the nominations, the winner is Rachel Sennott in every single scene from *Bodies Bodies Bodies*.',
      ],
      media: [{ clip: 'bodies-rachel-sennott', title: 'Rachel Sennott in Bodies Bodies Bodies', caption: '“I have body dysmorphia.”' }],
      notes: [
        'A **biblical** breakout performance that will hopefully (for us) lead to many, many, more appearances from her. A perfectly written and cast character that is sadly the only thing I remember enjoying in this movie.',
      ],
    },
    {
      id: 'original-song',
      title: 'Best Original Song',
      intro: [
        'The Woodcock Award’s oldest category (and everyone’s favorite). An original song consists of words and music, both of which are original and written specifically for the motion picture. Pinocchio calling Mussolini a poop to his face was an unexpected delight and Lydia Tár defiantly composed an impromptu sonata to keep her home. Unfortuantely, OneRepublic has made this list but that’s only because we were all distracted by Miles Teller’s abs. Here are the nominees:',
      ],
      nominees: [
        { film: 'The Banshees of Inisherin', note: 'The Banshees of Inisherin', image: 'banshees.jpg' },
        { film: 'Pinocchio', note: 'Mocking Mussolini', image: 'pinocchio.jpg' },
        { film: 'RRR', note: 'Naatu Naatu', image: 'rrr.jpg' },
        { film: 'Tár', note: 'Apartment for Sale', image: 'tar.jpg' },
        { film: 'Top Gun - Maverick', note: 'I Ain’t Worried', image: 'top-gun.jpg' },
      ],
      winners: ['Naatu Naatu'],
      announcement: ['Okay, obviously the winner is *Naatu Naatu*. I didn’t even re-listen to the other nominees.'],
      media: [{ clip: 'naatu-naatu', title: 'RRR, “Naatu Naatu”' }],
      notes: [
        'This song will likely be the most played song from 2023 on my Spotify Wrapped. The choreography in the scene is an absolute joy to watch. Two of the most beloved Indian actor’s styles are blended into a duet that is really meant to be a fight scene with the British blokes. I saw this movie twice in theaters and both times even the WHITE people were cheering their heads off throughout the song. So unbelievably good and if it does not win the Oscar then we burn this “academy” down.',
      ],
    },
    {
      id: 'animal',
      title: 'Best Performance by an Animal',
      intro: [
        'Like child actors, an animal on set can be a total bull in a china shop (literally). Usually brought in just to be in the shot, it’s always a delight to have some real professionals in the scene. With tons of movies using some absolutely dreadful child actors (looking at you M3GAN), everything was offset by some Woodcock worthy animal performances. I want a whale best friend and a donkey companion, hell I’d even take a feces slinging monkey. Anyways, here are the nominees:',
      ],
      nominees: [
        { film: 'Avatar - The Way of Water', note: 'Payakan', image: 'avatar.jpg' },
        { film: 'The Banshees of Inisherin', note: 'Jenny the Donkey', image: 'banshees.jpg' },
        { film: 'The Banshees of Inisherin', note: 'Sammy the Dog', image: 'banshees.jpg' },
        { film: 'EO', note: 'EO', image: 'eo.jpg' },
        { film: 'The Fabelmans', note: 'Bennie the Monkey', image: 'fabelmans.jpg' },
      ],
      winners: ['EO'],
      announcement: [
        'After having just been informed that Payakan was not, in fact, a real animal — the winner is decidedly **EO** with his tender performance.',
      ],
      media: [{ clip: 'eo-salami', title: 'EO in the trailer' }],
      notes: [
        'Fun fact: EO was actually played by *six different* (very majestic) donkeys. As such, the Polish are walking away with six Woodcocks and that puts them at the highest count on the night so far.',
      ],
    },
    {
      id: 'shot',
      title: 'Best Shot',
      intro: [
        'The Best Shot Woodcock is devoted to those singular camera holds that etch a moment in your mind that you reference whenever you think about a certain movie. Think Michael Corleone through the window of the Tahoe house or (despite my hatred for the franchise) the team up shot in Avengers: Endgame. The nominees are:',
      ],
      nominees: [
        { film: 'EEAAO', note: 'Through the multiverse', image: 'everything.jpg' },
        { film: 'The Fabelmans', note: 'Mind the horizon', image: 'fabelmans.jpg' },
        { film: 'NOPE', note: 'Raining blood', image: 'nope.jpg' },
        { film: 'The Northman', note: 'Rainy nordic chanting', image: 'northman.jpg' },
        { film: 'Top Gun - Maverick', note: 'Flyover Admiral Cain', image: 'top-gun.jpg' },
      ],
      winners: ['The Fabelmans', 'The Northman'],
      announcement: [
        '…and for the *first time in Woodcock history*, we have a tie! The Woodcock award goes to *The Fabelmans and The Northman.*',
      ],
      media: [
        { clip: 'fabelmans-final-shot', title: 'The final shot of The Fabelmans' },
        { clip: 'northman', title: 'The Northman, nordic chanting' },
      ],
      notes: [
        'The final shot of the Fabelmans where Spielberg heeds the curmudgeon John Ford’s advice to place the horizon well if you want to make a shot interesting is nothing short of iconic, especially considering this whole interaction actually happened. Ignoring the flawless David Lynch cameo, this shot made me smile so hard it hurt.',
        'In a completely different context, the Northman has been criminally overlooked throughout this year. Robert Eggers pumped out a magnificent and historically accurate Nordic epic that no one saw and it hurts my soul. This man is bending over backwards to make the most cinematic and original movies in Hollywood and none of us deserve him. My only regret is that I could only witness the Skårsgard dong in IMAX but once.',
        '*(This is my award show, I can do whatever I want.)*',
      ],
    },
    {
      id: 'supporting',
      title: 'Best Performance in a Supporting Role',
      intro: [
        'This award needs no introduction. There’s no reason to segregate these awards based on gender, we’re all adults here. This is a battle to the death and, logically, the Oscar’s will likely get it wrong. The nominees for the Best Supporting Role Woodcock are:',
      ],
      nominees: [
        { film: 'The Banshees of Inisherin', note: 'Barry Keoghan', image: 'banshees.jpg' },
        { film: 'The Banshees of Inisherin', note: 'Kerry Condon', image: 'banshees.jpg' },
        { film: 'Barbarian', note: 'Justin Long', image: 'barbarian.jpg' },
        { film: 'EEAAO', note: 'Ke Huy Quan', image: 'everything.jpg' },
        { film: 'NOPE', note: 'Keke Palmer', image: 'nope.jpg' },
      ],
      winners: ['Kerry Condon'],
      announcement: [
        'While Justin Long came out of nowhere to deliver an iconic horror movie performance and Keke Palmer left ZERO crumbs, the award is headed to Ireland with *Kerry Condon.*',
      ],
      media: [{ clip: 'kerry-condon', title: 'Kerry Condon in The Banshees of Inisherin' }],
      notes: [
        'I really do not understand how Angela Bassett is the front-runner for this Oscar, Condon was absolutely magnetic and stole every scene she was in. Easily the best supporting performance of the year if not one of the best overall. It also doesn’t hurt that her acceptance speeches have all been delightful in the most Irish way.',
        '*(The above scene’s dialogue is actually in reference to how I feel about every performance in Elvis)*',
      ],
    },
    {
      id: 'leading',
      title: 'Best Performance in a Leading Role',
      intro: [
        'We finally come to the most Woodcock of Woodcock awards: the best performance in a leading role. I love all of the following nominations equally, but there is certainly one that stands above the rest. Of note, Austin Butler is not present because I genuinely do not understand how just looking like and mimicking an insanely famous person is impressive. Making a novel character from nothing and cementing that individual in the viewer’s mind indefinitely should always be considered more substantial (I do like Austin Butler as an actor, we just need to draw the line somewhere with the biopic to best actor pipeline). Nominees:',
      ],
      nominees: [
        { film: 'Aftersun', note: 'Paul Mescal', image: 'aftersun.jpg' },
        { film: 'The Banshees of Inisherin', note: 'Colin Farrell', image: 'banshees.jpg' },
        { film: 'EEAAO', note: 'Michelle Yeoh', image: 'everything.jpg' },
        { film: 'The Fabelmans', note: 'Gabriel LaBelle', image: 'fabelmans.jpg' },
        { film: 'Tár', note: 'Cate Blanchett', image: 'tar.jpg' },
      ],
      winners: ['Cate Blanchett'],
      announcement: ['The 2023 Woodcock for Best Performance in a Leading Role is, undeniably, *Cate Blanchett.*'],
      media: [{ clip: 'tar-juilliard', title: 'Cate Blanchett in Tár, the Juilliard scene' }],
      notes: [
        'Blanchett disappeared into this role and it’s really no wonder she has *seven Oscar nominations* under her belt. She produced this character out of thin air and made one of the most fascinating individuals that an overwhelming proportion of the audience thought was a real person. Moreover, Lydia Tár has spawned my favorite Twitter content in a long time.',
      ],
      quote: {
        text: 'lydia tár has been slimed at the 36th annual kids choice awards',
        by: 'Ben Rosen, @ben_rosen',
        url: 'https://twitter.com/ben_rosen/status/1632202612249624576',
      },
    },

    { interlude: '…and now before we proceed to the final award, let’s reflect on the fan (my) favorite moments of the year.' },

    {
      id: 'ammcbiddtmtm',
      title: 'The AMMCBIDDTMTM Moment',
      aside: '(almost made me cry but I didn’t due to my toxic masculinity)',
      intro: [
        'I do not have the capacity (nor ability) to put the final scene of *EO* in this award listing because it damaged me beyond repair. It’s blatantly obvious the movie was leading to the moment in question, but even so it stung. I can still hear his whining.',
      ],
      redacted: '(REDACTED : FINAL SCENE IN EO)',
      notes: [
        'I will say that it is mildly concerning how much more I care about animal lives than any given human. Not being vegetarian or vegan is a central conflict in my life that I cannot overcome — especially considering the fact that I am below poor — but boy did this damn donkey almost get me to do it. It took me all of 88 minutes and zero words spoken to be hopelessly swept up in this little devil’s life. You won’t see a finer ass in a movie this year.',
      ],
    },
    {
      id: 'reynolds-woodcock',
      title: 'The Reynolds Woodcock Moment',
      intro: [
        'The Reynolds Woodcock moment is meant to highlight an actor’s performance in a scene where I went “oh man, Daniel Day Lewis would have eaten up this script”. It is devoted to a performance that bounces from quiet resignation to unbridled rage without any sign of warning — and is hilarious. This year’s Woodcock moment came from Best Supporting Performance winner *Kerry Condon* as she demolishes Dominic for being creepy. Everyone in this movie was firing on all cylinders and yes, I did see it multiple times in theaters.',
        'For reference, the textbook definition of a Reynolds Woodcock is presented for maximal clarity prior to the noted scene from *the Banshees of Inisherin*.',
      ],
      media: [
        { clip: 'woodcock-moment', title: 'Reynolds Woodcock in Phantom Thread', caption: '“NO ONE GIVES A TINKERS FUCKING CURSE ABOUT MRS VAUGHN’S SATISFACTION.”' },
        { clip: 'was-i-never-wild', title: 'Kerry Condon in The Banshees of Inisherin', caption: '“WELL YOU’VE FAILED ON BOTH COUNTS, HAVEN’T YA?”' },
      ],
    },
  ],
};
