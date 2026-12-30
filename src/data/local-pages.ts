import type { Area } from "../lib/types";

type LocalPage = Pick<Area,
  "metaTitle" | "metaDescription" | "h1" | "lead" | "overviewHeading" |
  "intro" | "localKnowledge" | "whyUs" | "faqs"
>;

export const localPages: Partial<Record<string, LocalPage>> = {
  eastcote: {
    metaTitle: "Construction Company in Eastcote | Hangard Construction",
    metaDescription: "Plan a kitchen refit, bathroom or loft conversion in Eastcote with our Harefield team. Tell us about the layout and arrange a visit to your home.",
    "h1": "Construction company in Eastcote",
    lead: "Is your kitchen too narrow, or do you need another bedroom? We visit homes in Eastcote to plan kitchen refits, bathrooms and loft conversions.",
    overviewHeading: "Can you get more from the rooms you have?",
    intro: [
      "Before you add floor space, show us where the layout lets you down. A fridge door that blocks the path to the garden calls for a different answer from a kitchen with nowhere to put the table.",
      "For a refit, mark the doors, radiator, boiler and sink on a rough sketch. We can then compare keeping the services in place with moving them to open up the room."
    ],
    localKnowledge: [
      {
        heading: "Kitchen and bathroom layouts",
        points: [
          "Open the washing machine or dishwasher door on your sketch. Can someone still walk past?",
          "If the bathroom sits over the kitchen, plan any changes to the waste pipes before the new ceiling goes in."
        ]
      },
      {
        heading: "Planning external changes in Eastcote",
        points: [
          "For a home near Eastcote Village, check Hillingdon’s conservation area boundary before deciding on a dormer or a new external opening.",
          "If you already have permission or drawings, bring the latest version to the visit."
        ]
      }
    ],
    whyUs: [
      {
        title: "A visit to your home",
        body: "We come from our base in Harefield. Show us the route from the street to the room and any awkward turns."
      },
      {
        title: "A comparable quote",
        body: "Tell us if you are supplying the units or appliances. We can separate the fitting work from the items you plan to buy."
      }
    ],
    faqs: [
      {
        q: "Can you fit a kitchen I have already chosen?",
        a: "Send the supplier’s layout and tell us which appliances you are keeping. We can check the fit, pipework and electrics with you before you order."
      },
      {
        q: "Can you look at the loft and kitchen together?",
        a: "Yes. We can discuss where the stairs could go and whether any plumbing needs to pass through the kitchen before you finish the room."
      },
      {
        q: "How do I arrange an Eastcote visit?",
        a: "Send your postcode, the room you want to change and a phone number through the quote form. We’ll agree a time to meet at the property."
      }
    ]
  },
  chorleywood: {
    metaTitle: "Home Extensions in Chorleywood | Hangard Construction",
    metaDescription: "Considering a rear or side extension in Chorleywood? Compare layouts, garden access, drainage and the scope of a written quote with our Harefield team.",
    "h1": "Home extensions in Chorleywood",
    lead: "Tell us how you want to use the new space. We’ll look at the existing house, access to the garden and what the work would involve before preparing a quote.",
    overviewHeading: "How deep should your rear extension be?",
    intro: [
      "Start with the dining table. Mark its position with tape, pull the chairs back and walk the route from the hob to the garden. That tells you how much usable space a wider opening or a deeper room would give you.",
      "Bring a sketch of the existing ground floor. If you want to open up the rear wall, we can discuss the width of the opening, where the supports might sit and what needs checking with a structural engineer."
    ],
    localKnowledge: [
      {
        heading: "Access to the rear garden",
        points: [
          "A side gate can look wide enough until you factor in steps, a tight bend or a change in level. Photograph the narrowest point.",
          "If the only route is through the house, include floor protection and the removal of excavated soil in the quote."
        ]
      },
      {
        heading: "Checks for a Chorleywood address",
        points: [
          "Three Rivers District Council has separate conservation areas for Chorleywood Common and Chorleywood Station Estate. Check the boundary for your property before settling on a design.",
          "Show us inspection covers, downpipes and any previous additions. They can affect both the layout and the work below ground."
        ]
      }
    ],
    whyUs: [
      {
        title: "Compare the options",
        body: "A rear addition and a side return can produce very different kitchen layouts. We can look at both against the space you want to keep outside."
      },
      {
        title: "Agree what to include",
        body: "We’ll discuss glazing, rooflights, floor finishes and who supplies the kitchen so you can compare quotes on the same basis."
      }
    ],
    faqs: [
      {
        q: "How much should I allow for a Chorleywood extension?",
        a: "The size, access and structural opening all affect the figure. For an initial estimate, share the rough width and depth, a rear photo and whether you want the kitchen included."
      },
      {
        q: "Can I extend without side access?",
        a: "It may be possible. We need to see how materials will reach the rear and how waste can leave safely. Those arrangements can change the price and timetable."
      },
      {
        q: "Do I need permission from Three Rivers?",
        a: "It depends on the house, earlier additions and the proposal. Check your address and plans with the council before relying on permitted development. Building regulations are a separate check."
      }
    ]
  },
  ruislip: {
    metaTitle: "Home Renovations in Ruislip | Hangard Construction",
    metaDescription: "Plan a whole-house renovation or kitchen and bathroom refurbishment in Ruislip. Discuss the order of work, living at home and a written quote.",
    "h1": "Home renovations in Ruislip",
    lead: "Renovating a house in Ruislip? Tell us which rooms need work and whether you plan to live there during the build. We’ll help you put the work in order.",
    overviewHeading: "Which room should you tackle first?",
    intro: [
      "If the upstairs bathroom and the kitchen below both need work, plan the bathroom drainage before fitting the kitchen ceiling. It can save you paying to open up a finished room.",
      "For a whole-house renovation, walk through each floor and mark what stays, what moves and what needs replacing. Add one more detail for each room. When do you need it back in use?"
    ],
    localKnowledge: [
      {
        heading: "Opening up a ground floor",
        points: [
          "In a 1930s semi, look at how the hall, front room and rear kitchen connect before deciding which walls to open up.",
          "For external alterations near Ruislip Village, check the conservation area boundary with Hillingdon. Have details of earlier extensions to hand."
        ]
      },
      {
        heading: "Keeping a home usable",
        points: [
          "Point out the bathroom you need to keep, the route to the stairs and where a temporary food preparation area could go.",
          "If the house has one bathroom, agree how long it could be unavailable before deciding whether to stay."
        ]
      }
    ],
    whyUs: [
      {
        title: "Plan the phases",
        body: "We can group dusty work and changes to wiring and pipes before plastering, decorating and fitting out rooms."
      },
      {
        title: "Set priorities",
        body: "Tell us which rooms must be ready first and what can wait. We’ll discuss what each phase needs from the one before it."
      }
    ],
    faqs: [
      {
        q: "Can you quote before I buy a house in Ruislip?",
        a: "Ask about a pre-purchase assessment and arrange access through the seller or agent. We can discuss the likely scope and what needs further investigation before a firm quotation."
      },
      {
        q: "Can we stay at home during the renovation?",
        a: "That depends on access, separation from the work and the services you need each day. Tell us who lives there and any particular access needs at the first visit."
      },
      {
        q: "What helps you price a refurbishment?",
        a: "Send your postcode and a room list. For each room, mention changes to walls, fittings and finishes. Flag any leaks or damage so we can look at them on the visit."
      }
    ]
  },
  pinner: {
    metaTitle: "Loft Conversions in Pinner | Hangard Construction",
    metaDescription: "Planning a loft conversion in Pinner? Explore stair layouts, bedroom space and bathroom options. Arrange a visit with Hangard Construction in Harefield.",
    "h1": "Loft conversions and building work in Pinner",
    lead: "Looking for another bedroom without losing garden space? We’ll look at your roof, landing and bathroom layout to see what a loft conversion could give you.",
    overviewHeading: "Where would the new stairs land?",
    intro: [
      "An extra bedroom is less useful if the stairs take too much of the room below. Start with the first-floor plan. Mark the current stairs, landing window, bedroom doors and airing cupboard.",
      "Next, decide what the loft needs to hold. Sketch a bed, space to walk around it and a wardrobe. If you want a shower, mark the existing bathroom below so we can look at the pipe route."
    ],
    localKnowledge: [
      {
        heading: "Roof shape and street setting",
        points: [
          "Harrow lists several distinct conservation areas in Pinner, including Pinner High Street and Waxwell Lane. Check the property boundary before choosing a dormer design.",
          "A previous roof extension or change to the original house can affect your options. Bring any drawings you have."
        ]
      },
      {
        heading: "Access during the build",
        points: [
          "Identify where scaffolding could stand and whether the route from the road crosses a shared drive.",
          "Tell us if the existing landing is the only route to a bathroom you need to use every day."
        ]
      }
    ],
    whyUs: [
      {
        title: "Discuss the trade-offs",
        body: "We can compare a bedroom with built-in storage against a smaller sleeping area with a shower room."
      },
      {
        title: "Coordinate the work",
        body: "If you also plan to refit the bathroom below, we can look at the plumbing for both floors in one visit."
      }
    ],
    faqs: [
      {
        q: "Can I start with a floor plan from an estate agent?",
        a: "Yes, it helps us understand the layout. We’ll still need to check dimensions on site before relying on them for a design or quote."
      },
      {
        q: "What if the roof has limited headroom?",
        a: "Usable space depends on the roof shape, new floor, insulation and stair position. We can compare the loft with a ground-floor extension if the usable area looks tight."
      },
      {
        q: "Do you visit properties in Pinner?",
        a: "Yes. Share your postcode and what the extra room is for. Photos of the landing and rear roof from ground level are useful. There is no need to climb into the loft."
      }
    ]
  }
};
