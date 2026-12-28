<!-- KHDS {"caseNumber": 60, "institutionName": "Scandic Oslo Airport", "slug": "scandic-oslo-airport", "institutionType": "Airport hotel", "sector": "airport-hospitality", "canonicalPath": "khds/research/institutions/airport-hospitality/scandic-oslo-airport/"} -->
# Room Suitability Intelligence · A proposed AVENLO House test

## Decision to support

A guest wants to know whether a particular side of the bed has enough space for a transfer. A hotel can answer part of the question before the guest shares any personal information. The rest may depend on how staff prepare the room.

At Scandic Oslo Airport the guest can consult measurements [S01](sources.json) and filter a dated list [S03–S04](reservation.md). Standard remained available in that search. Its detail dialog supplied room area, furnishings and bed options. It left the precise side clearance open. These observations support testing a way to bring measured information closer to room choice. They establish no change in sales or guest confidence.

## From evidence to design

| Observed distinction | Proposed behaviour | Failure to prevent |
|---|---|---|
| Hotel stock and date-specific results use different units | Label rooms, room types and dates explicitly. Keep unavailable cards out of the selectable count. | A guest reads 31 as tonight’s inventory. |
| An open door and a bedside gap can both measure 80 cm | Store the object, direction, endpoints, unit and qualifier alongside each value. | A doorway measurement answers a transfer question. |
| Twin beds are subject to availability | Identify the exact furniture setup and show when it was measured. | A visitor assumes an example layout is reserved. |
| A shower can have level entry and a glass wall | Give entrance width and threshold height separate fields. | A zero step is mistaken for unlimited width. |
| The general buffet and early service have separate descriptions | Attach accessibility information to the service period when known. | A guest applies a measurement to a different setup. |

## A worked comparison

For a hypothetical 90 cm left-side requirement, an 80 cm minimum allows both an 85 cm and a 95 cm layout. Either is consistent with the stated lower bound. The correct response is to ask for a measured layout. If staff verify 85 cm for that configuration, show the 5 cm shortfall. If they verify 95 cm, show the 5 cm margin and let the guest judge. Neither result resolves bathroom access, booking availability or any other requirement.

Do not infer a side from an unlabelled photograph. Treat a missing value as unknown. A zero threshold can be a valid observation. A zero bed width should trigger a data check. The text extraction of the overview showed a zero beside the twin-bed label, while the rendered booking dialog named twin beds without a width [S02, S04]. No real width or production display defect can be inferred from that difference.

## Suggested room card

Illustrative copy using the Oslo figures. AVENLO must collect its own measurements before any public use.

> The hotel lists a mattress height of 55 cm and at least 80 cm around the bed in accessible rooms. We still need to check the space on your preferred side for this layout.
>
> **Ask about this layout** · **Compare other rooms**

Show a prepared, editable question before the guest chooses to send it.

> For my selected dates, can you confirm the clear space on the left as I lie in bed, with both beds set up? I need at least 90 cm. Can you reserve that configuration?

The guest can compare anonymously, remove a value or decline to send. Ask only for dimensions and configuration relevant to the request. Keep personal requirements out of public links and analytics. Provide equivalent text for plans and a telephone option.

## Who confirms what?

1. The property team measures each variant and records the date, furniture position and a plan identifier. Retire measurements when refurbishment changes the setup.
2. Reservations checks the requested configuration for the selected stay. Show a pending question separately from a confirmed arrangement. Preserve the response, responsible team and dates with permission.
3. If dates, occupancy, room type or furniture change, keep the original question visible and flag affected answers for rechecking. A previous reply remains historical.
4. At arrival, staff can compare a substitute against the same requirements and explain any difference before the guest chooses. A system may calculate differences. The guest decides whether a room works.

## Relationship to the previous case

[Case #59 in the full repository](../sheraton-gateway-hotel-in-toronto-international-airport/README.md) examined the distinction between a guaranteed selected feature and a preference added later. Here the earlier question is whether the guest can describe and evaluate the feature precisely enough to choose. Marriott terms cannot establish Scandic policy.

## Pilot and decision rule

Compare a plain accessible-room label with a version that includes scoped measurements and the editable enquiry. Use fictional inventory. Counterbalance the order and include keyboard and screen-reader journeys. Recruit participants with varied transfer preferences and let them define their own criteria.

- Give one exact match, one definite shortfall and one unresolved minimum. Record correct explanations divided by completed tasks in each condition.
- Change the bed configuration and ask which answer still applies. Count stale confirmations shown and false assurances accepted. Any false assurance warrants investigation before release.
- Track time to a defensible decision, unnecessary enquiries and unresolved questions separately. A well-directed enquiry is a useful outcome when evidence is incomplete.
- Check whether staff can answer the first question without another exchange. Measure follow-up contacts per enquiry and handling time before estimating any cost savings.

**Candidate only.** Better comprehension and fewer avoidable contacts are hypotheses. A single desktop scenario cannot validate the pattern. A contradictory room plan, a stronger booking guarantee or worse comprehension in the proposed design would change the recommendation.
