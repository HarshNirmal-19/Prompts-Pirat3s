# ABTalks — Vibe Coding Prompts

## Project Overview

ABTalks is a student-focused platform designed around structured 60-day challenges. The project helps students learn skills, build projects, document their progress, and create proof of their work.

The project was developed using AI-assisted / vibe coding workflows.

---

# 1. Landing Page

You are an expert frontend engineer and UI/UX designer.

Build a completely fresh, production-quality ABTalks landing page while preserving the existing ABTalks visual identity.

IMPORTANT:
Do NOT convert this project to React.
Do NOT introduce TypeScript.
Do NOT introduce Tailwind CSS.
Do NOT introduce shadcn/ui.
Do NOT restructure the project into a React component architecture.

The current project uses:

- Vite
- HTML5
- CSS3
- Vanilla JavaScript (ES6+)
- Existing .html / .css / .js file structure
- Existing npm/Vite development setup
- Lucide icons may be used through CDN or an existing icon setup if already available
- CSS animations and JavaScript-driven interactions
- Canvas/Web APIs where appropriate

Work WITH the existing project architecture.

====================================================
1. ABTALKS VISUAL IDENTITY
====================================================

The entire landing page must preserve the existing ABTalks design language.

Background:
- Primary background: #09090B
- Very dark black/near-black futuristic appearance
- Subtle technical grid in the background
- Grid lines should be extremely subtle:
  rgba(255,255,255,0.03)
- Add subtle ambient blurred glows
- Keep the overall page dark and premium
- Avoid excessive visual noise

Primary colors:

Lime:
- #84CC16
- Bright lime: #A3E635
- Lime glow: rgba(132,204,22,0.35)

Violet:
- #6366F1
- Bright violet: #8B5CF6
- Violet glow: rgba(99,102,241,0.30)

Orange:
- #F97316
- Orange glow: rgba(249,115,22,0.30)

Text:
- White: #FFFFFF
- Off-white: #F4F4F5
- Dim text: #A1A1AA

Borders:
- Subtle border: rgba(255,255,255,0.08)
- Glass border: rgba(255,255,255,0.14)
- Lime border: rgba(132,204,22,0.40)

Fonts:
- Primary: Inter
- Secondary: Plus Jakarta Sans
- Technical/labels/numbers: JetBrains Mono
- ABTalks logo should retain the existing handwritten/grunge character and should NOT be replaced with a generic font.

The existing design system uses Inter/Plus Jakarta Sans for normal UI and JetBrains Mono for technical labels and values. Preserve this distinction. 

Border radius:
- Small: 8px
- Medium: 14px
- Large: 20px
- Pills: 9999px

Glass card visual language:
- Semi-transparent dark surface
- backdrop-filter: blur(...)
- subtle white border
- subtle inner highlight
- deep shadow
- very subtle colored glow
- never make cards look completely opaque

Use approximately:
box-shadow:
0 10px 30px rgba(0,0,0,0.6),
inset 0 1px 0 rgba(255,255,255,0.1);

====================================================
2. OVERALL LANDING PAGE STRUCTURE
====================================================

Build the page in this exact order:

1. Sticky Navigation
2. Hero
3. How It Works
4. Enrollment / Metrics
5. Challenges
6. Join Community
7. Stories
8. Footer

The page should feel like one continuous premium futuristic experience rather than disconnected sections.

Use generous vertical spacing between sections.

Do not overcrowd the page.

====================================================
3. NAVIGATION
====================================================

Create a sticky futuristic navbar.

Left:
- ABTalks logo
- Small glowing lime node beside the logo

Center / desktop:
- Student Dashboard
- Challenges
- Stories

Right:
- Sign In button
- Three-line menu button

The existing ABTalks navbar already follows this structure, so preserve its visual language.

The navbar should:
- use a dark translucent background
- use backdrop blur
- have a very subtle bottom border
- remain sticky
- transition smoothly when scrolling

Desktop:
Logo | Student Dashboard | Challenges | Stories | Sign In | Menu

Mobile:
Logo | Sign In | Menu

The three-line menu must open a smooth mobile drawer.

Menu items:
- Student Dashboard
- Challenges
- Stories
- Sign In

Use smooth transitions.

====================================================
4. HERO SECTION
====================================================

The hero must be visually strong and centered.

At the top of the hero:

LEARN SKILLS. BUILD PROOF. GET NOTICED.

Use JetBrains Mono.
Use bright lime.
Uppercase.
Small size.
Letter spacing.

Main heading:

WHERE
LEARNING
MEETS
OPPORTUNITY

The final line:
MEETS OPPORTUNITY

should use the ABTalks lime gradient/highlight treatment.

The heading should be very large, bold and editorial.

Center the hero content.

Below the heading:

ABTalks turns your ambition into action with structured 60-day
challenges designed to help you learn in-demand skills,
build real projects, and create proof of what you can do.

Then create the primary CTA:

JOIN NOW →

or

START DAY 01 →

Use the existing ABTalks lime button language.

The CTA should have:
- lime background
- dark text
- subtle lime glow
- hover lift
- subtle glow expansion
- arrow movement on hover

Background:
- subtle grid
- ambient lime/violet glows
- optional constellation/particle canvas
- keep effects subtle and premium

Do not allow the background animation to overpower the typography.

====================================================
5. HOW IT WORKS SECTION
====================================================

Create a section titled:

HOW IT WORKS

Use the ABTalks mono label + bold section heading style.

Create 3 glass-morphism cards.

Example structure:

01
CHOOSE YOUR PATH

Choose a skill track and start your journey.

02
BUILD EVERY DAY

Complete focused challenges and build real projects.

03
SHOW YOUR PROOF

Turn your work into visible proof that recruiters and the community can discover.

IMPORTANT:

Apply ONLY the following visual effects/animation behavior from the supplied
Spotlight Card component concept.

Do NOT convert the project to React.

Recreate the same EFFECTS using Vanilla JavaScript + CSS.

Required effect:

- Track the user's pointer position globally.
- Determine pointer X/Y relative to viewport.
- Move a radial spotlight according to pointer position.
- The spotlight should affect the card background.
- The border should react to the pointer.
- Create a subtle glowing border around the card.
- Add a subtle inner glass layer.
- Use backdrop blur.
- Add depth using shadows.
- The glow should follow the cursor smoothly.
- Do not make the effect aggressive.
- The card should feel like the light is moving across a glass surface.

Use the conceptual behavior from the supplied Spotlight Card:

- dynamic pointer X/Y
- radial gradient spotlight
- dynamic hue
- glowing border
- blurred outer glow
- glass backdrop
- rounded 14–20px corners

Do NOT copy React code.

Implement the same visual effect natively in:
- HTML
- CSS
- JavaScript

The effect should work on:
- desktop mouse movement
- touch devices should gracefully fall back to a static/subtle glow

Cards should have subtle hover:
- translateY(-6px)
- slightly increase glow
- slightly brighten border
- transition around 250–400ms

====================================================
6. ENROLLMENT / METRICS SECTION
====================================================

Create a wide glass-morphism metrics panel.

Reference visual concept:

10,000+
members

500+
projects

100+
hiring partners

Use three metric blocks.

Desktop:
three columns separated by subtle vertical dividers.

Mobile:
stack vertically or use a responsive 3-column layout depending on width.

Each metric:
- large bold number
- smaller descriptive label
- subtle circular icon container
- violet/lime icon
- technical typography where appropriate

Use Lucide icons if available.

Possible icons:
- Users
- FolderKanban
- BriefcaseBusiness

Add subtle number reveal/count-up animation when the section enters the viewport.

Do not over-animate.

====================================================
7. CHALLENGES SECTION
====================================================

Create:

CHALLENGES

Subtitle:
REAL WORK. REAL SKILLS. REAL PROOF.

Create challenge cards using the same ABTalks glass-morphism language.

Example challenge cards:

60-Day Coding Challenge
One real task every day across AI, Data Science, or Software Engineering.
Build a streak and public portfolio.

Vibe Code Hackathon
Build something using AI in 48 hours.
Compete solo or with a team.

31 Days AI Cohort
Build and deploy a production AI chatbot in 31 days.
Learn RAG, agents and MCP.

Claude Challenge
Master AI workflows through focused prompt-engineering tasks.

Each card should contain:
- status pill
- challenge title
- description
- duration/tag pills
- CTA button

Visual direction should match the supplied reference image:
dark navy/black glass cards
subtle violet borders
bright violet buttons
one optional orange-accent card

IMPORTANT:

Apply the SAME Spotlight Card effect used in the HOW IT WORKS section.

The cursor-following spotlight should work independently on every challenge card.

Also add:
- hover elevation
- subtle scale
- border glow
- light movement across glass
- reveal animation on scroll

Do not make every card constantly animated.

Animations should mostly happen:
- on scroll reveal
- on hover
- on pointer movement

====================================================
8. JOIN COMMUNITY SECTION
====================================================

Create a strong CTA section encouraging users to join the ABTalks community.

Possible heading:

BUILD WITH PEOPLE WHO BUILD.

Supporting copy explaining that ABTalks connects learners, builders and opportunities.

Include:

JOIN THE COMMUNITY →

Make this section visually different enough to create hierarchy, but keep the same design system.

Use:
- large glass surface
- subtle lime glow
- violet ambient glow
- soft animated background
- floating/slow-moving decorative elements

Keep animation subtle.

No excessive particles.

====================================================
9. STORIES SECTION
====================================================

Create:

STORIES

Subtitle:
SEE WHAT BUILDERS ARE BECOMING.

Create 3–6 story cards.

Each card should use the ABTalks glass visual language.

Example structure:

Student name
Track / role
Short story
Achievement/proof

Example:

"Started with zero frontend projects.
Completed 60 days.
Now shipping production interfaces."

Add small metadata such as:
DAY 60
FULLSTACK
PROJECT SHIPPED

Apply the SAME Spotlight Card effect here.

Requirements:
- pointer-following radial glow
- dynamic border glow
- glass blur
- hover elevation
- subtle reveal on scroll
- smooth transitions

The cards should feel premium and editorial.

====================================================
10. CIRCULAR CAROUSEL EFFECT
====================================================

A second supplied component contains a circular carousel.

Do NOT use React.
Do NOT use Framer Motion.
Do NOT use TypeScript.
Do NOT use shadcn.

Recreate ONLY the animation/effect behavior using Vanilla JavaScript + CSS.

The circular carousel behavior should be used ONLY where it makes sense.

Preferred placement:
HOW IT WORKS section.

The animation behavior should preserve:

- 5 visible items
- circular/arc positioning
- active item in the center
- side items smaller and more transparent
- smooth movement between items
- previous/next controls
- dot indicators
- automatic progression
- pause on hover
- pause on focus
- keyboard ArrowLeft / ArrowRight navigation
- active item transition
- smooth easing

Use CSS transforms:

translateX(...)
translateY(...)
scale(...)
opacity(...)
z-index

The animation should feel smooth and premium.

Approximate behavior:

