import mongoose from 'mongoose';
import { connectDb } from '../src/db.js';
import Character from "../src/models/Character.js";
import Clue from "../src/models/Clue.js";
import Notebook from "../src/models/Notebook.js";
import User from "../src/models/User.js";

// ====================
// Character data
// ====================
const sampleCharacters = [
    {
        characterID: 1,
        name: "Bastien Moreau",
        role: "Victim"
    },
    {
        characterID: 2,
        name:"Julian Croft",
        role: "Suspect"
    },
    {
        characterID: 3,
        name:"James Donavan",
        role: "Suspect"
    },
    {
        characterID: 4,
        name:"Arthur Boucher",
        role: "Suspect"
    },
    {
        characterID: 5,
        name:"Chloe Sterling",
        role: "Suspect"
    },
    {
        characterID: 6,
        name:"Dr. Elena Rostova",
        role: "Suspect"
    },
    {
        characterID: 7,
        name:"Marcus Brennan",
        role: "Suspect"
    }
];

await connectDb();
console.log("Seed script started.");  // temporary place holders

await Character.deleteMany({});
await Clue.deleteMany({});
await Notebook.deleteMany({});
await User.deleteMany({});
const seedUser = await User.create({username: "seeduser", email: "seed@example.com", passwordHash: "seed-password-hash"});
const insertedCharacters = await Character.insertMany(sampleCharacters);
console.log("Inserted " + insertedCharacters.length + " characters");

