export type ContentBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "summary"; title: string; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] };

export type BlogPost = {
  slug: string;
  title: string;
  // Search result title, when it should differ from the headline.
  seoTitle?: string;
  description: string;
  date: string;
  image?: { src: string; alt: string; width: number; height: number };
  // Text in content blocks may use **bold** and [label](/link).
  content: ContentBlock[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "garage-door-spring-warning-signs",
    title: "5 Warning Signs Your Garage Door Spring Is About to Break",
    description:
      "Garage door springs rarely fail without warning. Here are five signs your spring is on its way out—and why you shouldn't wait to get it looked at.",
    date: "2026-06-02",
    content: [
      {
        type: "p",
        text: "Garage door springs do more work than most homeowners realize—they counterbalance the full weight of the door, which can be well over 100 pounds. Like any part under constant tension, springs wear out. The good news is they usually give you warning signs before they snap completely. Here's what to watch for.",
      },
      { type: "h2", text: "1. A Visible Gap in the Spring" },
      {
        type: "p",
        text: "If you can safely see the spring above your door (do not attempt to inspect it up close or touch it), look for a gap in the coil. A clean break will leave a noticeable separation. This is the clearest sign a spring has already failed and needs replacement before the door is used again.",
      },
      { type: "h2", text: "2. The Door Feels Heavier Than Usual" },
      {
        type: "p",
        text: "If you use the manual release and the door suddenly feels much heavier to lift by hand, or your opener starts straining and making louder motor noises, the spring is losing tension and no longer doing its share of the lifting work.",
      },
      { type: "h2", text: "3. The Door Opens Unevenly or Looks Crooked" },
      {
        type: "p",
        text: "Doors with two springs can develop a lopsided look when one spring weakens faster than the other. If one side of the door appears to open higher or faster than the other, or the door looks tilted when it's partway open, that's a strong indicator one spring is failing.",
      },
      { type: "h2", text: "4. A Loud Bang From the Garage" },
      {
        type: "p",
        text: "A loud bang, especially first thing in the morning when temperatures shift overnight, is one of the most common ways homeowners discover a broken spring. If you hear a sudden loud pop from the garage, treat the door as inoperable until it's inspected.",
      },
      { type: "h2", text: "5. Slow or Jerky Movement" },
      {
        type: "p",
        text: "A door that used to glide smoothly but now opens in fits and starts, or takes noticeably longer to open and close, is showing signs of spring fatigue. This is often the earliest warning sign, well before a spring actually breaks.",
      },
      { type: "h2", text: "Don't Try to DIY a Spring Repair" },
      {
        type: "p",
        text: "Garage door springs are under extreme tension, and attempting to adjust or replace one without the right tools and training is genuinely dangerous. If you notice any of the signs above, stop using the door and call a professional.",
      },
      {
        type: "p",
        text: "Pinky's Garage Doors offers same-day spring repair across the Phoenix metro. If your door is showing any of these warning signs, give us a call at 480-901-0355 or request a free estimate online—we carry spring parts for all major brands so most repairs are done in a single visit.",
      },
    ],
  },
  {
    slug: "garage-door-repair-cost-phoenix-az",
    title: "How Much Does Garage Door Repair Cost in Phoenix, AZ?",
    description:
      "A breakdown of typical garage door repair costs in the Phoenix area, from spring and cable repairs to full opener replacements.",
    date: "2026-06-16",
    content: [
      {
        type: "p",
        text: "One of the most common questions we get from Phoenix-area homeowners is simply: what's this going to cost? Garage door repair pricing depends on the part involved, the size and weight of your door, and how much labor the fix requires. Here's a general guide to what you can expect.",
      },
      { type: "h2", text: "Common Repairs and Typical Cost Ranges" },
      {
        type: "ul",
        items: [
          "Spring replacement: often the most common repair call, and pricing depends on whether it's a single or double-spring system.",
          "Cable repair or replacement: usually done alongside a spring repair since the two systems work together.",
          "Roller and hinge replacement: a lower-cost repair that fixes noisy, sticking, or off-track doors.",
          "Opener repair or replacement: ranges based on whether it's a motor issue, sensor issue, or a full unit swap.",
          "Panel replacement: cost depends on the door's material and whether the panel is a stock size or a custom order.",
          "Off-track realignment: an urgent fix, but often more affordable than homeowners expect if caught early.",
        ],
      },
      { type: "h2", text: "What Affects the Price" },
      {
        type: "p",
        text: "A few factors move the price up or down: the brand and age of your door and opener, whether parts are in stock or need to be special-ordered, how many springs or cables need replacing, and whether the repair is a same-day emergency call or a scheduled visit.",
      },
      { type: "h2", text: "Why Phoenix Homeowners See Some Unique Wear" },
      {
        type: "p",
        text: "Arizona's heat is genuinely hard on garage doors. Extreme summer temperatures cause metal to expand, dry out lubricant faster, and put extra strain on springs and openers. That means Phoenix-area doors often need lubrication and tension adjustments more frequently than doors in milder climates—something worth factoring into your maintenance budget.",
      },
      { type: "h2", text: "Get an Exact Number, Not a Guess" },
      {
        type: "p",
        text: "Ranges are useful for budgeting, but the only way to know your exact cost is a quick inspection. Pinky's Garage Doors provides upfront, honest pricing before any work begins—no surprise fees, no upselling. Call 480-901-0355 or request a free estimate and we'll give you a real number for your specific door.",
      },
    ],
  },
  {
    slug: "garage-door-maintenance-arizona-heat",
    title: "Garage Door Maintenance Checklist for Arizona's Extreme Heat",
    description:
      "Phoenix summers are brutal on garage door hardware. Here's a seasonal maintenance checklist to keep your door running smoothly year-round.",
    date: "2026-06-30",
    content: [
      {
        type: "p",
        text: "If you've lived in the Valley for a summer, you already know: 110-degree days aren't just hard on people, they're hard on machinery. Garage doors take a real beating from Arizona heat, and a little seasonal maintenance goes a long way toward avoiding a breakdown on the hottest day of the year.",
      },
      { type: "h2", text: "Why Heat Is So Hard on Garage Doors" },
      {
        type: "p",
        text: "Metal components expand in extreme heat, which can throw off the alignment of tracks and rollers. Factory lubricant dries out faster, springs lose tension more quickly under repeated thermal stress, and plastic components in openers and sensors become brittle over time. None of this happens overnight, but it adds up.",
      },
      { type: "h2", text: "A Simple Seasonal Checklist" },
      {
        type: "ul",
        items: [
          "Lubricate rollers, hinges, and tracks every few months with a silicone-based lubricant (avoid WD-40, which attracts dust rather than reducing friction long-term).",
          "Check the weatherstripping along the bottom of the door—AZ heat and sun exposure cause it to crack and shrink faster than in other climates.",
          "Test the auto-reverse safety feature by placing a block in the door's path and confirming it reverses on contact.",
          "Listen for new noises—grinding, popping, or scraping usually means something has shifted out of alignment.",
          "Visually check springs and cables for rust, fraying, or gaps (from a safe distance—never inspect springs up close).",
          "Tighten any visibly loose hardware on tracks and brackets, which can loosen from vibration and thermal expansion.",
        ],
      },
      { type: "h2", text: "How Often Should You Do This?" },
      {
        type: "p",
        text: "For most Phoenix-area homes, a thorough check twice a year—before summer and before winter—catches most issues before they become urgent. Doors used heavily, like on a home with multiple daily openings, benefit from a quick visual check every couple of months.",
      },
      { type: "h2", text: "When to Call a Professional" },
      {
        type: "p",
        text: "Lubrication and visual checks are safe for most homeowners to handle. Spring tension, cable replacement, and opener electrical issues are not—those should always go to a licensed technician. If your seasonal check turns up anything beyond routine wear, it's worth getting a second opinion before it turns into an emergency call.",
      },
      {
        type: "p",
        text: "Pinky's Garage Doors offers maintenance visits across the Phoenix metro to help your door handle another Arizona summer. Call 480-901-0355 or request a free estimate to get on the schedule.",
      },
    ],
  },
  {
    slug: "garage-door-wont-open-causes",
    title: "Garage Door Won't Open? 7 Common Causes and Quick Fixes",
    description:
      "Before you call for repair, run through these seven common reasons a garage door won't open—some you can fix in minutes.",
    date: "2026-07-14",
    content: [
      {
        type: "p",
        text: "A garage door that won't budge is one of the most stressful home problems—especially if your car is stuck inside or out. Before you assume the worst, run through this list. Some of these are quick fixes; others mean it's time to call a professional.",
      },
      { type: "h2", text: "1. The Opener Is Unplugged or Tripped a Breaker" },
      {
        type: "p",
        text: "It sounds obvious, but it's the most common culprit. Check that the opener is plugged in and that the circuit breaker or GFCI outlet hasn't tripped.",
      },
      { type: "h2", text: "2. Dead Remote or Keypad Batteries" },
      {
        type: "p",
        text: "If the wall button works but your remote doesn't, try replacing the batteries before assuming there's a bigger problem.",
      },
      { type: "h2", text: "3. The Safety Sensors Are Misaligned or Blocked" },
      {
        type: "p",
        text: "Most openers have two small sensors near the bottom of the tracks. If they're misaligned, dirty, or something is blocking the beam between them, the door will refuse to close (and sometimes to open). Check for a blinking light on the sensors, which usually indicates a problem.",
      },
      { type: "h2", text: "4. The Door Is Manually Locked" },
      {
        type: "p",
        text: "Some doors have a manual lock or the emergency release cord has been pulled, disconnecting the door from the opener. Look for a hanging red cord near the opener trolley—if it's been pulled, the door needs to be manually reconnected.",
      },
      { type: "h2", text: "5. A Broken Spring or Cable" },
      {
        type: "p",
        text: "If the door feels extremely heavy when lifted manually, or you heard a loud bang recently, a spring or cable has likely failed. This is not a DIY fix—stop trying to force the door and call a technician.",
      },
      { type: "h2", text: "6. The Door Is Off Its Track" },
      {
        type: "p",
        text: "If part of the door looks crooked or you can see a roller has come out of the track, do not attempt to run the opener. Running the door further can cause serious damage or injury. This needs professional realignment.",
      },
      { type: "h2", text: "7. The Opener Motor or Logic Board Has Failed" },
      {
        type: "p",
        text: "If none of the above apply and the opener makes no sound at all when triggered, the motor or logic board itself may have failed. This typically requires a technician to diagnose and either repair or replace the unit.",
      },
      { type: "h2", text: "When in Doubt, Stop and Call" },
      {
        type: "p",
        text: "A garage door that won't open is inconvenient. A garage door that's forced open while something is actually broken can turn into a safety hazard or a much bigger repair bill. If the quick checks above don't solve it, Pinky's Garage Doors offers same-day service across Phoenix. Call 480-901-0355 or request a free estimate and we'll get your door working again.",
      },
    ],
  },
  {
    slug: "repair-or-replace-garage-door",
    title: "Repair or Replace? How to Decide What Your Garage Door Needs",
    description:
      "Not sure whether your garage door needs a repair or a full replacement? Here's how to think through the decision.",
    date: "2026-07-24",
    content: [
      {
        type: "p",
        text: "It's one of the most common questions we hear: is this worth fixing, or should I just replace the whole door? The honest answer depends on the age of your door, what's actually broken, and what you're trying to get out of it long-term. Here's how to think it through.",
      },
      { type: "h2", text: "When Repair Almost Always Makes Sense" },
      {
        type: "ul",
        items: [
          "The door is under 10-15 years old and structurally in good shape.",
          "The issue is isolated to one component—a spring, a cable, an opener, a section of track.",
          "You're happy with the look and style of your current door.",
          "The repair estimate is a fraction of what a new door would cost.",
        ],
      },
      { type: "h2", text: "When Replacement Is Usually the Better Call" },
      {
        type: "ul",
        items: [
          "The door is older and has needed multiple repairs in the past year or two.",
          "Panels are visibly dented, warped, or rusted through in multiple places.",
          "The door is poorly insulated and you're feeling the temperature difference in an attached garage.",
          "You're planning to sell the home soon—a new door is one of the highest-return exterior upgrades for resale value.",
          "The repair cost is approaching half or more of what a new door would cost.",
        ],
      },
      { type: "h2", text: "Consider the Opener Separately" },
      {
        type: "p",
        text: "Sometimes the door itself is fine but the opener is the real problem. Modern openers offer quieter operation, battery backup (important during Arizona monsoon power outages), and smartphone control. Upgrading just the opener is often a smaller investment that solves most of the day-to-day frustration without replacing the whole door.",
      },
      { type: "h2", text: "Get an Honest Opinion, Not a Sales Pitch" },
      {
        type: "p",
        text: "This is exactly the kind of decision that should come with a straight answer, not an upsell. At Pinky's Garage Doors, we'll tell you plainly whether a repair will genuinely hold up or whether you'd be pouring money into a door that's on its way out. Call 480-901-0355 or request a free estimate and we'll help you figure out the right call for your home and budget.",
      },
    ],
  },
  {
    slug: "garage-door-stuck-open-phoenix",
    title: "Garage Door Stuck Open in Phoenix? What Should You Do?",
    description: "Garage door stuck open in Phoenix? Learn what to leave alone, how to keep your household safe, and what to tell a repair technician when you call.",
    date: "2026-12-14",
    image: {
      src: "/images/blog/garage-door-stuck-open-phoenix.jpg",
      alt: "Pinky’s Garage Doors technician beside a company service truck",
      width: 1206,
      height: 1432
    },
    content: [
      {
        type: "p",
        text: "If your garage door is stuck open, stop using the opener, keep everyone clear of the opening, and don’t pull the red emergency release. Call a garage door technician from a safe spot, especially if the door is crooked, you heard a loud bang, or the garage can’t be secured."
      },
      {
        type: "summary",
        title: "TL;DR",
        items: [
          "Garage door stuck open in Phoenix? Stop using the opener and keep people, pets, and vehicles away from the opening.",
          "If you suspect a broken spring or cable, leave the emergency release and the door hardware alone.",
          "Pinky’s Garage Doors takes emergency repair calls 24/7 in Phoenix at 480-901-0355."
        ]
      },
      {
        type: "h2",
        text: "What should you do if your garage door is stuck open in Phoenix?"
      },
      {
        type: "ol",
        items: [
          "**Stop using the controls.** Put down the remote and let everyone at home know not to use the wall button, keypad, or phone app. Don’t try another cycle to see if the door clears itself.",
          "**Keep the opening clear.** Don’t walk or drive under the door, even if it looks fully open and hasn’t moved for a while. Use another entrance if you can reach it without passing under the door.",
          "**Leave the release cord and hardware alone.** Don’t pull the red cord, push the door, or try to prop it up. If a spring is weak or broken, releasing the opener can let the door fall.",
          "**Call and describe what happened.** If you need [emergency garage door repair](/services/emergency-garage-door-repair), say whether the door is fully open or hanging partway down, whether it looks level, and whether you heard a bang. You don’t need to test it again to give useful information."
        ]
      },
      {
        type: "h2",
        text: "How do you keep your home secure while you wait?"
      },
      {
        type: "p",
        text: "An open garage leaves the interior exposed, but getting it shut is not worth standing under a door that might move. If you can reach the door between the garage and your home without going near the overhead door, close and lock it. Keep children and pets away from the garage and use a different entrance."
      },
      {
        type: "p",
        text: "If securing the garage would require passing under the door or handling it, leave it as it is and explain the situation when you call. If your car is blocked in, mention that rather than trying to squeeze it through."
      },
      {
        type: "h2",
        text: "What the door did before it stopped can help"
      },
      {
        type: "p",
        text: "You don’t need to diagnose the door yourself. If you already noticed one of these signs, mention it. If you didn’t, there’s no need to go back for a closer look."
      },
      {
        type: "table",
        head: [
          "What you noticed from a safe spot",
          "What to tell the technician"
        ],
        rows: [
          [
            "The door went down briefly and then reversed",
            "Say how far it moved before reversing and whether you noticed anything in the opening. Don’t bypass the safety sensors."
          ],
          [
            "One side hung lower than the other",
            "Say which side looked lower, if you remember. Leave the door, tracks, and cables untouched."
          ],
          [
            "You heard a loud bang or saw a loose cable",
            "Mention it right away. Don’t touch the cable or pull the release cord to test the door."
          ],
          [
            "The opener made noise but the door didn’t move",
            "Describe the sound and what the door did. Don’t run it again just to reproduce the sound."
          ]
        ]
      },
      {
        type: "p",
        text: "A door that reverses without visible damage can have a different problem from one that hangs crooked after a bang. Neither symptom is a diagnosis. The Door and Access Systems Manufacturers Association advises leaving spring-system repairs to a trained professional."
      },
      {
        type: "h2",
        text: "What should you say when you call for help?"
      },
      {
        type: "p",
        text: "Start with the problem: “My garage door is stuck open and won’t close.” Then give your Phoenix address or ZIP code and say if the garage can’t be secured or if a vehicle is blocked. If the door stopped after an impact or made a loud noise, mention that before describing the opener."
      },
      {
        type: "p",
        text: "**Call Pinky’s Garage Doors at (480) 901-0355.** Pinky’s Garage Doors is open 24/7 for emergency garage door repair in Phoenix. Ask for a current arrival estimate when you call."
      },
      {
        type: "h2",
        text: "Does a stuck-open garage door mean you need a new one?"
      },
      {
        type: "p",
        text: "**No. A door being stuck open tells you what happened, not what needs replacing.** A damaged part can stop an otherwise repairable door from moving. Damage to the door itself calls for a different conversation than a problem with a spring, cable, sensor, or opener."
      },
      {
        type: "p",
        text: "Ask the technician to show you what failed, explain whether a repair can restore safe operation, and tell you if any other damage affects that decision. Pinky’s Garage Doors explains what needs fixing without pushing a new door when a repair will do. If replacement is recommended, ask what makes a repair unsuitable before you decide."
      },
      {
        type: "h2",
        text: "FAQ"
      },
      {
        type: "h3",
        text: "Can I pull the red cord if my garage door is stuck open?"
      },
      {
        type: "p",
        text: "No. Leave the emergency release alone when the door is stuck open. If a spring can’t support the door, disconnecting the opener can let it fall."
      },
      {
        type: "h3",
        text: "Can I drive out if the garage door is stuck all the way up?"
      },
      {
        type: "p",
        text: "Don’t drive under a door that is stuck open, even if there appears to be enough room. Tell the repair service if your car is blocked in."
      },
      {
        type: "h3",
        text: "What if my garage door starts closing and then goes back up?"
      },
      {
        type: "p",
        text: "Stop running it and tell the technician it reverses. Don’t cover or disconnect the safety sensors to get it shut."
      },
      {
        type: "h3",
        text: "What if I heard a bang before the door stopped?"
      },
      {
        type: "p",
        text: "Stop using the door and call a technician. Mention the bang and whether the door looks uneven, but don’t approach it to look for damage."
      },
      {
        type: "h3",
        text: "Should I try to hold the garage door up with something?"
      },
      {
        type: "p",
        text: "No. Keep clear instead of trying to brace or support the door. Tell the technician if it is hanging partway down."
      },
      {
        type: "h3",
        text: "Can I call Pinky’s Garage Doors at night in Phoenix?"
      },
      {
        type: "p",
        text: "Yes. Pinky’s Garage Doors is open 24/7 for emergency garage door repair. Call 480-901-0355 and ask about current response time."
      },
      {
        type: "h2",
        text: "One last thing"
      },
      {
        type: "p",
        text: "Before you wait for help, tell anyone who might come home not to use the garage remote or park under the opening. That includes anyone who normally opens the door from their car without seeing it first."
      },
      {
        type: "h2",
        text: "Related guides"
      },
      {
        type: "ul",
        items: [
          "[What to know about garage door spring replacement](/services/garage-door-spring-replacement)",
          "[Broken garage door spring warning signs](/blog/garage-door-spring-warning-signs)",
          "[Garage door won’t open? Common causes](/blog/garage-door-wont-open-causes)"
        ]
      }
    ]
  },
  {
    slug: "garage-door-installation-cost-phoenix",
    title: "What Does Garage Door Installation Cost in Phoenix?",
    seoTitle: "Garage Door Installation Cost in Phoenix: 2027 Guide",
    description: "See what affects garage door installation cost in Phoenix, from door size and insulation to labor and haul-away, and learn how to compare written quotes.",
    date: "2026-12-14",
    image: {
      src: "/images/blog/garage-door-installation-cost-phoenix.jpg",
      alt: "White garage door with a row of windows on a stucco home",
      width: 1200,
      height: 900
    },
    content: [
      {
        type: "p",
        text: "Garage door installation cost in Phoenix depends on the size of the opening, the door you choose, and what the installer includes. For a 2027 budget, ask for an itemized quote for the **complete installed job**, not just the door. Check whether the opener, removal of the old door, and any work on the opening are included before comparing totals."
      },
      {
        type: "summary",
        title: "TL;DR",
        items: [
          "Garage door installation cost in Phoenix depends on door size, materials, insulation, and what the installer includes.",
          "Compare garage door replacement quotes with the same door, labor, hardware, and haul-away.",
          "Ask Pinky’s Garage Doors for a repair opinion if only one part failed.",
          "Keep a working garage door opener only if the installer confirms it fits the new setup."
        ]
      },
      {
        type: "h2",
        text: "What does garage door installation cost in Phoenix?"
      },
      {
        type: "p",
        text: "Start by separating the door from the work it takes to install it. An advertised door and a quote for a ready-to-use garage door describe different purchases. The first is a product. The second should spell out what needs to happen before you can park inside again."
      },
      {
        type: "p",
        text: "When you ask Pinky’s Garage Doors about [new garage doors](/services/new-garage-doors), describe the opening and why you’re replacing the door. Mention if you want to keep your opener. That gives you a starting point for a quote based on your home, not a generic estimate for a different opening."
      },
      {
        type: "table",
        head: [
          "Quote line",
          "What to check before you compare"
        ],
        rows: [
          [
            "Door",
            "Opening size, panel material, finish, insulation, and windows"
          ],
          [
            "Installation",
            "Labor, delivery, and compatible tracks, springs, and other hardware"
          ],
          [
            "Old door",
            "Whether disassembly, removal, and haul-away are included"
          ],
          [
            "Opener",
            "Whether it stays, gets replaced, or appears as an optional item"
          ],
          [
            "Opening and seals",
            "Whether trim, weather seals, or changes to framing are part of the job"
          ]
        ]
      },
      {
        type: "p",
        text: "**Why this matters:** Two 2027 quotes can look like they’re for the same job when only one includes the work you need. Compare the written scope first. If a line is missing, ask whether it’s included, optional, or not needed. Don’t assume a blank means included."
      },
      {
        type: "h2",
        text: "Single, double, or custom: start with the opening"
      },
      {
        type: "p",
        text: "Clopay’s residential sizing guide lists common single doors at **8 or 9 feet wide by 7 feet high** and a common double door at **16 feet wide by 7 feet high**. Use those dimensions for context, not as an order size. The installer should measure your opening and check the clearance above and beside it before you commit."
      },
      {
        type: "table",
        head: [
          "Door setup",
          "Best for",
          "What to confirm"
        ],
        rows: [
          [
            "Standard single door",
            "Replacing a door over a one-car opening",
            "Confirm the opening’s actual width and height; don’t order from an old listing or floor plan."
          ],
          [
            "Standard double door",
            "Keeping one wide opening for two vehicles",
            "Confirm the model and compatible hardware for the full width."
          ],
          [
            "Custom size or different layout",
            "An opening that doesn’t match a standard size, or a planned change to the garage front",
            "Ask what’s part of the door quote and what needs a separate scope."
          ]
        ]
      },
      {
        type: "h3",
        text: "Is one double door the same quote as two single doors?"
      },
      {
        type: "p",
        text: "No. Two single openings use two door assemblies, and each opening can have its own opener. One double door has a different size and hardware configuration. If you’re thinking of combining two openings, get the opening work priced separately instead of treating it as a simple door swap."
      },
      {
        type: "h3",
        text: "What if the old door fits, but your vehicle doesn’t?"
      },
      {
        type: "p",
        text: "Tell the installer what you need to clear before choosing a model. A taller vehicle or a roof rack can make a straight replacement the wrong choice. Ask whether your current opening limits the finished clearance and what a change would involve. Settle that before the door is ordered."
      },
      {
        type: "h2",
        text: "What changes an installation quote in Phoenix?"
      },
      {
        type: "ul",
        items: [
          "**Opening size and clearance.** An unusual opening or limited room above it can change which doors and tracks fit. Let the installer check the space before you settle on a model.",
          "**Door material and panel design.** Ask for the exact style and finish. A quote for a classic raised panel isn’t a direct comparison with one for a modern flush panel if the rest of the specifications differ too.",
          "**Insulation.** Compare insulated and uninsulated options if the garage gets uncomfortable or shares a wall with living space. Compare the construction and seals, not just the word “insulated” in the listing.",
          "**Windows and finish.** Windows bring in daylight, but think about what people can see from the driveway. If you’re comparing glass choices, keep the rest of the door the same so you can see what that one change does to the quote.",
          "**Removal and finishing work.** Ask who takes away the old door and handles any trim, framing, and seals. A straightforward swap isn’t the same job as replacing a door in a damaged opening.",
          "**Opener and controls.** Ask whether the existing opener can stay. If you want a new one, have the model and any wall controls, remotes, or backup features written out separately."
        ]
      },
      {
        type: "p",
        text: "For a 2027 quote, have optional changes listed beside the base setup rather than rolled into one total. If you take out a window option, you shouldn’t have to give up a clear answer on removal or installation. Change one choice at a time so you can tell what changed on paper."
      },
      {
        type: "h3",
        text: "Is an insulated garage door worth it in Phoenix?"
      },
      {
        type: "p",
        text: "It’s worth comparing if the garage shares a wall with living space or you spend time working in it. A plain door can still make sense for a detached garage you use mainly for parking. An insulated door isn’t air conditioning, and the condition of the seals and the rest of the garage matters too. Ask to see both options for the same opening before you decide."
      },
      {
        type: "h3",
        text: "Do you need a new opener with a new garage door?"
      },
      {
        type: "p",
        text: "Not automatically. Ask the installer to check the opener’s condition and whether it works with the new door. If it can stay, have that written into the quote. If it can’t, ask why and look at the [garage door opener options](/services/garage-door-openers) separately so you can tell a necessary change from a feature you want."
      },
      {
        type: "h2",
        text: "How to compare written quotes without missing anything"
      },
      {
        type: "p",
        text: "Give each installer the same brief. Say how many openings you’re working on, whether you want windows or insulation, and whether the current opener works. Share photos taken from a safe spot if asked. If the door is crooked or stuck open, keep clear and leave the inspection to a technician."
      },
      {
        type: "ol",
        items: [
          "**Match the door.** Put the width, height, material, panel design, finish, insulation, and windows side by side. A similar photo doesn’t mean you’re buying the same door.",
          "**Match the labor.** Look for removal, installation, and haul-away. For a new opening without an old door, ask what needs to be ready before the crew arrives and who does that work.",
          "**Confirm the hardware and opener.** Ask what tracks, springs, and seals come with the installation. Confirm what stays from the old setup and why it’s suitable for the new one.",
          "**Get exclusions in writing.** If trim or framing is excluded, find out who handles it and when. Ask what happens if the installer finds damage that wasn’t visible when they quoted the job.",
          "**Ask what happens at handoff.** Confirm the installer will show you how the door and controls work. Ask how to get help if something isn’t right after installation. If terms differ for parts and labor, get both in writing."
        ]
      },
      {
        type: "p",
        text: "Keep the quote you’re comparing. If someone revises it over the phone, ask for the updated version in writing so you know which model and scope you agreed to. That matters more than a 2027 online estimate that doesn’t describe your door."
      },
      {
        type: "h2",
        text: "When is repair the better use of your money?"
      },
      {
        type: "p",
        text: "Get a repair opinion first if one part failed and the door itself is in good shape. A problem with a spring, sensor, or opener isn’t proof that all the panels and hardware need to go. Ask the technician to show you what failed and explain whether repairing that issue gets you back to a safely working door."
      },
      {
        type: "p",
        text: "Replacement is a separate conversation when the door has significant panel damage, the opening needs a different setup, or you’ve had repeated problems and want to compare your options. Ask for a repair scope and a replacement scope if both make sense. Compare what each actually solves."
      },
      {
        type: "p",
        text: "**Pinky’s Garage Doors helps Phoenix homeowners compare repair and garage door replacement before they commit.** Call Pinky’s Garage Doors at **(480) 901-0355** to describe the issue and ask what needs checking. If the door can’t be operated safely, leave it alone rather than running it again to demonstrate the problem."
      },
      {
        type: "h2",
        text: "What should you have ready before you call?"
      },
      {
        type: "p",
        text: "Write down what you need the door to do differently. Maybe you’re replacing damaged panels, want more daylight, or want to keep the current opener and change only the door. Putting that goal first helps the installer suggest a straightforward setup before you sort through finishes and add-ons."
      },
      {
        type: "p",
        text: "If you’re gathering quotes in 2027 but doing the work later, ask when the written quote stops being valid. Ask what happens to your schedule and scope if you change the model after accepting the quote. Those answers are more useful than trying to hold an online estimate to a job it never described."
      },
      {
        type: "h2",
        text: "FAQ"
      },
      {
        type: "h3",
        text: "How do I estimate garage door installation cost in Phoenix?"
      },
      {
        type: "p",
        text: "Get an itemized installed quote based on your opening and preferred door. Confirm that labor, hardware, old-door removal, and any opener work are listed."
      },
      {
        type: "h3",
        text: "Can I get a useful quote without knowing the door size?"
      },
      {
        type: "p",
        text: "Yes, you can start with a description and photos taken from a safe spot. Have the installer confirm measurements and clearance before approving the final order."
      },
      {
        type: "h3",
        text: "Do garage door installation quotes include haul-away?"
      },
      {
        type: "p",
        text: "Not always. Ask whether the old door and hardware will be removed and hauled away, and have the answer added to the quote."
      },
      {
        type: "h3",
        text: "Can I keep my current garage door opener?"
      },
      {
        type: "p",
        text: "Yes, if the installer confirms it is in good condition and compatible with the new setup. Ask whether the quote includes reconnecting it."
      },
      {
        type: "h3",
        text: "Will adding garage door windows change my quote?"
      },
      {
        type: "p",
        text: "It can. Ask for an option with windows and an option without, using the same door size, construction, and finish for both."
      },
      {
        type: "h3",
        text: "Does a broken spring mean I need garage door replacement?"
      },
      {
        type: "p",
        text: "No. Have a technician check whether a spring repair will restore safe operation before pricing a full replacement. Leave the springs and cables alone."
      },
      {
        type: "h2",
        text: "One last thing"
      },
      {
        type: "p",
        text: "Ask for the **exact door model and any exclusions on the same written quote**. Model details let you compare like for like; exclusions tell you what you’ll still need to arrange. Settle the fit and installation scope first. You can pick the finish once you know you’re comparing doors that will work in your garage."
      },
      {
        type: "h2",
        text: "Related guides"
      },
      {
        type: "ul",
        items: [
          "[How to decide whether to repair or replace your garage door](/blog/repair-or-replace-garage-door)",
          "[Garage door maintenance for Arizona heat](/blog/garage-door-maintenance-arizona-heat)",
          "[What to do if your garage door is stuck open](/blog/garage-door-stuck-open-phoenix)"
        ]
      }
    ]
  },
  {
    slug: "repair-or-replace-garage-door-opener",
    title: "Should You Repair or Replace Your Garage Door Opener?",
    seoTitle: "Repair or Replace Your Garage Door Opener? | Phoenix",
    description: "Should you repair or replace your garage door opener? See when a fix makes sense, when to stop using the door, and what to ask a Phoenix technician.",
    date: "2026-12-14",
    image: {
      src: "/images/blog/repair-or-replace-garage-door-opener.jpg",
      alt: "Dark garage doors on a stucco home with a concrete driveway",
      width: 1200,
      height: 900
    },
    content: [
      {
        type: "p",
        text: "Repair a garage door opener when the problem is limited to a specific part and the technician can restore safe operation. Compare replacement when failures keep coming back, a compatible part can’t be sourced, or the opener can’t be made to reverse safely. If the door hangs crooked or a cable looks loose, stop using it: the door itself needs attention before you decide what to do with the opener."
      },
      {
        type: "summary",
        title: "TL;DR",
        items: [
          "Repair a garage door opener when one fix can restore safe, reliable operation.",
          "Compare replacement for repeated failures, unavailable parts, or an opener that can’t be made safe.",
          "A crooked door or loose cable points to a door problem. Stop using the opener.",
          "Pinky’s Garage Doors can check whether the door or the opener is causing the trouble."
        ]
      },
      {
        type: "h2",
        text: "Should you repair or replace your garage door opener?"
      },
      {
        type: "p",
        text: "The right call depends on **what failed, what can be repaired, and how the door works after the fix**. The opener is the motorized unit that moves the door. The springs, cables, rollers, and tracks are separate parts of the door system. A replacement opener won’t fix a door that’s binding or sitting crooked."
      },
      {
        type: "p",
        text: "If the cause isn’t clear, have the door and the [garage door opener](/services/garage-door-openers) checked together. Ask the technician to tell you what failed before recommending any parts. That’s especially useful when the opener still runs but the door stops partway: what you hear doesn’t tell you what needs replacing."
      },
      {
        type: "table",
        head: [
          "What you’re seeing",
          "Best next step",
          "What it doesn’t tell you"
        ],
        rows: [
          [
            "One remote fails, but the wall button works normally",
            "Check the remote battery and follow the manufacturer’s instructions for that remote",
            "A bad remote doesn’t mean you need a new opener."
          ],
          [
            "The door reverses while closing",
            "Check for an obvious obstruction from a safe spot. Call if it keeps happening.",
            "A reversal alone doesn’t identify a bad sensor, opener, or door part."
          ],
          [
            "The opener hums but the door won’t move",
            "Stop trying to run it and have the system checked",
            "The sound alone doesn’t confirm a bad motor."
          ],
          [
            "The door hangs unevenly or a cable looks loose",
            "Keep people and pets clear and call for repair",
            "A new opener won’t correct a spring, cable, or track problem."
          ],
          [
            "The same fault comes back after repair",
            "Ask what failed this time and compare written repair and replacement scopes",
            "A second symptom isn’t necessarily a second failure of the same part."
          ]
        ]
      },
      {
        type: "p",
        text: "**Why this matters:** If you buy an opener before checking the door, you can spend money without solving the problem. If you fix one part without checking the safety systems, you still don’t know whether the door works safely. Get the diagnosis first and the safety check at the end."
      },
      {
        type: "h2",
        text: "When is opener repair the better call?"
      },
      {
        type: "p",
        text: "Repair makes sense when the fault is isolated, the rest of the system is in good condition, and the necessary part can be matched to your opener. It’s also the simpler choice when the thing that failed isn’t the opener at all. LiftMaster’s residential troubleshooting guide lists remote batteries, obstructed or misaligned sensors, track problems, and broken springs among the reasons an opener might appear not to work."
      },
      {
        type: "p",
        text: "A remote is a useful example. If the wall control and another remote work normally, start with the remote that failed rather than ordering a motor. If the door itself no longer moves normally, stop treating it as a remote problem. Tell the technician which controls worked and what the door did."
      },
      {
        type: "p",
        text: "A faulty sensor or control can still need a professional fix. Ask the technician to identify the part, explain why it failed, and confirm that the opener operates correctly after the repair. If a part is specific to your model, get the model checked rather than assuming a similar-looking part will fit."
      },
      {
        type: "h2",
        text: "When is a new opener worth considering?"
      },
      {
        type: "p",
        text: "Replacement becomes a practical option when repairs keep coming back, more than one component needs work, or a required part is no longer available for your unit. Age is a clue, not a diagnosis. Ask what a repair would leave in place and what replacing the unit would actually change."
      },
      {
        type: "p",
        text: "Safety is a separate decision from convenience. The U.S. Consumer Product Safety Commission adopted reversing requirements for automatic residential openers covered by its 1991 standard and added external entrapment protection requirements in 1993. Its consumer guidance says that, on systems that use electric eyes, the eyes should be **4 to 6 inches above the floor**. Those details explain why an older setup is worth checking, not how to adjust it yourself. **If the opener won’t reverse safely, stop using the automatic system until a technician has assessed it.**"
      },
      {
        type: "p",
        text: "If you’re shopping for a replacement in 2027, put everyday needs ahead of optional features. For a garage next to a bedroom, ask about operating noise and whether the door itself is making some of it. If access during an outage is the priority, ask whether backup power is included on the exact model you’re considering. Don’t assume a smart opener has a backup battery just because it comes with phone control."
      },
      {
        type: "h2",
        text: "What actually changes the repair-or-replace decision?"
      },
      {
        type: "ul",
        items: [
          "**Which part failed.** A bad remote and a failed opener component aren’t the same job. Ask for the specific fault, not just a description of the symptom.",
          "**Whether the door moves correctly.** A door that binds or hangs unevenly needs its own diagnosis. A replacement opener isn’t a substitute for fixing that problem.",
          "**Whether the right part is available.** Ask the technician to check the exact brand and model. If the part can’t be sourced, ask what that means for restoring safe operation.",
          "**Whether the problem is recurring.** Save earlier invoices if you have them. They can show whether you’re paying to fix the same fault or dealing with a separate problem.",
          "**Whether the safety systems work.** Ask for a check of the sensors and reversing function before putting an automatic door back into regular use.",
          "**What changes if you replace it.** Compare the controls, accessories, and any backup features you’ll actually use. A feature you don’t need isn’t a reason to replace an otherwise repairable opener."
        ]
      },
      {
        type: "h2",
        text: "What can you check without touching the door hardware?"
      },
      {
        type: "p",
        text: "If the door looks level and nothing suggests a broken part, note which controls worked when the problem first happened. If one remote failed but the wall button worked normally, you can check the remote’s battery as directed by its manual. From a safe spot, look for something obvious in the door’s path, such as a bin. Don’t put yourself under a door that’s open or partly open to investigate."
      },
      {
        type: "p",
        text: "Write down what happened without trying to reproduce it. Did it start after a power outage? Did the light blink or the opener hum? Did the door stop moving, reverse, or hang at an angle? If you can see the model label safely, take a photo or find the model on the manual instead."
      },
      {
        type: "p",
        text: "**Don’t adjust springs or cables, bypass safety sensors, or pull the release cord on an open or damaged door.** If the door is stuck open, follow the precautions in the [stuck-open garage door guide](/blog/garage-door-stuck-open-phoenix). Tell the technician if a vehicle is trapped so they understand what access you need."
      },
      {
        type: "h2",
        text: "Can you replace the opener without replacing the door?"
      },
      {
        type: "p",
        text: "Yes, if the door is in sound condition and the new opener is compatible with it. Ask the installer to check the door and the space available for the new unit. Then ask which pieces can stay and which come with the opener, including the rail, wall control, remotes, and sensors. Don’t assume the accessories you already use carry over to a different model."
      },
      {
        type: "p",
        text: "The reverse is also possible: you can sometimes replace the door without buying a new opener. If both jobs appear on the quote, ask why each is recommended and whether the work can be separated. The [Phoenix garage door installation cost guide](/blog/garage-door-installation-cost-phoenix) explains how to read a written quote when a door and an opener are being discussed together."
      },
      {
        type: "h2",
        text: "How should you compare the two quotes?"
      },
      {
        type: "p",
        text: "For a repair, ask the technician to name the faulty part, the part they’ll install, and what they’ll test afterward. For replacement, ask for the exact model, which accessories are included, whether the old unit is removed, and which controls will be set up before the technician leaves. Compare written scopes rather than two totals that might cover different work."
      },
      {
        type: "p",
        text: "If you’re weighing a 2027 repair quote against an upgrade, ask what you’d lose by keeping the old unit. Some households only need the door to operate safely from a wall button and a remote. Others have a specific reason to add backup power or choose a quieter setup. If both options restore safe operation, that difference helps you decide whether the upgrade is worth it to you."
      },
      {
        type: "p",
        text: "**Pinky’s Garage Doors checks the door and opener before recommending garage door opener repair or replacement in Phoenix.** Call Pinky’s Garage Doors at **(480) 901-0355** and describe what you saw or heard. If the door is crooked, partly open, or not reversing, say that first and leave the controls alone."
      },
      {
        type: "h2",
        text: "FAQ"
      },
      {
        type: "h3",
        text: "Should I replace my garage door opener if only one remote stopped working?"
      },
      {
        type: "p",
        text: "Not usually. If the wall button works and the door operates normally, check the remote battery and follow the instructions for that remote before considering a new opener."
      },
      {
        type: "h3",
        text: "Does a humming garage door opener mean the motor is bad?"
      },
      {
        type: "p",
        text: "No. A hum doesn’t establish what failed. Stop trying to move the door and have the door and opener checked."
      },
      {
        type: "h3",
        text: "Can I keep the same garage door if I get a new opener?"
      },
      {
        type: "p",
        text: "Yes, if the door is in sound condition and works with the new model. Ask the installer to check both before you approve replacement."
      },
      {
        type: "h3",
        text: "What if my opener won’t reverse?"
      },
      {
        type: "p",
        text: "Stop using the automatic opener and have it checked. Don’t bypass sensors or keep cycling the door to troubleshoot it."
      },
      {
        type: "h3",
        text: "Is a new opener the answer to a noisy garage door?"
      },
      {
        type: "p",
        text: "Not always. Have the door and opener checked separately so you know where the noise comes from before making a purchase."
      },
      {
        type: "h3",
        text: "What should I ask for before approving a garage door opener repair?"
      },
      {
        type: "p",
        text: "Ask which part failed, whether the right replacement part is available, and what safety checks the technician will perform when the job is done."
      },
      {
        type: "h2",
        text: "One last thing"
      },
      {
        type: "p",
        text: "Before you agree to either job, ask one question: **What will you show me working when you’re finished?** A clear answer should cover the controls you actually use and the safety checks, not just whether the motor turns. That gives you a better way to judge the result than the age of the opener or the number of features on the box."
      },
      {
        type: "h2",
        text: "Related guides"
      },
      {
        type: "ul",
        items: [
          "[Why your garage door won’t open](/blog/garage-door-wont-open-causes)",
          "[How to decide whether to repair or replace the door itself](/blog/repair-or-replace-garage-door)"
        ]
      }
    ]
  },
];

export function getBlogPost(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}
