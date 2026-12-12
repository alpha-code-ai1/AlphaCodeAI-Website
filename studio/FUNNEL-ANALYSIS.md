# AlphaCodeAI campaign guide

Use the three destinations below once the site is published. They are paths on your own domain. For local review, open index.html inside each folder in site/.

| Destination | Send visitors here when they want to… | Reel | First decision |
| --- | --- | --- | --- |
| /ai-automations/ | Cut repetitive tasks or improve response time | 8 seconds of lead routing and RFQ preparation | Leads, sourcing or reports |
| /applications/ | Launch a product or replace a manual process | 7 seconds of mobile booking, audio and procurement concepts | Customers, employees or subscribers |
| /web-design/ | Rebuild a site or showcase a product | 8 seconds of original web concepts | Enquiries, product exploration or transactions |

Keep the promise in each ad consistent with the destination. For a referral who has already seen the portfolio, append #plan to open the planner directly.

## Visitor journey

    Search, referral or ad
        ↓
    One service and a primary action
        ├── Muted inline reel with pause control
        ├── Client work → Case study → Return to planner
        ├── FAQs → Planner
        ↓
    Select a priority → See an initial recommendation
        ↓
    Optional description → Review draft in WhatsApp or email
        ↓
    Visitor sends message → Studio reviews and qualifies enquiry

No account or contact field is required. The priority can be changed before sending. Email and WhatsApp use the existing studio destinations in build.cjs. If a device has no default handler, the draft and copy button remain available.

## Measuring the funnel

The site queues events in window.dataLayer. The production domain retains the existing Google Ads and GA4 tags for page views and GA4 events for contact intent and project planner clicks. Other dataLayer events are available for custom reporting. There is no server inbox. Configure consent where applicable. Never use message text, names or other personal data in UTM parameters.

Example campaign path after publication

    /web-design/?utm_source=instagram&utm_medium=paid_social&utm_campaign=product_sites

| Event | What it tells you |
| --- | --- |
| offer_view | A landing page loaded |
| reel_start and reel_finish | First playback and first loop. Both may happen automatically. |
| reel_play and reel_pause | A visitor used the control to start or pause the reel |
| client_story | A case study link on the landing page was clicked |
| plan_click | A visitor selected a link to the planner |
| priority_select | A visitor chose a priority |
| contact_draft | A draft was prepared for WhatsApp or email |

Events include the service category and source, medium and campaign parameters when present in the page URL. The draft event includes channel and selected priority. The text the visitor types stays out of the event. A draft is a handoff. Only count a lead when a message arrives. Record qualified enquiries, proposals, wins and gross profit separately.

## Where to improve first

1. Check both inbound channels on the published site and agree who responds. The external app handoff is the main point at which a prepared draft can be abandoned. Ask about the project, timing and next call in the first reply.
2. Compare qualified conversations per unique campaign visitor across services. Track cost per qualified enquiry for each paid source. If a page attracts clicks but few proposals, review the promise in the ad and the actual briefs together.
3. Test one change at a time. On web design, compare leading with the audio shop against the lodge concept. On applications, compare the prototype offer with a first-release estimate. On automations, test an invitation to map one recurring task against the current call to action.

No traffic, budget, win rate or deal value was supplied. Revenue impact should be calculated from recorded visits × qualified enquiry rate × win rate × average deal value. Do not forecast from draft clicks alone.
