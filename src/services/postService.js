export const getPost = async () => {
    const url = "https://jsonplaceholder.typicode.com/posts/1"

    console.log("codigo sincrono 1 ")
    //console.log(fetch(url))
    /* fetch(url)
    .then(patata => patata.json())
    .then(data => console.log(data))
    .catch(error => console.log(error))
    .finally(() => console.log("finally")) */

    console.log("codigo sincrono 2 ")

    //async await
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error("No data")
        }
        const data = await response.json();
        return data;

    } catch (error) {
        if (error instanceof TypeError) {
            throw new Error('NETWORK_ERROR');
        }
        throw error;
    }

}