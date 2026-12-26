<!-- KHDS {"caseNumber": 58, "institutionName": "Grand Hyatt DFW", "slug": "grand-hyatt-dfw", "institutionType": "Luxury airport hotel", "sector": "airport-hospitality", "canonicalPath": "khds/research/institutions/airport-hospitality/grand-hyatt-dfw/"} -->
# Keep the bathroom choice when dates change

## What this case contributes

The [preceding Heathrow study](../premier-inn-london-heathrow-airport-terminal-4/README.md) (full repository required) found two potential bathroom layouts inside each accessible tier. At Grand Hyatt DFW the catalogue separates layouts by name. That makes a second question observable. Once a traveller identifies a suitable category, which parts of it survive an edit?

The [booking trace](reservation.md) documents three distinct signals. The room card says which configuration exists. The active filters describe what the site is looking for. The dated offer describes what can be selected. Each deserves separate wording. None of these screens establishes a completed reservation.

## One change to prototype at Kodawa Labs

On a fictional hotel showcase, place a short summary over the results. Keep it in the same reading order on small screens. If a traveller changes dates, carry forward the original criteria and announce the refreshed result count. If the inventory service cannot apply a criterion, explain that limit explicitly. Keep the guest in control of whether to widen the search.

| State | Suggested guest-facing copy | Action |
|---|---|---|
| Original search | You’re looking for two queen beds and a roll-in shower. | Edit dates |
| Exact match | Both features match for your dates. Review the rate before booking. | Review rate |
| No exact match | No room matched both choices for these dates. | Try another night |
| Search became broader | We could only check for accessible rooms. Your shower choice still needs checking. | Check shower options |
| Alternative | Two queen beds match. This room has a bathtub with grab bars. | Compare layouts |
| Service unavailable | We couldn’t check availability. Your choices are saved for this search. | Retry |
| Post-booking change | The proposed room has a different bathroom. Your original selection is shown below. | Contact the hotel |

The last row is a proposed recovery exercise. No post-booking substitution was observed. The hotel’s December results already provide a useful example of clearly separating alternatives. The proposed improvement carries that distinction into the revised search and names which feature differs.

## Rules for the prototype

- Save the traveller’s chosen bed configuration and bathing type separately from the hotel’s broad accessibility category. Ask which features are essential. A guest may deliberately want a bathtub.
- A date change triggers a new inventory check. Keep the original criteria visible while waiting. Ignore late responses for older dates. A stale price or layout must never appear under the new dates.
- Compare each offer with both criteria. Treat missing detail as unknown. A tub with grab bars and a roll-in shower are separate options. Only the guest can accept a different layout.
- Provide an explicit way to broaden the search and a one-step return to the original criteria. Describe differences in text, including for screen readers. Keep keyboard focus near the updated summary.
- Repeat the chosen layout at rate review and confirmation. A checkmark for a matching search result must never imply that staff have assigned a room. Use the operator’s record for reservation status. Keep an existing booking intact while a proposed change awaits acceptance.
- Store only the requested functional features for the agreed duration. Avoid medical history, diagnoses, names and booking identifiers in analytics. Give staff authority over actual assignments and guest communication.

## How to test the mechanism

Use fixed fictional inventory for two nights. Directly search night B from the shower card, then repeat through a change from A to B. Keep occupancy, rate eligibility, language and supply fixed. Compare visible filters, submitted criteria and returned cards. This removes the inventory uncertainty in the two live searches. Repeat with a tub selected first to make sure the solution respects both preferences.

| Test condition | Expected behaviour |
|---|---|
| Both options available | Keep the originally selected layout first and identify alternatives |
| Only the other bathroom available | Show zero exact matches and label the bathroom difference |
| Shower available with one king only | Preserve the shower match and identify the bed mismatch |
| No bathroom data | Mark the bathroom as unverified and provide a contact route |
| Dates change twice quickly | Display results only for the final dates |
| Guest removes the shower requirement | Update the summary and offer a way to restore it |

Ask participants to choose a room after a date change and explain their choice without prompting. Include people who rely on a particular shower or bath, keyboard users and screen reader users. Counterbalance the existing-style and proposed screens. Collect the participant’s explanation before revealing any difference.

## What would justify implementation?

Track the number of people who believe a nonmatching room meets both criteria divided by all participants shown that mismatch. Report intentional substitutions separately. Also record time to a correctly understood decision, successful attempts to restore the original search, and completed bookings per session where an exact match existed. An informed exit can be a good outcome when no room fits.

For an operator pilot, compare clarification contacts and avoidable room moves per 100 relevant stays. Estimate staff cost using measured handling minutes and loaded hourly pay. Count only observed booking changes and avoid double-counting refunds as lost revenue. No financial uplift, accessibility compliance, pattern promotion or operational performance conclusion follows from these observations.
