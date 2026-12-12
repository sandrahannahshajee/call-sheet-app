
let scenes = JSON.parse(localStorage.getItem("scenes")) || [];
let cast = JSON.parse(localStorage.getItem("cast")) || [];

const $ = id => document.getElementById(id);

function saveData() {
    localStorage.setItem("scenes", JSON.stringify(scenes));
    localStorage.setItem("cast", JSON.stringify(cast));
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// ADD SCENE
$("addSceneBtn").addEventListener("click", () => {
    const number = $("sceneNumber").value.trim();
    const description = $("sceneDescription").value.trim();
    const time = $("sceneTime").value;

    if (!number || !description || !time) {
        alert("Please fill all scene details.");
        return;
    }

    scenes.push({ number, description, time });

    saveData();
    displayScenes();

    $("sceneNumber").value = "";
    $("sceneDescription").value = "";
    $("sceneTime").value = "";
});

// DISPLAY SCENES
function displayScenes() {
    const list = $("sceneList");
    list.innerHTML = "";

    scenes.sort((a, b) => a.time.localeCompare(b.time));

    scenes.forEach((scene, index) => {
        list.innerHTML += `
            <div class="entry">
                <strong>Scene ${escapeHTML(scene.number)}</strong>
                - ${escapeHTML(scene.description)}
                | ${escapeHTML(scene.time)}

                <button onclick="editScene(${index})">Edit</button>
                <button onclick="deleteScene(${index})">Delete</button>
            </div>
        `;
    });
}

// EDIT SCENE
function editScene(index) {
    const scene = scenes[index];
    const entry = $("sceneList").querySelectorAll(".entry")[index];

    entry.innerHTML = `
        <div class="edit-fields">

            <label>Scene Number</label>
            <input type="text" id="editSceneNumber"
                value="${escapeHTML(scene.number)}">

            <label>Scene Description</label>
            <input type="text" id="editSceneDescription"
                value="${escapeHTML(scene.description)}">

            <label>Scene Time</label>
            <input type="time" id="editSceneTime"
                value="${escapeHTML(scene.time)}">

            <div>
                <button class="save-edit-btn"
                    onclick="saveScene(${index})">Save</button>

                <button class="cancel-edit-btn"
                    onclick="displayScenes()">Cancel</button>
            </div>

        </div>
    `;

    $("editSceneNumber").focus();
}

// SAVE SCENE EDIT
function saveScene(index) {
    const number = $("editSceneNumber").value.trim();
    const description = $("editSceneDescription").value.trim();
    const time = $("editSceneTime").value;

    if (!number || !description || !time) {
        alert("Please fill all scene details.");
        return;
    }

    scenes[index] = { number, description, time };

    saveData();
    displayScenes();
}

// DELETE SCENE
function deleteScene(index) {
    if (!confirm("Delete this scene?")) return;

    scenes.splice(index, 1);

    saveData();
    displayScenes();
}

// ADD CAST
$("addCastBtn").addEventListener("click", () => {
    const name = $("actorName").value.trim();
    const character = $("characterName").value.trim();
    const time = $("castTime").value;

    if (!name || !character || !time) {
        alert("Please fill all cast details.");
        return;
    }

    cast.push({ name, character, time });

    saveData();
    displayCast();

    $("actorName").value = "";
    $("characterName").value = "";
    $("castTime").value = "";
});

// DISPLAY CAST
function displayCast() {
    const list = $("castList");
    list.innerHTML = "";

    cast.sort((a, b) => a.time.localeCompare(b.time));

    cast.forEach((actor, index) => {
        list.innerHTML += `
            <div class="entry">
                <strong>${escapeHTML(actor.name)}</strong>
                as ${escapeHTML(actor.character)}
                | ${escapeHTML(actor.time)}

                <button onclick="editCast(${index})">Edit</button>
                <button onclick="deleteCast(${index})">Delete</button>
            </div>
        `;
    });
}

// EDIT CAST
function editCast(index) {
    const actor = cast[index];
    const entry = $("castList").querySelectorAll(".entry")[index];

    entry.innerHTML = `
        <div class="edit-fields">

            <label>Talent Name</label>
            <input type="text" id="editActorName"
                value="${escapeHTML(actor.name)}">

            <label>Role / Character</label>
            <input type="text" id="editCharacterName"
                value="${escapeHTML(actor.character)}">

            <label>Talent Call Time</label>
            <input type="time" id="editCastTime"
                value="${escapeHTML(actor.time)}">

            <div>
                <button class="save-edit-btn"
                    onclick="saveCast(${index})">Save</button>

                <button class="cancel-edit-btn"
                    onclick="displayCast()">Cancel</button>
            </div>

        </div>
    `;

    $("editActorName").focus();
}

// SAVE CAST EDIT
function saveCast(index) {
    const name = $("editActorName").value.trim();
    const character = $("editCharacterName").value.trim();
    const time = $("editCastTime").value;

    if (!name || !character || !time) {
        alert("Please fill all cast details.");
        return;
    }

    cast[index] = { name, character, time };

    saveData();
    displayCast();
}

// DELETE CAST
function deleteCast(index) {
    if (!confirm("Delete this cast member?")) return;

    cast.splice(index, 1);

    saveData();
    displayCast();
}

// GENERATE CALL SHEET
$("generateBtn").addEventListener("click", () => {

    const date = $("shootDate").value;
    const location = $("location").value.trim();
    const generalTime = $("generalTime").value;

    if (!date || !location || !generalTime) {
        alert("Please enter all shoot details.");
        return;
    }

    if (!scenes.length && !cast.length) {
        alert("Please add at least one scene or cast member.");
        return;
    }

    // Combine scenes and talent into one timeline
    const timeline = [
        ...scenes.map(item => ({
            time: item.time,
            type: "SCENE",
            details: `Scene ${escapeHTML(item.number)}: ${escapeHTML(item.description)}`
        })),

        ...cast.map(item => ({
            time: item.time,
            type: "TALENT",
            details: `${escapeHTML(item.name)} - ${escapeHTML(item.character)}`
        }))
    ].sort((a, b) => a.time.localeCompare(b.time));

    // Save shoot details
    localStorage.setItem("shootDetails", JSON.stringify({
        date,
        location,
        generalTime
    }));

    // Generate professional call sheet
    $("callSheetOutput").innerHTML = `

        <div class="call-sheet-document">

            <h2>FILM PRODUCTION CALL SHEET</h2>

            <p>
                <strong>Production Date:</strong>
                ${escapeHTML(date)}
            </p>

            <p>
                <strong>Shooting Location:</strong>
                ${escapeHTML(location)}
            </p>

            <p>
                <strong>Crew Call:</strong>
                ${escapeHTML(generalTime)}
            </p>

            <hr>

            <h3>PRODUCTION SCHEDULE</h3>

            <div class="schedule-heading">
                <span>TIME</span>
                <span>TYPE</span>
                <span>DETAILS</span>
            </div>

            ${timeline.map(item => `
                <div class="schedule-row">

                    <strong>${escapeHTML(item.time)}</strong>

                    <span>${item.type}</span>

                    <span>${item.details}</span>

                </div>
            `).join("")}

        </div>

        <button onclick="window.print()">
            Print Call Sheet
        </button>
    `;

    $("callSheetOutput").scrollIntoView({
        behavior: "smooth"
    });
});

// RESTORE SAVED SHOOT DETAILS
const savedDetails = JSON.parse(
    localStorage.getItem("shootDetails") || "null"
);

if (savedDetails) {
    $("shootDate").value = savedDetails.date || "";
    $("location").value = savedDetails.location || "";
    $("generalTime").value = savedDetails.generalTime || "";
}

// LOAD SAVED SCENES AND CAST
displayScenes();
displayCast();
