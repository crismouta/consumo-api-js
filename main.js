import { getPost } from "./src/services/postService.js"
import { renderPost } from "./src/ui/postView.js";

const init = async () => {
    try {
        const post = await getPost();
        //console.log(post)
        renderPost(post);
    } catch (error) {
        console.log(error);
    }

}

init();