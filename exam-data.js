window.EXAM_DATA = {
  meta: { testNumber: 21 },

  r1: {
    segs: [
      "Green spaces within cities have become essential components of urban planning, offering residents a refuge from noise, pollution, and the relentless pace of modern life. ",
      " studies ",
      " confirmed ",
      " benefits, ",
      " researchers ",
      " chronic stress reduction in many communities. ",
      " often ",
      " significantly ",
      " physically ",
      " natural ",
      ", reporting improved mood throughout each visit.",
      " City planners increasingly recognize that well-designed parks are not a luxury but a core element of healthy urban development. As populations grow and urban density increases, preserving and expanding green space will remain one of the most effective tools available for improving quality of life."
    ],
    blanks: [
      { prefix: "Str",  suffix: "ong",  ans: "Strong"   },
      { prefix: "ha",   suffix: "ve",   ans: "have"     },
      { prefix: "conc", suffix: "rete", ans: "concrete" },
      { prefix: "wi",   suffix: "th",   ans: "with"     },
      { prefix: "not",  suffix: "ing",  ans: "noting"   },
      { prefix: "Peo",  suffix: "ple",  ans: "People"   },
      { prefix: "fe",   suffix: "el",   ans: "feel"     },
      { prefix: "bet",  suffix: "ter",  ans: "better"   },
      { prefix: "wit",  suffix: "hin",  ans: "within"   },
      { prefix: "sett", suffix: "ings", ans: "settings" }
    ]
  },

  r2: {
    texts: [
      {
        title: "About Getting a Pet",
        tag: "Text Messages",
        content: "[Group: Apartment 4B]\nMia: Hey, so I've been thinking about getting a cat. Thoughts?\nJay: Wait, seriously? Does our building even allow pets?\nMia: Checked the lease — cats are fine as long as they stay inside.\nJay: OK, but who's going to feed it when we're both traveling?\nMia: I'd handle most of it. You'd barely notice.\nJay: Ha. Last time someone said that to me I ended up watering six plants for three months.\nMia: That's different! Cats are independent.\nJay: Fair. What kind are you thinking?\nMia: Probably a rescue. The shelter near us has a few available.\nJay: Actually that's really nice. Are we talking soon?\nMia: Maybe next weekend? I just wanted to check with you first.\nJay: As long as it doesn't scratch my chair, I'm in.",
        qi: [0, 1, 2]
      },
      {
        title: "Visitor Guide — National History Museum",
        tag: "Visitor Information",
        content: "Welcome to the National History Museum. We hope your visit is memorable and comfortable.\n\nExhibition Halls:\n• Ground Floor: Ancient Civilizations | Entry Hall | Temporary Exhibition\n• Level 1: Natural World | Human Origins | Climate & Earth\n• Level 2: Modern History | Technology Through the Ages | Asia Collection\n\nTickets:\nGeneral admission: $12 (adults) | $7 (children 5–15) | Free (under 5)\nFamily pass (2 adults + up to 3 children): $28\nAudio guides at main desk: $4 (English, Mandarin, French, Spanish)\n\nFacilities:\nCafé: Ground Floor, open 10 AM – 4:30 PM\nGift Shop: Near main exit, open until closing\nAccessibility: Elevators on all floors. Wheelchairs available free at the welcome desk.\n\nPlease note: Photography is permitted in all halls except the Temporary Exhibition. Flash photography is not allowed anywhere in the museum. Large bags must be stored in the cloakroom (free).",
        qi: [3, 4, 5]
      },
      {
        title: "Review: The Salt Table",
        tag: "Online Restaurant Review",
        content: "★★★★☆ — by hungrytraveller_33\n\nI've eaten at The Salt Table twice now and I keep recommending it to visitors, with one important caveat. The food is genuinely excellent — the kind of cooking that feels confident without showing off. The grilled sea bass was perfectly timed and the sides were interesting without being gimmicky. Service was warm and unhurried on both occasions.\n\nThe caveat: the noise level. The dining room has high ceilings and hard surfaces, which means that on a busy Friday or Saturday evening, the sound can make conversation surprisingly difficult. For a special occasion where you'd actually like to talk, go on a weekday.\n\nPrices are fair for the quality — around $40–60 per head including wine. Reservations strongly recommended, even mid-week. I've seen walk-ins turned away twice.",
        qi: [6, 7, 8]
      },
      {
        title: "Flexible Leave Policy — Update Effective September 1",
        tag: "Internal Memo",
        content: "To: All Permanent Staff\nFrom: Human Resources\nRe: Update to Flexible Leave Policy\n\nAs part of our commitment to employee well-being, we are updating our flexible leave policy effective September 1.\n\nKey Changes:\n• Mental health days: Each permanent employee may now take up to three paid mental health days per calendar year. These do not require a medical note and do not affect your standard sick leave entitlement.\n• Bereavement leave: Extended from three to five working days for immediate family members. The definition of 'immediate family' now includes domestic partners and step-siblings.\n• Study leave: Employees enrolled in approved continuing education programs may request up to two paid study days per semester for exams or final assessments.\n\nAll leave requests should be submitted through the HR portal with at least 24 hours' notice where possible. For urgent circumstances, please inform your direct manager. We encourage staff to use these provisions without hesitation.\n\nQuestions? Contact hr@company.com.",
        qi: [9, 10, 11]
      },
      {
        title: "Electric Vehicles: How Close Is the Tipping Point?",
        tag: "Technology Article",
        content: "The share of electric vehicles on the road has grown faster than most analysts predicted even five years ago. In several European countries, EVs now account for more than 20 percent of new car sales, and charging infrastructure has expanded to the point where range anxiety — the fear of running out of charge far from a station — is increasingly less of a practical barrier.\n\nYet significant obstacles remain. Battery production depends heavily on lithium and cobalt, minerals concentrated in a small number of countries and subject to supply chain vulnerabilities. Manufacturing EVs also carries a substantial carbon footprint, particularly in battery production, which complicates straightforward claims about their environmental superiority.\n\nThe emerging consensus among analysts is that EVs are not a solution on their own. The decarbonization of the electricity grid — ensuring that charging an EV does not simply shift emissions from the tailpipe to the power station — is equally essential. Several countries have already achieved grid carbon intensity low enough to make EVs meaningfully cleaner over their full lifecycle. Others still have significant work to do.",
        qi: [12, 13, 14]
      }
    ],
    qs: [
      {
        q: "What is the main purpose of this conversation?",
        opts: [
          "To update a missing roommate about a decision that has already been made",
          "To seek a roommate's agreement before moving forward with a personal decision",
          "To ask for advice about which type of pet would be most suitable for the apartment",
          "To negotiate a division of pet care responsibilities before adopting together"
        ],
        ans: 1
      },
      {
        q: "What can be inferred about Jay from his comment about watering plants?",
        opts: [
          "Jay is generally willing to take on extra household responsibilities when asked",
          "Jay dislikes looking after plants and would refuse any gardening-related tasks",
          "Jay has previously been left responsible for tasks that others promised to handle",
          "Jay is worried that Mia will leave suddenly and abandon the cat in his care"
        ],
        ans: 2
      },
      {
        q: "What does Jay most likely mean when he says 'Actually that's really nice'?",
        opts: [
          "Jay is surprised that a shelter near them would have cats available for adoption",
          "Jay is being sarcastic and remains privately opposed to the idea of getting a pet",
          "Jay's view has shifted after learning Mia plans to adopt from a rescue shelter rather than buy",
          "Jay is relieved that Mia has already settled on a specific breed of cat"
        ],
        ans: 2
      },
      {
        q: "What is the main purpose of this visitor guide?",
        opts: [
          "To advertise the museum's special exhibitions and encourage advance ticket purchase",
          "To provide practical information to help visitors navigate and plan their experience",
          "To explain the museum's conservation policies for protecting its collection",
          "To recommend which floors and galleries offer the most educational content"
        ],
        ans: 1
      },
      {
        q: "What can be inferred about a family of two adults and three children aged 6, 10, and 13?",
        opts: [
          "They would pay the same total amount whether using the family pass or individual tickets",
          "They would save money by purchasing the family pass compared to individual admission",
          "The children would each need a separate ticket because they exceed the family pass age limit",
          "They would qualify for the family pass but need to pay extra for the audio guide"
        ],
        ans: 1
      },
      {
        q: "What does the photography restriction in the Temporary Exhibition most likely suggest?",
        opts: [
          "The exhibition contains fragile items that could be damaged by camera equipment",
          "Items on display may be subject to different usage rights that restrict photography",
          "The museum has had previous problems with commercial reproduction of exhibition images",
          "The restriction is intended to encourage visitors to purchase reproductions in the gift shop"
        ],
        ans: 1
      },
      {
        q: "What is the main purpose of this restaurant review?",
        opts: [
          "To warn readers about poor service and excessive noise at a recently visited restaurant",
          "To give a balanced, honest assessment of a restaurant the reviewer has returned to more than once",
          "To recommend the restaurant specifically for group celebrations and special occasions",
          "To describe the menu in detail so new customers can decide what to order"
        ],
        ans: 1
      },
      {
        q: "What can be inferred about what the reviewer values in a dining experience?",
        opts: [
          "The reviewer prioritizes atmosphere and décor above the quality of food",
          "The reviewer is primarily interested in finding restaurants with exceptional value for money",
          "The reviewer values both the quality of food and the ability to hold comfortable conversation during a meal",
          "The reviewer prefers formal dining environments to casual or relaxed settings"
        ],
        ans: 2
      },
      {
        q: "What does the phrase 'confident without showing off' most likely suggest about the cooking?",
        opts: [
          "The chef prefers traditional techniques and avoids any modern or experimental elements",
          "The food demonstrates genuine skill but is presented in a restrained, unpretentious way",
          "The restaurant's reputation allows it to charge high prices without explaining its menu",
          "The dishes are generously portioned, giving the impression of kitchen confidence"
        ],
        ans: 1
      },
      {
        q: "What is the main purpose of this internal memo?",
        opts: [
          "To remind staff of their existing leave entitlements before the new calendar year begins",
          "To announce specific improvements to employee leave benefits taking effect on a new date",
          "To address employee complaints about existing mental health and well-being policies",
          "To explain the process for submitting all types of leave requests through the HR portal"
        ],
        ans: 1
      },
      {
        q: "What can be inferred about mental health days from the memo?",
        opts: [
          "Mental health days reduce the total number of sick leave days available to employees each year",
          "Employees who take mental health days are required to submit medical documentation afterward",
          "Mental health days are a separate entitlement that does not affect an employee's sick leave balance",
          "Employees may transfer unused mental health days into their sick leave allowance at year end"
        ],
        ans: 2
      },
      {
        q: "What does the phrase 'where possible' most likely imply about the notice requirement?",
        opts: [
          "The company expects notice only when employees know well in advance they will need a day off",
          "The 24-hour notice requirement is a strict rule that will result in disciplinary action if not followed",
          "The company recognizes that personal circumstances, including mental health situations, cannot always be predicted",
          "Employees who fail to give adequate notice may have their leave entitlements reduced"
        ],
        ans: 2
      },
      {
        q: "What is the primary purpose of this article?",
        opts: [
          "To argue that electric vehicles have already solved the problem of transport carbon emissions",
          "To present a balanced view of the EV transition, including both its progress and remaining challenges",
          "To explain the technical differences between electric and traditional petrol-powered vehicles",
          "To investigate why consumer adoption of EVs has been slower than analysts originally predicted"
        ],
        ans: 1
      },
      {
        q: "What can be inferred about range anxiety from the article?",
        opts: [
          "Range anxiety remains one of the most significant practical barriers to EV adoption in most markets",
          "Range anxiety is primarily a concern for drivers who regularly travel long distances between cities",
          "Improved charging infrastructure has made range anxiety a less significant practical concern than it once was",
          "Range anxiety has been effectively eliminated in countries where EVs exceed 20 percent of new car sales"
        ],
        ans: 2
      },
      {
        q: "What does 'shift emissions from the tailpipe to the power station' most likely mean?",
        opts: [
          "Electric vehicles produce higher manufacturing emissions than petrol cars, offsetting their cleaner operation",
          "Charging EVs with electricity generated by fossil fuels may relocate pollution rather than eliminate it",
          "Power stations near urban areas produce more pollution than vehicle exhausts in the same locations",
          "The carbon footprint of an EV depends entirely on the electricity source used during manufacturing"
        ],
        ans: 1
      }
    ]
  },

  r3: {
    passages: [
      {
        title: "The Green Revolution: Feeding the World, at a Cost",
        sub: "History",
        qi: [0, 1, 2, 3, 4],
        content: "During the 1940s and 1950s, agricultural scientist Norman Borlaug developed new strains of wheat capable of dramatically higher yields under the right conditions. The movement that followed, known as the Green Revolution, transformed farming across South Asia, Latin America, and parts of Africa between the 1960s and 1980s. By combining new seed varieties with synthetic fertilizers, irrigation, and pesticides, it is credited with preventing widespread famine and supporting an additional billion people during a period of rapid population growth.\n\nThe immediate achievements were substantial. India, once heavily reliant on food aid from the United States, became a net grain exporter within a decade of adopting the new varieties. Between 1960 and 1990, global cereal production nearly doubled even as the world's population surged. Per capita food availability increased significantly in many developing regions, and mass starvation events that demographers had predicted failed to materialize on the scale once feared.\n\nHowever, the long-term costs have drawn increasing criticism. Heavy use of synthetic fertilizers degraded soil quality in many regions, while widespread pesticide application contaminated waterways and reduced biodiversity. Perhaps most concerning to contemporary food scientists is the genetic vulnerability it introduced: by replacing thousands of traditional seed varieties with a handful of high-yielding strains, the revolution narrowed the genetic base of the world's staple crops significantly. A single disease or climate-driven disruption can now threaten harvests on a scale that would have been impossible under more diverse systems.\n\nHistorians and agricultural economists today assess the Green Revolution as an instructive paradox — a genuine triumph of scientific ingenuity that averted mass suffering in the short term, yet whose structural legacies continue to generate fragilities in the global food system. The question it poses — whether technological solutions to human crises can address root causes or merely postpone them — remains deeply relevant."
      },
      {
        title: "The Habit Loop: How Behaviors Become Automatic",
        sub: "Life Sciences",
        qi: [5, 6, 7, 8, 9],
        content: "Every day, humans perform countless actions without conscious deliberation — brushing teeth, navigating familiar routes, reaching for a phone at the first sign of boredom. These automatic behaviors, known as habits, are the product of a neurological process that researchers have studied extensively over the past two decades.\n\nAt the center of habit formation is a brain structure called the basal ganglia, located deep within the cerebrum. Through a process researchers call 'chunking,' the basal ganglia encodes sequences of actions into a single automatic unit that can be triggered without conscious involvement. This is why a practiced pianist does not think about individual finger movements, and why drivers on familiar routes often arrive at their destination with little memory of the journey.\n\nThe mechanism researchers call the 'habit loop' consists of three elements: a cue that initiates the routine, the routine itself, and a reward that signals the brain to encode the pattern for future use. Brain imaging studies show that dopamine — a neurotransmitter associated with pleasure and motivation — is released both when a reward is received and, over time, in anticipation of it. Eventually, the cue alone triggers a dopamine response, reinforcing the behavior before any reward is experienced.\n\nWhat makes habits particularly resistant to change is that they are never truly erased from the brain — they are only overridden by new patterns. Effective habit change therefore relies not on eliminating an existing loop but on substituting a new routine in response to the same cue while keeping a similar reward. This insight has found applications in fields ranging from addiction treatment to organizational management and public health behavior change campaigns."
      },
      {
        title: "Losing Hurts More Than Winning: The Psychology of Loss Aversion",
        sub: "Social Sciences",
        qi: [10, 11, 12, 13, 14],
        content: "In the late 1970s, psychologists Daniel Kahneman and Amos Tversky published findings that challenged a foundational assumption of classical economics: that people make decisions by rationally weighing potential gains against potential losses. Their research revealed that losses feel psychologically more powerful than equivalent gains — a phenomenon they called loss aversion. In simple terms, the pain of losing twenty dollars feels more intense than the pleasure of finding the same amount.\n\nIn a series of experiments, Kahneman and Tversky demonstrated that people would take irrational risks to avoid losses they would never accept when the same outcome was framed as a potential gain. Participants were more willing to accept a risky gamble to avoid an outcome labeled a 'loss' than to secure one of identical expected value labeled a 'gain.' The framing alone — not the objective financial outcome — determined behavior.\n\nThe implications extend into virtually every domain of human decision-making. In financial markets, investors hold onto declining stocks far longer than rational calculation would recommend, unwilling to crystallize a loss by selling. In policy design, framing a benefit as 'avoiding a loss' rather than 'making a gain' consistently produces stronger behavioral responses. Health campaigns, tax compliance schemes, and energy conservation programs have all drawn on this insight.\n\nCritics have questioned how robustly the effect holds across different cultural and economic contexts, noting that some replication studies have found smaller effects than originally reported. Kahneman himself has acknowledged that behavioral economics has produced findings that are more context-dependent than early research suggested. Nevertheless, loss aversion remains one of the most frequently cited and practically influential concepts in the behavioral sciences, shaping how policymakers and marketers think about human choice."
      }
    ],
    qs: [
      {
        q: "What is the main argument of this passage?",
        opts: [
          "Norman Borlaug was the most important agricultural scientist of the twentieth century and deserves greater recognition",
          "The Green Revolution prevented short-term famine but introduced structural vulnerabilities that continue to affect global food security",
          "The primary failure of the Green Revolution was its inability to reach the poorest farming communities in developing nations",
          "Technological solutions to human problems are ultimately ineffective compared to political and economic approaches"
        ],
        ans: 1
      },
      {
        q: "The word 'vulnerable' in the third paragraph most nearly means:",
        opts: [
          "Dependent on international cooperation to maintain adequate levels of food production",
          "Exposed to potential harm in a way that is difficult to defend against",
          "Lacking the scientific resources required to adapt to changing agricultural conditions",
          "Stable in the short term but likely to decline without sustained investment"
        ],
        ans: 1
      },
      {
        q: "What can be inferred about India's agricultural situation before the Green Revolution?",
        opts: [
          "India produced sufficient grain but lacked the infrastructure to distribute it to its own population",
          "India was significantly reliant on imported food assistance to meet the basic needs of its people",
          "India had a productive agricultural sector but could not compete economically with international grain prices",
          "India had recently experienced a catastrophic famine that prompted the government to invite international expertise"
        ],
        ans: 1
      },
      {
        q: "Why does the author describe the reduction in genetic diversity as 'perhaps most concerning to contemporary food scientists'?",
        opts: [
          "To argue that biodiversity loss is a more immediate danger than soil degradation or water contamination",
          "To signal that this particular consequence may carry the most severe and far-reaching long-term risks",
          "To introduce evidence that contradicts the positive assessment of the Green Revolution made earlier in the passage",
          "To suggest that agricultural scientists were unaware of genetic risks when the new varieties were developed"
        ],
        ans: 1
      },
      {
        q: "What does the question posed in the final sentence most strongly suggest?",
        opts: [
          "The Green Revolution is now viewed by historians as a cautionary failure that should not serve as a model",
          "The challenges raised by the Green Revolution are specific to food science and have limited relevance elsewhere",
          "Whether large-scale technological interventions address underlying problems or merely delay them remains an important open question",
          "A second, more carefully designed Green Revolution is needed to correct the problems created by the first"
        ],
        ans: 2
      },
      {
        q: "What is the primary purpose of this passage?",
        opts: [
          "To argue that all human behavior is ultimately automatic and therefore not subject to meaningful conscious control",
          "To explain the neurological basis of habit formation and what it reveals about how habits can be modified",
          "To describe the role of the basal ganglia within the broader architecture and function of the human brain",
          "To compare the effectiveness of different behavioral therapies for treating compulsive and habitual disorders"
        ],
        ans: 1
      },
      {
        q: "As used in the passage, 'chunking' most nearly refers to:",
        opts: [
          "The repeated physical actions that gradually strengthen neural connections within the basal ganglia",
          "The tendency of the brain to categorize unconscious behaviors according to their emotional associations",
          "The process by which the brain compresses a sequence of actions into a single retrievable automatic unit",
          "A research technique used to isolate and observe individual components of habitual behavior in controlled conditions"
        ],
        ans: 2
      },
      {
        q: "What can be inferred from the passage about why habits are difficult to change?",
        opts: [
          "The brain considers all learned behaviors equally important and is reluctant to discard any of them",
          "People attempting to break habits typically fail to identify an alternative routine that provides a similar reward",
          "Because habits remain encoded in the brain even without active practice, familiar cues can reactivate them at any time",
          "The dopamine response associated with habitual cues gradually weakens over time without ever fully disappearing"
        ],
        ans: 2
      },
      {
        q: "Why does the author mention both a pianist and a driver in the second paragraph?",
        opts: [
          "To argue that professionally trained individuals are significantly more likely to develop strong automatic habits",
          "To provide familiar, concrete examples of how fully automatic some habits can become through repeated practice",
          "To contrast habits involving physical skill with those involving spatial navigation and memory",
          "To suggest that chunking operates differently depending on whether a habit involves movement or spatial orientation"
        ],
        ans: 1
      },
      {
        q: "What does the passage's final sentence most strongly suggest about how habit change works?",
        opts: [
          "Successful habit change depends on structuring surrounding conditions so that existing cues lead to new preferred routines",
          "Habit change is most effectively achieved by gradually limiting a person's exposure to triggering cues",
          "The most critical step in breaking a habit is identifying and permanently removing the reward that sustains it",
          "Effective habit change programs require professional behavioral guidance to produce results outside laboratory settings"
        ],
        ans: 0
      },
      {
        q: "What is the main argument of this passage?",
        opts: [
          "Kahneman and Tversky conclusively proved that classical economics provides a fundamentally false account of human behavior",
          "Loss aversion is a well-supported psychological tendency with broad practical applications, though its strength varies by context",
          "Financial decisions are primarily driven by emotional factors, making all standard economic models unreliable in practice",
          "Loss aversion is primarily a financial phenomenon with limited relevance to everyday personal or social decisions"
        ],
        ans: 1
      },
      {
        q: "The word 'framing' in the second paragraph most nearly means:",
        opts: [
          "Formally structuring an experiment so that all variables are controlled and can be isolated for analysis",
          "Presenting information in a particular way that shapes how it is perceived and responded to",
          "Adjusting the expected monetary value of options so that all participants face equivalent financial outcomes",
          "Identifying in advance the psychological biases likely to influence a research participant's choices"
        ],
        ans: 1
      },
      {
        q: "What can be inferred about why investors hold onto declining stocks longer than is financially rational?",
        opts: [
          "They believe that patience is always rewarded in financial markets over a long enough investment horizon",
          "They are more concerned about the judgments of other investors than about their own portfolio performance",
          "Selling a declining stock requires accepting a real loss, which feels more painful than preserving a theoretical chance of recovery",
          "They systematically overestimate the probability that a declining stock will return to its original purchase price"
        ],
        ans: 2
      },
      {
        q: "Why does the author include examples from health campaigns, tax compliance, and energy conservation in the third paragraph?",
        opts: [
          "To argue that loss aversion is more powerful than any other cognitive bias studied by behavioral researchers",
          "To suggest that policymakers discovered loss aversion independently of academic behavioral economics research",
          "To demonstrate how widely the principle of loss aversion has been applied in real-world contexts beyond finance",
          "To contrast the effectiveness of loss-framed messaging with the failure of traditional public information campaigns"
        ],
        ans: 2
      },
      {
        q: "What does Kahneman's acknowledgment in the final paragraph most strongly suggest?",
        opts: [
          "The field of behavioral economics has been severely damaged by widespread failure to replicate its foundational findings",
          "Loss aversion is not a genuine psychological effect and was the product of flawed experimental design",
          "Even well-established psychological findings should be understood as context-dependent and may not apply universally",
          "Researchers who continue to cite early behavioral economics findings should be considered scientifically unreliable"
        ],
        ans: 2
      }
    ]
  },

  w1: [
    {
      ctx: "What is one benefit of spending time outdoors?",
      words: ["mood", "improves", "time", "Spending", "outdoors", "your"],
      ans: "Spending time outdoors improves your mood"
    },
    {
      ctx: "What makes a good story hard to put down?",
      words: ["characters", "draw", "Strong", "story", "into", "readers", "the"],
      ans: "Strong characters draw readers into the story"
    },
    {
      ctx: "What should you do when you disagree with someone?",
      words: ["calmly", "Try", "your", "explain", "to", "views"],
      ans: "Try to explain your views calmly"
    },
    {
      ctx: "How can someone become a better public speaker?",
      words: ["and", "Practice", "slowly", "clearly", "speaking"],
      ans: "Practice speaking clearly and slowly"
    },
    {
      ctx: "What is one reason people enjoy listening to music?",
      words: ["helps", "them", "It", "and", "focus", "relax"],
      ans: "It helps them relax and focus"
    },
    {
      ctx: "What is one thing to focus on when applying for a new job?",
      words: ["your", "to", "relevant", "highlight", "experience", "Try"],
      ans: "Try to highlight your relevant experience"
    },
    {
      ctx: "How do you approach important decisions that cannot be rushed?",
      words: ["avoid", "too", "quickly", "I", "to", "try", "deciding"],
      ans: "I try to avoid deciding too quickly"
    },
    {
      ctx: "What is one simple habit that can improve your sleep quality?",
      words: ["before", "screen", "your", "Reduce", "bedtime", "time"],
      ans: "Reduce your screen time before bedtime"
    },
    {
      ctx: "How do you stay organized at work or school?",
      words: ["start", "I", "a", "each", "with", "list", "day"],
      ans: "I start each day with a list"
    },
    {
      ctx: "What concern do you have about working excessive hours?",
      words: ["always", "productivity", "does", "improve", "not", "Overworking"],
      ans: "Overworking does not always improve productivity"
    }
  ],

  w2: {
    situation: "You recently purchased a second-hand laptop from an online marketplace. The seller's listing described the battery as being in 'good condition' and stated it lasted approximately five hours on a single charge. After receiving the laptop and using it for three days, you discovered that the battery drains completely within ninety minutes. You attempted to contact the seller twice through the platform's messaging system but received no response. You are now writing to the marketplace's customer support team.",
    tasks: [
      "Describe the specific issue with the battery, including how it differs from what was stated in the seller's listing.",
      "Explain the steps you have already taken to try to resolve the issue and what the outcome was.",
      "Request a specific resolution — either a partial refund reflecting the actual condition of the item, or the right to return it for a full refund."
    ],
    toLine: "support@marketplacehub.com",
    subLine: "Complaint Regarding Misrepresented Laptop Battery — Recent Purchase",
    range: [80, 120],
    rubric: "A buyer writing a professional email to a marketplace customer support team reporting that an item was significantly misrepresented in its listing, explaining the issue and prior contact attempts, and requesting a specific resolution."
  },

  w3: {
    course: "Introduction to Psychology",
    prof: {
      name: "Prof. Kim",
      msg: "This week we are examining a classic question in motivation research: are people more effectively driven by external rewards and incentives — known as extrinsic motivation — or by internal factors such as personal interest, autonomy, and a sense of purpose — known as intrinsic motivation? Research in this area has produced some surprising results. Which type of motivation do you believe leads to more sustained effort and better long-term outcomes, and why?"
    },
    sa: {
      name: "Zara",
      txt: "I believe intrinsic motivation is far more powerful in the long run. Research by Deci and Ryan — the foundation of Self-Determination Theory — consistently shows that people who engage with a task because they find it meaningful persist longer, perform more creatively, and experience greater well-being. External rewards can actually undermine intrinsic motivation over time, a finding known as the overjustification effect. Once you remove the reward, performance often drops below where it started."
    },
    sb: {
      name: "Leo",
      txt: "Intrinsic motivation sounds ideal, but in practice most people also need external incentives to get started or stay consistent — especially with tasks they do not naturally enjoy. Deadlines, bonuses, and performance reviews exist because they work. I think the most effective approach is not choosing one over the other but combining them: use external incentives to initiate behavior while gradually building conditions that allow intrinsic motivation to develop."
    },
    inst: "Share your own position on this debate. Support your argument with at least one specific reason or real-world example. Your response should be between 100 and 150 words.",
    range: [100, 150],
    rubric: "Student contributing to a discussion on whether intrinsic or extrinsic motivation is more effective for producing sustained effort and better long-term outcomes."
  }
};
