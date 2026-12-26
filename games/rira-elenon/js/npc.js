define(['character'], function(Character) {

    var NpcTalk = {
        "guard": [
            "Hello there",
            "We don't need to see your identification",
            "You are not the player we're looking for",
            "Move along, move along..."
        ],

        "king": [
            "Hi, I'm the King",
            "I run this place",
            "Like a boss",
            "I talk to people",
            "Like a boss",
            "I wear a crown",
            "Like a boss",
            "I do nothing all day",
            "Like a boss",
            "Now leave me alone",
            "Like a boss"
        ],

        "villagegirl": [
            "Hi there, adventurer!",
            "How do you like this game?",
            "It's all happening in a single web page! Isn't it crazy?",
            "It's all made possible thanks to WebSockets.",
            "I don't know much about it, after all I'm just a program.",
            'Why don&#x27;t you read this <a target="_blank" href="http://hacks.mozilla.org/2012/03/browserquest/">blog post</a> and learn all about it?'
        ],

        "villager": [
            "Howdy stranger. Do you like poetry?",
            "Roses are red, violets are blue...",
            "I like hunting rats, and so do you...",
            "The rats are dead, now what to do?",
            "To be honest, I have no clue.",
            "Maybe the forest, could interest you...",
            "or instead, cook a rat stew."
        ],

        "agent": [
            "Do not try to bend the sword",
            "That's impossible",
            "Instead, only try to realize the truth...",
            "There is no sword."
        ],

        "rick": [
            "We're no strangers to love",
            "You know the rules and so do I",
            "A full commitment's what I'm thinking of",
            "You wouldn't get this from any other guy",
            "I just wanna tell you how I'm feeling",
            "Gotta make you understand",
            "Never gonna give you up",
            "Never gonna let you down",
            "Never gonna run around and desert you",
            "Never gonna make you cry",
            "Never gonna say goodbye",
            "Never gonna tell a lie and hurt you"
        ],

        "scientist": [{
			"text": [//default
				"Greetings.",
				"I am the inventor of these two potions.",
				"The red one will replenish your health points...",
				"The orange one will turn you into a firefox and make you invincible...",
				"But it only lasts for a short while.",
				"So make good use of it!",
				"Now if you'll excuse me, I need to get back to my experiments..."
			]},
			{"condition": function(game){return (game.player.invincible);},
			 "text": [
				"Did you not listen to what I said?!!",
				"the famous fire-potion only lasts a few seconds",
				"You shouldn't be wasting them talking to me…"
			]},
			{"condition": function(game){return ((game.player.getSpriteName() == "firefox")
											&& !(game.player.invincible));},
			 "text": [
				"Ha ha ha, *name*",
				"All that glitters is not gold…",
				"-sigh-",
				"Did you really think you could abuse me with your disguise?",
				"I conceived that f…, that potion.",
				"Better not use your outfit as a deterrent,",
				"The goons you'll meet will attack you whatever you look like."
			]}
			
		],

        "nyan": [
            "nyan nyan nyan nyan nyan",
            "nyan nyan nyan nyan nyan nyan nyan",
            "nyan nyan nyan nyan nyan nyan",
            "nyan nyan nyan nyan nyan nyan nyan nyan"
        ],

        "beachnpc": [
            "lorem ipsum dolor sit amet",
            "consectetur adipisicing elit, sed do eiusmod tempor"
        ],

        "forestnpc": [
            "lorem ipsum dolor sit amet",
            "consectetur adipisicing elit, sed do eiusmod tempor"
        ],

        "desertnpc": [
            "lorem ipsum dolor sit amet",
            "consectetur adipisicing elit, sed do eiusmod tempor"
        ],

        "lavanpc": [
            "lorem ipsum dolor sit amet",
            "consectetur adipisicing elit, sed do eiusmod tempor"
        ],

        "priest": [
            "Oh, hello, young man.",
            "Wisdom is everything, so I'll share a few guidelines with you.",
            "You are free to go wherever you like in this world",
            "but beware of the many foes that await you.",
            "You can find many weapons and armors by killing enemies.",
            "The tougher the enemy, the higher the potential rewards.",
            "You can also unlock achievements by exploring and hunting.",
            "Click on the small cup icon to see a list of all the achievements.",
            "Please stay a while and enjoy the many surprises of BrowserQuest",
            "Farewell, young friend."
        ],

        "sorcerer": [
            "Ah... I had foreseen you would come to see me.",
            "Well? How do you like my new staff?",
            "Pretty cool, eh?",
            "Where did I get it, you ask?",
            "I understand. It's easy to get envious.",
            "I actually crafted it myself, using my mad wizard skills.",
            "But let me tell you one thing...",
            "There are lots of items in this game.",
            "Some more powerful than others.",
            "In order to find them, exploration is key.",
            "Good luck."
        ],

        "octocat": [
            "Welcome to BrowserQuest!",
            "Want to see the source code?",
            'Check out <a target="_blank" href="http://github.com/browserquest/BrowserQuest">the repository on GitHub</a>'
        ],

        "coder": [
            "Hi! Do you know that you can also play BrowserQuest on your tablet or mobile?",
            "That's the beauty of HTML5!",
            "Give it a try..."
        ],

        "beachnpc": [
            "Don't mind me, I'm just here on vacation.",
            "I have to say...",
            "These giant crabs are somewhat annoying.",
            "Could you please get rid of them for me?"
        ],

        "desertnpc": [
            "One does not simply walk into these mountains...",
            "An ancient undead lord is said to dwell here.",
            "Nobody knows exactly what he looks like...",
            "...for none has lived to tell the tale.",
            "It's not too late to turn around and go home, kid."
        ],

        "othernpc": [
            "lorem ipsum",
            "lorem ipsum"
        ]
    };

    // ORAVIA LOCAL TEST: Character-specific word order. Tourist and early NPCs unchanged. See master v12.
    // This is deliberately an override: the English strings above remain untouched.
    // Scripted NPC original English strings remain above for preservation and source comparison.
    var OraviaTestLines = {
        "guard": [
                "eon.",
                "nimas i foum i vardei e run couyas ciusiu.",
                "o runum a sioer dia ca a nimas i copei",
                "o i anvu, o i anvu..."
        ],
        "king": [
                "eon. a nim a antai.",
                "E noi dom i antai.",
                "a nim a antai.",
                "U ilhei i ilahai.",
                "a nim a antai.",
                "E tais yes i yes.",
                "a nim a antai.",
                "E sunya i anye.",
                "a nim a antai.",
                "Noli de nim o i anocari.",
                "a nim a antai."
        ],
        "villagegirl": [
                "eon, elenon dia!",
                "cene i dapas e noi sioer?",
                "neloa i dami en tam rira dom! tohlora, ia?",
                "noi i do i dami anja 'websocket.",
                "nim i nepar ilian ciude noi; bi gai a nim a rira selyino.",
                "o i roudal e noi rira roudi su i roesau e neloa ciude noi."
        ],
        "villager": [
                "eon. i dapas e elelia?",
                "a 'rosa a yopoh, a 'viola a yoyol...",
                "i dapas i copei e muvardur; run su...",
                "a muvardur a tidetu; noli, ce nimas i anye?",
                "bi elireva, nim i ilianum.",
                "ilie, lealei i oihi-saba e run...",
                "dou domvio, o i boemo e muvardur mawa."
        ],
        "agent": [
                "o i anilieum i jasru e yalens jahci.",
                "nesunya ilie.",
                "domvio, o i anilie i ilinou e elireva...",
                "i damium a yalens jahci."
        ],
        "scientist": [
                "eon.",
                "Nim e noi tor heivios poiwa i doroar.",
                "Run e yopoh i anja su e vels coter i anivari-selota...",
                "A yopoh-sari heivios poiwa e run i davio no 'Firefox. A hehma e run i doum i tinen en noi li.",
                "mai, a li gavol a yaljui.",
                "Eta e yopoh-sari o i yuba-anja!",
                "noli, nim i fou i anivari jetai rovir anilie..."
        ],
        "priest": [
                "eon, fal ilhei.",
                "nim i anona u run e noniu jetai.",
                "run i do i anvu cadom i dapas.",
                "mai o i dajim; i dami a mir ho eofa.",
                "o i tiuhu e ho eofa sora i siyal e mir tum su raivers yes.",
                "neron a ho eofa a tiuvor, neron a eopan a yuba.",
                "run i do i eopan e elepan cali i copei-anvu su i copei.",
                "o i anja e yalgai molbais colira sora i vardei e seseri de neloa elepan.",
                "eoren, o i anelem en noniu li su i siyal e mir yunitam ilwol.",
                "eon, fal eofa."
        ],
        "sorcerer": [
                "ah... norven i ilianar ca run i aniyel sora i vardei e nim.",
                "Cene e nim yani jalei a run i dapas?",
                "heimir, ia?",
                "de cedom hay, run i ilace?",
                "Nim i ilinou. Run e tam i anidai su, ia?",
                "elireva, o nim i anye, anja nim heimir heivio.",
                "Mai i ilaluan e tam ilwol u run...",
                "I dami a mir rani en noi sioer.",
                "neliu ga, a noniu a pohnen.",
                "Sora i siyal e hay o i copei-anvu.",
                "bi iloi a run simia a yuba."
        ],
        "octocat": [
                "Bi oila run en Rira Elenon!",
                "run i dai i vardei e seldal de Rira Elenon?",
                "o i vardei e neloa seldal en 'GitHub."
        ],
        "coder": [
                "eon! run i ilian ca i do i sioer e Rira Elenon en yalgais ciutels jocai?",
                "A noi a heimir de 'HTML5!",
                "o i anilie..."
        ],
        "beachnpc": [
                "Bi gai a nim en anseum-li. Eta run i foum i iloani e nim.",
                "Mai...",
                "A noi nedas yaltan was mus a nepar muhsis.",
                "Eoren, i do i siur e hayas u lor nim?"
        ],
        // Desert source dialogue and approved Mordor reference.
        "desertnpc": [
                "A sunya ilhei i yugai-anvu en 'Mordor... en noi wimrih.",
                "Bi eosus i elemi a yamirli tidetu-elemi antai en noi wimrih.",
                "I ilian a sunya ilhei e hay nomie...",
                "...caora i anivariar a sunya ilhei.",
                "Noder a ho lirson, falfal. O i anocari jetai run bo."
        ]
};
    Object.keys(OraviaTestLines).forEach(function(npcKind) {
        var target = (npcKind === 'scientist') ? NpcTalk.scientist[0].text : NpcTalk[npcKind];
        if (!target || target.length !== OraviaTestLines[npcKind].length) {
            throw new Error('Oravia NPC line count mismatch for ' + npcKind);
        }
        OraviaTestLines[npcKind].forEach(function(line, i) { target[i] = line; });
    });

    // ORAVIA: Approved special NPC dialogue. Original English source remains above.
    // The character name placeholder *name* must remain intact for Npc.talk().
    var OraviaSpecialNpcLines = {
    "rick": [
        "Nimas e eleyel i ilian.",
        "Run e dohtar i ilian. Nim su.",
        "Nim e elodao de nolili i iliro.",
        "A neliu ilhei e noi u run i anonaum.",
        "Nim e nim tohvi u run i anidai i ilaluan.",
        "Nim i anidai ca run i ilinou.",
        "Nesunya li e run i anocari.",
        "Nedas li e run i eomiu.",
        "Nesunya li de run i raisoi.",
        "Nesunya li e run i vardeis wa-saba.",
        "Nesunya li e ano-eon u run i ilaluan.",
        "Nesunya li u run i tiju dou e run i tonul-saba."
    ],
    "nyan": [
        "miau miau miau miau miau",
        "miau miau miau miau miau miau miau",
        "miau miau miau miau miau miau miau",
        "miau miau miau miau miau miau miau miau"
    ],
    "scientistInvincible": [
        "Run e nim ilaluan i varsusum?!",
        "A li gavol a yaljui.",
        "E noi li lilon i ilahai u nim o i pocorum!"
    ],
    "scientistAfter": [
        "Ha ha ha, *name*!",
        "A noniu yar ilwol a ho pogai au...",
        "*anolu-aslufu*",
        "Bi elireva run i iliro ca run e nim i do i tiuri anja noi yes?",
        "Nim e noi heivios poiwa i doroar.",
        "A hehma e noi yes i tohvorum.",
        "A run nomie a ho danmir. A hehma e run i tuapa."
    ]
};
    NpcTalk.rick = OraviaSpecialNpcLines.rick;
    NpcTalk.nyan = OraviaSpecialNpcLines.nyan;
    NpcTalk.scientist[1].text = OraviaSpecialNpcLines.scientistInvincible;
    NpcTalk.scientist[2].text = OraviaSpecialNpcLines.scientistAfter;

    var Npc = Character.extend({
        init: function(id, kind) {
            this._super(id, kind, 1);
            this.itemKind = Types.getKindAsString(this.kind);
            if(typeof NpcTalk[this.itemKind][0] === 'string'){
				this.discourse = -1;
				this.talkCount = NpcTalk[this.itemKind].length;
			}
			else{
				this.discourse = 0;
				this.talkCount = NpcTalk[this.itemKind][this.discourse]["text"].length;
			}
            this.talkIndex = 0;
        },
        
        selectTalk: function(game){
			var change = false;
			if(this.discourse != -1){
				var found = false;
				for(var i = 1; !found && i<NpcTalk[this.itemKind].length; i++){
					if(NpcTalk[this.itemKind][i]["condition"](game)){
						if(this.discourse != i){
							change = true;
							this.discourse = i;
							this.talkCount = NpcTalk[this.itemKind][this.discourse]["text"].length;
						}
						found = true;
					}
				}
				if(!found){
					if(this.discourse != 0){
						change = true;
						this.discourse = 0;
						this.talkCount = NpcTalk[this.itemKind][this.discourse]["text"].length;
					}
				}
			}
			return change;
		},

        talk: function(game) {
            var msg = "";

            if(this.selectTalk(game) || (this.talkIndex > this.talkCount) ){
                this.talkIndex = 0;
            }
            if(this.talkIndex < this.talkCount) {
				if(this.discourse == -1){
					msg = NpcTalk[this.itemKind][this.talkIndex];
				}
				else{
					msg = NpcTalk[this.itemKind][this.discourse]["text"][this.talkIndex];
				}
            }
            this.talkIndex += 1;

            return msg.replace('*name*',game.player.name);
        }
    });

    return Npc;
});
