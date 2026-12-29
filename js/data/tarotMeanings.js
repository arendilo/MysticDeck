// Complete 78-Card Rider-Waite Tarot Meanings Database for MysticDeck
// Exposes window.ArcanaTarotMeanings for lookup by name_short or normalized card name (compatible with file:// & http://)

const TAROT_MEANINGS_LIST = [
  // ==================== MAJOR ARCANA (22) ====================
  {
    name_short: "ar00",
    name: "The Fool",
    upright: {
      summary: "New beginnings, innocence, spontaneous energy, and taking a leap of faith.",
      career: "A fresh project, role, or study path is opening up—stay curious and welcome new opportunities with optimism.",
      relationship: "Be open to a fresh start or honest vulnerability; let curiosity guide your connections without overthinking.",
      wellbeing: "Release perfectionism and excessive worry. Give yourself permission to learn as you go."
    },
    reversed: {
      summary: "Hesitation, recklessness, or holding back out of fear of the unknown.",
      career: "Slow down before making impulsive career moves. Review details and prepare a realistic plan first.",
      relationship: "Emotional hesitation or fear of commitment may be creating distance. Speak honestly about what feels safe.",
      wellbeing: "Do not let fear of making mistakes keep you stuck. Ground yourself before choosing your next step."
    }
  },
  {
    name_short: "ar01",
    name: "The Magician",
    upright: {
      summary: "Manifestation, resourcefulness, focused willpower, and turning ideas into action.",
      career: "You already have the skills and tools to succeed—channel your focus into one clear goal and start building.",
      relationship: "Clear communication and intentional effort deepen your bond. Express what you truly want.",
      wellbeing: "You hold the power to shape your daily habits. Align your thoughts, energy, and routines."
    },
    reversed: {
      summary: "Scattered energy, self-doubt, untapped potential, or unclear intentions.",
      career: "Procrastination or juggling too many tasks may dilute your impact. Narrow your priorities and check for blind spots.",
      relationship: "Mixed signals or unspoken expectations can cause misunderstanding. Watch actions alongside words.",
      wellbeing: "Reconnect with your sense of agency. Small, consistent habits rebuild confidence faster than over-planning."
    }
  },
  {
    name_short: "ar02",
    name: "The High Priestess",
    upright: {
      summary: "Intuition, inner stillness, hidden wisdom, and trusting what lies beneath the surface.",
      career: "Observe before acting—your instincts about a team, project, or study path are worth listening to.",
      relationship: "Give space for emotional depth and quiet understanding. Not everything needs to be rushed or explained immediately.",
      wellbeing: "Step back from external noise. Journaling, meditation, or quiet solitude restores your inner clarity."
    },
    reversed: {
      summary: "Disconnected intuition, ignored red flags, or keeping feelings bottled up.",
      career: "Second-guessing yourself or hiding information could hold you back. Verify facts and seek clear feedback.",
      relationship: "Secrets or unspoken assumptions may blur trust. Invite gentle, transparent conversation.",
      wellbeing: "Notice when constant busyness drowns out your inner voice. Slow down enough to hear what you truly need."
    }
  },
  {
    name_short: "ar03",
    name: "The Empress",
    upright: {
      summary: "Abundance, nurturing energy, creativity, and steady organic growth.",
      career: "Creative projects and collaborative environments flourish now. Invest care in ideas with long-term value.",
      relationship: "Warmth, affection, and mutual care deepen your bonds. Offer support while also letting yourself receive it.",
      wellbeing: "Prioritize comfort, rest, and sensory nourishment—time in nature or simple pleasures replenish your energy."
    },
    reversed: {
      summary: "Creative blocks, over-giving, or neglecting your own needs while caring for others.",
      career: "You may feel creatively drained or uninspired. Step back from forcing output and give yourself breathing room.",
      relationship: "Check for imbalance between giving and receiving. Healthy boundaries keep care from turning into exhaustion.",
      wellbeing: "Make yourself a priority again. Self-care is not selfish—it is how you restore your vitality."
    }
  },
  {
    name_short: "ar04",
    name: "The Emperor",
    upright: {
      summary: "Structure, steady leadership, discipline, and building reliable foundations.",
      career: "Clear systems, schedules, and decisive leadership bring strong progress in work or studies.",
      relationship: "Consistency, dependability, and clear boundaries foster lasting trust and security.",
      wellbeing: "Simple daily routines and firm boundaries around rest will help you feel grounded and calm."
    },
    reversed: {
      summary: "Rigidity, control struggles, or lack of structure creating frustration.",
      career: "Micromanaging or resisting feedback slows growth. Balance discipline with flexibility when plans shift.",
      relationship: "Power struggles or emotional stiffness may create tension. Soften your tone and stay open to compromise.",
      wellbeing: "Release the pressure to control every outcome. Make room for play and spontaneity alongside routine."
    }
  },
  {
    name_short: "ar05",
    name: "The Hierophant",
    upright: {
      summary: "Tradition, mentorship, shared values, and structured learning.",
      career: "Guidance from a mentor, formal course, or proven method can accelerate your growth right now.",
      relationship: "Shared beliefs and long-term commitment take focus. Talk openly about values and expectations.",
      wellbeing: "Comforting rituals, supportive communities, or mindful traditions bring steadiness to your mind."
    },
    reversed: {
      summary: "Questioning outdated rules, carving your own path, or feeling boxed in by expectations.",
      career: "Conventional approaches may feel limiting. Explore an alternative learning style or innovative workflow carefully.",
      relationship: "Expectations from family or society may weigh on you. Define what healthy commitment means to you personally.",
      wellbeing: "Let go of 'shoulds' that do not fit who you are becoming. Honor your authentic inner compass."
    }
  },
  {
    name_short: "ar06",
    name: "The Lovers",
    upright: {
      summary: "Meaningful connection, harmony, and choosing in alignment with your core values.",
      career: "Strong partnerships or collaborations thrive. Make sure your commitments match what genuinely matters to you.",
      relationship: "Deep mutual understanding, affection, and shared purpose highlight your connections.",
      wellbeing: "Check whether your daily choices honor your true self. Inner harmony grows when actions match values."
    },
    reversed: {
      summary: "Inner conflict, misalignment of values, or avoiding an important decision.",
      career: "A project or partnership may feel out of sync. Pause to clarify your non-negotiables before agreeing.",
      relationship: "Miscommunication or emotional imbalance needs attention. Honest dialogue helps restore fairness.",
      wellbeing: "Notice where you are saying yes out of obligation. Reclaim peace by choosing with self-respect."
    }
  },
  {
    name_short: "ar07",
    name: "The Chariot",
    upright: {
      summary: "Determination, forward momentum, self-control, and overcoming obstacles through focus.",
      career: "Stay committed to your target—disciplined effort and confidence will carry you past current hurdles.",
      relationship: "Move forward with intention and clear direction, balancing your heart with steady judgment.",
      wellbeing: "Channel restless energy into purposeful movement or one achievable goal at a time."
    },
    reversed: {
      summary: "Scattered direction, stalled momentum, or pushing ahead without alignment.",
      career: "Take your foot off the gas long enough to check your map. Realigning your focus prevents wasted effort.",
      relationship: "Conflicting pace or goals may cause friction. Slow down and check if you are heading the same way.",
      wellbeing: "Avoid forcing productivity when depleted. Rest and refocus before restarting."
    }
  },
  {
    name_short: "ar08",
    name: "Strength",
    upright: {
      summary: "Quiet courage, patience, compassion, and inner resilience under pressure.",
      career: "Handle challenging tasks or difficult conversations with calm diplomacy rather than force.",
      relationship: "Empathy, gentle patience, and steady reassurance build deeper emotional safety.",
      wellbeing: "Meet difficult emotions with kindness instead of resistance. Softness is a real form of strength."
    },
    reversed: {
      summary: "Self-doubt, impatience, or emotional fatigue testing your resilience.",
      career: "Burnout or frustration may shake your confidence. Remember past wins and pace yourself.",
      relationship: "Reactive moments can strain trust. Pause to regulate your feelings before responding.",
      wellbeing: "Ease up on self-criticism. Rest and gentle self-compassion will rebuild your inner steadiness."
    }
  },
  {
    name_short: "ar09",
    name: "The Hermit",
    upright: {
      summary: "Introspection, quiet guidance, solitude, and searching for deeper truth.",
      career: "Independent research, focused study, or stepping back to reflect will clarify your next career move.",
      relationship: "Healthy personal space brings insight into what you need from your connections.",
      wellbeing: "Give yourself uninterrupted quiet time to recharge. Answers surface more easily when you slow down."
    },
    reversed: {
      summary: "Unhealthy isolation, loneliness, or avoiding reflection by staying distracted.",
      career: "Working completely alone may slow progress—reach out to a trusted peer or mentor for perspective.",
      relationship: "Withdrawing too far can make loved ones feel shut out. Share even a small update about how you feel.",
      wellbeing: "Notice the difference between restorative solitude and lonely withdrawal. Gentle connection helps."
    }
  },
  {
    name_short: "ar10",
    name: "Wheel of Fortune",
    upright: {
      summary: "Turning points, changing cycles, fresh momentum, and unexpected opportunities.",
      career: "A shift in circumstances favors progress—stay adaptable and ready to step into timely openings.",
      relationship: "A relationship may enter a brighter or more dynamic chapter. Welcome natural growth and change.",
      wellbeing: "Remember that every season moves forward. Ride changing moods with openness rather than fear."
    },
    reversed: {
      summary: "Temporary delays, resistance to change, or feeling caught in a repeating pattern.",
      career: "External delays may frustrate your timeline. Focus on what stays within your control and adjust patiently.",
      relationship: "Recurring arguments or old habits need conscious breaking. Try responding differently this time.",
      wellbeing: "Accept what you cannot rush right now. Flexibility lowers stress during uncertain transitions."
    }
  },
  {
    name_short: "ar11",
    name: "Justice",
    upright: {
      summary: "Fairness, accountability, truth, and balanced cause-and-effect.",
      career: "Careful evaluation, integrity, and well-documented effort lead to fair recognition or decisions.",
      relationship: "Honesty, mutual accountability, and balanced effort keep your connections respectful.",
      wellbeing: "Seek equilibrium between work, rest, and emotional honesty. Clear choices lighten mental weight."
    },
    reversed: {
      summary: "Imbalance, unfairness, avoidance of accountability, or biased judgment.",
      career: "Double-check contracts, grades, or workload distribution to ensure things are genuinely fair.",
      relationship: "Notice if blame is overshadowing empathy. Own your part while maintaining fair expectations.",
      wellbeing: "Let go of harsh self-judgment—or unrealistic excuses. Honest balance helps you move forward cleanly."
    }
  },
  {
    name_short: "ar12",
    name: "The Hanged Man",
    upright: {
      summary: "Pause, surrender, patience, and seeing a situation from a completely new angle.",
      career: "A deliberate pause helps uncover smarter solutions. Do not force a deadline before the timing fits.",
      relationship: "Letting go of fixed assumptions reveals fresh empathy for the other person's viewpoint.",
      wellbeing: "Rest in the pause instead of fighting it. Stillness can reset your perspective when you feel stuck."
    },
    reversed: {
      summary: "Stalling, impatience during delays, or refusing to release an outdated viewpoint.",
      career: "Indecision or over-analyzing may prolong stagnation. Decide on one small step to test momentum.",
      relationship: "Holding onto one-sided sacrifices builds resentment. Ask whether your needs are being honored.",
      wellbeing: "Stop draining energy resisting the present moment. Acceptance opens the door to relief."
    }
  },
  {
    name_short: "ar13",
    name: "Death",
    upright: {
      summary: "Transformation, closure, shedding old chapters, and making room for renewal.",
      career: "An outdated role, method, or phase is concluding so a more aligned path can begin.",
      relationship: "Letting go of old patterns or past hurts creates space for healthier connection.",
      wellbeing: "Release habits or expectations you have outgrown. Endings clear space for gentle rebirth."
    },
    reversed: {
      summary: "Resisting necessary change, clinging to the familiar, or slow inner transition.",
      career: "Holding onto an unworkable plan delays better options. Take one practical step toward adaptation.",
      relationship: "Fear of letting go may prolong lingering tension. Honest closure brings peace to both sides.",
      wellbeing: "Give yourself permission to grieve what is changing. Moving slowly is still moving forward."
    }
  },
  {
    name_short: "ar14",
    name: "Temperance",
    upright: {
      summary: "Balance, moderation, patience, and harmoniously blending different priorities.",
      career: "Steady pacing and thoughtful collaboration produce smoother, more sustainable results than rushing.",
      relationship: "Calm compromise, active listening, and emotional balance strengthen long-term harmony.",
      wellbeing: "Aim for gentle moderation in sleep, work, and stimulation. Inner peace thrives in equilibrium."
    },
    reversed: {
      summary: "Excess, impatience, or feeling stretched thin by competing demands.",
      career: "Overcommitting or perfectionism disrupts workflow. Trim unnecessary tasks to restore focus.",
      relationship: "All-or-nothing reactions can escalate small issues. Step back to regain perspective first.",
      wellbeing: "Watch for extremes in energy or habits. Small recalibrations quickly steady your mood."
    }
  },
  {
    name_short: "ar15",
    name: "The Devil",
    upright: {
      summary: "Unhealthy attachments, feeling trapped by habits, or giving away personal power.",
      career: "Notice if overwork, status pressure, or fear of change is keeping you in a draining routine.",
      relationship: "Watch for codependency, jealousy, or intense patterns that limit freedom and peace.",
      wellbeing: "Spot the habits or self-critical loops stealing your calm. Awareness is the first step toward freedom."
    },
    reversed: {
      summary: "Breaking free, reclaiming control, and releasing limiting patterns or attachments.",
      career: "You are ready to step out of toxic workloads or limiting beliefs. Set firmer professional boundaries.",
      relationship: "Untangling unhealthy dynamics restores independence and clearer mutual respect.",
      wellbeing: "Celebrate every small step away from draining habits. You are more free than you realized."
    }
  },
  {
    name_short: "ar16",
    name: "The Tower",
    upright: {
      summary: "Sudden disruption, unexpected truths, and shaking loose fragile foundations.",
      career: "A surprising shake-up forces a necessary reset—stay calm and rebuild on something more honest.",
      relationship: "Hidden tensions may surface abruptly. Though uncomfortable, honesty clears the way for truth.",
      wellbeing: "When plans crumble unexpectedly, focus on basic grounding: breath, rest, and steady support."
    },
    reversed: {
      summary: "Narrowly avoiding crisis, delaying inevitable change, or quietly reconstructing.",
      career: "Address small structural cracks before they grow. Proactive adjustments prevent bigger setbacks.",
      relationship: "Holding back hard truths only prolongs discomfort. Address issues gently before pressure builds.",
      wellbeing: "Let go of bracing for disaster. Change can happen gradually and safely when you meet it early."
    }
  },
  {
    name_short: "ar17",
    name: "The Star",
    upright: {
      summary: "Hope, renewal, inspiration, quiet faith, and gentle healing after a tough season.",
      career: "Fresh inspiration and long-term optimism return. Keep investing in work that feels meaningful.",
      relationship: "Openness, sincerity, and renewed trust bring a calm, healing warmth to your connections.",
      wellbeing: "Breathe deeply and allow yourself to heal. Better days are quietly taking shape around you."
    },
    reversed: {
      summary: "Discouragement, low faith in the future, or feeling creatively drained.",
      career: "Doubt may dim your enthusiasm—reconnect with the original 'why' behind your goals.",
      relationship: "Old disappointments can color how you see someone new. Move gently and rebuild trust step by step.",
      wellbeing: "Do not force positivity when tired. Small moments of comfort slowly restore genuine hope."
    }
  },
  {
    name_short: "ar18",
    name: "The Moon",
    upright: {
      summary: "Uncertainty, heightened intuition, vivid dreams, and navigating unclear territory.",
      career: "Not all facts are visible yet—avoid rushing major decisions and verify key assumptions carefully.",
      relationship: "Feelings may feel foggy or heightened. Ask clarifying questions instead of assuming the worst.",
      wellbeing: "Notice anxiety-driven stories versus real evidence. Journaling helps untangle nighttime worries."
    },
    reversed: {
      summary: "Fog lifting, clarity returning, facing hidden fears, and seeing things honestly.",
      career: "Misunderstandings begin to clear. Trust concrete facts and move ahead with grounded confidence.",
      relationship: "Honest conversations dissolve confusion and unnecessary suspicion.",
      wellbeing: "Naming your fears takes away their power. Emotional clarity returns one breath at a time."
    }
  },
  {
    name_short: "ar19",
    name: "The Sun",
    upright: {
      summary: "Joy, vitality, clarity, warmth, and well-earned success.",
      career: "Strong momentum, visible achievement, and positive energy illuminate your work or studies.",
      relationship: "Warmth, playfulness, and genuine honesty bring light and ease into your connections.",
      wellbeing: "Soak in what feels good today. Simple joy, sunlight, and gratitude boost your vitality."
    },
    reversed: {
      summary: "Clouded optimism, temporary dips in confidence, or overlooking small wins.",
      career: "Progress is still happening even if delayed or less flashy than hoped. Give yourself credit.",
      relationship: "Minor misunderstandings can dim warmth—clear the air lightly rather than dwelling on them.",
      wellbeing: "You do not have to feel bright every hour. Gentle kindness helps your spark return naturally."
    }
  },
  {
    name_short: "ar20",
    name: "Judgement",
    upright: {
      summary: "Awakening, honest reflection, answering a deeper calling, and rising renewed.",
      career: "A pivotal realization clarifies your purpose. Apply lessons from past work toward a bolder next chapter.",
      relationship: "Forgiveness and honest evaluation help renew or redefine important connections.",
      wellbeing: "Release outdated guilt and honor how much you have grown. You are ready for a fresh chapter."
    },
    reversed: {
      summary: "Self-doubt, harsh inner judgment, or ignoring a quiet nudge to evolve.",
      career: "Fear of criticism may hold back your next step. Trust what you have learned from experience.",
      relationship: "Replaying past mistakes blocks healing. Choose either honest repair or peaceful release.",
      wellbeing: "Trade harsh self-criticism for curious reflection. Growth blooms more easily in kindness."
    }
  },
  {
    name_short: "ar21",
    name: "The World",
    upright: {
      summary: "Completion, wholeness, fulfillment, and graduating into a broader chapter.",
      career: "A major goal or milestone reaches completion—celebrate your achievement before setting the next.",
      relationship: "A deep sense of harmony, appreciation, and mutual fulfillment surrounds your bonds.",
      wellbeing: "Pause to honor how far you have come. Integration and gratitude anchor lasting peace."
    },
    reversed: {
      summary: "Loose ends, delayed closure, or stopping just short of finishing well.",
      career: "Tie up unfinished details rather than abandoning a nearly completed project.",
      relationship: "Unresolved conversations prevent clean closure or progression. Address the final piece gently.",
      wellbeing: "Do not rush past incomplete feelings. Finishing small loops frees up meaningful mental space."
    }
  },

  // ==================== SUIT OF WANDS (14) ====================
  {
    name_short: "waac",
    name: "Ace of Wands",
    upright: {
      summary: "A fresh spark of inspiration, creative momentum, and exciting potential.",
      career: "A new idea, project, or study passion begs to be started—take bold first action while energy is high.",
      relationship: "Fresh enthusiasm and chemistry brighten your connections. Bring playful spontaneity forward.",
      wellbeing: "Follow what makes you feel genuinely alive today. Creative expression refreshes your spirit."
    },
    reversed: {
      summary: "Creative delays, low motivation, or hesitating before launching an idea.",
      career: "Refine your plan before jumping in. Waiting briefly can strengthen your final approach.",
      relationship: "Energy may feel flat or out of sync—share honest feelings without forcing intensity.",
      wellbeing: "Low spark often signals fatigue. Rest first so passion returns naturally."
    }
  },
  {
    name_short: "wa02",
    name: "Two of Wands",
    upright: {
      summary: "Future planning, expanding horizons, and weighing exciting possibilities.",
      career: "Think bigger—map out long-term goals and consider stepping beyond your familiar comfort zone.",
      relationship: "Shared future plans or fresh adventures strengthen connection when discussed openly.",
      wellbeing: "Balance dreaming ahead with grounded steps today so ambition feels energizing, not overwhelming."
    },
    reversed: {
      summary: "Playing it too safe, fear of change, or lacking a clear direction.",
      career: "Indecision keeps promising options on hold. Compare trade-offs honestly and commit to exploring one.",
      relationship: "Fear of vulnerability or distance may hold back growth. Clarify what both of you expect.",
      wellbeing: "Give yourself permission to want more without pressuring yourself to figure everything out at once."
    }
  },
  {
    name_short: "wa03",
    name: "Three of Wands",
    upright: {
      summary: "Expansion, foresight, progress unfolding, and waiting for early efforts to pay off.",
      career: "Projects are gaining reach—collaborate widely and keep an eye on growing opportunities.",
      relationship: "Patience and forward vision help connections mature beyond early uncertainty.",
      wellbeing: "Trust that seeds you already planted are growing, even before results are fully visible."
    },
    reversed: {
      summary: "Frustrating delays, obstacles in plans, or needing to rethink a wider strategy.",
      career: "Expect minor timeline shifts or logistical snags. Double-check details and stay adaptable.",
      relationship: "Misaligned expectations about timing can cause tension. Check in gently and stay realistic.",
      wellbeing: "Let go of constant outcome-checking. Anchor your calm in the present moment."
    }
  },
  {
    name_short: "wa04",
    name: "Four of Wands",
    upright: {
      summary: "Celebration, stability, homecoming, and joyful milestones shared with others.",
      career: "Mark your recent progress and appreciate supportive teammates or study partners.",
      relationship: "Warmth, harmony, and shared milestones make your relationships feel safe and festive.",
      wellbeing: "Create a cozy space and celebrate small wins. Belonging and joy restore your energy."
    },
    reversed: {
      summary: "Shaky stability, minor tensions at home, or overlooking personal achievements.",
      career: "Team misalignment or missed celebration may lower morale. Pause to acknowledge effort.",
      relationship: "Small domestic tensions call for patience and clear communication rather than avoidance.",
      wellbeing: "Build small pockets of comfort into your day even when surroundings feel unsettled."
    }
  },
  {
    name_short: "wa05",
    name: "Five of Wands",
    upright: {
      summary: "Friendly rivalry, scattered opinions, friction, and competing energies.",
      career: "Different ideas may clash—channel debate constructively instead of taking pushback personally.",
      relationship: "Minor misunderstandings or pride-driven arguments need calm listening, not scoring points.",
      wellbeing: "Notice when external noise drains you. Step away from unnecessary drama to preserve peace."
    },
    reversed: {
      summary: "Resolving conflict, avoiding tension, or stepping back from draining competition.",
      career: "Shared clarity replaces friction—now is a good time to unify goals and align roles.",
      relationship: "Cooling tempers open the door to compromise. Address quiet resentments before they linger.",
      wellbeing: "Release internal tension and competing self-expectations. Not every battle needs your energy."
    }
  },
  {
    name_short: "wa06",
    name: "Six of Wands",
    upright: {
      summary: "Recognition, confidence, visible victory, and well-earned encouragement.",
      career: "Your effort stands out—accept praise gracefully and share credit with those who helped.",
      relationship: "Mutual admiration and cheering each other on bring uplifting momentum to your bond.",
      wellbeing: "Acknowledge how far you have come. Healthy pride fuels steady confidence."
    },
    reversed: {
      summary: "Delayed recognition, self-doubt, or tying self-worth too tightly to applause.",
      career: "Do not let quiet feedback discourage you. Evaluate progress by your own solid standards.",
      relationship: "Check whether pride or unmet need for validation is affecting how you connect.",
      wellbeing: "Validate yourself from within instead of waiting for outside approval to feel enough."
    }
  },
  {
    name_short: "wa07",
    name: "Seven of Wands",
    upright: {
      summary: "Standing your ground, perseverance, and defending what you have built.",
      career: "Competition or extra demands may test you—hold firm to your principles and priorities.",
      relationship: "Protect healthy boundaries calmly without turning every disagreement into a wall.",
      wellbeing: "Pace your stamina. You do not need to defend yourself against every minor opinion."
    },
    reversed: {
      summary: "Feeling overwhelmed, exhausted from defending, or ready to yield wisely.",
      career: "Pick the hills worth climbing and delegate or release drains that are not essential.",
      relationship: "Letting down excessive defensiveness invites gentler, safer dialogue.",
      wellbeing: "Rest when you feel stretched thin. Stepping back can be wiser than pushing harder."
    }
  },
  {
    name_short: "wa08",
    name: "Eight of Wands",
    upright: {
      summary: "Swift movement, clear communication, fast progress, and aligned momentum.",
      career: "Expect quick replies, rapid progress, or sudden opportunities—stay organized and responsive.",
      relationship: "Honest messages and energetic warmth bring quick clarity and closer connection.",
      wellbeing: "Enjoy the brisk momentum while pausing briefly to breathe so excitement does not become stress."
    },
    reversed: {
      summary: "Delays, mixed messages, slowed pace, or rushing prematurely.",
      career: "Double-check emails, deadlines, and logistics to prevent preventable missteps.",
      relationship: "Slow down rapid assumptions—confirm what was actually meant before reacting.",
      wellbeing: "Frustration eases when you accept a slower pace today instead of forcing speed."
    }
  },
  {
    name_short: "wa09",
    name: "Nine of Wands",
    upright: {
      summary: "Resilience, grit, cautious boundaries, and staying strong near the finish line.",
      career: "You may feel weary, yet you are closer to completion than it seems—protect your remaining focus.",
      relationship: "Past hurt may make you guarded. Keep healthy boundaries while allowing trusted people close.",
      wellbeing: "Acknowledge how tired you are and prioritize recovery alongside perseverance."
    },
    reversed: {
      summary: "Fatigue, stubbornly carrying everything alone, or needing real rest.",
      career: "Refusing help slows recovery. Share the load or renegotiate unrealistic timelines.",
      relationship: "Letting old armor soften gently creates room for genuine reassurance.",
      wellbeing: "Rest is not giving up—it is how you regain strength to keep going sustainably."
    }
  },
  {
    name_short: "wa10",
    name: "Ten of Wands",
    upright: {
      summary: "Heavy burden, overcommitment, and carrying more than your share.",
      career: "Your plate may be overflowing—prioritize essentials and stop saying yes to extra tasks.",
      relationship: "Unspoken responsibilities can weigh down warmth. Ask for support and share the load.",
      wellbeing: "Notice the tension in your body from trying to carry everything alone. Put down one thing today."
    },
    reversed: {
      summary: "Releasing pressure, delegating, or realizing you cannot keep pushing like this.",
      career: "Simplify processes, drop low-value commitments, and ask clearly for assistance.",
      relationship: "Shared effort restores ease when you speak openly about feeling overloaded.",
      wellbeing: "Lightening your load brings immediate relief. You do not have to earn rest through exhaustion."
    }
  },
  {
    name_short: "wapa",
    name: "Page of Wands",
    upright: {
      summary: "Enthusiastic curiosity, playful exploration, and encouraging news.",
      career: "A fresh topic, creative brief, or learning opportunity sparks genuine excitement—explore it openly.",
      relationship: "Lighthearted energy, flirtation, or shared curiosity keeps connections lively.",
      wellbeing: "Follow a small hobby or curiosity purely for fun today."
    },
    reversed: {
      summary: "Restless distraction, half-finished ideas, or hesitation to try something new.",
      career: "Narrow scattered sparks into one manageable experiment before starting another.",
      relationship: "Hot-and-cold signals may confuse others. Be consistent about your intentions.",
      wellbeing: "Take a brief pause from overstimulation to rediscover what truly excites you."
    }
  },
  {
    name_short: "wakn",
    name: "Knight of Wands",
    upright: {
      summary: "Bold passion, daring action, adventure, and fearless momentum.",
      career: "Step forward decisively on bold ideas, while keeping a quick checklist for follow-through.",
      relationship: "Charisma, passion, and spontaneous gestures bring strong sparks and excitement.",
      wellbeing: "Move your body and embrace energetic flow, remembering to cool down and rest afterward."
    },
    reversed: {
      summary: "Impulsiveness, impatience, scattered drive, or burning hot then fading quickly.",
      career: "Slow down before leaping into risky commitments—verify details and finish what you started.",
      relationship: "Unpredictable pace or quick temper may destabilize trust. Steady consistency helps.",
      wellbeing: "Ground excess restlessness with deep breathing or steady routines."
    }
  },
  {
    name_short: "waqu",
    name: "Queen of Wands",
    upright: {
      summary: "Warm confidence, magnetic independence, creativity, and courageous leadership.",
      career: "Lead visibly and trust your creative voice—your enthusiasm naturally inspires others.",
      relationship: "Authenticity, warmth, and strong self-worth attract balanced, joyful connections.",
      wellbeing: "Step into self-belief and protect the spaces that let your natural energy shine."
    },
    reversed: {
      summary: "Shaken confidence, burnout from over-performing, or comparing yourself to others.",
      career: "Step back from perfectionist pressure and focus on what genuinely lights you up.",
      relationship: "Jealousy or insecurity softens when you reconnect with your own worth.",
      wellbeing: "You do not have to be radiant for everyone else today—rest restores true warmth."
    }
  },
  {
    name_short: "waki",
    name: "King of Wands",
    upright: {
      summary: "Visionary leadership, bold strategy, steady inspiration, and mature confidence.",
      career: "Guide projects with a clear big-picture vision while empowering others to contribute.",
      relationship: "Generous, protective, and passionate energy deepens trust and shared ambition.",
      wellbeing: "Direct your energy purposefully toward values that matter long-term."
    },
    reversed: {
      summary: "Impatient authority, unrealistic expectations, or rushing past others' pacing.",
      career: "Listen to practical feedback before pushing major changes through.",
      relationship: "Ease up on controlling the outcome—leave space for the other person's perspective.",
      wellbeing: "Strong vision needs gentle pacing; slow down so you do not burn out."
    }
  },

  // ==================== SUIT OF CUPS (14) ====================
  {
    name_short: "cuac",
    name: "Ace of Cups",
    upright: {
      summary: "Emotional renewal, open-hearted beginnings, compassion, and overflowing creativity.",
      career: "Work infused with heart, empathy, or creativity feels especially rewarding now.",
      relationship: "A tender emotional opening or fresh chapter of affection invites honest warmth.",
      wellbeing: "Let yourself receive kindness and notice gentle gratitude flowing into your day."
    },
    reversed: {
      summary: "Emotional depletion, guarded heart, or suppressing feelings that need release.",
      career: "If work feels hollow, reintroduce small touches of meaning and care for yourself.",
      relationship: "Unspoken vulnerability or past hurt may block closeness. Go at a gentle pace.",
      wellbeing: "Refill your own cup first—quiet rest and honest emotion help restore balance."
    }
  },
  {
    name_short: "cu02",
    name: "Two of Cups",
    upright: {
      summary: "Mutual connection, harmony, partnership, and heartfelt reciprocity.",
      career: "Balanced collaboration or a supportive work ally makes goals much easier to reach.",
      relationship: "Deep mutual respect, emotional attunement, and genuine affection shine brightly.",
      wellbeing: "Practice self-compassion too—harmony with others grows from kindness toward yourself."
    },
    reversed: {
      summary: "Disconnection, uneven give-and-take, or tension affecting partnership harmony.",
      career: "Clarify expectations with collaborators so effort feels balanced on both sides.",
      relationship: "Miscommunication or emotional distance asks for open, non-defensive dialogue.",
      wellbeing: "Check where you are abandoning your own needs just to keep the peace."
    }
  },
  {
    name_short: "cu03",
    name: "Three of Cups",
    upright: {
      summary: "Friendship, joyful community, shared celebration, and emotional support.",
      career: "Team spirit, networking, or celebrating milestones together lifts everyone's energy.",
      relationship: "Quality time with close friends and supportive circles nourishes your heart.",
      wellbeing: "Lean into laughter and safe community—you do not have to navigate life alone."
    },
    reversed: {
      summary: "Social fatigue, gossip, feeling left out, or overindulgence.",
      career: "Watch for office rumors or distractions that pull focus from meaningful work.",
      relationship: "Protect private boundaries and nurture relationships that feel genuinely supportive.",
      wellbeing: "Take quiet solo recovery time if social commitments have drained your battery."
    }
  },
  {
    name_short: "cu04",
    name: "Four of Cups",
    upright: {
      summary: "Contemplation, apathy, emotional withdrawal, or overlooking nearby opportunities.",
      career: "Boredom or burnout may blur a promising option right in front of you—look with fresh eyes.",
      relationship: "Notice if guarded focus on past disappointment makes you miss present warmth.",
      wellbeing: "Honor your need to rest and process without lingering indefinitely in numbness."
    },
    reversed: {
      summary: "Reawakening interest, renewed openness, and stepping out of emotional stagnation.",
      career: "Curiosity returns—say yes to a manageable new challenge or perspective.",
      relationship: "Willingness to engage again breathes fresh life into quiet connections.",
      wellbeing: "Small shifts in routine gently lift apathy and reconnect you to the present."
    }
  },
  {
    name_short: "cu05",
    name: "Five of Cups",
    upright: {
      summary: "Grief, regret, focusing on loss while quiet blessings still remain.",
      career: "Acknowledge a setback honestly, then notice what skills and opportunities are still standing.",
      relationship: "Allow sadness to pass through without letting disappointment blind you to remaining care.",
      wellbeing: "Give yourself grace to grieve—healing begins when you slowly turn toward what remains."
    },
    reversed: {
      summary: "Acceptance, forgiveness, moving forward, and finding peace after disappointment.",
      career: "Lessons learned from past setbacks now strengthen your next attempt.",
      relationship: "Letting go of old regrets opens space for healing and healthier connection.",
      wellbeing: "Self-forgiveness lightens emotional weight and brings gentle optimism back."
    }
  },
  {
    name_short: "cu06",
    name: "Six of Cups",
    upright: {
      summary: "Nostalgia, warm memories, simple kindness, and comforting familiarity.",
      career: "Reconnecting with an old passion, mentor, or joyful approach inspires meaningful work.",
      relationship: "Sweetness, shared history, or thoughtful gestures deepen emotional warmth.",
      wellbeing: "Revisit simple comforts that made you feel safe and lighthearted."
    },
    reversed: {
      summary: "Living in the past, idealizing old times, or outgrowing familiar dynamics.",
      career: "Avoid relying solely on old methods—honor what you learned while adapting forward.",
      relationship: "Notice whether nostalgia is keeping you tied to patterns that no longer serve you.",
      wellbeing: "Cherish fond memories without forgetting to invest care in the present moment."
    }
  },
  {
    name_short: "cu07",
    name: "Seven of Cups",
    upright: {
      summary: "Abundant choices, imagination, daydreaming, and sorting illusion from reality.",
      career: "Too many options can scatter effort—compare practical realities before committing.",
      relationship: "Be careful not to fall for fantasy over what someone consistently shows up as.",
      wellbeing: "Ground racing thoughts by writing priorities down clearly on paper."
    },
    reversed: {
      summary: "Gaining clarity, narrowing choices, and waking up from wishful thinking.",
      career: "Cut distractions and commit steadily to one realistic, high-value direction.",
      relationship: "Seeing people clearly helps you choose deeper authenticity over vague promises.",
      wellbeing: "Decisiveness brings calm relief—clarity beats endless wondering."
    }
  },
  {
    name_short: "cu08",
    name: "Eight of Cups",
    upright: {
      summary: "Walking away from what no longer fulfills you in search of deeper meaning.",
      career: "Outgrowing a role or habit can feel bittersweet, yet honors your long-term growth.",
      relationship: "Recognize when something feels emotionally empty and needs honest reflection or space.",
      wellbeing: "Trust your intuition when you sense it is time to move toward healthier peace."
    },
    reversed: {
      summary: "Hesitating to leave, fear of starting over, or staying out of habit.",
      career: "Ask honestly whether staying serves your growth or simply feels safer than change.",
      relationship: "Lingering in limbo drains both sides—seek clarity about whether repair is possible.",
      wellbeing: "Release guilt about outgrowing old environments; change makes room for nourishment."
    }
  },
  {
    name_short: "cu09",
    name: "Nine of Cups",
    upright: {
      summary: "Emotional satisfaction, gratitude, wishes coming true, and savoring comfort.",
      career: "Appreciate tangible rewards and steady contentment from efforts well spent.",
      relationship: "Warmth, joy, and mutual fulfillment enrich your connections.",
      wellbeing: "Pause to genuinely enjoy what is already going right—gratitude amplifies peace."
    },
    reversed: {
      summary: "Surface-level satisfaction, unmet deeper needs, or chasing external validation.",
      career: "Check whether success still aligns with what genuinely fulfills you inside.",
      relationship: "Share honest emotional needs rather than keeping everything polite on the surface.",
      wellbeing: "Lasting contentment grows from inner care, not checking off endless achievements."
    }
  },
  {
    name_short: "cu10",
    name: "Ten of Cups",
    upright: {
      summary: "Lasting harmony, emotional fulfillment, loving bonds, and peaceful belonging.",
      career: "Work environments rooted in mutual respect and healthy balance feel deeply supportive.",
      relationship: "Joyful harmony, shared vision, and heartfelt gratitude bless your closest ties.",
      wellbeing: "Lean into peace, safety, and appreciation for the people who feel like home."
    },
    reversed: {
      summary: "Unmet expectations, household tension, or feeling out of sync with loved ones.",
      career: "Rebalance work hours so ambition does not crowd out personal harmony.",
      relationship: "Let go of idealized perfection—honest kindness rebuilds real closeness.",
      wellbeing: "Define happiness in your own authentic terms rather than external checklists."
    }
  },
  {
    name_short: "cupa",
    name: "Page of Cups",
    upright: {
      summary: "Gentle curiosity, creative inspiration, sweet messages, and open sensitivity.",
      career: "Fresh creative ideas or intuitive insights invite playful experimentation.",
      relationship: "Tender honesty, thoughtful messages, or budding affection soften your day.",
      wellbeing: "Stay curious about your feelings without judging them—sensitivity is a quiet gift."
    },
    reversed: {
      summary: "Emotional overwhelm, moodiness, or keeping creative feelings bottled up.",
      career: "Avoid taking constructive feedback overly personally—separate craft from identity.",
      relationship: "Share feelings clearly instead of retreating into silence or indirect hints.",
      wellbeing: "Ground intense feelings with journaling, music, or slow breathing."
    }
  },
  {
    name_short: "cukn",
    name: "Knight of Cups",
    upright: {
      summary: "Romantic idealism, heartfelt invitations, grace, and following your heart.",
      career: "Artistic or empathetic communication moves collaborations forward smoothly.",
      relationship: "Sincere affection, thoughtful gestures, and emotional openness deepen closeness.",
      wellbeing: "Honor your emotional rhythm while keeping both feet gently on the ground."
    },
    reversed: {
      summary: "Unrealistic expectations, mood swings, or drifting away from reality.",
      career: "Pair creative vision with clear deadlines so ideas stay actionable.",
      relationship: "Watch for idealism masking red flags—look at consistency over poetic promises.",
      wellbeing: "Balance daydreaming with practical self-care habits today."
    }
  },
  {
    name_short: "cuqu",
    name: "Queen of Cups",
    upright: {
      summary: "Deep empathy, emotional wisdom, calm intuition, and nurturing presence.",
      career: "Compassionate listening and emotional intelligence elevate your teamwork or leadership.",
      relationship: "Warm understanding and safe emotional support strengthen deep trust.",
      wellbeing: "Protect your emotional boundaries so caring for others never empties you."
    },
    reversed: {
      summary: "Absorbing others' moods, emotional exhaustion, or neglecting personal boundaries.",
      career: "Pause before rescuing every problem—focus on your own core responsibilities.",
      relationship: "Give honestly without over-sacrificing your emotional stability.",
      wellbeing: "Reset gently with solitude and grounding rituals to release borrowed stress."
    }
  },
  {
    name_short: "cuki",
    name: "King of Cups",
    upright: {
      summary: "Emotional maturity, calm diplomacy, steady compassion, and balanced composure.",
      career: "Stay poised during stressful moments—measured judgment earns lasting trust.",
      relationship: "Steady emotional presence and thoughtful empathy anchor healthy partnerships.",
      wellbeing: "Feel your emotions fully without letting waves sweep away your inner calm."
    },
    reversed: {
      summary: "Suppressed feelings, emotional avoidance, or quiet overwhelm beneath the surface.",
      career: "Check in honestly with stress levels before composure turns into tension.",
      relationship: "Opening up about genuine feelings builds deeper trust than hiding behind coolness.",
      wellbeing: "Give bottled-up emotions a safe, healthy outlet instead of pushing them down."
    }
  },

  // ==================== SUIT OF SWORDS (14) ====================
  {
    name_short: "swac",
    name: "Ace of Swords",
    upright: {
      summary: "Breakthrough clarity, sharp truth, focused insight, and fresh mental momentum.",
      career: "A clear idea or honest realization cuts through confusion—act on logic and precision.",
      relationship: "Direct, truthful communication clears up misunderstandings and strengthens trust.",
      wellbeing: "Clear mental clutter by naming what truly matters right now."
    },
    reversed: {
      summary: "Mental fog, miscommunication, overthinking, or harsh bluntness.",
      career: "Delay major commitments until facts are double-checked and instructions feel unambiguous.",
      relationship: "Soften sharp wording—honesty works best paired with empathy.",
      wellbeing: "Rest an overworked mind; clarity returns after stepping away from screens and noise."
    }
  },
  {
    name_short: "sw02",
    name: "Two of Swords",
    upright: {
      summary: "Stalemate, tough choices, guarded neutrality, and delaying a decision.",
      career: "Weigh pros and cons objectively, then gather the one missing fact you need to decide.",
      relationship: "Avoiding a sensitive conversation keeps peace temporary—gentle honesty moves things forward.",
      wellbeing: "Notice when mental avoidance quietly increases tension. Give yourself calm space to choose."
    },
    reversed: {
      summary: "Decision pressure, information overload, or finally seeing past denial.",
      career: "Stop circling the same dilemma—narrow your criteria and take one decisive step.",
      relationship: "Truth may feel uncomfortable at first, yet removes exhausting uncertainty.",
      wellbeing: "Reduce noisy inputs so your intuition and logic can finally align."
    }
  },
  {
    name_short: "sw03",
    name: "Three of Swords",
    upright: {
      summary: "Heartache, painful truth, disappointment, and emotional release.",
      career: "Take a breath after a stinging critique or setback—separate tough feedback from your worth.",
      relationship: "Honest grief or hurt deserves gentleness and space rather than being brushed aside.",
      wellbeing: "Let yourself feel sadness openly without shame; tears and honesty help clear the air."
    },
    reversed: {
      summary: "Emotional healing, releasing old hurt, and gradually softening grief.",
      career: "Bounce back thoughtfully by applying lessons learned without carrying bitterness.",
      relationship: "Forgiveness and honest reassurance help mend lingering cracks.",
      wellbeing: "Notice small signs of relief—you are slowly moving past the sharpest part of the pain."
    }
  },
  {
    name_short: "sw04",
    name: "Four of Swords",
    upright: {
      summary: "Rest, recovery, quiet pause, and recharging a tired mind.",
      career: "Taking a genuine break improves clarity and prevents costly burnout errors.",
      relationship: "Calm breathing room allows both sides to reflect without heated reactions.",
      wellbeing: "Prioritize sleep, stillness, and gentle downtime today—rest is productive."
    },
    reversed: {
      summary: "Restlessness, pushing past exhaustion, or slowly re-engaging after recovery.",
      career: "Ease back into demanding work gradually rather than sprinting immediately.",
      relationship: "Watch for irritability caused purely by fatigue; pause before arguing.",
      wellbeing: "Listen closely when your body asks to slow down before stress forces a halt."
    }
  },
  {
    name_short: "sw05",
    name: "Five of Swords",
    upright: {
      summary: "Empty victory, sharp conflict, tension, and choosing peace over ego.",
      career: "Winning an argument at the cost of trust backfires—aim for workable solutions.",
      relationship: "Pause pride-driven debates; protecting connection matters more than having the last word.",
      wellbeing: "Walk away from draining mental battles to protect your peace of mind."
    },
    reversed: {
      summary: "Mending fences, letting go of resentment, and stepping out of power struggles.",
      career: "Focus on repair and practical compromise so everyone can move ahead cleanly.",
      relationship: "Apologizing sincerely or setting firm calm boundaries heals ongoing friction.",
      wellbeing: "Drop the urge to replay old arguments in your head—peace starts with release."
    }
  },
  {
    name_short: "sw06",
    name: "Six of Swords",
    upright: {
      summary: "Transition, moving toward calmer waters, quiet recovery, and gradual progress.",
      career: "Leave turbulent routines behind and shift steadily toward healthier systems or roles.",
      relationship: "Move forward together past recent storms with patience and gentle distance from conflict.",
      wellbeing: "Healing does not happen overnight, yet each step carries you closer to calm."
    },
    reversed: {
      summary: "Unfinished emotional baggage, resisting transition, or lingering in choppy water.",
      career: "Resolve recurring issues honestly so they do not follow you into the next phase.",
      relationship: "Talk through unresolved tension instead of carrying it silently forward.",
      wellbeing: "Grant yourself patience when healing feels slow; progress is rarely a straight line."
    }
  },
  {
    name_short: "sw07",
    name: "Seven of Swords",
    upright: {
      summary: "Strategy, discretion, clever shortcuts, or avoiding direct confrontation.",
      career: "Work smart and protect sensitive plans—also ensure your approach stays transparent and ethical.",
      relationship: "Half-truths or avoidance erode trust; direct honesty builds much safer footing.",
      wellbeing: "Stop hiding difficult truths from yourself—clarity brings real relief."
    },
    reversed: {
      summary: "Truth coming to light, owning up honestly, or dropping exhausting pretenses.",
      career: "Simplify overly complex tactics and communicate expectations openly.",
      relationship: "Transparency resets trust when secrecy or defensiveness is finally dropped.",
      wellbeing: "Release imposter pressure—showing up genuinely is far lighter than pretending."
    }
  },
  {
    name_short: "sw08",
    name: "Eight of Swords",
    upright: {
      summary: "Feeling trapped, limiting thoughts, self-doubt, and unseen exits.",
      career: "Fear of failing may make options look narrower than they truly are—test one small possibility.",
      relationship: "Check whether helplessness or silence is keeping you from expressing clear needs.",
      wellbeing: "Separate facts from anxious stories; you have more freedom to shift than fear suggests."
    },
    reversed: {
      summary: "Self-empowerment, releasing limiting beliefs, and stepping out of mental traps.",
      career: "Fresh perspective unlocks practical solutions you previously overlooked.",
      relationship: "Speaking honestly restores confidence and healthy personal autonomy.",
      wellbeing: "Notice every small choice that reminds you you are capable and free."
    }
  },
  {
    name_short: "sw09",
    name: "Nine of Swords",
    upright: {
      summary: "Anxiety, late-night overthinking, worry loops, and heavy mental stress.",
      career: "Catastrophizing amplifies normal pressure—break tasks into small, concrete next steps.",
      relationship: "Share fears openly rather than suffering through worst-case assumptions alone.",
      wellbeing: "Ground your nervous system with slow breathing and kindness; most worries look gentler by morning."
    },
    reversed: {
      summary: "Easing anxiety, seeking support, and breaking free from spiraling worry.",
      career: "Practical planning and honest feedback calm lingering fear about performance.",
      relationship: "Letting someone support you lessens emotional isolation quickly.",
      wellbeing: "Celebrate quiet relief—facing fears calmly shrinks their hold over your rest."
    }
  },
  {
    name_short: "sw10",
    name: "Ten of Swords",
    upright: {
      summary: "Painful conclusion, hitting reset, rock bottom turning toward dawn.",
      career: "A draining phase or project has fully run its course—accept closure so rebuilding can start.",
      relationship: "Acknowledge clear endings honestly without clinging to pain that has already peaked.",
      wellbeing: "Be extraordinarily gentle with yourself today; once a cycle ends, the light slowly returns."
    },
    reversed: {
      summary: "Gradual recovery, survival, rising up again, and refusing to stay down.",
      career: "Step back into momentum carefully, carrying hard-earned wisdom forward.",
      relationship: "Slow healing restores self-respect and openness over time.",
      wellbeing: "Acknowledge your resilience—the hardest part is already behind you."
    }
  },
  {
    name_short: "swpa",
    name: "Page of Swords",
    upright: {
      summary: "Alert curiosity, sharp observation, eager learning, and candid questions.",
      career: "Ask thoughtful questions, research deeply, and sharpen new analytical skills.",
      relationship: "Curious, open conversation prevents guesswork and deepens understanding.",
      wellbeing: "Channel busy mental energy into reading, journaling, or learning something engaging."
    },
    reversed: {
      summary: "Scattered gossip, sharp defensiveness, or jumping to hasty conclusions.",
      career: "Verify details thoroughly before sharing updates or reacting to feedback.",
      relationship: "Pause before assuming intent from a brief message or tone.",
      wellbeing: "Take a break from endless scrolling to quiet racing thoughts."
    }
  },
  {
    name_short: "swkn",
    name: "Knight of Swords",
    upright: {
      summary: "Decisive speed, sharp ambition, bold focus, and direct action.",
      career: "Move quickly on well-reasoned plans while double-checking accuracy along the way.",
      relationship: "Honesty is great—deliver direct thoughts with warmth so they land gently.",
      wellbeing: "Balance fast mental momentum with brief pauses to avoid snapping from stress."
    },
    reversed: {
      summary: "Rushing blindly, sharp impatience, burnout, or arguing before listening.",
      career: "Slow down to proofread, review priorities, and align with teammates first.",
      relationship: "Pause heated impulses; thoughtful timing prevents avoidable hurt.",
      wellbeing: "Ground racing energy with slow walks or calm, steady breathing."
    }
  },
  {
    name_short: "swqu",
    name: "Queen of Swords",
    upright: {
      summary: "Clear boundaries, independent wisdom, keen perception, and graceful honesty.",
      career: "Objective thinking, crisp communication, and fair judgment serve you strongly now.",
      relationship: "Honest standards paired with warm respect attract balanced, authentic bonds.",
      wellbeing: "Protect your mental clarity by kindly declining unnecessary drama."
    },
    reversed: {
      summary: "Emotional coldness, harsh criticism, or guarding your heart behind cynicism.",
      career: "Balance sharp standards with encouragement so feedback remains constructive.",
      relationship: "Soften protective walls gently around people who have earned your trust.",
      wellbeing: "Notice when sharp self-talk disguises tired vulnerability—respond with compassion."
    }
  },
  {
    name_short: "swki",
    name: "King of Swords",
    upright: {
      summary: "Intellectual authority, fair logic, ethical truth, and calm strategic clarity.",
      career: "Lead decisions with evidence, clear structure, and impartial fairness.",
      relationship: "Steady honesty and calm dialogue help solve complex issues respectfully.",
      wellbeing: "Step back into objective perspective when emotions feel overly tangled."
    },
    reversed: {
      summary: "Overly rigid thinking, detachment, or using logic to avoid emotion.",
      career: "Make space for human context alongside data and rules.",
      relationship: "Listen to feelings underneath the facts instead of debating everything intellectually.",
      wellbeing: "Give your emotions equal respect alongside your sharp mind."
    }
  },

  // ==================== SUIT OF PENTACLES (14) ====================
  {
    name_short: "peac",
    name: "Ace of Pentacles",
    upright: {
      summary: "Fresh practical opportunity, prosperity, steady growth, and grounded potential.",
      career: "A promising job, project, or study opportunity can yield lasting tangible rewards.",
      relationship: "Invest steady care and reliable presence to help connections flourish securely.",
      wellbeing: "Small, practical health habits started today build strong future resilience."
    },
    reversed: {
      summary: "Missed timing, scattered resources, or delaying solid groundwork.",
      career: "Plan budgets, schedules, and details carefully before committing money or time.",
      relationship: "Check whether lack of steady effort or stability is slowing mutual trust.",
      wellbeing: "Return to basics—sleep, hydration, and simple budgeting reduce quiet stress."
    }
  },
  {
    name_short: "pe02",
    name: "Two of Pentacles",
    upright: {
      summary: "Adaptable balance, juggling priorities, and staying flexible under change.",
      career: "Manage competing deadlines with steady prioritization and realistic time blocks.",
      relationship: "Stay nimble balancing personal routines with quality time for loved ones.",
      wellbeing: "Simplify your schedule where possible so staying balanced feels light, not frantic."
    },
    reversed: {
      summary: "Overwhelmed juggling, dropped balls, or poor pacing across commitments.",
      career: "Cut low-impact obligations before fatigue harms your most important work.",
      relationship: "Communicate openly when busyness leaves less bandwidth than usual.",
      wellbeing: "Focus on one task at a time to quiet scattered tension."
    }
  },
  {
    name_short: "pe03",
    name: "Three of Pentacles",
    upright: {
      summary: "Teamwork, skilled craftsmanship, shared learning, and steady building.",
      career: "Collaborating closely and welcoming feedback elevates the quality of your work.",
      relationship: "Building something meaningful together deepens mutual respect and reliability.",
      wellbeing: "Lean on supportive allies—growth accelerates in good company."
    },
    reversed: {
      summary: "Misaligned teamwork, uneven effort, or working in isolation.",
      career: "Clarify roles, timelines, and expectations early to prevent rework.",
      relationship: "Ensure both people feel equally invested and appreciated in shared efforts.",
      wellbeing: "Let go of doing everything single-handedly; accept practical help when offered."
    }
  },
  {
    name_short: "pe04",
    name: "Four of Pentacles",
    upright: {
      summary: "Security, careful saving, stability, and protecting what matters.",
      career: "Smart budgeting and disciplined stewardship strengthen your long-term security.",
      relationship: "Dependability feels comforting—just keep room open for generosity and trust.",
      wellbeing: "Steady routines create safety; remember not to grip stability so tightly it stiffens you."
    },
    reversed: {
      summary: "Overspending, fear of loss, or learning to loosen excessive control.",
      career: "Review expenses and attachments that may quietly block fresh growth.",
      relationship: "Sharing openly softens guardedness and fear of vulnerability.",
      wellbeing: "Release scarcity thinking—balance prudence with moments of healthy generosity."
    }
  },
  {
    name_short: "pe05",
    name: "Five of Pentacles",
    upright: {
      summary: "Hardship, feeling left out, financial worry, and forgetting available help.",
      career: "Tight resources or setbacks feel heavy—reach out to support networks rather than struggling alone.",
      relationship: "Ask directly for warmth and reassurance instead of assuming no one understands.",
      wellbeing: "Prioritize gentle essentials and remember that tough seasons are temporary."
    },
    reversed: {
      summary: "Slow recovery, turning toward support, and easing material or emotional worry.",
      career: "Practical solutions and small financial rebounds steadily restore confidence.",
      relationship: "Letting someone in eases loneliness and rebuilds shared strength.",
      wellbeing: "Notice the quiet door opening toward relief and accept help graciously."
    }
  },
  {
    name_short: "pe06",
    name: "Six of Pentacles",
    upright: {
      summary: "Generosity, fair exchange, mutual support, and balanced giving and receiving.",
      career: "Mentorship, fair compensation, or helpful teamwork creates win-win progress.",
      relationship: "Healthy reciprocity—both giving care and accepting help—sustains harmony.",
      wellbeing: "Practice balanced generosity without depleting your own reserves."
    },
    reversed: {
      summary: "Uneven exchange, strings attached, or giving until resentful.",
      career: "Check that workload, credit, or pay reflect your genuine contribution.",
      relationship: "Address imbalance kindly so support stays mutual and respectful.",
      wellbeing: "Give yourself permission to receive care as freely as you offer it."
    }
  },
  {
    name_short: "pe07",
    name: "Seven of Pentacles",
    upright: {
      summary: "Patience, long-term investment, steady evaluation, and trusting slow growth.",
      career: "Pause to assess what is working before doubling down—good results are still maturing.",
      relationship: "Consistent everyday care matters more than rushed grand gestures.",
      wellbeing: "Measure progress gently over months, not just demanding results overnight."
    },
    reversed: {
      summary: "Impatience, wasted effort, or needing to redirect energy wisely.",
      career: "Refine routines that yield low return and invest focus where growth truly shows.",
      relationship: "Reflect honestly on whether mutual effort feels sustainable long-term.",
      wellbeing: "Release frustration with slow progress; recalibrate calmly rather than quitting in haste."
    }
  },
  {
    name_short: "pe08",
    name: "Eight of Pentacles",
    upright: {
      summary: "Dedication, mastery, focused practice, and pride in careful craft.",
      career: "Deliberate repetition and attention to detail build valuable, lasting expertise.",
      relationship: "Thoughtful, consistent effort shows genuine care far louder than promises.",
      wellbeing: "Find calm flow in steady, mindful routines and celebrate incremental improvement."
    },
    reversed: {
      summary: "Perfectionism, tedium, burnout, or cutting corners out of impatience.",
      career: "Step back from busywork that drains precision—reconnect with quality over speed.",
      relationship: "Do not let overworking crowd out attentive presence with loved ones.",
      wellbeing: "Progress beats perfection; rest before steady discipline turns into exhaustion."
    }
  },
  {
    name_short: "pe09",
    name: "Nine of Pentacles",
    upright: {
      summary: "Abundance, self-reliance, independence, and enjoying the fruits of steady effort.",
      career: "Hard-earned confidence and competence bring rewarding autonomy in work or study.",
      relationship: "Strong self-worth and healthy independence enrich mutual appreciation.",
      wellbeing: "Treat yourself to peaceful comfort today—you have worked hard and earned breathing room."
    },
    reversed: {
      summary: "Overworking, superficial appearances, or feeling financially ungrounded.",
      career: "Watch spending habits and avoid tying your entire worth to outward status.",
      relationship: "Stay open to genuine closeness rather than guarding independence too rigidly.",
      wellbeing: "Slow down and ground yourself; true abundance starts with inner contentment."
    }
  },
  {
    name_short: "pe10",
    name: "Ten of Pentacles",
    upright: {
      summary: "Long-term stability, legacy, lasting security, and shared prosperity.",
      career: "Build systems, skills, or savings designed to support you well into the future.",
      relationship: "Loyalty, dependable family or partner bonds, and long-horizon trust stand strong.",
      wellbeing: "Lean into grounded stability and gratitude for the foundations supporting you."
    },
    reversed: {
      summary: "Short-term focus, financial strain, or friction around family expectations.",
      career: "Double-check long-term commitments and protect steady savings buffers.",
      relationship: "Navigate traditional or family expectations openly without losing yourself.",
      wellbeing: "Remember that real security includes emotional peace alongside material comfort."
    }
  },
  {
    name_short: "pepa",
    name: "Page of Pentacles",
    upright: {
      summary: "Grounded curiosity, practical learning, fresh goals, and steady ambition.",
      career: "Great time to learn a practical skill, launch a study plan, or start a side project.",
      relationship: "Consistency, sincerity, and showing up reliably build promising trust.",
      wellbeing: "Take one tangible, achievable step toward a habit that strengthens your daily life."
    },
    reversed: {
      summary: "Procrastination, lack of follow-through, or unfocused plans.",
      career: "Break overwhelming goals into tiny, realistic checkpoints to restore momentum.",
      relationship: "Match good intentions with steady actions rather than leaving plans vague.",
      wellbeing: "Be patient with slow habit-building—missed days are just chances to restart simply."
    }
  },
  {
    name_short: "pekn",
    name: "Knight of Pentacles",
    upright: {
      summary: "Reliability, methodical effort, patience, and unwavering follow-through.",
      career: "Steady, thorough execution outperforms shortcuts—keep building brick by brick.",
      relationship: "Loyalty, patience, and grounded dependability create lasting emotional safety.",
      wellbeing: "Consistent sleep, nourishing meals, and calm routines anchor your energy."
    },
    reversed: {
      summary: "Stagnation, stubborn routines, or feeling stuck in overly cautious habits.",
      career: "Refresh stale workflows gently while keeping your dependable core intact.",
      relationship: "Make room for small spontaneity so steady love does not feel routine.",
      wellbeing: "Notice if perfectionism or inertia keeps you from taking small healthy risks."
    }
  },
  {
    name_short: "pequ",
    name: "Queen of Pentacles",
    upright: {
      summary: "Practical care, warm stability, resourcefulness, and grounded abundance.",
      career: "Smart organization and nurturing practicality keep projects thriving smoothly.",
      relationship: "Thoughtful acts of care and steady warmth make others feel truly cherished.",
      wellbeing: "Tend to your body, living space, and finances with calm, loving attention."
    },
    reversed: {
      summary: "Over-extending practically, neglected self-care, or work-life imbalance.",
      career: "Delegate routine tasks so you are not carrying everyone's practical burdens.",
      relationship: "Support others warmly without losing sight of your own comfort and rest.",
      wellbeing: "Treat yourself with the same dependable care you routinely offer everyone else."
    }
  },
  {
    name_short: "peki",
    name: "King of Pentacles",
    upright: {
      summary: "Abundant mastery, grounded leadership, financial wisdom, and steady security.",
      career: "Patient strategy and practical competence build lasting, respected success.",
      relationship: "Generous commitment, loyalty, and steady presence nurture secure bonds.",
      wellbeing: "Enjoy the calm confidence that comes from trusting steady, long-term effort."
    },
    reversed: {
      summary: "Stubborn control, workaholism, or measuring everything purely by numbers.",
      career: "Stay open to smarter alternatives and avoid sacrificing health for productivity.",
      relationship: "Balance practical providing with genuine emotional availability and warmth.",
      wellbeing: "Remember that rest and joy are part of true wealth, not distractions from it."
    }
  }
];

