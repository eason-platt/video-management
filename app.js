import { supabase } from "./client.js";
import { Video } from "./config.js";

const { data, error } = await supabase.from("Video Data").select("*");

if (error) {
    console.error(error);
} else {
    const videos = data.map(row => new Video(row));

    console.log(videos[0].title);
}