import {supabase} from "./client.js";
import {Video} from "./config.js";

const filterOptions = {
    title: {
        label: "Title",
        column: "title",
        type: "text"
    },
    status: {
        label: "Status",
        column: "status",
        type: "text"
    },
    notes: {
        label: "Notes",
        column: "notes",
        type: "text"
    },
    kalturaID: {
        label: "Kaltura ID",
        column: "kalturaID",
        type: "text"
    },
    courseCode: {
        label: "Course Code",
        column: "courseCode",
        type: "text"
    },
    department: {
        label: "Department",
        column: "department",
        type: "text"
    },
    designer: {
        label: "Designer",
        column: "designer",
        type: "text"
    },
    originalLink: {
        label: "Original Link",
        column: "originalLink",
        type: "text"
    },
    canvasLink: {
        label: "Canvas Link",
        column: "canvasLink",
        type: "text"
    },
    kalturaLink: {
        label: "Kaltura Link",
        column: "kalturaLink",
        type: "text"
    },
    transcriptEditLink: {
        label: "Transcript Edit Link",
        column: "transcriptEditLink",
        type: "text"
    },
    transcriptPublishLink: {
        label: "Transcript Publish Link",
        column: "transcriptPublishLink",
        type: "text"
    }
};

let searchbar = document.getElementById("searchbar-form");
const modal = document.getElementById("videoModal");
const videoDetails = document.getElementById("videoDetails");
let selectedVideo = null;

searchbar.addEventListener("submit", async (e) => {
    e.preventDefault();
    await searchVideos();
});

document.getElementById("editModal").addEventListener("click", () => {
    if (selectedVideo) {
        switchMode("edit", selectedVideo, videoDetails);
    }
});

document.getElementById("saveModal").addEventListener("click", async () => {
    const video = selectedVideo;
    if(!video) return;

    const changes = checkEdits(video, videoDetails)
    if (Object.keys(changes).length === 0) return;

    try {
        await saveVideo(video.id, changes);
    } catch (error) {
        console.error(error);
    }
});

document.getElementById("closeModal").addEventListener("click", () => {
    modal.classList.add("hidden");
});

document.getElementById("create-video").addEventListener("click", async () => {
    selectedVideo = videoMaker(videoDetails);
    await createVideo(selectedVideo, videoDetails);
});

function displayResults(videos) {
    let results = document.getElementById("results");

    results.replaceChildren();

    let appendToGrid = htmlContent => {
        results.insertAdjacentHTML("beforeend", htmlContent);
    }

    for (let video of videos) {
        appendToGrid(`
            <button class="resultContainer">
                <h1>${video.title}</h1>
                <div class="metadata">
                     <p>${video.courseCode}</p>
                     <p>${video.status}</p>
                     <p>${video.kalturaID}</p>
                     <p>${video.department}</p>
                </div>
            </button>`);

        const button = results.lastElementChild;

        button.addEventListener("click", () => {
            selectedVideo = video;
            switchMode("view", video, videoDetails);
            modal.classList.remove("hidden");
        });
    }
}

async function searchVideos() {
    let searchText = document.getElementById("searchbar").value.trim();
    let selectedFilter = document.getElementById("filters").value;
    let selectedStatus = document.getElementById("status").value;
    let filter = filterOptions[selectedFilter].column;
    let columns = Object.values(filterOptions).map(option => option.column).join(", ");

    let query = supabase.from("Video Data").select("*");

    if (searchText !== "") {
        query.ilike(filter, `%${searchText}%`);
    }

    if (selectedStatus !== "All") {
        query.eq("status", selectedStatus);
    }

    const {data, error} = await query;

    let videos;

    if (error) {
        console.error("Search Failure:", error);
    } else {
        videos = data.map(row => new Video(row));
    }
    console.log(videos);

    displayResults(videos);
}

function switchMode(mode, video, videoDetails) {
    videoDetails.replaceChildren();

    for (let [attribute, value] of Object.entries(video)) {
        const row = document.createElement("div");
        const label = document.createElement("label");
        const fieldId = `video-${attribute}`;

        label.htmlFor = fieldId;
        label.textContent = `${attribute
            .replace(/([a-z])([A-Z])/g, "$1 $2")
            .replace(/^./, letter => letter.toUpperCase())}: `;

        if (mode === "edit" && attribute !== "id") {
            const input = document.createElement("input");
            input.id = fieldId;
            input.name = attribute;
            input.type = "text";
            input.value = value ?? "";

            row.append(label, input);
        } else {
            const displayedValue = document.createElement("span");
            displayedValue.id = fieldId;
            displayedValue.textContent = value ?? "";

            row.append(label, displayedValue);
        }
        videoDetails.append(row);
    }
}

async function saveVideo(videoID, changes) {
    const { data, error } = await supabase
        .from("Video Data")
        .update(changes)
        .eq("id", videoID)
        .select()
        .single();

    if (error) throw error;
    return data;
}

function checkEdits(video, videoDetails) {
    const changes = {};

    for (let input of videoDetails.querySelectorAll("input[name]")) {
       const field = input.name;

       const originalValue = video[field] ?? "";
       if (input.value !== originalValue) {
           changes[field] = input.value;
       }
    }

    return changes;
}

function videoMaker(videoDetails) {
    return new Video();
}

async function createVideo(video) {
    const { data, error } = await supabase;
}