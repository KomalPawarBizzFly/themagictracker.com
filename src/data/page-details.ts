import type { RichPageContent } from "./page-content";

/*
 * Page-specific copy for the most visited pages. Only describes capabilities the
 * site already states; names and figures in examples are illustrative.
 */
export const PAGE_DETAILS: Record<string, Partial<RichPageContent>> = {
  "/platform": {
    lead: "One workspace for the life of a physical asset: register it, label it, hand it to someone, maintain it, audit it and eventually write it off.",
    problemTitle: "Asset information ends up in five places",
    problemBody:
      "The purchase is in a finance file, the serial number is in a spreadsheet, the hand-over is in an email and the repair is in a chat. Answering a simple question means asking several people.",
    solutionTitle: "Every module works from the same register",
    solutionBody:
      "Allocations, maintenance, repairs, audits and depreciation all attach to the same asset record, so each team adds its part and everyone with permission reads the same history. Which modules you have depends on your plan.",
    example: {
      title: "A laptop's first year",
      steps: [
        "IT imports the delivery from a spreadsheet and prints a QR label for each laptop.",
        "One laptop is allocated to a new starter in Finance, with a hand-over record.",
        "The screen cracks. A repair is logged with a priority and an estimate to approve.",
        "At the next audit cycle the label is scanned and the laptop is marked verified.",
      ],
    },
    benefits: [
      "New colleagues can see an asset's past without asking whoever managed it before.",
      "Finance and operations work from the same list instead of reconciling two.",
      "Reports come from records people already update as part of the work.",
    ],
  },
  "/platform/asset-register": {
    example: {
      title: "Moving off a spreadsheet",
      steps: [
        "Export the current list as CSV or Excel and tidy obvious duplicates.",
        "Upload it and map columns to asset tag, name, category, brand, location, purchase date and cost.",
        "Add custom fields for anything the standard columns do not cover.",
        "Print QR labels in batches and stick them on as you walk each room.",
      ],
    },
    benefits: [
      "Search by tag, name, serial number, brand or location.",
      "Status shows whether something is available, allocated, in maintenance, retired or disposed.",
      "Bulk edit replaces row-by-row changes when a team moves.",
    ],
  },
  "/platform/allocations": {
    lead: "Record who holds each asset, which department it belongs to and when it came back, so custody is never a matter of memory.",
    problemTitle: "Equipment moves and the list does not",
    problemBody:
      "A monitor goes to a colleague's desk, a laptop is lent for a week, someone leaves. Unless the change is recorded at the moment it happens, the register quietly becomes wrong.",
    solutionTitle: "Hand-over and return are recorded events",
    solutionBody:
      "Allocate an asset to a person or department, capture condition with a checklist, and check it back in when it returns. Earlier holders stay visible in the asset's history.",
    capabilities: [
      { title: "Hand-over records", detail: "Who received the asset and when, linked to the asset itself." },
      { title: "Return check-in", detail: "Close the allocation and record the condition it came back in." },
      { title: "Department view", detail: "See what each team holds before budgeting or reorganizing." },
      { title: "Custody history", detail: "Previous holders remain on the record after the asset moves on." },
    ],
    example: {
      title: "Someone is leaving on Friday",
      steps: [
        "HR tells IT that an employee's last day is Friday.",
        "IT opens that person's allocations and sees a laptop, a monitor and a phone.",
        "Each item is checked in as it is handed back, with its condition noted.",
        "Anything not returned stays allocated, so it is followed up rather than forgotten.",
      ],
    },
    benefits: [
      "Exit clearance works from a list instead of recollection.",
      "Spare equipment is easier to find before buying more.",
      "Damage can be traced to the period in which it happened.",
    ],
  },
  "/platform/preventive-maintenance": {
    example: {
      title: "Quarterly HVAC filters",
      steps: [
        "Facilities sets a three-month schedule on each air handling unit.",
        "A technician or vendor is assigned, with a checklist for the visit.",
        "The task appears as due soon before the date arrives.",
        "On completion the cost and checklist answers are added to that unit's history.",
      ],
    },
    benefits: [
      "Service dates do not depend on one person's calendar.",
      "Overdue work is visible rather than discovered after a breakdown.",
      "The same history supports warranty claims and replacement decisions.",
    ],
  },
  "/platform/repairs": {
    lead: "Log what is broken, set its priority, approve the estimate and keep the vendor and cost with the asset.",
    problemTitle: "Repair requests get lost in messages",
    problemBody:
      "A fault is mentioned in a chat, a quote arrives by email and the invoice goes straight to finance. Nobody can say how much one machine has cost to keep running.",
    solutionTitle: "One queue from request to completion",
    solutionBody:
      "Each repair carries a priority, an estimate to approve, the vendor and the final cost, and stays on the asset record once closed.",
    capabilities: [
      { title: "Priority levels", detail: "Separate what stops work from what can wait." },
      { title: "Estimate approval", detail: "Agree the cost before the work goes ahead." },
      { title: "Vendor and cost tracking", detail: "Keep who did the work and what it cost." },
      { title: "Repair history", detail: "Closed repairs remain on the asset for later review." },
    ],
    example: {
      title: "A projector that keeps overheating",
      steps: [
        "A staff member scans the label and reports the problem.",
        "The repair is triaged as high priority because the room is booked.",
        "The vendor's estimate is approved and the work is completed.",
        "At the third fault, the logged costs support replacing it instead.",
      ],
    },
    benefits: [
      "Requests arrive attached to the right asset.",
      "Approvals leave a record of who agreed to the spend.",
      "Repeat failures become visible per asset.",
    ],
  },
  "/platform/field-audits": {
    lead: "Check that the equipment in your register is physically there by running audit cycles and scanning labels on site.",
    problemTitle: "Annual counts that never quite finish",
    problemBody:
      "Teams walk the building with printed lists, tick what they find and type it up later. Items that moved appear missing, and the count drags on for weeks.",
    solutionTitle: "Verify on site, review the exceptions",
    solutionBody:
      "Set up an audit cycle, verify assets by QR scan and follow progress as it happens. What is not verified or does not match becomes a short list to investigate. Audits are included on paid plans.",
    capabilities: [
      { title: "Audit cycles", detail: "Group the verification work into a defined round." },
      { title: "QR verification", detail: "Scan the label to confirm the item in front of you." },
      { title: "Discrepancies", detail: "Flag items that are missing, moved or damaged." },
      { title: "Condition checklists", detail: "Ask the same questions of every item checked." },
    ],
    example: {
      title: "Auditing one floor",
      steps: [
        "The auditor starts a cycle covering the second floor.",
        "They walk room to room, scanning each label.",
        "A monitor found in another room is flagged and its location corrected.",
        "Two items not found are followed up, and recorded as losses if necessary.",
      ],
    },
    benefits: [
      "Progress is visible without collecting paper sheets.",
      "Follow-up concentrates on exceptions.",
      "Each verification is part of the asset's history.",
    ],
  },
  "/platform/depreciation": {
    lead: "See what your equipment cost and what it is worth on the books now, without maintaining formulas in a spreadsheet.",
    problemTitle: "Book values live in a fragile workbook",
    problemBody:
      "One edited cell or a missed disposal changes the totals, and the person who built the formulas may no longer be around.",
    solutionTitle: "Values calculated from the asset record",
    solutionBody:
      "Purchase date, cost and useful life defaults drive the book value, and GST input credit can be tracked against purchases. These figures are tools to help you, not accounting or tax advice. Plan requirements are listed on the pricing page.",
    example: {
      title: "Preparing for year end",
      steps: [
        "Finance checks that new purchases have a date and a cost.",
        "Written-off items are confirmed as retired or disposed.",
        "Acquisition value and current book value are reviewed together.",
        "The figures are exported to CSV or Excel for the accountant to check.",
      ],
    },
    benefits: [
      "Purchases and disposals recorded by operations are visible to finance.",
      "Exports replace copying values by hand.",
      "The calculation does not depend on one person's workbook.",
    ],
  },
  "/features/qr-label-generation": {
    lead: "Give each asset a printable QR label that connects the physical item to its record.",
    problemTitle: "Serial numbers are slow to find and easy to mistype",
    problemBody:
      "Reading a long serial from the underside of a device and searching a list for it is tedious, so people skip it and the record drifts.",
    solutionTitle: "Print once, scan from then on",
    solutionBody:
      "Generate a label for one asset or a batch, print them and stick them on. A scan with a phone camera opens that asset.",
    example: {
      title: "Labelling a new office",
      steps: [
        "Import the equipment list for the office.",
        "Filter to that location and generate labels as a batch.",
        "Print the sheets and work through the rooms with them.",
        "Scan a few afterwards to confirm each label opens the right asset.",
      ],
    },
    benefits: [
      "Identification does not depend on knowing the serial number.",
      "Staff can report problems from the item itself.",
      "The same labels are used again during audits.",
    ],
  },
  "/features/browser-qr-scanning": {
    lead: "Anyone with a phone camera can scan a label to see the asset or report a problem, with nothing to install.",
    problemTitle: "Asking everyone to install an app does not work",
    problemBody:
      "Occasional users will not set up software to report one broken chair. The fault goes unreported or arrives without saying which item it is.",
    solutionTitle: "The scan opens in the browser",
    solutionBody:
      "The camera reads the label and opens the page for that asset. People who scan all day can use the Android app for faster scanning and photo capture.",
    example: {
      title: "A fault in a meeting room",
      steps: [
        "Someone notices the display is not powering on.",
        "They point their phone camera at the label.",
        "The asset opens in the browser and they report the problem.",
        "The team receives it already linked to that display.",
      ],
    },
    benefits: [
      "No installation for occasional users.",
      "Reports identify the exact item.",
      "Field staff can choose the Android app when speed matters.",
    ],
  },
  "/solutions/it-departments": {
    lead: "Keep track of laptops, monitors and peripherals from purchase through every owner to retirement.",
    problemTitle: "Hardware outlives the ticket that issued it",
    problemBody:
      "Joiners need kit on day one, leavers take it with them by accident and warranty dates pass unnoticed.",
    solutionTitle: "Custody, warranty and history together",
    solutionBody:
      "Allocate devices to people, keep serials and warranty documents with the asset and work from each person's list at offboarding.",
    example: {
      title: "Onboarding three new starters",
      steps: [
        "Check the register for available laptops before ordering.",
        "Allocate a laptop and monitor to each person.",
        "Record condition at hand-over with a checklist.",
        "When someone leaves, check the same items back in.",
      ],
    },
    benefits: [
      "Fewer purchases made while spares sit in a cupboard.",
      "Warranty status is checked before paying for a repair.",
      "Offboarding has a definite list to clear.",
    ],
  },
  "/solutions/facilities": {
    lead: "Manage furniture, HVAC, electrical and shared equipment across rooms, floors and sites.",
    problemTitle: "Shared equipment belongs to everyone and no one",
    problemBody:
      "Service dates sit in a contractor's calendar and nobody is sure how many units a site has or where they are.",
    solutionTitle: "Locations, schedules and vendors in one place",
    solutionBody:
      "Model sites down to rooms, set recurring service and keep the vendor and cost against each item.",
    example: {
      title: "Bringing a second building online",
      steps: [
        "Add the building, its floors and its rooms.",
        "Register plant and shared equipment and label it.",
        "Set service schedules and assign vendors.",
        "Review what is due across both sites in one view.",
      ],
    },
    benefits: [
      "Contractors can be given the exact item and location.",
      "Planned work is visible before it is overdue.",
      "Costs can be compared between sites using exports.",
    ],
  },
  "/solutions/manufacturing": {
    lead: "Keep a service record for machinery and tools, and watch the spare parts they depend on.",
    problemTitle: "A stopped machine is the first sign of missed service",
    problemBody:
      "Service notes live in a logbook beside the machine and spare parts run out without warning.",
    solutionTitle: "Scheduled service with parts and history",
    solutionBody:
      "Set recurring maintenance, log repairs with their costs and use low-stock thresholds for consumables and spares.",
    example: {
      title: "A compressor service",
      steps: [
        "A recurring service is scheduled and shows as due soon.",
        "The technician scans the machine label and reviews past work.",
        "Filters used are taken from consumable stock.",
        "Stock falls below its threshold and raises a low-stock alert.",
      ],
    },
    benefits: [
      "Past faults are available at the machine.",
      "Spares can be reordered before they run out.",
      "Service evidence is ready when an auditor asks.",
    ],
  },
  "/solutions/healthcare": {
    lead: "Track medical devices, their calibration schedules and serial numbers with a history of changes.",
    problemTitle: "Devices move between rooms and wards",
    problemBody:
      "When calibration is due or a serial number is queried, staff lose time finding the device and its paperwork.",
    solutionTitle: "Schedules and serials tied to each device",
    solutionBody:
      "Record serials and locations, schedule calibration as recurring maintenance and keep the change history. The Magic Tracker records your processes; meeting regulatory requirements remains your organization's responsibility.",
    example: {
      title: "Calibrating infusion pumps",
      steps: [
        "Each pump is registered with its serial number and location.",
        "A recurring calibration schedule is set with a technician.",
        "Due pumps are located and labels scanned to confirm identity.",
        "Completion is recorded against each pump.",
      ],
    },
    benefits: [
      "A queried serial number can be searched directly.",
      "Upcoming calibration is visible in advance.",
      "Changes show who made them and when.",
    ],
  },
  "/solutions/education": {
    lead: "Manage classroom, lab and library equipment across one campus or several.",
    problemTitle: "Equipment disperses at the start of every term",
    problemBody:
      "Projectors, tablets and lab kit move between rooms and staff, and the end-of-year count starts from guesswork.",
    solutionTitle: "Labels, locations and staff allocations",
    solutionBody:
      "Label equipment in bulk, allocate it to staff or departments and verify it room by room.",
    example: {
      title: "End-of-term check",
      steps: [
        "List what each department currently holds.",
        "Collect loaned tablets and check them back in.",
        "Scan lab equipment room by room.",
        "Follow up the missing items before the break.",
      ],
    },
    benefits: [
      "Each campus can be reviewed on its own or together.",
      "Staff know what is recorded against their name.",
      "Replacement planning starts from an actual list.",
    ],
  },
  "/solutions/finance-audit": {
    lead: "Get asset values, depreciation, costs and a record of changes without chasing other departments for spreadsheets.",
    problemTitle: "The fixed asset list and the floor disagree",
    problemBody:
      "Finance keeps what was bought; operations knows what still exists. The gap appears at audit time.",
    solutionTitle: "One record with financial and physical detail",
    solutionBody:
      "Cost and depreciation sit on the same asset that is allocated, serviced and verified, and records export to CSV or Excel.",
    example: {
      title: "Answering an auditor's sample",
      steps: [
        "The auditor picks ten asset tags.",
        "Each record shows cost, location and holder.",
        "The history shows when it was last verified.",
        "The selection is exported to share as evidence.",
      ],
    },
    benefits: [
      "Write-offs are recorded, not just assumed.",
      "Repair spend can be set against acquisition cost.",
      "Evidence comes from day-to-day records.",
    ],
  },
  "/security": {
    lead: "How The Magic Tracker keeps one organization's records separate from another's and controls what each person can do.",
    problemTitle: "Asset registers hold sensitive detail",
    problemBody:
      "Serial numbers, costs, locations and staff names should not be readable by outsiders, or by every employee.",
    solutionTitle: "Checks on the server, not just in the screen",
    solutionBody:
      "Every request is checked against your organization on our server, passwords are stored as bcrypt hashes, connections use HTTPS and access follows each person's role.",
    capabilities: [
      { title: "Organization isolation", detail: "Records are only served to members of your organization." },
      { title: "Role-based access", detail: "Admins, managers, staff, technicians and auditors have different permissions." },
      { title: "Password hashing", detail: "Passwords are stored as bcrypt hashes, never in plain text." },
      { title: "Audit trail", detail: "Changes are recorded with who made them and when." },
    ],
    example: {
      title: "Setting up a new technician",
      steps: [
        "An administrator creates the account with the technician role.",
        "The technician signs in and sees what that role allows.",
        "Their updates to maintenance records are logged under their name.",
        "When they leave, the administrator removes their access.",
      ],
    },
    benefits: [
      "Permissions match the job instead of one shared login.",
      "Questions about a change can be answered from the log.",
      "Your records can be exported whenever you need them.",
    ],
  },
};
