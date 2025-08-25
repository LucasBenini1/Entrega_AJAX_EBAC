//https://api.github.com/users/ogiansouza <- ja retorna tudo

document.addEventListener("DOMContentLoaded", () => {
    async function buscaDados(){
        try{
            const response = await fetch("https://api.github.com/users/LucasBenini1")
            const data = await response.json()

            document.querySelector("#repositorios").textContent = data.public_repos
            document.querySelector("#seguindo").textContent = data.following
            document.querySelector("#seguidores").textContent = data.followers
            document.querySelector(".profile-username").textContent = data.login
            document.querySelector(".profile-avatar").src = data.avatar_url
        }catch(e){
            console.error(e)
        }
    }
    buscaDados()
})