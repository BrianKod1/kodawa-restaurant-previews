<!-- KHDS {"caseNumber": 58, "institutionName": "Grand Hyatt DFW", "slug": "grand-hyatt-dfw", "institutionType": "Luxury airport hotel", "sector": "airport-hospitality", "canonicalPath": "khds/research/institutions/airport-hospitality/grand-hyatt-dfw/"} -->
# KHDS Case #58 · Grand Hyatt DFW

**If a traveller changes dates to find a room with two queen beds and a roll-in shower, does the search keep both requirements?**

In one observed date edit, the general accessibility option remained checked. The two-queen shower filter disappeared. The only room listed for the revised night had two queens and an accessible bathtub. Hyatt labelled the tub explicitly. A guest who relied on the checked box alone would still need to read the room title to spot the difference.

## What changed on screen

| Step | Bed and bath information | What the traveller could conclude |
|---|---|---|
| [Browse rooms](discovery.md) · S01 | Four combinations of bed and bathing type | A two-queen roll-in shower category exists |
| [Check 26–27 December 2026](reservation.md) · S02 | Exact filter visible, zero matches, eight clearly separated alternatives | No matching offer in this search |
| [Edit to 11–12 January 2027](reservation.md) · S03 | Accessible checked, one two-queen tub card, exact filter absent | The available offer shown has a different bathing configuration |

The dates differ, so inventory could also differ. The evidence for a change in search scope is the visible filter state and the public search address. The difference in room counts alone would not establish this. No existing reservation was changed.

## Research setting

Grand Hyatt DFW is a luxury airport hotel in Terminal D at Dallas Fort Worth International Airport, Texas, United States. The airport hospitality study covers direct public booking for one adult, one room and one night. The companion in the story illustrates a reason for separate beds. Party size in that exercise differs from the observed search.

Reviewed on 26 December 2026. This is a desktop observation with no sign-in, guest details, payment, reservation, staff contact or site visit. The search URLs are reproducible starting points with changing inventory. No evidence establishes whether reserved room types persist to check-in or how staff handle a reassignment. Neither bathroom photograph could be inspected.

## Application

Test a booking page that carries the requested bed and bathing layout into revised searches. If either changes, show the difference before a price or booking action. [Knowledge extraction](knowledge-extraction.md) includes a comparison with the preceding case, wording, test conditions and business measures.

## Guide to the dossier

- [Discovery](discovery.md) and [reservation](reservation.md) trace the room selection and date edit.
- [Pre-arrival](pre-arrival.md), [arrival](arrival.md) and [stay](stay.md) separate confirmation, wayfinding and room suitability.
- [Dining](dining.md) and [departure](departure.md) examine an early exit.
- [Atmosphere](atmosphere.md), [photography](photography.md) and [story](story.md) cover comfort, visual evidence and guest comprehension.
- [Coverage](coverage.json) rates all ten dimensions partial and identifies the next evidence required. The [source ledger](sources.json) distinguishes direct observations, official guidance and failed image reads.

## Source guide

- [S01](https://www.hyatt.com/grand-hyatt/en-US/dfwgh-grand-hyatt-dfw/rooms) · Rooms and Suites, Accessible Room filter, four room cards and amenities, two queen galleries, check-in and checkout, View Rates and date dialog.
- [S02](https://www.hyatt.com/shop/rooms/dfwgh?checkinDate=2026-12-26&checkoutDate=2026-12-27&rooms=1&adults=1&kids=0&rate=Standard&accessibilityCheck=true&roomTypeCode=ADQS&brands[]=grand) · Stay summary, accessibility checkbox, active room filter, no-match message and eight alternative cards.
- [S03](https://www.hyatt.com/shop/rooms/dfwgh?checkinDate=2027-01-11&checkoutDate=2027-01-12&rooms=1&adults=1&kids=0&rate=Standard&accessibilityCheck=true) · Stay summary, accessibility, room count, tub description and rate choices.
- [S04](https://www.hyatt.com/grand-hyatt/en-US/dfwgh-grand-hyatt-dfw/faqs) · Accessibility, shuttle, service animals, hotel location and room service.
- [S05](https://www.hyatt.com/grand-hyatt/en-US/dfwgh-grand-hyatt-dfw/dining) · Grand Met breakfast hours and in-room dining ordering and hours.
- [S06](https://www.dfwairport.com/explore/plan/connect/) · Connect/Transfer, security boundary, Skylink FAQs, flight information and Terminal C notice.
- [S07](https://www.dfwairport.com/shuttles/terminal-link/) · Terminal Link tracker FAQ, stop levels, frequency, after-hours contact and ride time.
- [S08](https://www.hyatt.com/res/en-US/find) · Reservation lookup fields and missing confirmation number option. Form read only.
- [S09](https://www.hyatt.com/grand-hyatt/en-US/dfwgh-grand-hyatt-dfw) · Terminal D introduction, airport proximity, digital check-in and hotel services.
- [S10](https://assets.hyatt.com/content/dam/hyatt/hyattdam/images/2025/12/02/1713/DFWGH-P0519-Accessible-Shower.jpg/DFWGH-P0519-Accessible-Shower.16x9.jpg?imwidth=2560) · Second gallery image linked from room catalogue.
- [S11](https://assets.hyatt.com/content/dam/hyatt/hyattdam/images/2025/12/02/1713/DFWGH-P0520-Accessible-Tub.jpg/DFWGH-P0520-Accessible-Tub.16x9.jpg?imwidth=2560) · Second gallery image linked from room catalogue.
