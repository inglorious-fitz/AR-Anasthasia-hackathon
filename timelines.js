/* =========================================================
   UNLIVED · narrative data for the observer scene
   ---------------------------------------------------------
   The questions and answers themselves live in LIFE (index.html) and are
   never changed here. This file only adds what the tree of timelines needs
   to tell every possible life, not just the one that was lived.

   options[k][i]  → extra text for answer i of decision k (same order as LIFE)
     short    a compact name for the answer, used on hover labels
     echo     how life looks when the NEXT decision arrives, in a timeline
              where this answer was chosen (the lead-in to the next question)
     future   one line describing the future this answer opens
     outcome  (optional) the sentence this answer contributes to an ending
     title    (optional) a fragment of the timeline's name

   Endings are composed from these pieces, so they are deterministic: the same
   sequence of choices always tells the same life. Every ending is fiction from
   the archive, never a prediction.

   summary / headline use rules: { when:{ decisionIndex: answerIndex }, text }.
   The first rule whose conditions all match a timeline is used.
   ========================================================= */
window.UNLIVED_NARRATIVE = {
  origin: 'Seventeen. A kitchen table, two envelopes, and every life he could ever live still folded inside them.',

  options: [
    /* 0 · age 17 · The Two Letters */
    [
      { short:'Art', title:'The painter',
        echo:'Two years into art school. You live on toast and turpentine, and you have never been happier.',
        future:'A life spent turning feeling into colour: thin on money, thick with meaning.',
        outcome:'You lived as a painter, and the walls of strangers’ homes still carry pieces of you.' },
      { short:'Medicine', title:'The doctor',
        echo:'Second year of medicine. You sleep four hours a night and dream in anatomy.',
        future:'A life of steady hands and long nights, measured in the people who went home well.',
        outcome:'You lived as a doctor; somewhere, people are alive who will never know your name.' },
      { short:'The world', title:'The wanderer',
        echo:'You are somewhere south of everywhere, in a hostel with a broken fan and a full heart.',
        future:'A life without an address: rich in strangers, short on roots.',
        outcome:'You lived as a wanderer, at home in every language and in no single place.' }
    ],
    /* 1 · age 19 · The 2 a.m. Call */
    [
      { short:'The night train',
        echo:'You lost a year and a scholarship. Your friend has called every Sunday since, without fail.',
        future:'A friendship forged on a hospital floor that would outlast almost everything.' },
      { short:'The exam',
        echo:'The scholarship carried you forward. Your phone has been quieter since that night.',
        future:'Doors opened by a perfect score, and one door quietly closing.' }
    ],
    /* 2 · age 24 · The Ocean Offer */
    [
      { short:'Leave',
        echo:'Four years in a city of strangers, and one of them has learned your name, and your heart.',
        future:'A career built far from home, and a family seen mostly through screens.' },
      { short:'Stay',
        echo:'Home kept you. And at home, someone has been patiently becoming your whole world.',
        future:'A full Sunday table, and a quiet ache for the life across the ocean.' }
    ],
    /* 3 · age 28 · The Question */
    [
      { short:'Yes', title:'who said yes',
        echo:'Seven years married: a second toothbrush, a shared calendar, and one notebook only you read.',
        future:'A home with two names on the door.' },
      { short:'Not yet', title:'who asked for time',
        echo:'Older, steadier, alone again. The waiting taught you what you want, and what it costs.',
        future:'A love that slipped away, and a self found in its place.' },
      { short:'Walk away', title:'who walked alone',
        echo:'Seven years of your own rooms and your own silences. Your weekends are yours, and so is the idea that keeps you awake.',
        future:'A life with no compromises, and no one beside you.' }
    ],
    /* 4 · age 35 · The Idea */
    [
      { short:'The leap',
        echo:'The idea you bet everything on has your name on the door now, and your diary is full for a year.',
        future:'Something real, built from nothing, at a cost you felt for years.',
        outcome:'The idea you bet everything on outlived your doubts, scars and all.' },
      { short:'Stay safe',
        echo:'Twelve years of steady promotions. Your office has a window now.',
        future:'Security for everyone you love, and a notebook that never left the drawer.',
        outcome:'The idea stayed in a drawer, and the bills were always paid.' }
    ],
    /* 5 · age 47 · The Hospital Window */
    [
      { short:'Go to her', title:'and came home',
        echo:'Her recipes hang on your kitchen wall, in your handwriting. The years since have been gentler.',
        future:'A year of mornings with her, and a career that never quite recovered.',
        outcome:'You were holding your mother’s hand when it mattered most.' },
      { short:'Keep climbing', title:'and kept climbing',
        echo:'Your name is on a building. Some nights you still dial her number before you remember.',
        future:'The top of your field, and a phone call that came too late.',
        outcome:'You reached the top, and carried a missed goodbye up every floor.' }
    ],
    /* 6 · age 63 · The Message */
    [
      { short:'Call them',
        future:'An old friend back in your life, and laughter you thought you had lost.' },
      { short:'Stay silent',
        future:'Your pride kept, and a message that stayed unopened forever.' }
    ]
  ],

  /* The ending paragraph, built slot by slot.
     { from:k } uses options[k][answer].outcome; { rules:[…] } uses the first match. */
  summary: [
    { from:0 },
    { rules:[
      { when:{2:0,3:0}, text:'Far from home you built a home anyway, with two names on the door and an accent your children teased.' },
      { when:{2:0,3:1}, text:'In a city of strangers you asked love to wait, and learned too late that oceans make waiting longer.' },
      { when:{2:0,3:2}, text:'You crossed an ocean and then kept walking, free in a city where no one expected you home.' },
      { when:{2:1,3:0}, text:'You stayed, and said yes, and your life filled with Sundays, birthdays and the ordinary miracle of being known.' },
      { when:{2:1,3:1}, text:'You stayed close to everyone, yet kept one heart at arm’s length until it found another home.' },
      { when:{2:1,3:2}, text:'You stayed near your family but walked away from love: a familiar face at every table, and no one at your side.' }
    ]},
    { from:4 },
    { from:5 },
    { rules:[
      { when:{1:0,6:0}, text:'The friend you rode through the night for, and the one you finally called back, both sat with you at the end.' },
      { when:{1:0,6:1}, text:'The friend from that night never left you, but one old message stayed unanswered for good.' },
      { when:{1:1,6:0}, text:'You lost one friend to a perfect score, and won another back with a single phone call.' },
      { when:{1:1,6:1}, text:'Two friendships ended in silence, and you learned too late how loud silence can be.' }
    ]}
  ],

  /* The one-line eventual outcome of each timeline. */
  headline: [
    { when:{5:0,6:0}, text:'An old age full of voices.' },
    { when:{5:0,6:1}, text:'A gentle life, with one unopened message.' },
    { when:{5:1,6:0}, text:'Late, but not too late.' },
    { when:{5:1,6:1}, text:'A tall building, and a quiet room.' }
  ]
};
