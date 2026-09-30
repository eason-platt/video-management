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
        type: "exact"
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

async function searchVideos() {
    let searchText = document.getElementById("searchbar").value.trim();
    console.log(searchText);

    let selectedFilter = document.getElementById("filters").value;

    let filter = filterOptions[selectedFilter].column;
    console.log(filter);

    let columns = Object.values(filterOptions).map(option => option.column).join(", ");
    console.log(columns);

    let query = supabase.from("Video Data").select(columns).ilike(filter, `%${searchText}%`);

    const { data, error } = await query;

    if (error) {
        console.error("Search Failure:", error);
        return;
    } else {
        console.log(data);
        const videos = data.map(row => new Video(row));
        console.log(videos);
    }
}