<!-- KHDS {"caseNumber": 57, "institutionName": "Premier Inn London Heathrow Airport Terminal 4", "slug": "premier-inn-london-heathrow-airport-terminal-4", "institutionType": "Airport hotel", "sector": "airport-hospitality", "canonicalPath": "khds/research/institutions/airport-hospitality/premier-inn-london-heathrow-airport-terminal-4/"} -->
# A room reservation and a bathroom commitment

## The design decision

Imagine comparing two prices before an early flight. The more expensive room clearly adds a fridge. Can the traveller tell, with the same confidence, whether there is a step into the shower? In the [room comparison](reservation.md), both accessible descriptions leave two possibilities. The most useful improvement to test is a way to check one essential feature while the guest can still choose a different rate, date or hotel.

The prior [Hilton Frankfurt Airport study](../hilton-frankfurt-airport/README.md) (full KHDS repository required) documented a dated search in which general room results coexisted with sold-out accessible categories. Here the question goes one step further. Even if an accessible category is available, which layout is included? The current research established the wording, with no dated stock observation at Heathrow. These cases can inform different website tests. They cannot rank operators.

## What evidence should change the wording?

The following table proposes a Kodawa Labs prototype. It does not describe Premier Inn’s internal system. S01 supplies the room distinction, S03 the reason to check with the hotel, and S04 the reason to show the answer alongside the price conditions. See the [source ledger](sources.json).

| Evidence available | Example guest message | Useful next action |
|---|---|---|
| Only a room category | This room may have a lowered bath or a level-access shower. | Check bathroom for my dates |
| Staff received the enquiry | We’ve asked the hotel to check the shower. We’re waiting for a reply. | View enquiry and contact options |
| Staff saw a matching room without a hold | A wet room was available when we checked. It hasn’t been reserved for you. | Ask whether it can be reserved |
| Authorised staff confirmed a matching room for the stay | The hotel confirmed a level-access shower for your stay. | View dates and confirmation details |
| Room changed after confirmation | Your room changed. We’re checking the shower in the new room. | Contact reception or review options |
| Hotel confirms no match | The hotel cannot provide a level-access shower for these dates. | Compare other dates or hotels |

Show the dates, property, number of guests, time checked and the confirming team with any positive result. If there is a temporary hold, show its expiry in hotel local time and explain what happens next. If a check fails technically, say the result is unknown and offer a contact route. Never convert a technical error into a sold-out message.

## Where to put this on a site

1. On both room cards, show the bathroom layouts before the list of extras. Use plain text and labelled photos. Make the check operable by keyboard and announce its result to screen readers.
2. At rate selection, separate room tier from cancellation conditions. Keep the guest’s essential requirement visible with the amount at risk. Offer a way back without losing the search.
3. In the summary and email, display the booking reference and bathroom status separately. Offer a text route alongside telephone contact. Show a response time only if a team owns it.
4. If a room or date changes, keep the requirement, preserve the earlier confirmation as history and check the revised arrangement. Let the guest decide if an alternative works. A rate-only change should preserve a valid confirmation when the underlying allocation remains unchanged and the operator verifies continuity.

## A practical trial

Begin with a fictional hotel and synthetic inventory. Compare a category-only version against one showing bathroom status. Counterbalance the order across participants who use level-access showers. Include keyboard, screen reader and touch users. Use separate participants or different dates for repeat tasks to limit learning effects.

Give each participant an early flight and a choice of two room tiers. Ask them to decide whether to book and explain why. Present one pending enquiry, one confirmed layout and one late reassignment to a lowered bath. Then offer a different hotel with an unknown transfer time. Ask which details must be checked again. Do not prompt with the desired answer.

| Measure | Calculation | Why it matters |
|---|---|---|
| False confidence | Unconfirmed trials described as guaranteed divided by all unconfirmed trials | Detects misleading reassurance |
| Correct recovery | Changed-room trials where the participant rechecks suitability divided by changed-room trials | Tests whether old promises remain misleading |
| Time to a decision | Median time from comparison to an explained choice, split by input method | Exposes extra work hidden by average conversion |
| Unnecessary contacts | Requests for clarification despite an accurate, current confirmation divided by confirmed trials | Indicates where clear wording could save staff time |

Record counts and denominators, including abandonment. Review every false assurance before a live pilot. A decision to leave an unsuitable offer can be a successful outcome. For business evaluation, compare observed reassignments, duplicate enquiries and staff minutes per stay. Estimate labour cost from measured minutes multiplied by loaded hourly cost divided by 60. Count lost bookings separately and investigate their reasons before attributing revenue effects.

## Boundaries

Collect only functional requirements the guest agrees to share. Avoid diagnoses and keep assignment details out of public pages. A human or an authorised inventory service must supply the confirmation. A model may explain the evidence and flag changes. It should never infer suitability from a room tier, photograph or generic email. This is a research proposal with no operational validation or change in pattern maturity.