center:
scale 1
opacity 1

near side:
scale ~0.85–0.9
opacity ~0.7

far side:
scale ~0.7
opacity ~0.3

Use smooth easing similar to:

cubic-bezier(0.22, 1, 0.36, 1)

Duration:
approximately 600–700ms.

Auto-play:
approximately every 4 seconds.

Pause when:
- mouse is over carousel
- carousel receives keyboard focus

The carousel must be responsive.

On small screens:
- reduce radius
- reduce card width
- avoid horizontal overflow
- maintain the arc illusion

IMPORTANT:

Use this carousel effect ONLY for the animation/interaction.

Do NOT copy the React implementation.

====================================================
11. FOOTER
====================================================

Create a clean futuristic footer.

Left:
ABTalks logo.

Bottom/secondary text:
© 2026 ABTalks

Right:
social icons:

Instagram
LinkedIn
YouTube
X
Discord

Use Lucide icons where available.
If an icon is not available, use a simple accessible text/icon fallback.

Social icons should have:
- subtle glass circular backgrounds
- hover scale
- lime/violet glow
- icon movement
- smooth transition

Footer should have:
- subtle top border
- dark glass background
- lots of breathing room
- responsive mobile layout

====================================================
12. ANIMATION SYSTEM
====================================================

Keep animations consistent throughout the entire site.

Use:

CSS transitions
CSS keyframes
IntersectionObserver
requestAnimationFrame where necessary

Avoid adding heavy animation libraries.

Animations should include:

1. Scroll reveal
2. Fade + translateY
3. Card hover
4. Cursor-following spotlight
5. Ambient glow movement
6. Button hover
7. Metric count-up
8. Circular carousel movement
9. Mobile drawer animation
10. Social icon hover
11. Subtle logo node pulse

Use IntersectionObserver for section/card reveal animations.

Example:

opacity: 0 → 1
transform: translateY(24px) → translateY(0)

Duration:
500–800ms.

Use staggered delays for card groups.

Respect:

@media (prefers-reduced-motion: reduce)

When reduced motion is enabled:
- disable large animations
- disable autoplay carousel
- reduce transitions
- keep functionality intact

====================================================
13. RESPONSIVE DESIGN
====================================================

Mobile-first.

Desktop reference width:
1440px

Tablet:
768px–1024px

Mobile:
320px–767px

The landing page must work cleanly on:

- 320px
- 375px
- 390px
- 414px
- 768px
- 1024px
- 1440px+

Do not create horizontal scrolling.

Hero typography must scale responsively.

Cards:
desktop → multi-column
tablet → 2 columns
mobile → 1 column

Navigation:
desktop → full navigation
mobile → menu drawer

Metrics:
desktop → horizontal
mobile → stacked

Challenges:
desktop → grid
mobile → single column

Stories:
desktop → multi-card layout
mobile → stacked cards

====================================================
14. EXISTING ABTALKS STYLE REQUIREMENTS
====================================================

Preserve the visual language already established in the existing ABTalks project.

Existing design tokens include:

--bg-dark: #09090B
--lime: #84CC16
--lime-bright: #A3E635
--violet: #6366F1
--violet-bright: #8B5CF6
--orange: #F97316
--text-white: #FFFFFF
--text-offwhite: #F4F4F5
--text-dim: #A1A1AA

Existing typography:

Inter
Plus Jakarta Sans
JetBrains Mono

Do not replace this design language with a generic SaaS template.

The result must still unmistakably look like ABTalks.

====================================================
15. LOGO
====================================================

Use the existing ABTalks logo treatment.

Do NOT generate a generic text logo.

If the existing project already contains the ABTalks logo asset:
reuse it.

If the existing implementation uses the text-based logo:
preserve that visual treatment.

The logo should maintain the rough/handwritten/grunge character.

====================================================
16. FILE ARCHITECTURE
====================================================

Stay compatible with the existing project structure.

Do NOT create:

src/components/ui/
src/lib/
.tsx
.ts
Tailwind config
shadcn config

unless the existing project already contains them.

Preferred landing page architecture:

index.html
src/
  style.css
  main.js
  assets/

If necessary, create additional vanilla files such as:

src/
  landing.css
  landing.js

but avoid unnecessary file proliferation.

Use clean semantic HTML.

====================================================
17. JAVASCRIPT REQUIREMENTS
====================================================

main.js should handle:

- navbar behavior
- mobile menu
- smooth navigation
- CTA interactions
- spotlight cards
- scroll reveal
- metric counters
- circular carousel
- carousel controls
- autoplay
- pause on hover
- keyboard controls
- story/challenge interactions where necessary

Use event delegation where appropriate.

Avoid global variables where possible.

Keep code modular using functions.

Do not introduce frameworks.

====================================================
18. ACCESSIBILITY
====================================================

Use:

semantic HTML
ARIA labels
keyboard navigation
visible focus states
accessible buttons
accessible links
proper heading hierarchy

The mobile menu must be keyboard accessible.

Carousel controls must have aria-labels.

Do not rely solely on color to communicate state.

====================================================
19. PERFORMANCE
====================================================

The page must remain fast.

Avoid:
- huge libraries
- unnecessary dependencies
- excessive DOM elements
- continuous expensive animations
- large particle systems

Use requestAnimationFrame only when necessary.

Use CSS transforms and opacity for animation.

Use IntersectionObserver for scroll-triggered effects.

Pointer spotlight calculations should be lightweight.

====================================================
20. FINAL DESIGN GOAL
====================================================

The final landing page should feel like:

"ABTalks is a futuristic builder platform for students who want to turn learning into visible proof."

Visual personality:

- futuristic
- technical
- youthful
- premium
- dark
- energetic
- slightly experimental
- developer-oriented
- glassmorphism
- lime + violet accents
- editorial typography
- subtle motion

Avoid:

- generic startup templates
- excessive gradients
- excessive rounded cards
- cartoon illustrations
- excessive neon
- excessive particles
- overly bright backgrounds
- generic Bootstrap styling
- generic Material UI styling

The page should look polished enough for a hackathon final demo.

====================================================
21. IMPORTANT IMPLEMENTATION RULE
====================================================

The two supplied component prompts are NOT instructions to change the technology stack.

They are ONLY references for specific visual effects.

Use:

Spotlight Card prompt
→ cursor-following glass spotlight/border effect

Circular Carousel prompt
→ circular card positioning + smooth carousel animation

Convert both effects into:

HTML + CSS + Vanilla JavaScript

Do not import React, Framer Motion, TypeScript, Tailwind or shadcn.

====================================================
22. REFERENCE IMAGES
====================================================

Use the provided reference images as visual direction.

Reference 1:
ABTalks existing landing page:
- black background
- lime headline
- centered/strong hero typography
- sticky futuristic navbar
- lime CTA

Reference 2:
Challenge cards:
- dark glass cards
- violet borders
- violet CTA
- orange accent challenge
- status pills
- premium card spacing

Reference 3:
ABTalks logo:
- rough handwritten/grunge white logo

Reference 4:
Metrics:
- wide dark glass panel
- 3 metrics
- subtle vertical dividers
- circular icon containers

Reference 5:
Hand-drawn landing page structure:
- hero
- How It Works
- metrics
- challenges
- Join Community
- Stories
- footer

Do not literally copy the sketch.

Use it as structural guidance.

====================================================
23. CONTENT STRUCTURE
====================================================

Final page structure:

NAVBAR

HERO
"LEARN SKILLS. BUILD PROOF. GET NOTICED."
"WHERE LEARNING MEETS OPPORTUNITY"
Supporting paragraph
JOIN NOW →

HOW IT WORKS
3 animated glass cards / circular interaction

ENROLLMENT / METRICS
10,000+ members
500+ projects
100+ hiring partners

CHALLENGES
60-Day Coding Challenge
Vibe Code Hackathon
31 Days AI Cohort
Claude Challenge

JOIN COMMUNITY
Strong CTA + subtle animated visual

STORIES
3–6 glass story cards

FOOTER
ABTalks logo
Instagram
LinkedIn
YouTube
X
Discord

====================================================
24. BUILD QUALITY
====================================================

Before finishing:

- Test every navbar link
- Test mobile menu
- Test every CTA
- Test smooth scrolling
- Test spotlight cards
- Test challenge cards
- Test stories
- Test carousel controls
- Test autoplay
- Test keyboard navigation
- Test mobile layout
- Test tablet layout
- Test desktop layout
- Check for horizontal overflow
- Check browser console for errors
- Ensure no broken assets
- Ensure Vite runs successfully

Run:

npm run dev

Then verify the page in the browser.

Do not stop after generating static HTML.

The final result must be a fully working interactive ABTalks landing page.

Create a modern, premium landing page for a student-focused platform called ABTalks.

The design should feel modern, minimal, professional and slightly futuristic. Use a dark theme with neon/lime green accents.

The landing page should include:

- Navigation bar
- ABTalks logo/branding
- Student Dashboard navigation
- Challenges navigation
- Stories navigation
- Sign In button
- Explore button
- Hero section
- Strong headline
- Supporting description
- Primary CTA
- Responsive design for desktop and mobile

The overall design should communicate learning, challenges, opportunity and student growth.

---

# 2. Landing Page Design Refinement

--> i want the to be more focused for the mobile interface designed mobile-first (390px), with desktop as a secondary consideration.


--> when i am viewing it in the size of mobile frame with mobile-first (390px),  the nav bar is not geting adjusted by it self i want when it get view in mobile the tabs should be not shown in the navbar only the explore bar menu should come 

--> the nav bar should contain the proper tabs named by - student dashboard , challenges and stories and remove the start day one button from the nav bar and insted of that replace it bt it by a proper drop down button which conatins the same student dashboard , challenges and stories. 

--> when i am viewing it in the size of mobile frame with mobile-first (390px),  the nav bar is not geting adjusted by it self i want when it get view in mobile the tabs should be not shown in the navbar only the explore bar menu should come 

--> edit the button name as the join today also remove the  text written // build for college schedules . 100 % project based 

--> remove the text of the student dash board challenges stories and re arrange the social icons properly with the hover effect to the social icon of gloomy effect 

--> update the twitter icon with the latest icon of the X and keep other this the same dont change any thing else just the icon of twitter as said 


// Improve the ABTalks landing page UI.

   Make the typography more modern and bold, improve spacing and visual hierarchy, maintain the dark background and neon green accent color.

   Make the hero section visually strong and centered.

   Ensure that the navigation, buttons and content look polished and consistent.

   Make the design responsive without breaking the desktop layout.
 

# 3. Student Dashboard

You are working on the ABTalks hackathon web application.

IMPORTANT:
Do NOT rebuild this project using React, TypeScript, Tailwind CSS, shadcn, Next.js, Framer Motion, or Recharts.

Use the EXISTING project technology stack:

TECH STACK
- Vite
- HTML5
- CSS3
- Vanilla ES6+ JavaScript
- Modular JavaScript files
- npm / Node.js
- Lucide icons where icons are required
- Multi-page HTML architecture
- Existing files/components under src/