// ====================
// Clues data
// ====================
const sampleClues = [
    {
        id: 1,
        title: "Fingerprint on the Ferry Ticket",
        forensicAction: "Search For Physical Evidence",
        stickyNote:`England → France, October 23. Marked FJ-01. Partial fingerprint and blue residue found.`,
        clueExpanded:`Upon examining the artwork's wooden frame, you discover a folded ferry ticket wedged between the backing and the frame. 
        The ticket records a journey from England to France dated October 23, 2026. 
        On the reverse, a handwritten reference reads FJ-01. 
        A partial fingerprint is visible along one edge, with sufficient ridge detail remaining for forensic comparison. 
        A small amount of blue-coloured residue is also visible near the fingerprint. 
        The ticket and its markings are photographed and preserved.`,
        footnote: "Look for something that hint at a vistor's arrival. Check whether any fingerprints could help indeitify who was there.",
        locationName: "Gallery 107",
        targetAICGalleryId: 2147480090,
        linkedArtworkId: 21533,
        linkedSuspectId: 3,
        character: insertedCharacters[2]._id,
        targetAICAPIMetadataField: "id,title,artist_display,style_title",
        createdBy: seedUser._id
    },
    {
        id: 2,
        title: "Bird Code",
        forensicAction: "Examine Hidden Messages",
        stickyNote:`Hidden bird inscription, the first password for protected access logs.`,
        clueExpanded:`Upon examining the three birds depicted in the print, you discover a microscopic inscription concealed among the decorative details: "Two mallard ducks and a kingfisher, where two gather one must lead." 
        Further examination reveals a kyōka poem accompanying the mallards, describing a love letter being sent through a messenger and the sender growing impatient as the message is delayed. Beneath the inscription, you discover a second verse: "Two swim together, one watches alone. One follows the water, one takes to the air. 
        Among the three, seek the one who leads. What bird holds the answer?"`,
        footnote: "Pay attention to the birds and written details. Could a sequence or pattern of names hide a message?",
        locationName: "Gallery 107",
        targetAICGalleryId: 2147480090,
        linkedArtworkId: 187515,
        linkedSuspectId: 7,
        character: insertedCharacters[6]._id,
        targetAICAPIMetadataField: "id,title,artist_display,inscriptions",
        createdBy: seedUser._id
    },
    {
        id: 3,
        title: "Strong Perfume Scent",
        forensicAction: "Analyze Traces and Residue",
        stickyNote:`Hidden message: "When the lanterns fade, the second meeting begins." Floral perfume traces found.`,
        clueExpanded: `Upon examining the figures beneath their umbrellas, you notice a faint handwritten message concealed along the lower edge of the artwork's frame. 
        It reads: "When the lanterns fade, the second meeting begins." 
        The wording appears deliberately placed and does not form part of the original artwork. 
        Closer examination reveals a strong floral perfume trace near the lower frame. 
        Both findings are photographed and preserved for further examination.`,
        footnote: "Consider the rainy night setting of the painting. Investigate whether an unusual scent could connect someone to the scene.",
        locationName: "Gallery 107",
        targetAICGalleryId: 2147480090,
        linkedArtworkId: 28997,
        linkedSuspectId: 5,
        character: insertedCharacters[4]._id,
        targetAICAPIMetadataField: "id,title,artist_display,medium_display",
        createdBy: seedUser._id
    },
    {
        id: 4,
        title: "Acquisition Symbol",
        forensicAction: "Review Records and Statements",
        stickyNote:`UV examination of the decorative details on the Inscribed Mina'i Bowl revealed a hidden stamp. The same symbol appears on several acquisition records containing unusual handwritten annotations and irregularities.`,
        clueExpanded: `Upon examining the bowl under ultraviolet light, an unusual stamp becomes visible among its decorative details. The marking is not visible under normal lighting. Further comparison with museum documentation reveals an identical stamp on an acquisition record. The document also contains several handwritten annotations and irregularities in its recorded information. A photograph of the marking and a copy of the acquisition record are retained.`,
        footnote: "Examine the different decorative details. Look for a symbol that might match one on a museum acquisition document.",
        locationName: "Gallery 143",
        targetAICGalleryId: 26131,
        linkedArtworkId: 40707,
        linkedSuspectId: 2,
        character: insertedCharacters[1]._id,
        targetAICAPIMetadataField: "id,title,artist_display,description,department_title",
        createdBy: seedUser._id
    },
    {
        id: 5,
        title: "Conflicted Time",
        forensicAction: "Examine Hidden Messages",
        stickyNote:`Examination of Serving Bowl with Miniature Figures revealed a section of decoration inconsistent with the surrounding glaze. Beneath the altered restoration layer was an unregistered inventory code: UK-10-23.`,
        clueExpanded: "Upon examining the bowl's surface, you notice a small section of decoration that appears inconsistent with the surrounding glaze. Under ultraviolet light, the area reveals traces of a restoration material that differs from the original surface. Further examination exposes a marking beneath the altered layer. The marking consists of a short alphanumeric inventory code that does not appear in the artwork's current museum catalogue entry. It reads: UK-10-23. A photograph of the marking and a sample of the restoration material are collected and preserved.",
        footnote: "Look closely at the written decoration and patterns. A coded message may reveal the time of a private meeting.",
        locationName: "Gallery 143",
        targetAICGalleryId: 26131,
        linkedArtworkId: 34351,
        linkedSuspectId: 3,
        character: insertedCharacters[2]._id,
        targetAICAPIMetadataField: "id,title,artist_display,description",
        createdBy: seedUser._id
    },
    {
        id: 6,
        title: "Blue Paint Residue",
        forensicAction: "Analyze Traces and Residue",
        stickyNote:`On the Serving Dish (Tabaq), several fish-scale patterns contain tiny variations in their painted lines and shapes. When examined together, the markings spell UK-04 FR FJ-04 and appear to have been added after the original glazing.`,

        clueExpanded: `Upon examining the intricate turquoise and blue fish-scale patterns, 
        you notice that several scales appear slightly different from the surrounding decoration. 
        Under magnification, you discover tiny variations in their painted lines and shapes. 
        When the unusual markings are examined together, they form a sequence of characters: UK-04 FR FJ-04. 
        Further examination reveals that the markings were added over the original glaze. 
        The sequence is not recorded in the museum's catalogue documentation. 
        Photographs of the markings are taken and preserved.`,
        footnote: "Notice the blue and turquoise decoration. Investigate a paint trace and compare its colour with materials used in the exhibition area.",
        locationName: "Gallery 143",
        targetAICGalleryId: 26131,
        linkedArtworkId: 6762,
        linkedSuspectId: 5,
        character: insertedCharacters[4]._id,
        targetAICAPIMetadataField: "id,title,artist_display,medium_display",
        createdBy: seedUser._id
    },
    {
        id: 7,
        title: "Hidden Password",
        forensicAction: "Examine Hidden Messages",
        stickyNote: `A handwritten note behind the display label contains a universal security key code. Access log showing restricted system activity at 1:47 AM on October 24.`,

        clueExpanded: `You discover a small handwritten note concealed behind the artwork's display label. 
        The note contains a sequence of characters that serves as the second verification code required to open a protected access log file. 
        After entering the code alongside the previously recovered password, the file becomes accessible. 
        The log contains a record of restricted system access at 1:47 AM on October 23, 2026. 
        A copy of the access log and the handwritten note are preserved for further examination.`,
        footnote: "Examine the figures and symbolic details. Search the display area for a hidden code that may unlock a restricted access log.",
        locationName: "Gallery 206",
        targetAICGalleryId: 2147483633,
        linkedArtworkId: 44741,
        linkedSuspectId: 7,
        character: insertedCharacters[6]._id,
        targetAICAPIMetadataField: "id,title,artist_display,description",
        createdBy: seedUser._id
    },
    {
        id: 8,
        title: "Fingerprint Found On Key",
        forensicAction: "Search For Physical Evidence",
        stickyNote:`Examination of Gian Lodovico Madruzzo led to a key discovered near the crime scene. Its partial fingerprint may match the print recovered from the ferry ticket. The key is associated with a restricted museum area.`,

        clueExpanded:`Upon examining a key recovered near the crime scene, you discover a partial fingerprint along its metal surface. 
        Forensic comparison indicates that the fingerprint may match the partial impression recovered from the ferry ticket. 
        The key is identified as belonging to a restricted area of the museum. 
        Its identification number and fingerprint details are documented, and the relevant key sign-out records were retained for further examination.`,
        footnote: "Study the portrait and its details before examining the key evidence. A fingerprint comparison may connect the key to another clue.",
        locationName: "Gallery 206",
        targetAICGalleryId: 2147483633,
        linkedArtworkId: 4081,
        linkedSuspectId: 4,
        character: insertedCharacters[3]._id,
        targetAICAPIMetadataField: "id,title,artist_display,description",
        createdBy: seedUser._id
    },
    {
        id: 9,
        title: "Conflicting Witness Statement",
        forensicAction: "Review Records and Statements",
        stickyNote:`Hidden among the decorative details of The Feast in the House of Simon is an inscription referencing a gathering. A concealed note behind the frame confirms a private meeting scheduled for October 23, 2026, at 11:40 PM.`,

        clueExpanded: `Upon examining the crowded scene, you notice a small inscription concealed within the decorative details near the table. 
        The inscription reads: "The fourth bell marks the gathering; the empty place belongs to the keeper."
        Beneath the inscription, a sequence of numbers is discovered: 23-10-26 / 23:40. 
        Further examination reveals a handwritten note concealed behind the frame confirming a private gathering scheduled for 11:40 PM on October 23, 2026.
        Both discoveries are photographed and preserved for further examination.`,
        footnote: "Look at the many different people in the scene. Compare the witness's account with the timeline and other evidence as someone might not be truthful.",
        locationName: "Gallery 206",
        targetAICGalleryId: 2147483633,
        linkedArtworkId: 65509,
        linkedSuspectId: 2,
        character: insertedCharacters[1]._id,
        targetAICAPIMetadataField: "id,title,artist_display,description",
        createdBy: seedUser._id
    },
    {
        id: 10,
        title: "The Snowy Footprint",
        forensicAction: "Analyze Traces and Residue",
        stickyNote:`A distinctive footwear pattern contains traces of salt and gravel, potentially linking it to the museum's exterior entrances.`,
        clueExpanded: `A footprint near an entrance contains traces of salt and gravel, suggesting that someone may have entered from outside. 
        The evidence is consistent with outdoor footwear in winter, but it cannot establish who made the print. 
        The night-shift patrol log and entrance records may help narrow down when the person entered.`,
        footnote: "Look at the snowy setting. Investigate a footprint for traces that might reveal where someone entered the museum.",
        locationName: "Gallery 272",
        targetAICGalleryId: 2147478068,
        linkedArtworkId: 109780,
        linkedSuspectId: 3,
        character: insertedCharacters[2]._id,
        targetAICAPIMetadataField: "id,title,artist_display,medium_display,description",
        createdBy: seedUser._id
    },
    {
        id: 11,
        title: "Cleaning Chemical",
        forensicAction: "Analyze Traces and Residue",
        stickyNote:`Examination of the wooden frame surrounding At Mouquin's revealed an unusually pale, bleached section along its lower edge. Faint chemical residue within the wood grain suggests that a cleaning agent was recently applied.`,

        clueExpanded: `Upon examining the wooden frame surrounding the painting, you notice an irregular patch along its lower edge. 
        Unlike the surrounding wood, this section appears noticeably lighter, as though it has been bleached or treated with a cleaning material.
        Closer inspection reveals faint residue within the wood grain, suggesting that a cleaning agent was recently applied to the area. 
        The affected section is photographed and a sample of the residue is collected for further examination.`,
        footnote: "Notice the restaurant setting and the people gathered there. Check the trace evidence for a chemical that might match museum cleaning or conservation supplies.",
        locationName: "Gallery 272",
        targetAICGalleryId: 2147478068,
        linkedArtworkId: 15401,
        linkedSuspectId: 4,
        character: insertedCharacters[3]._id,
        targetAICAPIMetadataField: "id,title,artist_display,medium_display",
        createdBy: seedUser._id
    },
    {
        id: 12,
        title: "The Final Location Code",
        forensicAction: "Examine Hidden Messages",
        stickyNote:`A concealed note was discovered between the frame and backing of Renganeschi's Saturday Night. It describes an upcoming ferry shipment from England to France on October 24, marked FJ-07, suggesting another transfer is planned.`,
        clueExpanded: `Upon examining the painting, you notice a slight separation along the inner edge of the wooden frame. 
        Closer inspection reveals a small handwritten note concealed between the frame and the backing.
        The note contains details of an upcoming ferry crossing from England to France, scheduled for October 24, 2026. Beside the crossing information is the notation FJ-07, matching a reference found on the previously recovered ferry ticket.
        The note is photographed and preserved for further examination.`,
        locationName: "Gallery 272",
        targetAICGalleryId: 2147478068,
        linkedArtworkId: 118284,
        linkedSuspectId: 6,
        character: insertedCharacters[5]._id,
        targetAICAPIMetadataField: "id,title,artist_display,description",
        createdBy: seedUser._id
    }
];