function normalizeTarotLookupKey(name) {
  return String(name || "")
    .replace(/\(.*?\)/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

const TAROT_MEANINGS_BY_SHORT = {};
const TAROT_MEANINGS_BY_NAME = {};

TAROT_MEANINGS_LIST.forEach((card) => {
  TAROT_MEANINGS_BY_SHORT[card.name_short] = card;
  TAROT_MEANINGS_BY_NAME[normalizeTarotLookupKey(card.name)] = card;
});

// Aliases returned by external APIs (e.g. tarotapi.dev)
TAROT_MEANINGS_BY_NAME["fortitude"] = TAROT_MEANINGS_BY_SHORT["ar08"];
TAROT_MEANINGS_BY_NAME["thelastjudgment"] = TAROT_MEANINGS_BY_SHORT["ar20"];
TAROT_MEANINGS_BY_NAME["judgment"] = TAROT_MEANINGS_BY_SHORT["ar20"];
TAROT_MEANINGS_BY_NAME["wheeloffortune"] = TAROT_MEANINGS_BY_SHORT["ar10"];

function findTarotCardMeaning(nameShort, cardName) {
  if (nameShort && TAROT_MEANINGS_BY_SHORT[nameShort.toLowerCase()]) {
    return TAROT_MEANINGS_BY_SHORT[nameShort.toLowerCase()];
  }
  const normalized = normalizeTarotLookupKey(cardName);
  return TAROT_MEANINGS_BY_NAME[normalized] || null;
}

if (typeof window !== "undefined") {
  window.ArcanaTarotMeanings = {
    cards: TAROT_MEANINGS_LIST,
    byShort: TAROT_MEANINGS_BY_SHORT,
    findCardMeaning: findTarotCardMeaning,
    normalizeKey: normalizeTarotLookupKey
  };
}