Do not migrate the project to another framework.

==================================================
1. PRIMARY TASK
==================================================

Rebuild/refine the ABTalks Student Dashboard — the home screen students see after signing in.

The current dashboard contains the right general sections, but the layout and visual composition are not polished enough and some elements/images are visually broken.

KEEP THE EXISTING INFORMATION ARCHITECTURE.

Do NOT remove the important dashboard sections.

The dashboard should clearly communicate:

1. Where the student currently is
2. What today's task is
3. How much of the challenge is completed
4. Their current streak
5. Their overall progress
6. Their skill development
7. Their achievements / standing
8. What they should focus on next

The final dashboard should feel like a polished production product rather than a collection of cards.

==================================================
2. EXISTING ABTALKS DESIGN SYSTEM
==================================================

The entire dashboard MUST use the existing ABTalks visual language.

Do not introduce a completely different design system.

PRIMARY BACKGROUND:
- Near-black / almost black
- Existing project background tones around:
  #07090D
  #09090B

PRIMARY ACCENT:
- Lime:
  #84CC16
  #A3E635

SECONDARY ACCENTS:
- Violet:
  #6366F1
  #8B5CF6

ORANGE:
- #F97316

TEXT:
- White / off-white for important content
- Soft gray for descriptions
- Muted gray for secondary information

Typography:
- Preserve the existing ABTalks typography.
- Existing project uses Inter + Plus Jakarta Sans.
- Preserve the existing numerical/statistic typography already used throughout the dashboard.
- Do NOT replace numerical typography with a generic monospace font.

Numbers such as:

12
60
72%
88
#184
34 / 60

must feel visually identical to the numerical/statistic styling already present in ABTalks.

Do not create a new typography system.

==================================================
3. BACKGROUND
==================================================

Use the same dashboard background treatment already established in ABTalks.

The background should be:

- near-black
- subtle technical grid
- extremely subtle green/lime atmospheric glow
- extremely subtle violet atmospheric glow
- faint connecting/path lines
- tiny nodes/points where appropriate
- low contrast
- never distracting from dashboard content

The grid should remain subtle.

The background should create the feeling of:

"student progress tracking / digital journey / technical command center"

without looking like a generic sci-fi dashboard.

Do NOT use bright gradients everywhere.

Do NOT make the background visually louder than the dashboard cards.

==================================================
4. HEADER
==================================================

Create a clean dashboard header.

LEFT:
ABTalks logo.

Use the existing ABTalks logo asset if available.

Do NOT recreate the logo using text if an existing logo asset exists.

CENTER / MAIN AREA:

A welcoming student greeting such as:

GOOD AFTERNOON, ALOK

and below:

Ready for today's build?

Use the existing ABTalks typography hierarchy.

RIGHT:

Student avatar/profile control.

Keep the header minimal.

The header should visually belong to the existing ABTalks landing page.

==================================================
5. TOP PROGRESS / CHALLENGE STATUS
==================================================

Immediately below the header, create the primary challenge-progress module.

Example:

CHALLENGE STATUS

12 / 60

28% JOURNEY COMPLETE

Progress bar

11 DAY MOMENTUM
NEXT MILESTONE — DAY 15

Supporting text:

Momentum can pause. Progress doesn't disappear.

The values must be DATA-DRIVEN.

Do not hardcode contradictory values.

The progress percentage should be calculated from:

currentDay / totalDays

Example:

currentDay = 12
totalDays = 60

completion = 20%

If the UI displays a different progress number, it must be intentionally derived from the same underlying data.

Make this component reusable for:

30-day challenge
60-day challenge
90-day challenge

etc.

==================================================
6. TODAY'S MISSION
==================================================

Create the main Today's Mission section.

Heading:

TODAY'S MISSION

Main mission card:

MISSION #012

GitHub Profile Analyzer

Build a tool that analyzes a GitHub profile and surfaces useful developer insights — repos, top languages, commit activity, developer insights, etc.

Information:

45 MIN
INTERMEDIATE
BUILD + PROVE

Primary CTA:

START MISSION →

The CTA should use the existing ABTalks lime button styling.

The card should use the existing dashboard card styling.

==================================================
7. LOW ENERGY / MINIMUM MODE
==================================================

Keep the existing "Minimum Mode" concept.

This is an important feature and should remain.

Example:

LOW ENERGY?

You don't need a perfect day.
Just keep the chain moving.

Three small options:

10 min
Understand

15 min
Build

5 min
Prove

Then:

TOTAL TIME = 30 MINUTES

CTA:

DO THE MINIMUM →

This should feel supportive rather than punitive.

Use the existing orange accent subtly.

Do not turn the whole card orange.

==================================================
8. 60-DAY JOURNEY
==================================================

Create the visual journey/progress section.

Heading:

60-DAY JOURNEY

Show the student's journey from:

START
→
MOMENTUM
→
BUILDER
→
HALFWAY
→
SKIPPER
→
COMPLETE

Use the existing ABTalks visual language:

- subtle path line
- small nodes
- glowing active node
- lime active progress
- muted inactive progress
- subtle animation

The active position should be based on the student's current challenge day.

Do not use a static decorative timeline.

It should visually communicate actual progress.

==================================================
9. MILESTONE
==================================================

Create a milestone card.

Example:

MILESTONE

DAY 15 — BUILDER

You are 3 days away from builder status.

The distance should be calculated dynamically.

If the student is already beyond the milestone, update the message appropriately.

==================================================
10. STUDENT SKILL JOURNEY RADAR
==================================================

Add a new dashboard feature:

STUDENT SKILL JOURNEY

This should be integrated naturally into the existing dashboard.

IMPORTANT:

Do NOT use React.

Do NOT use Recharts.

Do NOT use a third-party charting library.

Implement the radar chart using native HTML/SVG + vanilla JavaScript.

The radar must visually match the ABTalks design system.

==================================================
11. RADAR DATA
==================================================

Use a data structure similar to:

const skillProgress = [
  {
    skill: "DSA",
    progress: 72
  },
  {
    skill: "Problem Solving",
    progress: 64
  },
  {
    skill: "Core CS",
    progress: 48
  },
  {
    skill: "Aptitude",
    progress: 81
  },
  {
    skill: "Communication",
    progress: 55
  },
  {
    skill: "Projects",
    progress: 70
  }
];

Do not hardcode the visual radar shape.

Generate the radar dynamically from this data.

The component should work with any number of reasonable skills.

==================================================
12. RADAR VISUAL DESIGN
==================================================

The radar should use:

ABTalks lime:
#84CC16 / #A3E635

for the primary skill progression.

Use low-opacity versions of existing colors for:

- radar fill
- radar grid
- axis lines
- inactive elements

Do not introduce random colors.

Radar grid:

- subtle
- thin
- low contrast

Radar labels:

- small
- clean
- muted
- readable

Active radar area:

- subtle lime glow
- low-opacity fill
- crisp lime outline

The chart should feel integrated with the dashboard rather than looking like a generic analytics chart.

==================================================
13. RADAR INFORMATION
==================================================

The Skill Journey card should contain:

STUDENT SKILL JOURNEY

Day 34 / 60

Radar chart

72%
Overall progress

Strongest:
Aptitude · 81%

Focus:
Core CS · 48%

Calculate:

Strongest skill = highest progress value

Focus skill = lowest progress value

Overall progress = average skill progress

Do not manually hardcode these labels.

Calculate them from the data.

==================================================
14. NUMERICAL TYPOGRAPHY
==================================================

This is extremely important.

Numbers must use the SAME numerical typography already used by the dashboard.

Examples:

12
60
34
72%
81%
48%
#184

must all visually belong to the same typography system.

Inspect the existing CSS and reuse the existing classes/font declarations.

Do NOT introduce:

font-mono
Roboto
Arial
generic system fonts

unless already used by the existing ABTalks project.

==================================================
15. PROOF INVENTORY
==================================================

Keep the existing Proof Inventory section.

Example:

YOUR PROOF INVENTORY

Your effort is becoming evidence.

Stats:

12
GitHub repos

11
Code shipped

10
LinkedIn proof

7
Portfolio pieces

Use the same numerical/statistic styling already present in the project.

==================================================
16. RECENT BUILDS
==================================================

Keep the Recent Builds section.

Example cards:

Weather Dashboard
Expense Tracker
API Explorer
Markdown Editor

Each card should show:

Project title
Technology tags
Proof/platform indicators

Use the existing glass/dark dashboard card treatment.

Keep these cards compact.

==================================================
17. STUDENT STANDING
==================================================

Keep the Student Standing section.

Example:

YOUR STANDING

#184

/ 4,231 builders

↑ 23 places this week

Then:

Consistency 91
Build 80
Proof 88

Use progress bars.

The ranking should be visually important but not overwhelming.

==================================================
18. ACHIEVEMENTS
==================================================

Include achievements where appropriate.

Examples:

Consistency streak
First project
5 builds
10 builds
Portfolio proof
Challenge milestone

Use small visual badges/cards.

Do not overpopulate the dashboard.

==================================================
19. RESPONSIVE DESIGN
==================================================

The dashboard MUST be responsive.

Desktop:

Use a strong structured dashboard grid.

Recommended conceptual layout:

------------------------------------------------
Header
------------------------------------------------

Challenge Status
------------------------------------------------

Today's Mission       Minimum Mode

------------------------------------------------

60-Day Journey
------------------------------------------------

Milestone
------------------------------------------------

Skill Journey Radar

------------------------------------------------

Proof Inventory

------------------------------------------------

Recent Builds

------------------------------------------------

Standing / Achievements
------------------------------------------------

Mobile:

Do NOT simply shrink the desktop dashboard.

Reorganize content into a natural single-column layout.

Priority:

1. Greeting
2. Challenge status
3. Today's mission
4. Minimum mode
5. Journey
6. Skill Journey
7. Proof inventory
8. Recent builds
9. Standing
10. Achievements

Cards should fit within the viewport.

No horizontal overflow.

No clipped radar labels.

No broken images.

==================================================
20. CARD DESIGN
==================================================

All cards should follow the existing ABTalks card language.

Use:

- dark translucent background
- subtle border
- existing border radius
- subtle shadow
- subtle backdrop/glass effect
- low-opacity gradients only where already present
- existing spacing scale

Cards should not all look identical.

Use hierarchy through:

- size
- spacing
- typography
- accent treatment

rather than excessive colors.

==================================================
21. ANIMATIONS
==================================================

Animations should be subtle and purposeful.

Use vanilla CSS animations/transitions and vanilla JavaScript.

Do NOT install Framer Motion.

Examples:

- cards gently reveal on scroll
- progress bars animate when entering viewport
- active journey node softly pulses
- radar polygon draws/fades in
- radar area gently glows
- CTA buttons have subtle hover movement
- stat numbers can animate into place
- cards have subtle hover elevation
- background nodes have very subtle movement

Do NOT over-animate.

The dashboard should feel premium and focused.

==================================================
22. EXISTING FILE STRUCTURE
==================================================

