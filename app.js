import { supabase } from "./client.js";
import { Video } from "./config.js";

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

searchbar.addEventListener("submit", event => {
    event.preventDefault();
    searchVideos();
})

function displayResults(videos) {
    let results = document.getElementById("results");

    let appendToGrid = htmlContent => {
        results.insertAdjacentHTML("beforeend", htmlContent);
    }

    for (let video of videos) {
        appendToGrid(`
            <div class="resultContainer">
                <h1>${video.title}</h1>
                <div class="metadata">
                     <h2>${video.courseCode}</h2>
                     <h2>${video.status}</h2>
                     <h2>${video.kalturaID}</h2>
                     <h2>${video.department}</h2>
                </div>
            </div>`);
    }
}

async function searchVideos() {
    let searchText = document.getElementById("searchbar").value.trim();
    let selectedFilter = document.getElementById("filters").value;
    let selectedStatus = document.getElementById("status").value;
    let filter = filterOptions[selectedFilter].column;
    let columns = Object.values(filterOptions).map(option => option.column).join(", ");

    let query = supabase.from("Video Data").select(columns);

    if (selectedStatus !== "") {
        query.ilike(filter, `%${searchText}%`);
    }

    if (selectedStatus !== "All") {
        query.eq("status", selectedStatus);
    }

    const { data, error } = await query;

    let videos;

    if (error) {
        console.error("Search Failure:", error);
    } else {
            videos = data.map(row => new Video(row));
    }
    console.log(videos);

    displayResults(videos);
}