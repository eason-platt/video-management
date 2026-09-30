import { supabase } from "./client.js";
import { Video } from "./config.js";

const filterOptions = {
    title: {},
    status: {},
    notes: {},
    kalturaID: {},
    courseCode: {},
    department: {},
    designer: {},
    originalLink: {},
    canvasLink: {},
    kalturaLink: {},
    transcriptEditLink: {},
    transcriptPublishLink: {}
};

let searchbar = document.getElementById("searchbar-form");

searchbar.addEventListener("submit", event => {
    event.preventDefault();
    searchVideos();
})

const { data, error } = await supabase.from("Video Data").select("*").ilike();

if (error) {
    console.error(error);
} else {
    const videos = data.map(row => new Video(row));

    console.log(videos[0].title);
}

async function searchVideos() {
    let searchText = document.getElementById("searchbar").value.trim();

    let filter = document.getElementById("filters").value;


}