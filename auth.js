import { supabase } from "./client.js";

const googleLoginButton = document.getElementById("google-login");

if (googleLoginButton) {
    googleLoginButton.addEventListener("click", async () => {
        const { data, error } = await supabase.auth.signInWithOAuth({
            provider: 'google',
            options: {
                redirectTo: `${window.location.origin}/VideoManagement/index.html`,
                queryParams: {
                    hd: 'byui.edu'
                }
            }
        })

        if (error) {
            console.error("Google login failed:", error);
            alert(error.message);
            return;
        }

        console.log(data);
    })
}

const {
    data: { user }
} = await supabase.auth.getUser();

if (!user) {
    window.location.href = "./auth.html";
}