<!-- KHDS {"caseNumber": 59, "institutionName": "Sheraton Gateway Hotel in Toronto International Airport", "slug": "sheraton-gateway-hotel-in-toronto-international-airport", "institutionType": "Luxury airport hotel", "sector": "airport-hospitality", "canonicalPath": "khds/research/institutions/airport-hospitality/sheraton-gateway-hotel-in-toronto-international-airport/"} -->
# What does the hotel guarantee?

## A guest can have several answers at once

A traveller needs two beds, a roll-in shower and a particular mattress height. A room type can cover the first two features while the third still needs a response from the property. A single green confirmation badge cannot explain all three.

[Grand Hyatt DFW](../grand-hyatt-dfw/README.md) (full repository required) raised the question of what survives a date edit. Here, the observed handoff was from a catalogue card to a separate rates search and activation of its accessibility filter. The guest did not edit dates. Both cases suggest checking each decision point separately. They do not establish a common technical cause.

## Reconstructing the decision

The [booking trace](reservation.md) supplies the observed labels. The following compares two screens. It does not imply a confirmed room was replaced.

| Attribute | Catalogue detail RM2QA005 | Dated result RM1KLA12 | Design consequence |
|---|---|---|---|
| Beds | Two queens | One king | Flag fewer separate beds |
| Accessible bathing | Roll-in shower | Tub, roll-in explicitly excluded | Flag the difference before a rate can be selected |
| Club access | Absent from the selected title | Included in the title | Show separately from essential features |
| Bed lowering | No individual commitment observed | No individual commitment observed | Offer a property enquiry without implying completion |
| Guarantee | No completed booking | No completed booking | Explain what the selected type would cover |

The room detail is especially instructive. Both generic bathroom sections mention a shower. The specific accessible-feature sections give opposite answers about roll-in access (S03 and S05). A comparison tool that searches only for the word “shower” could wrongly group the two. A designer should give the room-specific inclusions and exclusions prominence and ask the property to reconcile ambiguous descriptions.

## Proposed AVENLO House experiment

Use fictional rooms and fixed inventory. Begin by asking which features the guest needs. Someone opening a photograph may just be exploring. Treat a requirement as essential only when the guest says so. Preserve those selections when opening the rate page.

**Example comparison before showing prices**

> You chose two beds and a roll-in shower. This offer has one king bed and a bathtub. It does not include a roll-in shower. Keep your choices and try other dates, or review this room’s details.

Give the guest actions to retain the original criteria, change them deliberately or ask the hotel. Never silently turn a required layout into a preference. A guest may actively prefer a bathtub, so run the same test in reverse. If the service fails, report that availability could not be checked. Keep separate messages for an unknown answer and a verified mismatch.

### Wording and evidence

| Guest-facing statement | Minimum supporting evidence |
|---|---|
| Listed at this hotel | Current property description |
| Available for these dates | Current offer for the relevant dates and party |
| Selected for review | Guest chose the exact room and rate |
| Request received | Recorded acknowledgement for this specific feature |
| Guaranteed with your booking | Confirmed reservation and applicable terms explicitly covering that feature |
| Setup completed | Authorised staff verified the requested work on the assigned unit |

These labels are proposed product copy. They are not a mandatory sequence. An included feature can be guaranteed without a separate request. A staff acknowledgement of an enquiry can leave feasibility open. A guest still judges personal suitability.

### Handoff and recovery

Record the minimum functional requirements with consent, the applicable room and stay, the source of each answer and when it was checked. Do not collect diagnoses for this comparison. Keep names and booking references out of analytics. Display text alongside icons and announce changed results to assistive technology.

If the room changes, compare the original and proposed configurations side by side. Preserve earlier commitments for staff review. Never remove an existing reservation while a guest is comparing alternatives. Ask the operator to verify the new arrangement, identify the next person responsible and explain any cost or deadline. A model can summarise recorded differences. Only the operator can issue commitments or verify completed work.

## Test before implementation

1. Run the same one-night search from the shower card and from a neutral hotel entry. Hold dates, party, rate, locale and inventory constant. Record filters immediately before and after activating accessibility. This distinguishes a broad search from a requirement explicitly selected and lost.
2. Provide both bathing layouts, then only a tub, then an unknown layout. Ask participants to name the active criteria, the offered room and what the hotel has promised. Record their first explanation before helping.
3. Compare an explicitly booked accessible category against a later preference on a standard room. In a test environment verify the review page, redacted confirmation, retrieved stay and staff record. Add a bed adjustment to only one scenario.
4. Simulate a room move after setup. Check whether the guest can recognise the new difference and staff can find the original requirement. Repeat with keyboard, screen reader and small-screen users.

### Decision measures

- **False assurance** — count unguaranteed trials described as guaranteed, divided by all unguaranteed trials. Investigate each incorrect answer.
- **Mismatch detection** — count participants identifying both bed and bathroom changes before proceeding, divided by everyone shown both changes.
- **Recovery** — measure whether the original choices can be restored without re-entry. Report intentional changes separately.
- **Business effect** — track contacts and avoidable moves per 100 relevant stays alongside conversion where suitable inventory existed. Estimate handling cost from observed minutes and loaded staff cost per hour. Avoid assuming that a guest who declines an unsuitable offer represents lost revenue.

No prototype was deployed, no pattern maturity changed and no operational or financial benefit was measured.