Follow the existing project structure.

Use the current multi-page architecture.

Do not convert the application into React.

For example:

dashboard.html

src/
  dashboard.js
  dashboard.css

and create additional modular files only when genuinely useful.

Reuse existing:

CSS variables
utilities
components
buttons
cards
navigation
fonts
logo assets
icons

Do not duplicate existing styles unnecessarily.

==================================================
23. JAVASCRIPT ARCHITECTURE
==================================================

Use modular vanilla ES6+ JavaScript.

Keep dashboard data separate from UI rendering where practical.

Example:

const studentData = {
  currentDay: 12,
  totalDays: 60,
  streak: 11,
  standing: 184,
  totalStudents: 4231
};

const skillProgress = [
  ...
];

Functions should calculate:

- completion percentage
- strongest skill
- focus skill
- average skill progress
- milestone distance
- journey position

Avoid unnecessary global variables.

==================================================
24. ACCESSIBILITY
==================================================

Use semantic HTML.

Buttons should be actual buttons.

Interactive elements must have accessible labels.

Radar chart should have an accessible description.

Do not rely only on color to communicate status.

Progress bars should include appropriate ARIA information where relevant.

==================================================
25. IMAGE / ASSET HANDLING
==================================================

Do NOT add unnecessary stock images to the dashboard.

If an image/asset already exists in the project, reuse it.

If the current dashboard has broken images:

- identify the broken asset
- replace it with the correct existing asset
- or remove the image if it is not necessary

Do not use random images just to fill empty space.

The dashboard is primarily a data/product interface.

==================================================
26. DO NOT BREAK EXISTING PROJECT
==================================================

Before modifying anything:

1. Inspect the existing project.
2. Inspect dashboard.html.
3. Inspect dashboard.css.
4. Inspect dashboard.js.
5. Inspect global CSS.
6. Inspect available assets.
7. Identify existing typography.
8. Identify existing colors.
9. Identify existing cards.
10. Identify existing buttons.
11. Identify existing responsive behavior.

Then implement the dashboard.

Do not modify unrelated pages.

Do not change the landing page unless required for navigation consistency.

Do not create a second design system.

==================================================
27. FINAL VISUAL DIRECTION
==================================================

The final Student Dashboard should feel like:

"ABTalks — a student's personal 60-day command center."

Not:

"a generic SaaS dashboard"

Not:

"a Recharts demo"

Not:

"a random glassmorphism template"

The visual hierarchy should communicate:

WHERE AM I?
↓
WHAT DO I NEED TO DO TODAY?
↓
HOW FAR HAVE I COME?
↓
WHAT SKILLS AM I BUILDING?
↓
WHAT PROOF HAVE I CREATED?
↓
HOW DO I COMPARE?
↓
WHAT SHOULD I DO NEXT?

The dashboard should feel:

- futuristic
- focused
- motivating
- technical
- premium
- minimal
- dark
- highly readable
- consistent with ABTalks

==================================================
28. FINAL VALIDATION
==================================================

After implementation:

1. Run the Vite development server.
2. Open dashboard.html through the project.
3. Verify there are no console errors.
4. Verify all JavaScript modules load correctly.
5. Verify all assets load correctly.
6. Verify no broken images.
7. Verify desktop layout.
8. Verify mobile layout.
9. Verify no horizontal overflow.
10. Verify radar calculations.
11. Verify strongest skill is calculated automatically.
12. Verify focus skill is calculated automatically.
13. Verify overall skill progress is calculated automatically.
14. Verify challenge completion is calculated automatically.
15. Verify milestone distance is calculated automatically.
16. Verify numerical typography matches the existing ABTalks dashboard.
17. Verify all colors belong to the existing ABTalks palette.
18. Verify cards match existing ABTalks cards.
19. Verify animations are subtle.
20. Verify no React/Tailwind/shadcn/TypeScript/Recharts/Framer Motion has been introduced.

MOST IMPORTANT:

Preserve the existing ABTalks identity.

Improve the dashboard instead of replacing its identity.

Keep the existing dashboard sections, but rebuild their layout, hierarchy, responsiveness, data-driven behavior, and visual polish so the result looks like a finished hackathon product.

Create a student dashboard for ABTalks.

The dashboard should allow a student to quickly understand their current learning progress.

Include:

- Student profile information
- Progress indicators
- Current challenge
- Completed challenges
- Learning statistics
- Progress cards
- Challenge information
- Navigation back to the main ABTalks platform

Use the same dark theme and neon green visual language as the landing page.

Make the dashboard responsive and visually consistent with the landing page.

---

# 4. Challenge Day Page

# Build / Refactor: Student Challenge Page

Create the **Challenge Page** for my existing hackathon project.

This page is part of the same product as my existing:

* Landing Page
* Student Dashboard
* Student Profile

The Challenge Page must feel like a natural continuation of those pages.                                                                                      # Refactor & Integrate: Challenge Page Visual Components

You are working inside my existing hackathon project.

I want to integrate and adapt two existing UI components:

1. **Gradient Bold Card**
2. **Holo Card**

The goal is **NOT to redesign or remove their existing effects**.

The goal is to preserve their core visual effects, animations, interactions, and behavior while refactoring their implementation so they become native components of my existing hackathon application.

---

# CRITICAL INSTRUCTION — EXISTING PROJECT COMES FIRST

Before writing or modifying any code, inspect the existing repository thoroughly.

The landing page and Student Profile have already established the project's visual language.

**Do NOT introduce a separate design system for these components.**

The following must match the existing application:

* CSS architecture
* color palette
* theme
* background colors
* accent colors
* typography
* numerical typography/font
* font weights
* spacing
* border radius
* borders
* shadows
* card surfaces
* text hierarchy
* responsive behavior
* dark/light theme behavior
* animation intensity
* overall visual density

The final components should look as if they were designed and developed as part of the same product from day one.

---

# 1. FIRST — INSPECT THE EXISTING PROJECT

Before implementation, inspect:

* `package.json`
* project configuration
* Tailwind configuration / CSS setup
* global stylesheet
* existing CSS variables
* existing theme configuration
* existing font imports
* existing layout
* landing page
* Student Profile
* Student Dashboard
* Challenge Page
* existing reusable UI components
* existing cards
* badges
* buttons
* progress components
* typography/statistic components
* existing animation utilities
* existing utility functions such as `cn()`

Determine the actual technology stack already used by this project.

### IMPORTANT

**Do NOT replace my project's existing tech stack with the stack from the original component examples.**

Do not blindly introduce:

* Motiq tokens
* Motiq colors
* Motiq typography
* arbitrary shadcn defaults
* arbitrary Tailwind colors
* `font-mono`
* new gradients
* new CSS variables
* new theme conventions

unless they already exist in my project.

The existing hackathon project's stack and architecture are authoritative.

---

# 2. TECH STACK

Use the **exact same frontend technology stack already used by my landing page and Student Profile**.

Do not assume that the source examples' implementation choices are the project's stack.

Inspect `package.json` and existing source files and reuse the project's:

* framework
* React version
* TypeScript setup
* CSS/Tailwind setup
* component architecture
* routing
* utility functions
* icon library
* animation approach

If the project already has shadcn/ui, reuse it.

If it already has Tailwind, use the existing Tailwind configuration.

If it already has TypeScript, do not introduce a different type system.

If a dependency already exists, reuse it instead of installing another equivalent library.

---

# 3. COMPONENT LOCATION

Determine the project's existing component architecture.

If the project already follows:

```text
/components/ui
```

continue using it.

If it uses another established component directory, follow the existing architecture rather than creating unnecessary duplicate structures.

Only create `/components/ui` if the project genuinely follows a shadcn-style component architecture and the directory does not exist.

Do not reorganize the entire project simply to accommodate these components.

---

# 4. COMPONENT ONE — GRADIENT BOLD CARD

Preserve the original **Gradient Bold Card** concept:

* rounded card
* glass-like foreground layer
* animated gradient blob behind the glass layer
* blurred colorful blob
* continuous animation
* depth created through the layered composition
* light/dark compatibility
* overflow clipping
* existing animation behavior

The important effect is:

**animated gradient blob → glass/card layer → subtle depth**

Do NOT remove the animated blob simply because the project's design system uses different colors.

Instead:

### Replace ONLY the visual tokens

The original:

```text
pink → red → yellow
```

must be replaced by colors from the existing project palette.

For example, if the existing project uses a particular primary/accent color system, derive the blob gradient from those existing colors.

Do not invent a new palette.

The animation itself should remain conceptually the same.

Do not turn it into a static gradient.

Do not remove the blur.

Do not remove the glass effect.

Do not remove the layered depth.

---

# 5. COMPONENT TWO — HOLO CARD

Preserve the Holo Card's existing functionality.

This includes:

### 3D pointer interaction

* pointer tracking
* rotateX
* rotateY
* configurable max tilt
* spring-based movement
* smooth return
* slight overshoot
* physical/card-like motion

### Holographic foil

Preserve:

* iridescent foil
* conic-gradient effect
* pointer-position-based foil movement
* hue shifting
* printed/raked texture
* dynamic light movement

### Specular glare

Preserve:

* pointer-following glare
* radial hotspot
* changing glare intensity based on card lean

### Ground shadow

Preserve:

* counter-moving shadow
* depth relationship between card and shadow
* dynamic shadow movement

### Idle movement

Preserve:

* subtle ambient sway
* movement when the user is not interacting

### Accessibility

Preserve:

* keyboard interaction
* arrow-key tilt
* Escape to reset
* reduced-motion support
* `prefers-reduced-motion`
* focus-visible behavior

### Performance

Preserve:

* requestAnimationFrame approach
* mutable motion state
* no unnecessary React re-renders
* pause behavior when offscreen
* visibility-aware animation

**Do not simplify the Holo Card into a basic CSS hover tilt.**

The physics and interaction are part of the requested feature.

---

# 6. REFACTOR THE MOTIQ IMPLEMENTATION

The original Holo Card contains Motiq-specific design tokens such as:

```text
--motiq-accent
--motiq-bg
--motiq-border
--motiq-fg
--motiq-muted
--motiq-surface
```

Do NOT automatically carry these tokens into the project.

Instead:

### Map the Holo Card's visual tokens to the existing application's tokens.

For example:

```text
Motiq accent
        ↓
existing project primary/accent

Motiq foreground
        ↓
existing project foreground/text

Motiq muted
        ↓
existing project muted text

Motiq surface
        ↓
existing project card/surface

Motiq border
        ↓
existing project border
```

Use the actual variables/classes discovered in the repository.

If the project already has equivalent CSS variables, reuse them.

If it does not, use the existing Tailwind/theme architecture.

Do NOT create an isolated Motiq theme inside the application.

---

# 7. PRESERVE EFFECTS — CHANGE THE DESIGN LANGUAGE

This distinction is extremely important.

### Keep:

* gradient blob animation
* blur
* glass layer
* 3D tilt
* spring physics
* holographic foil
* glare
* shadow movement
* idle sway
* keyboard controls
* reduced-motion behavior
* visibility pause
* pointer tracking

