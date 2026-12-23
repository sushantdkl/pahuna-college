# Pahuna - Coursework Compliance Report

Checked on 13 December 2026 against the UX Design Report Outline (ST6012CEM) and the three-user-role requirement.

## 1. The three user roles

| Role | Signs in at | Starts at | Main functions |
|---|---|---|---|
| Visitor / Tourist (`user`) | `/login` | `/` | Explore, plan, request a room, send an inquiry, read reservations and replies on `/profile` |
| Service provider (`provider`) | `/login` | `/provider` | Manage own listings, prices and free rooms, confirm or decline reservations, answer inquiries, see approval status |
| Administrator (`admin`) | `/admin/login` | `/admin` | Manage users and content, approve partners and listings, link listings to providers |

Hotels, homestays and other tourism businesses share the one provider role. They are not separate sign-in roles.

## 2. What was reused and what changed

**Reused as it was:** sign-in and tokens, the listing, reservation, inquiry, room type and partner application records, the admin dashboard, the profile page, and the existing `ownerId` field on listings, which nothing used before.

**Backend changes**

- Added `provider` to the list of roles.
- Added `/api/v1/provider` (overview, listings, reservations, inquiries). Every query filters by the signed-in provider.
- Approving a partner application upgrades the visitor account with the same email.
- Added `npm run seed:demo` for demo accounts.

**Frontend changes**

- Added `/provider`, `/provider/listings`, `/provider/reservations` and `/provider/inquiries`.
- Added "My Inquiries" to the visitor profile. The old menu link opened an admin page that visitors could not use.
- Admin: the provider role on Users, and a "Managed by" field on Stays & Services.
- Login and menus send each role to the right place.
- Added a first-visit welcome with a short guided tour for each role, and the user manual at `/guide`.

**Database changes:** one new allowed value for `role`. No migration, and no records changed or deleted.

## 3. Test results

| Check | Result |
|---|---|
| Backend tests | 170 passed, 12 of them for the provider role |
| Frontend tests | 152 passed |
| First-visit welcome and tour | Passed in a browser: visitor at 1280, 390 and 320 px, provider at 1280 and 390 px, administrator at 1280 px. Keyboard use checked on the visitor tour |
| Type checks, backend and frontend build | Passed |
| Browser journey across all three roles | Passed: provider answers, visitor sees it, admin publishes, listing is public |
| Access rules | Passed: each role is sent away from the other areas, and the API refuses too |
| Phone layout at 390 px | Passed on all provider pages |
| Lint | Changed files pass, except one older warning in `app/login/page.tsx` that was there before |

## 4. Report outline

| Outline section | Status |
|---|---|
| 1 Introduction | Complete, now with the three roles |
| 2 Literature review, three competitors, gaps | Complete |
| 3 Research, personas, affinity and empathy maps, findings | Written. Highlighted numbers are placeholders |
| 4 Lo-fi prototype, user flow, testing, change log | Written. Test results are placeholders |
| 5 Hi-fi prototype, testing, change log | Written. Test results are placeholders |
| 6 Nielsen's ten heuristics | Complete: principle, screenshot, evaluation and improvement for each |
| 7 Scrum, sprints, tools | Complete, with Sprint 8 for the third role |
| 8 At least ten UX laws | Complete (14 laws) |
| 9 Implementation, 11 Final product | Written |
| 10 Summative evaluation | Method written. Results are empty until participants answer |
| 12 Conclusion (250 to 350 words) | Written, two highlighted sentences to fill in |
| References in APA 7 | Complete |
| Appendix H to M (links) | Complete |
| Appendices A, C, D, F (video and sketches) | Waiting for your files |
| Appendices B, E, G (signed forms, responses) | Waiting for real participants |

The whole document has 4,638 words in Word's own count, with contents, figure list, tables, captions, references and appendix. This leaves about 160 words up to 4,800 for the real results. The earlier long version is kept locally as `Pahuna_UX_Design_Report_Full_Version.docx`.

## 5. Other deliverables

| Deliverable | Status |
|---|---|
| User stories and backlogs | 58 stories in the Google Sheet and Trello, three examples in the report |
| Sprint and change logs | Full logs in the Google Sheet, short tables in the report |
| Use case diagram, journey maps, role flow | In report section 4.2 |
| Architecture and ERD | In section 9.1 |
| Test cases | Main cases in section 9.4 |
| Consent form | `Pahuna_Consent_Form_Updated.docx` and the PDF include the role tested |
| Survey forms | Two Google Forms: low fidelity (12 questions on 2 pages, before the final design) and high fidelity (10 questions, after it). Both published, links in Appendices E and G. No responses yet |
| Interview and live testimonial | Printable sheet `Pahuna_Interview_and_Testimonial_Sheet.docx`, questions also in the appendix |
| Figma role screens | Added: 14 low-fidelity and 14 high-fidelity screens, linked, with starting points for each role. Not tested with participants yet |
| FigJam board | 58 stories, Sprint 8 and the administrator proto-persona |
| README | Roles, setup, demo accounts and tests |

## 6. Known limits

- Providers cannot upload photos. An administrator adds them.
- There is no email or SMS alert for a new request.
- Edits to a published listing go live straight away. Only new listings need approval.
- One listing has one provider, and an administrator can change the provider but not clear it.
- The website and backend are online, and administrator login works there. Visitor registration and sending an inquiry were tested only on a local copy of the same code. The online planner uses its rule-based fallback because no AI key is set.

## 7. Before you submit

- [ ] Replace every yellow highlighted value with your real results
- [ ] Add your Student ID and the final video link
- [ ] Add paper sketch photos, testing videos and signed consent forms
- [ ] Collect answers and add the charts to Appendices E and G
- [x] Deploy the backend
- [ ] Register as a visitor and send an inquiry on the live site
- [x] Set `DEFAULT_ADMIN_PASSWORD` for the online backend, so an administrator can approve listings
