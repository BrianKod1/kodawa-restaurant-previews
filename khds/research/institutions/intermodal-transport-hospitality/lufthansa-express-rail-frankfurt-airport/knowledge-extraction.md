<!-- KHDS {"caseNumber": 55, "institutionName": "Lufthansa Express Rail — Frankfurt Airport", "slug": "lufthansa-express-rail-frankfurt-airport", "institutionType": "Integrated rail and aviation service", "sector": "intermodal-transport-hospitality", "canonicalPath": "khds/research/institutions/intermodal-transport-hospitality/lufthansa-express-rail-frankfurt-airport/"} -->
# Who will meet the replacement train?

**Working hypothesis**  
A traveller can make a better decision about switching trains if they know which assistance arrangements cover the new departure and arrival. The first test should establish what the traveller already receives.

## The most informative comparison

Consider two travellers who reach Frankfurt equally late. One stays on the original service. The other changes trains. Both need the airport team to know the revised time. Only the second has changed the train to which a DB assistance registration was attached. DB specifically addresses that change (S03). Its guidance cannot tell us whether the Lufthansa booking channel has already arranged the update.

Lufthansa describes help beginning before departure and continuing at Frankfurt (S01). FraCareServices describes its airport request channel and pickup points (S05, S06). These statements give a plausible account of a coordinated journey. To establish how it works after disruption, compare what the passenger sees with what the rail team and airport team have each received.

## What the preceding cases contribute

| Earlier question | How to use it here |
|---|---|
| #51 Eurostar examined a ticket exchange | Match each acknowledgement to the service it names. |
| #52 CrossCountry examined disrupted rail assistance | Ask which staff member can help when contact fails during travel. |
| #53 Heathrow examined a new operating carrier | Identify the last person to provide help and the next person expected. |
| #54 Air Canada examined usable mobility after equipment disruption | Ask whether the passenger can complete the next task with the arrangements offered. |

The additional question in this case concerns the passenger who can choose an alternative before a new assisted transfer has been confirmed. Earlier cases supply comparisons, not evidence of Lufthansa’s operations.

## Kodawa Labs experiment

Test a revised journey summary within Mobility & Journey Continuity Intelligence. Start with an accessible text version that a staff member can also read aloud. Use an operator-provided service identifier and time for each acknowledgement. Keep the original request visible in the history so a traveller need not reconstruct it.

| Item | Evidence for an update | If evidence is missing |
|---|---|---|
| Alternative train | Authoritative itinerary or applicable route advice | Distinguish a possible service from the one chosen |
| Boarding and space | Correct train, meeting instructions and any required space confirmation | Show which item needs checking with rail staff |
| Leaving the train | Receiving team acknowledgement for the revised service and carriage, if known | Identify the last verified contact and request a response |
| Transfer to the terminal | Agreed handoff location and support for the route and bag | Keep the published pickup point separate from an appointment |
| Flight | Current flight, bag acceptance and gate information | Ask the operator to confirm unresolved timing questions |

### Example for a simulated cancellation

> Your original train was cancelled. The travel update lists another departure. Your last assistance confirmation names the cancelled train. We have no update yet about boarding help or who will meet you in Frankfurt.

Test this wording with a verified contact route. If an operator confirms a revised arrangement, replace the affected line with its actual details. An unanswered request is different from a refusal. Never invent a meeting place, cancel an existing arrangement or direct someone to board based only on a timetable.

## Field study before development

1. Recruit consenting travellers across four situations. Include a late original train, a passenger-selected alternative, an operator-selected alternative and a flight-only change. Include uneventful transfers in every group where possible.
2. Align the original request, change notice, rail acknowledgement, airport acknowledgement and actual handoff by service and timestamp. Use redacted records and record only the assistance tasks needed. Avoid diagnoses and full booking references.
3. Before travel continues, ask passengers where help is expected, who is responsible for the next action and what remains uncertain. Ask staff independently. Compare agreement among paired responses and report missing pairs separately.
4. Measure time from change notice to an agreed plan, repeated explanations, help delivered at the correct train, bag acceptance and actual boarding. Separate declines and unresolved observations from confirmed service failures.
5. Compare the existing notice with the proposed summary in a simulation, without withholding live support. Test first in the traveller’s chosen language and format. Record errors, time to a correct next action and whether the message encourages duplicate requests.

If staff and passengers already share accurate updates, deprioritise the feature. If staff agree but passengers cannot identify the next step, test clearer wording. If teams lack matching records, investigate how updates are passed across organisations. If information is clear but an alternative has no suitable capacity, investigate supply and staff escalation. A message cannot create an available wheelchair space.

This desk review supports a candidate for testing. No maturity change, product launch, estimate of savings or judgement of operator performance follows from it.