### Adapt:

* colors
* typography
* card surface
* borders
* radius
* shadows
* spacing
* background
* accent colors
* labels
* content
* responsive dimensions

The components should retain their **personality and effects**, while visually belonging to my product.

---

# 8. CHALLENGE PAGE — IMPORTANT

These components are specifically being used on the **Challenge Page**.

The reference images supplied with the challenge are **not generic stock images or decorative placeholders**.

Treat the reference images as the **actual visual/content components represented by the challenge**.

Where the Challenge Page contains reference-image-based challenge items:

* preserve the intended image
* use the image as the actual challenge visual
* connect the image to its corresponding challenge/card
* maintain correct aspect ratio
* make the image responsive
* use appropriate object-fit behavior
* do not replace the supplied reference visuals with random Unsplash images

### IMPORTANT:

Do NOT follow the generic instruction from the source component that says:

> "Fill image assets with Unsplash stock images."

That instruction is superseded by this project requirement.

The supplied reference images are the actual challenge-page visual assets.

---

# 9. HOW THE COMPONENTS SHOULD BE USED

Do not create two random demo cards floating on a page.

Integrate them meaningfully into the Challenge Page.

The Challenge Page should communicate:

```text
Challenge
    ↓
Challenge information
    ↓
Reference visual / challenge module
    ↓
Progress
    ↓
Interactive visual card
    ↓
Actions / next step
```

The Gradient Bold Card can be used for a challenge highlight, challenge category, milestone, or progress state.

The Holo Card can be used for a more premium/high-value challenge module, achievement, selected challenge, challenge identity, or interactive challenge preview.

Choose the placement based on the existing Challenge Page layout.

---

# 10. MATCH LANDING PAGE + STUDENT PROFILE

The Challenge Page must visually connect with:

### Landing Page

Match:

* primary visual identity
* background treatment
* accent colors
* typography
* gradients
* buttons
* cards
* radius
* spacing
* animation language

### Student Profile

Match:

* card system
* statistics
* numerical font
* profile typography
* badges
* progress indicators
* colors
* borders
* shadows
* spacing

The Challenge Page should feel like the next page of the same application.

There must NOT be a visual disconnect such as:

```text
Landing Page
→ clean/custom product design

Student Profile
→ same product design

Challenge Page
→ random Motiq/shadcn demo
```

Instead:

```text
Landing Page
        ↓
Student Profile
        ↓
Challenge Page
        ↓
ONE CONSISTENT DESIGN SYSTEM
```

---

# 11. NUMERICAL TYPOGRAPHY

This is a high-priority requirement.

Inspect the numerical typography already used in the Student Profile and dashboard.

Identify the actual font family, weight, size, letter spacing, and styling used for numbers.

Use that same treatment wherever these cards display:

* challenge progress
* percentage
* day count
* score
* XP
* streak
* ranking
* completion
* statistics

Do NOT use:

```text
font-mono
```

just because the original Holo Card demo uses it.

Use the project's existing numerical typography.

---

# 12. DATA-DRIVEN COMPONENTS

Do not hardcode the demo content into the reusable components.

Create typed props appropriate to the existing project.

For example:

```ts
type ChallengeCardProps = {
  title: string
  description?: string
  image?: string
  progress?: number
  status?: string
  category?: string
}
```

Adapt this to the project's actual data model if one already exists.

For Holo Card, allow arbitrary children so the existing challenge UI can be placed inside it.

For Gradient Card, expose sensible customization props without unnecessarily changing the visual behavior.

---

# 13. DO NOT OVER-ENGINEER

Do not introduce:

* Redux
* Zustand
* new context providers
* new animation libraries
* new design systems
* unnecessary hooks
* unnecessary dependencies

unless the existing application already uses them or the component genuinely requires them.

The Holo Card's internal physics can remain self-contained.

The Gradient Blob animation can remain self-contained.

---

# 14. DEPENDENCIES

First inspect `package.json`.

Only install missing dependencies.

Potential existing dependencies from the source components include:

```text
clsx
tailwind-merge
```

But do not install them if equivalent utilities already exist.

If the project already has:

```text
cn()
```

reuse it.

Do not create duplicate implementations of `cn()`.

Similarly, use the project's existing icon library rather than introducing another one.

---

# 15. RESPONSIVE BEHAVIOR

Both components must work on:

* desktop
* tablet
* mobile

### Gradient Card

On mobile:

* maintain the animated effect
* maintain glass layering
* prevent overflow
* adapt dimensions to the Challenge Page grid
* avoid fixed desktop-only sizing

### Holo Card

On mobile:

* retain the effect
* support touch interaction appropriately
* avoid excessive tilt
* maintain readable content
* prevent horizontal overflow
* maintain appropriate aspect ratio

Do not destroy the visual effect merely to make it responsive.

---

# 16. ACCESSIBILITY

Maintain:

* keyboard interaction
* focus-visible states
* reduced-motion support
* appropriate semantic structure
* readable contrast
* meaningful labels
* no motion requirement for users who disable animations

Do not remove accessibility functionality from the original Holo Card during refactoring.

---

# 17. CODE QUALITY

Before finishing:

1. Inspect the existing project architecture.
2. Identify the actual tech stack.
3. Identify existing design tokens.
4. Identify existing typography.
5. Identify numerical typography.
6. Identify existing card styles.
7. Identify existing animation conventions.
8. Identify Challenge Page structure.
9. Identify how reference images are currently stored/imported.
10. Implement the components using the existing architecture.
11. Preserve all requested effects.
12. Integrate them into the Challenge Page.
13. Remove demo-only code that does not belong in production.
14. Do not modify unrelated pages.
15. Run TypeScript/type checking.
16. Run the application.
17. Check for console errors.
18. Test desktop and mobile.
19. Test dark/light theme if the application supports it.
20. Test reduced-motion behavior.
21. Test Holo Card pointer interaction.
22. Test Holo Card keyboard interaction.
23. Verify the Gradient Blob animation.
24. Verify the reference images appear as actual Challenge Page components.

---

# 18. FINAL DESIGN TEST

Before considering the implementation complete, ask:

### Does the component still have the original effect?

Gradient Card:

**YES → animated blob + glass + blur + depth**

Holo Card:

**YES → 3D tilt + spring + foil + glare + shadow + idle motion**

### Does it look like my existing product?

**YES → same colors, fonts, numerical typography, cards, spacing, radius, theme and visual language.**

### Does it belong specifically on the Challenge Page?

**YES → challenge content and supplied reference images are actual parts of the page, not placeholders.**

### Does it connect visually to the Landing Page and Student Profile?

**YES → all three pages feel like one product.**

---

# FINAL PRINCIPLE

Do NOT interpret this task as:

> "Install these two components exactly as provided."

Interpret it as:

> **"Preserve these two components' distinctive effects and interaction mechanics, but professionally refactor their implementation so they become native components of my existing hackathon product."**

The effects are the feature.

The existing project's design system is the visual authority.

The Challenge Page is the destination.

The supplied reference images are the actual challenge-page visuals.

Do not sacrifice any of these three requirements.


## CRITICAL RULE

**Do NOT start coding immediately.**

First inspect the existing repository and understand the implementation and visual system of the Landing Page and Student Dashboard/Profile.

The existing project is the source of truth for:

* technology stack
* CSS architecture
* Tailwind configuration
* colors
* typography
* numerical typography
* spacing
* borders
* radius
* shadows
* cards
* buttons
* badges
* navigation
* responsive breakpoints
* dark/light theme
* animations
* icon system

Do NOT introduce a separate design system.

Do NOT copy the exact styling implementation from the reference screenshots if it conflicts with the existing project.

Instead:

> **Use the screenshots as the UX/layout/content reference while using the existing project's design system as the visual implementation source.**

---

# 1. PAGE PURPOSE

The Challenge Page represents the student's **current daily mission inside a longer challenge journey**, such as a 60-Day Challenge.

The page should answer these questions immediately:

1. What day am I on?
2. What is today's mission?
3. What am I building?
4. What steps have I completed?
5. What do I need to do today?
6. How much time will this take?
7. How do I prove that I completed it?
8. What happens after I complete the mission?

The experience should feel like:

**BUILD → PROVE → SHARE → PROGRESS**

rather than a traditional course lesson.

---

# 2. REFERENCE IMAGES

I have provided multiple reference images.

Treat them as **visual and UX references for the Challenge Page**.

The references establish:

### Reference A — Low Energy / Minimum Build

A compact card containing:

```text
⚡ LOW ENERGY?

Complete the minimum viable version.

15 MIN
Build Core UI

10 MIN
Connect GitHub Data

5 MIN
Push + Prove

TOTAL TIME
≈ 30 MINUTES

START MINIMUM BUILD →

"A smaller build is better than another missed day."
```

This represents the student's **low-energy fallback mode**.

---

### Reference B — Build → GitHub → Project → LinkedIn → Proof

A horizontal challenge workflow:

```text
BUILD
   →
GITHUB
   →
PROJECT
   →
LINKEDIN
   →
PROOF
```

Each stage should have an appropriate icon.

The final `PROOF` state should use the project's success/accent treatment.

This represents the student's complete journey from building something to proving/sharing it.

---

### Reference C — Build + Proof Layout

The reference shows two major sections:

#### YOUR BUILD

A vertical task timeline:

```text
01 — SETUP
Initialize Vite + HTML structure

02 — CORE BUILD
Fetch API & render user stats

03 — POLISH
Responsive styling & edge cases

04 — GITHUB
Push repository to GitHub

05 — LINKEDIN
Post proof & share learnings
```

Completed items have checkmarks.

The current item is highlighted.

Future items appear inactive.

#### PROVE YOUR BUILD

Proof cards:

```text
GITHUB REPOSITORY
PENDING

github.com/...

VERIFY REPOSITORY →
```

and:

```text
LINKEDIN PROOF
PENDING

linkedin.com/posts/...

VERIFY LINKEDIN POST →
```

---

### Reference D — Full Challenge Page

The full page establishes the overall layout:

Top navigation:

```text
← BACK

DAY 12 / 60

ABTALKS     DAY 12

...
```

Then:

```text
DAY 12 OF 60                         20% COMPLETE

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

NEXT MILESTONE: DAY 15 BUILDER       3 DAYS TO GO
```

Then the mission card:

```text
MISSION_012

GITHUB PROFILE ANALYZER

Build a tool that turns a GitHub profile into useful
developer insights.

45 MIN
INTERMEDIATE
BUILD + PROVE

[CODE PREVIEW]
```

Then:

```text
WHAT YOU'LL BUILD
```

alongside:

```text
TODAY'S TARGET
6 / 8 DONE
```

---

### Reference E — Today's Target

The task checklist contains:

```text
✓ GitHub username input field

✓ Fetch GitHub API profile data

✓ Display repository statistics & count

✓ Display top languages used

✓ Show contribution / activity info

✓ Make interface mobile responsive

□ Push project to GitHub

□ Share progress on LinkedIn
```