const insertedClues = await Clue.insertMany(sampleClues);
console.log("Inserted " + insertedClues.length + " clues");

// ====================
// Notebook data (paginated entries)
// ====================
const sampleNotebookEntries = [
    {
        location: "Gallery 102",
        title: "Body Found",
        content: "Bloody footprints found moving away from Gallery 101, leading to the ticket booth at the entrance of the museum. The body was found at 3:21am by James Donavan, Night-Shift Security Supervisor.",
        createdBy: seedUser._id
    },
    {
        location: "Gallery 102",
        title: "Victim Details",
        content: "Bastien Moreau was stabbed to death with a restoration spatula. Victim's watch was damaged in attempts to run away from his attacker. Time of death revealed to be 1:47am.",
        createdBy: seedUser._id
    },
    {
        location: "Gallery 102",
        title: "Bloody Prints on the Security Keypad",
        content: "Bastien Moreau entered the security passcode on the keypad in the ticket booth and activated the emergency lockdown, sealing all exits and trapping the murderer inside the museum. Security footage from the cameras monitoring the exits showed no one leaving the premises around 1:47am. However, all cameras inside the museum had been disconnected, leaving investigators without footage of the galleries, hallways, or the crime scene itself.",
        createdBy: seedUser._id
    },
    {
        location: "Gallery 102",
        title: "Initial Suspects",
        content: "Six people were still inside the museum when police arrived. Each had access to the museum and may have had a reason to clash with Bastien Moreau.",
        createdBy: seedUser._id
    },
    {
        location: "Gallery 102",
        title: "Julian Croft Background",
        content: "Recent internal flags were raised regarding unverified acquisition paperwork. Julian Croft has repeatedly clashed with Bastien Moreau over administrative authority boundaries.",
        createdBy: seedUser._id
    },
    {
        location: "Gallery 102",
        title: "Marcus Brennan Profile",
        content: "Marcus Brennan manages digital archives and collection databases. He has extensive knowledge of security systems and was involved in disagreements with Bastien Moreau over missing documentation.",
        createdBy: seedUser._id
    },
    {
        location: "Gallery 107",
        title: "Ferry Ticket Analysis",
        content: "The recovered ferry ticket documents travel from England to France on October 23. The notation FJ-01 appears written on the reverse side. A partial fingerprint and blue-coloured residue were preserved for later comparison.",
        createdBy: seedUser._id
    },
    {
        location: "Gallery 107",
        title: "Bird code discovered",
        content: "Hidden writing among the three birds reveal a message. The notation may function as a password connected to the protected access code.",
        createdBy: seedUser._id
    },
    {
        location: "Gallery 107",
        title: "Perfume residue Observation",
        content: "A floral scent was detected near the lower edge of the frame. Trace samples were collected for possible comparison with suspects and museum materials.",
        createdBy: seedUser._id
    },
    {
        location: "Gallery 143",
        title: "Acquisition Symbol",
        content: "UV light revealed a Hidden UV stamp on a bowl's surface consisting of handwritten annotations matching a symbol on a couple acquisition records.",
        createdBy: seedUser._id
    },
    {
        location: "Gallery 143",
        title: "Conflicted Time",
        content: "Markings on a bowl consists restoration layer concealing an unregistered inventory code: UK-10-23.",
        createdBy: seedUser._id
    },
    {
        location: "Gallery 143",
        title: "Blue Paint Residue",
        content: "Tiny markings hidden in fish-scale patterns spell FJ-04. Added after original glazing.",
        createdBy: seedUser._id
    },
    {
        location: "Gallery 206",
        title: "Hidden Password",
        content: "Small concealed note behind artwork display label containing the second code unlocks access logs. Restricted system accessed at 1:47 AM, October 24.",
        createdBy: seedUser._id
    },
    {
        location: "Gallery 206",
        title: "Fingerprint Found on Key",
        content: "Key from restricted area has a partial print that may match the ferry ticket.",
        createdBy: seedUser._id
    },
    {
        location: "Gallery 206",
        title: "Conflicting Witness Statement",
        content: "Hidden invitation within a tables decorative details confirms a private gathering on October 23 at 11:40 PM. Discoveries are photographed for further examination.",
        createdBy: seedUser._id
    },
    {
        location: "Gallery 272",
        title: "The Snowy Footprint",
        content: "Distinctive tread pattern with salt and gravel traces on the snowy landscape. Compare with museum entrances.",
        createdBy: seedUser._id
    },
    {
        location: "Gallery 272",
        title: "Cleaning Chemical",
        content: "Bleached painting frame and cleaning-agent residue suggest recent chemical treatment.",
        createdBy: seedUser._id
    },
    {
        location: "Gallery 272",
        title: "The Next Shipment",
        content: "Hidden note reveals another ferry shipment from England to France on October 24. Marked FJ-07.",
        createdBy: seedUser._id
    },
    {
        location: "Gallery 102",
        title: "Victim Bastien Moreau",
        content: "Bastien Moreau served as a senior museum administrator and maintained oversight of acquisitions, documentation, and exhibition operations. Several documented disputes indicate that Bastien disagreed with staff regarding missing records, acquisition paperwork, and access to restricted museum information.",
        createdBy: seedUser._id
    },
    {
        location: "Gallery 102",
        title: "Dr. Elena Rostova Background",
        content: "Dr. Elena Rostova possessed knowledge of conservation methods and restoration materials. Suspected with altering surfaces, restoration compoints and preservation wor.",
        createdBy: seedUser._id
    },
    {
        location: "Gallery 102",
        title: "Julian Croft work relations and activities",
        content: "Julian Croft is related to founder of the museum but recent external audits, unverified paper work and tense relations with Bastien raised concerns.",
        createdBy: seedUser._id
    },
    {
        location: "Gallery 102",
        title: "Arthur Boucher frustrations and paperwork",
        content: "Arthur Boucher voiced complaints and frustrration about the curatorial team and work load may be a acause for concern. On top of risk to operational failure do to other suspects work.",
        createdBy: seedUser._id
    },
    {
        location: "Gallery 102",
        title: "Marcus Brennan work practices",
        content: "Reulctant to raise concerns, personal backups of sensitive records, little interest with interactions, and several disagreements with victim Bastien over documentation and files.",
        createdBy: seedUser._id
    },
    {
        location: "Gallery 102",
        title: "Chloe Sterling Interview Summary",
        content: "Chloe Sterling's work frequently involved gallery layouts and exhibition planning. Investigators should compare her movements to the documented timeline.",
        createdBy: seedUser._id
    },
    {
        location: "Gallery 102",
        title: "James Donavan Security Review",
        content: "James Donavan was responsible for overnight security and discovered the victim. Security logs and patrol records require additional review.",
        createdBy: seedUser._id
    }
];

const insertedNotebookEntries = await Notebook.insertMany(sampleNotebookEntries);
console.log("Inserted " + insertedNotebookEntries.length + " notebook entries");

// Close the connection, or the script never ends.
await mongoose.disconnect();