Use these exact task concepts/content for the demonstrated GitHub Profile Analyzer mission.

---

# 3. ACTUAL CHALLENGE CONTENT

For the initial implementation, use the exact challenge represented in the references.

## Challenge

```text
MISSION_012

GITHUB PROFILE ANALYZER
```

Description:

```text
Build a tool that turns a GitHub profile into useful developer insights.
```

Metadata:

```text
45 MIN
INTERMEDIATE
BUILD + PROVE
```

Challenge:

```text
DAY 12 / 60
```

Progress:

```text
20% COMPLETE
```

Next milestone:

```text
DAY 15 BUILDER
```

Remaining:

```text
3 DAYS TO GO
```

---

# 4. CHALLENGE DESCRIPTION

Create a section titled:

```text
WHAT YOU'LL BUILD
```

Use the concept from the reference:

```text
Create a web tool where a user can enter any GitHub username
and instantly see clean profile insights such as public repositories,
contribution activity, top programming languages, and developer statistics.
```

Do not invent unrelated challenge requirements.

---

# 5. TODAY'S TARGET

Create the `TODAY'S TARGET` section.

Display:

```text
6 / 8 DONE
```

Tasks:

```text
✓ GitHub username input field

✓ Fetch GitHub API profile data

✓ Display repository statistics & count

✓ Display top languages used

✓ Show contribution / activity info

✓ Make interface mobile responsive

□ Push project to GitHub

□ Share progress on LinkedIn
```

The task list must be interactive.

A student should be able to:

* mark a task complete
* undo completion
* see the completed count update
* see visual progress update

Do not require backend state for the initial implementation.

Use local component state or the existing project's state architecture.

---

# 6. BUILD TIMELINE

Create the `YOUR BUILD` section.

Use a vertical timeline with these five stages:

```text
01 — SETUP
Initialize Vite + HTML structure

02 — CORE BUILD
Fetch API & render user stats

03 — POLISH
Responsive styling & edge cases

04 — GITHUB
Push repository to GitHub

05 — LINKEDIN
Post proof & share learnings
```

Initial state:

```text
01 → completed
02 → completed
03 → current
04 → pending
05 → pending
```

The current stage should have a stronger visual treatment.

Completed stages should show a check icon.

Pending stages should remain visually muted.

The vertical connector line should visually communicate progression.

---

# 7. PROOF YOUR BUILD

Create a `PROVE YOUR BUILD` section.

Include two proof cards.

## GitHub Proof

```text
GITHUB REPOSITORY

PENDING

github.com/alokdev/github-profile-analyzer

VERIFY REPOSITORY →
```

The URL is placeholder/demo data and should be represented as data rather than hardcoded into the component structure.

The button should be interactive.

---

## LinkedIn Proof

```text
LINKEDIN PROOF

PENDING

linkedin.com/posts/alokdev_abtalks

VERIFY LINKEDIN POST →
```

Again, treat the URL as data.

Use an appropriate LinkedIn icon from the project's existing icon system if available.

---

# 8. BUILD → PROOF WORKFLOW

Create a visual workflow component inspired by the reference:

```text
BUILD
   →
GITHUB
   →
PROJECT
   →
LINKEDIN
   →
PROOF
```

Use icons instead of text-only arrows where appropriate.

Suggested semantic icons:

```text
BUILD     → Hammer / Wrench
GITHUB    → GitBranch
PROJECT   → Box / Cuboid
LINKEDIN  → Share / Linkedin
PROOF     → ShieldCheck
```

Use the project's existing icon library.

Do NOT install another icon package if the project already has one.

The workflow should communicate progression.

Completed stages should have the project's success treatment.

Inactive stages should use muted styling.

---

# 9. LOW ENERGY MODE

Include the `LOW ENERGY?` card from the reference.

Content:

```text
⚡ LOW ENERGY?

Complete the minimum viable version.
```

Three steps:

```text
15 MIN
Build Core UI

10 MIN
Connect GitHub Data

5 MIN
Push + Prove
```

Total:

```text
TOTAL TIME
≈ 30 MINUTES
```

Primary CTA:

```text
START MINIMUM BUILD →
```

Supporting quote:

```text
"A smaller build is better than another missed day."
```

### Behavior

Clicking:

```text
START MINIMUM BUILD →
```

should switch the Challenge Page into a **minimum-build mode** or at minimum visually mark the minimum viable path as selected.

Do not create a completely separate page.

The goal is to reduce the student's perceived workload.

---

# 10. CHALLENGE HEADER

At the top of the page, create a challenge progress header.

Include:

```text
← BACK

DAY 12 / 60
```

Then the centered/primary challenge identity:

```text
ABTALKS
DAY 12
```

If the existing application already has a logo/brand component, reuse it.

Do not create a duplicate logo.

---

# 11. CHALLENGE PROGRESS CARD

Create:

```text
DAY 12 OF 60
```

with:

```text
20% COMPLETE
```

and a horizontal progress bar.

Below:

```text
NEXT MILESTONE: DAY 15 BUILDER
```

and:

```text
3 DAYS TO GO
```

The progress bar must use the existing project's primary/success accent.

Do not hardcode a new green.

Calculate the percentage from challenge progress where practical.

---

# 12. MISSION HERO

Create a prominent mission card:

```text
MISSION_012

GITHUB PROFILE ANALYZER

Build a tool that turns a GitHub profile into useful developer insights.

45 MIN
INTERMEDIATE
BUILD + PROVE
```

Include the code preview shown in the reference concept:

```js
const res = await fetch(`https://api.github.com/users/${username}`);
const profile = await res.json();
return analyzeDevDNA(profile.public_repos, profile.followers);
```

This is a visual code preview for the mission.

It does NOT need to execute.

Style it as a compact code/editor panel.

Use syntax-like color hierarchy only if it matches the project's existing design system.

Do not introduce an unrelated syntax-highlighting dependency just for this.

---

# 13. RIGHT-SIDE PREVIEW STATE

The reference contains a compact status panel:

```text
PREVIEW STATE

MISSION ACTIVE

1 / 2 PROOFS

COMPLETED ✓

NOT STARTED

PAUSED / MISSED
```

Create an equivalent compact state/legend panel where it fits the responsive layout.

Use it to explain the challenge state.

On mobile, move it into the normal document flow.

---

# 14. CHALLENGE STATUS

The mission should support states:

```text
MISSION ACTIVE
COMPLETED
NOT STARTED
PAUSED / MISSED
```

Use the project's existing status/badge styles.

Do not introduce arbitrary colors.

Semantic colors should come from the existing theme.

---

# 15. VISUAL DESIGN — MATCH EXISTING PRODUCT

The reference screenshots have a dark, technical, developer-focused appearance.

However:

**Do not blindly copy their exact colors.**

Inspect the existing Landing Page and Student Dashboard first.

Then reproduce the same visual feeling using the existing product tokens.

The desired visual direction is:

* dark developer workspace
* technical
* focused
* premium
* slightly futuristic
* mission-oriented
* high information density
* strong typography
* subtle grid/background texture
* restrained glow
* clear green/success progression
* purple accent where appropriate if already part of the product
* strong white primary text
* muted secondary text

But the actual colors must come from the existing project.

---

# 16. BACKGROUND

The reference uses a subtle technical/grid background.

If the existing application already has:

* grid background
* radial glow
* noise texture
* background pattern
* animated background

reuse it.

If not, create a very subtle implementation consistent with the existing landing page.

Do NOT add an overpowering background.

The content cards must remain the visual focus.

---

# 17. CARD DESIGN

Use the same card system as the existing Student Dashboard.

Cards should follow the project's existing:

* background
* border
* radius
* shadow
* padding
* typography

The challenge page should not suddenly switch to Motiq cards, generic shadcn cards, or another third-party design language.

---

# 18. TYPOGRAPHY

Inspect the existing project.

Use the same typography hierarchy used by the Landing Page and Student Dashboard.

Especially match:

* mission title
* section headings
* body text
* labels
* uppercase metadata
* progress numbers
* day numbers
* percentage values
* statistics

### Numerical typography is important.

The following:

```text
12
60
20%
45 MIN
6 / 8 DONE
3 DAYS TO GO
```

must use the same numerical font/treatment already used elsewhere in the application.

Do NOT use `font-mono` just because the reference uses a monospaced visual style.

Use the project's existing numerical font.

---

# 19. MICRO-INTERACTIONS

Use subtle interactions consistent with the existing application.

Examples:

* task completion animation
* progress bar animation
* card hover
* proof button hover
* timeline state transition
* mission active indicator
* minimum-build selection
* workflow progression

Keep animations restrained.

Do not introduce excessive bouncing or flashy effects.

Respect:

```text
prefers-reduced-motion
```

if the project already supports it.

---

# 20. RESPONSIVE LAYOUT

### Desktop

Use a layout similar to the reference:

```text
┌───────────────────────────────────────────────┐
│                  HEADER                       │
├───────────────────────────────────────────────┤
│            DAY / PROGRESS                     │
├───────────────────────────────────────────────┤
│              MISSION HERO                     │
├──────────────────────────────┬────────────────┤
│                              │                │
│        YOUR BUILD            │ TODAY'S TARGET │
│        TIMELINE              │                │
│                              │                │
├──────────────────────────────┴────────────────┤
│             PROVE YOUR BUILD                  │
├───────────────────────────────────────────────┤
│             LOW ENERGY MODE                   │
└───────────────────────────────────────────────┘
```

Adapt the exact grid to the existing page structure.

### Tablet

Collapse secondary columns naturally.

### Mobile

Stack:

```text
Header
↓
Progress
↓
Mission
↓
Today's Target
↓
Build Timeline
↓
Proof
↓
Low Energy Mode
```

The workflow:

```text
BUILD → GITHUB → PROJECT → LINKEDIN → PROOF
```

may become horizontally scrollable or a compact responsive sequence.

Do not allow horizontal page overflow.

---

# 21. INTERACTION MODEL

The Challenge Page should feel like an actual working product.

Implement:

### Task completion

```text
unchecked → checked
```

Update:

```text
6 / 8 DONE
```

dynamically.

### Progress

Task completion should update relevant progress indicators where appropriate.

### Proof status

Proof cards should support:

```text
PENDING
VERIFIED
```

as UI states.

The initial state should remain `PENDING`.

### Minimum Build

Selecting:

```text
START MINIMUM BUILD →
```

should activate the minimum-build pathway.

---

# 22. DATA MODEL

Do not hardcode the entire page directly into JSX.

Create structured data for the challenge.

Conceptually:

```ts
type Challenge = {
  id: string
  day: number
  totalDays: number
  title: string
  description: string
  duration: number
  difficulty: string
  mode: string
  progress: number
  nextMilestone: string
  daysToGo: number
  buildSteps: BuildStep[]
  tasks: ChallengeTask[]
  proofs: ProofItem[]
  minimumBuild: MinimumBuild
}
```

Adapt this to the project's existing data architecture if one already exists.

The initial challenge data should represent:

```text
MISSION_012
GITHUB PROFILE ANALYZER
DAY 12 / 60
```

---

# 23. DO NOT USE RANDOM STOCK IMAGES

The provided reference images are the actual visual references for this Challenge Page.

Do NOT replace them with random Unsplash images.

If image assets are required:

1. inspect existing project assets
2. use provided/reference assets where appropriate
3. use existing project image conventions
4. only use generated/placeholder imagery if absolutely necessary

The GitHub Profile Analyzer mission does not need a generic stock photograph.

This is a developer/build challenge, so the visual language should remain technical.

---

# 24. ICONS

Use the existing icon library.

If the project already uses `lucide-react`, reuse it.

Use icons for:

* Back
* Time
* Difficulty
* Build
* GitHub
* Project
* LinkedIn
* Proof
* Check
* Lock/pending
* Lightning/low-energy
* Milestone
* Status

Do not create SVG logos manually if an appropriate existing icon is available.

---

# 25. ACCESSIBILITY

Ensure:

* buttons are keyboard accessible
* task controls have accessible labels
* status indicators are not color-only
* focus states are visible
* sufficient contrast
* responsive touch targets
* reduced motion where applicable

---

# 26. DO NOT BREAK EXISTING PAGES

Do not redesign or rewrite:

* Landing Page
* Student Dashboard
* Student Profile

Only reuse their design system and existing components.

Do not modify unrelated functionality.

---

# 27. IMPLEMENTATION PROCESS

Follow this exact sequence:

### STEP 1

Inspect the existing repository.

### STEP 2

Identify the actual tech stack.

### STEP 3

Identify existing design tokens.

### STEP 4

Identify existing typography and numerical font.

### STEP 5

Inspect Landing Page.

### STEP 6

Inspect Student Dashboard/Profile.

### STEP 7

Inspect existing routing/navigation.

### STEP 8

Find the correct location for the Challenge Page.

### STEP 9

Identify reusable components that can be reused.

### STEP 10

Build the Challenge Page structure.

### STEP 11

Add challenge data.

### STEP 12

Implement task interactions.

### STEP 13

Implement proof states.

### STEP 14

Implement low-energy mode.

### STEP 15

Implement responsive behavior.

### STEP 16

Match existing design system.

### STEP 17

Run TypeScript/type checking.

### STEP 18

Run the application.

### STEP 19

Test desktop/tablet/mobile.

### STEP 20

Fix all visual/runtime/console errors.

---

# 28. FINAL QUALITY BAR

The finished page should feel like a **real daily mission interface for a student's 60-day journey**, not a static mockup.

The student should immediately understand:

```text
DAY 12 / 60
        ↓
TODAY'S MISSION
        ↓
GITHUB PROFILE ANALYZER
        ↓
WHAT I NEED TO BUILD
        ↓
WHAT I'VE COMPLETED
        ↓
HOW I PROVE IT
        ↓
HOW I SHARE IT
```

The overall emotional experience should be:

> **"I know exactly what I need to build today, I can see my progress, and I know how to prove that I actually did it."**

---

# FINAL NON-NEGOTIABLES

### DO

* inspect the existing project first
* reuse the Landing Page design system
* reuse the Student Dashboard/Profile design system
* reuse existing components
* use the project's actual colors
* use the project's actual typography
* use the project's numerical font
* use the supplied challenge content
* reproduce the reference UX
* make the task checklist interactive
* make the page responsive
* make the page production-ready

### DON'T

* don't copy a generic SaaS dashboard
* don't introduce a new design system
* don't use random colors
* don't use random fonts
* don't use `font-mono` unless the existing project uses it
* don't use random Unsplash images
* don't replace the supplied challenge content
* don't make a static screenshot-like page
* don't add unnecessary dependencies
* don't redesign the Landing Page
* don't redesign the Student Dashboard
* don't break existing navigation

**Reference screenshots = UX/content/layout inspiration.**

**Existing Landing Page + Student Dashboard = design-system authority.**

**Challenge Page = the final integrated product experience.**

Create a Challenge Day page for ABTalks.

The page should present a daily challenge in a structured and engaging way.

Include:

- Day/challenge number
- Challenge title
- Challenge description
- Learning objective
- Tasks
- Progress/status information
- Action buttons
- Navigation elements

Use a clean dark UI with neon green accents.

Make the page responsive and maintain consistency with the ABTalks branding.

---

# 5. Profile Page

# ABTALKS — PROFILE PAGE IMPLEMENTATION

## PRIMARY OBJECTIVE

Build/refactor the **Profile Page** for my existing ABTALKS application.

IMPORTANT:

This is NOT a new standalone website.
This is NOT a generic developer profile page.
This is NOT a portfolio template.

The Profile Page must feel like a **native, seamless part of the existing ABTALKS product**.

The application already contains:

1. Landing Page
2. Student Dashboard
3. Challenges / Today Page

You are now building:

4. Profile Page

The final result should feel like all four pages were designed by the SAME product/design team and belong to the SAME application.

The uploaded reference screenshots are the visual source of truth for the Profile Page.

--------------------------------------------------
# CRITICAL INSTRUCTION — INSPECT THE EXISTING PROJECT FIRST
--------------------------------------------------

BEFORE writing, deleting, or modifying any code:

1. Inspect the complete existing project structure.
2. Identify the current framework and architecture.
3. Inspect the existing Landing Page.
4. Inspect the existing Student Dashboard.
5. Inspect the existing Challenges / Today Page.
6. Identify the existing:
   - design tokens
   - CSS variables
   - fonts
   - typography
   - colors
   - spacing system
   - border radius
   - cards
   - buttons
   - pills
   - progress bars
   - icons
   - navigation
   - bottom navigation
   - responsive breakpoints
   - animations
   - shadows
   - glow effects
   - reusable components
7. Reuse existing components wherever possible.

DO NOT create a separate design system for the Profile Page.

DO NOT independently redesign the Profile Page based only on the screenshots.

The screenshots determine the Profile Page's:
- structure
- information hierarchy
- layout
- visual composition
- content
- interaction intent

The EXISTING ABTALKS PROJECT determines:
- implementation
- design tokens
- reusable components
- typography
- colors
- spacing
- responsive behavior
- navigation
- interaction patterns

--------------------------------------------------
# PRODUCT CONSISTENCY REQUIREMENT
--------------------------------------------------

This is one of the MOST IMPORTANT requirements.

The Profile Page must visually belong to the same product as:

Landing Page
↓
Student Dashboard
↓
Challenges Page
↓
Profile Page

A user should be able to navigate between these pages and feel that they are looking at ONE cohesive application.

DO NOT allow the Profile Page to look like:

- a separate portfolio template
- a LinkedIn clone
- a generic SaaS dashboard
- a generic developer profile
- a different UI kit
- a different theme
- a different design language

Maintain consistency across all pages.

Reuse the same:

- page background
- grid texture
- typography
- section labels
- cards
- borders
- button styles
- pills
- progress indicators
- green accent
- purple accent
- orange accent
- icon style
- navigation
- bottom navigation
- spacing
- responsive behavior
- hover states
- active states
- interaction patterns

If a component already exists elsewhere in the application, REUSE IT instead of recreating it.

If a component needs a small variation for the Profile Page, extend the existing component rather than creating an unrelated component.

--------------------------------------------------
# VISUAL DIRECTION
--------------------------------------------------

The ABTALKS visual language should remain:

- dark futuristic developer-product UI
- almost-black background
- subtle technical grid
- subtle green glow on the left
- subtle purple/blue glow on the right
- dark charcoal cards
- subtle borders
- rounded corners
- lime/neon green primary accent
- purple secondary accent
- orange activity/streak accent
- white/off-white primary text
- muted gray secondary text
- technical/monospace labels where already used
- bold display typography for important headings
- restrained glow effects
- premium developer-tool aesthetic

The visual style should feel:

TECHNICAL
+ FUTURISTIC
+ MOTIVATIONAL
+ DEVELOPER-FOCUSED
+ PROOF-OF-WORK ORIENTED

Avoid excessive visual effects.

DO NOT introduce:
- random gradients
- excessive glassmorphism
- excessive neon
- unnecessary shadows
- unnecessary animations
- stock illustrations
- decorative elements that don't exist in the ABTALKS visual language

--------------------------------------------------
# PROFILE PAGE PURPOSE
--------------------------------------------------

The Profile Page is not simply a place to edit personal information.

It represents the user's:

- developer identity
- learning journey
- consistency
- challenges completed
- builds
- GitHub proof
- LinkedIn proof
- projects
- skills
- achievements
- public developer profile

Think of it as:

"MY DEVELOPER JOURNEY + PROOF OF WORK + PORTFOLIO"

The profile should communicate progress and credibility.

--------------------------------------------------
# PAGE STRUCTURE
--------------------------------------------------

Build the Profile Page in this order:

1. Top Navigation
2. Profile Hero
3. Profile Strength + 60-Day Journey
4. Profile Completion
5. Developer Snapshot
6. About
7. Skills
8. Current Track
9. Proof of Work
10. Recent Builds
11. Featured Projects
12. Achievements
13. Find Me Online
14. Public Profile / Share
15. Account / Settings
16. Logout
17. Persistent Bottom Navigation

--------------------------------------------------
# 1. TOP NAVIGATION
--------------------------------------------------

Use the SAME header/navigation style already used by ABTALKS.

Left:

← circular back button

MY PROFILE

Right:

Share icon button
Edit icon button
More / three-dot button

Do NOT create a new navigation style.

Match the existing Dashboard and Challenge Page navigation.

--------------------------------------------------
# 2. PROFILE HERO
--------------------------------------------------

Create a large centered profile hero section.

Profile avatar:

A

Add a subtle circular progress ring around the avatar.

Below avatar:

12/60

Name:

Alok

Role:

Frontend Developer

Metadata pill:

● FRONTEND DEVELOPMENT · DAY 12 OF 60

Status pills:

🔥 11 DAY STREAK

BEST: 14

Primary CTA:

CONTINUE DAY 12 →

Secondary CTA:

EDIT PROFILE

Below:

↗ VIEW PUBLIC PROFILE

The hero should have strong visual hierarchy and generous spacing.

--------------------------------------------------
# 3. PROFILE STRENGTH
--------------------------------------------------

Section heading:

PROFILE STRENGTH

Show:

80%

STRONG

Progress bar:

80%

Description:

Complete your profile to make your work easier to discover.

Completion items:

✓ LinkedIn added
✓ Bio added

Button:

COMPLETE PROFILE →

--------------------------------------------------
# 4. 60-DAY JOURNEY
--------------------------------------------------

Section heading:

60-DAY JOURNEY

Show:

CURRENT DAY

12 / 60

Activity:

🔥 11 CURRENT

🏆 14 BEST

Use the same progress/glow treatment as the rest of the application.

On desktop, Profile Strength and 60-Day Journey should appear side-by-side where appropriate.

On smaller screens they should stack naturally.

--------------------------------------------------
# 5. DEVELOPER SNAPSHOT
--------------------------------------------------

Heading:

DEVELOPER SNAPSHOT

Create a stats card containing:

12
DAYS

11
STREAK

12
BUILDS

10
COMMITS

8
POSTS

3
PROJECTS

Use the existing ABTALKS stat styling.

--------------------------------------------------
# 6. ABOUT
--------------------------------------------------

Heading:

ABOUT

Right-side action:

EDIT

Content:

Frontend developer learning by building. Currently exploring responsive web design, JavaScript and modern frontend development.

Use the same card treatment already present in the application.

--------------------------------------------------
# 7. SKILLS
--------------------------------------------------

Heading:

SKILLS

Action:

MANAGE

Skill pills:

HTML — COMFORTABLE
CSS — COMFORTABLE
JavaScript — PRACTICING
Git — PRACTICING
Responsive Design — LEARNING
UI Design — LEARNING

Status colors:

COMFORTABLE → green
PRACTICING → orange
LEARNING → purple

Keep these compact and consistent with the reference.

--------------------------------------------------
# 8. CURRENT TRACK
--------------------------------------------------

Heading:

CURRENT TRACK

Card:

⚡

FRONTEND DEVELOPMENT

HTML · CSS · JavaScript

Divider

DAY 12 OF 60

OPEN TODAY →

Reuse the application's existing card and icon style.

--------------------------------------------------
# 9. PROOF OF WORK
--------------------------------------------------

Heading:

PROOF OF WORK

Description:

Everything you build becomes evidence of your learning.

Create four cards:

12
Challenges
Completed

10
GitHub
Proofs

8
LinkedIn
Posts

3
Projects
Built

Use the existing ABTALKS accent hierarchy.

--------------------------------------------------
# 10. RECENT BUILDS
--------------------------------------------------

Heading:

RECENT BUILDS

Right:

12 TOTAL

Entries:

12
Developer Portfolio
Frontend
✓

11
Pricing Page UI
Frontend
✓

10
Weather Dashboard
API + UI
✓

09
Expense Tracker
JavaScript
✓

08
GitHub Profile Analyzer
API + UI
✓

Each item should use the existing list/card style.

Button:

SHOW ALL BUILDS

--------------------------------------------------
# 11. FEATURED PROJECTS
--------------------------------------------------

Heading:

FEATURED PROJECTS

Project:

Developer Portfolio

Frontend

Description:

A responsive developer portfolio built with HTML, CSS and JavaScript. Mobile-first design with glassmorphism aesthetics.

Badge:

DAY 12

--------------------------------------------------
# 12. ACHIEVEMENTS
--------------------------------------------------

Heading:

ACHIEVEMENTS

Unlocked:

⚡ FIRST BUILD

Completed Day 1

UNLOCKED

🔥 FIRST WEEK

Completed 7 days

UNLOCKED

🚀 PUBLIC BUILDER

First LinkedIn post

UNLOCKED

Progress achievement:

CONSISTENT BUILDER

12 / 15 · 3 DAYS LEFT

Locked:

HALFWAY THERE

Day 30 milestone

18 DAYS TO GO

SHIPPER

Day 45 milestone

33 DAYS TO GO

60-DAY COMPLETER

Complete the journey

48 DAYS TO GO

Unlocked achievements should be visually stronger.

Locked achievements should be muted.

--------------------------------------------------
# 13. FIND ME ONLINE
--------------------------------------------------

Heading:

FIND ME ONLINE

Action:

EDIT

GitHub:

GitHub
github.com/alokdev
↗

LinkedIn:

LinkedIn
linkedin.com/in/alokdev
↗

Portfolio:

Portfolio
Not added yet
ADD

Use platform icons and subtle separators.

--------------------------------------------------
# 14. PUBLIC PROFILE / SHARE
--------------------------------------------------

Create:

YOUR PROFILE IS LOOKING GOOD

Share your developer journey with the world.

Primary button:

SHARE →

URL:

ABTALKS.IN/U/ALOK

Action:

COPY LINK

Use the existing primary lime-green CTA style.

--------------------------------------------------
# 15. ACCOUNT
--------------------------------------------------

Heading:

ACCOUNT

Rows:

Edit Profile
>

Notifications
>

Appearance
>

Privacy
>

Help & Support
>

Use the same list/card style as the reference.

--------------------------------------------------
# 16. LOGOUT
--------------------------------------------------

Full-width destructive action:

↪ Log out

Use the existing ABTALKS destructive/red styling.

Keep it subtle.

--------------------------------------------------
# 17. BOTTOM NAVIGATION
--------------------------------------------------

CRITICAL:

Reuse the EXISTING ABTALKS bottom navigation.

Do NOT create a new bottom navigation.

Navigation:

HOME
TODAY
PROFILE

TODAY:

- centered
- circular lime-green button
- prominent
- subtle glow

PROFILE:

- active state
- green indicator/glow

HOME:

- normal inactive state

On mobile:

- fixed to bottom
- safe-area aware
- never cover page content
- content must have sufficient bottom padding

--------------------------------------------------
# RESPONSIVE DESIGN
--------------------------------------------------

DESKTOP:

Use the same content width and layout system as existing ABTALKS pages.

Use two-column sections where appropriate.

Hero remains centered.

Stats remain horizontal where space allows.

Profile Strength + Journey can be side-by-side.

Current Track + related content can use the existing two-column structure.

PROOF OF WORK:

2x2 grid.

MOBILE:

Single-column layout where necessary.

Hero remains centered.

Buttons can stack.

Profile Strength and Journey stack.

Developer Snapshot becomes a compact responsive grid or horizontal scroll depending on the existing ABTALKS implementation.

Skills wrap naturally.

Proof cards remain readable.

Recent builds remain full width.

Achievements become responsive.

Account remains full width.

Bottom navigation remains fixed.

No horizontal scrolling caused by layout bugs.

No clipped text.

No overlapping cards.

No content hidden behind fixed navigation.

--------------------------------------------------
# INTERACTIONS
--------------------------------------------------

Implement:

Back button → previous page

Continue Day 12 → today's challenge

Edit Profile → existing profile editing functionality

View Public Profile → public profile

Share → Web Share API when available

Copy Link → copy ABTALKS.IN/U/ALOK

Open Today → challenge page

Recent Builds → corresponding build/project when routes exist

GitHub → external GitHub link

LinkedIn → external LinkedIn link

Account items → existing settings routes where available

Do not invent unnecessary functionality.

--------------------------------------------------
# DATA ARCHITECTURE
--------------------------------------------------

If the project already has user/profile/challenge/build data, USE IT.

Do not duplicate data unnecessarily.

Prefer structured data:

profile
stats
skills
recentBuilds
featuredProjects
achievements
socialLinks
accountItems

Use reusable components and map data into them.

Avoid huge monolithic page components.

--------------------------------------------------
# IMPORTANT: PRESERVE EXISTING APPLICATION
--------------------------------------------------

Do NOT break or redesign existing pages.

Do NOT modify the Landing Page unless absolutely necessary for shared component reuse.

Do NOT modify the Student Dashboard unless absolutely necessary for shared component reuse.

Do NOT modify the Challenges Page unless absolutely necessary for shared component reuse.

If you need a shared component improvement, make sure it does not visually break the pages that already use it.

Existing functionality and routing must continue to work.

--------------------------------------------------
# VISUAL REFERENCE RULE
--------------------------------------------------

The uploaded Profile Page screenshots are the reference for:

- layout
- proportions
- section order
- information hierarchy
- card placement
- profile hero
- statistics
- achievements
- recent builds
- social links
- settings
- bottom navigation

However, do not blindly copy the screenshots.

First inspect the current ABTALKS implementation.

The goal is:

REFERENCE SCREENSHOTS
+
EXISTING ABTALKS DESIGN SYSTEM
=
FINAL PROFILE PAGE

--------------------------------------------------
# CONTENT ACCURACY
--------------------------------------------------

Use the supplied content exactly.

Do NOT replace it with:

John Doe
Jane Doe
Lorem ipsum
Generic Developer
Sample Project
Placeholder statistics

Use:

Alok
Frontend Developer
Day 12 of 60
11 Day Streak
Best: 14

and all profile/project/statistics content specified above.

--------------------------------------------------
# ANIMATION
--------------------------------------------------

Keep animation subtle.

Allowed:

- small hover transitions
- button feedback
- progress animation
- subtle glow transitions
- small active-state transitions

Avoid:

- excessive motion
- page-wide parallax
- distracting floating elements
- excessive glowing animations
- unnecessary loading animations

The product should feel polished, not flashy.

--------------------------------------------------
# ACCESSIBILITY
--------------------------------------------------

Ensure:

- sufficient text contrast
- keyboard-accessible interactive elements
- visible focus states
- semantic buttons/links
- accessible icon buttons
- aria-labels where necessary
- readable text sizes
- touch-friendly mobile targets

--------------------------------------------------
# FINAL QA
--------------------------------------------------

After implementation:

1. Run the application.
2. Open the Profile Page.
3. Compare the page against ALL uploaded reference screenshots.
4. Scroll from top to bottom.
5. Check desktop.
6. Check tablet.
7. Check mobile.
8. Check the fixed bottom navigation.
9. Check all buttons.
10. Check all links.
11. Check spacing.
12. Check typography.
13. Check colors.
14. Check borders.
15. Check cards.
16. Check progress indicators.
17. Check achievements.
18. Check recent builds.
19. Check account section.
20. Check logout.
21. Check that nothing is hidden behind the bottom navigation.
22. Check for horizontal overflow.
23. Check that existing pages still work.
24. Check that routing still works.
25. Remove unused code and styles.

--------------------------------------------------
# FINAL PRODUCT CONSISTENCY CHECK
--------------------------------------------------

Before considering the task complete, answer this internally:

"If I navigate from the ABTALKS Landing Page → Student Dashboard → Challenge Page → Profile Page, does it look like ONE product?"

If the answer is NO:

- fix typography
- fix spacing
- fix colors
- fix card styles
- fix navigation
- fix button styles
- fix borders
- fix background
- fix responsive behavior

until the pages feel like one cohesive system.

The Profile Page should look like the natural continuation of the existing ABTALKS product.

DO NOT create a visually independent profile template.

The final result should be:

POLISHED
PRODUCTION-READY
RESPONSIVE
CONSISTENT
FAST
CLEAN
FAITHFUL TO THE REFERENCES
AND FULLY INTEGRATED WITH THE EXISTING ABTALKS APPLICATION.

Create a modern student profile page for ABTalks.

Include:

- Student profile section
- Name and basic information
- Learning progress
- Completed challenges
- Skills
- Achievements
- Statistics
- Navigation

Maintain the ABTalks dark theme, typography and neon green accent color.

The page should be responsive and visually polished.

---

# Final Outcome

The final ABTalks project contains:

- Landing Page
- Student Dashboard
- Challenge Day Page
- Profile Page
- Responsive UI
- GitHub version control
- Production Vite build
- Live deployment