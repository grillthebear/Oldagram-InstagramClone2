const posts = [
    {
        name: "Vincent van Gogh",
        username: "vincey1853",
        location: "Zundert, Netherlands",
        avatar: "./images/avatar-vangogh.jpg",
        post: "./images/post-vangogh.jpg",
        comment: "just took a few mushrooms lol",
        likes: 21
    },
    {
        name: "Gustave Courbet",
        username: "gus1819",
        location: "Ornans, France",
        avatar: "./images/avatar-courbet.jpg",
        post: "./images/post-courbet.jpg",
        comment: "i'm feelin a bit stressed tbh",
        likes: 4
    },
        {
        name: "Joseph Ducreux",
        username: "jd1735",
        location: "Paris, France",
        avatar: "./images/avatar-ducreux.jpg",
        post: "./images/post-ducreux.jpg",
        comment: "gm friends! which coin are YOU stacking up today?? post below and WAGMI!",
        likes: 152
    }
]

const main = document.querySelector("main");

for (let i = 0; i < posts.length; i++) {
    const post = posts[i];

    main.innerHTML += `
        <section class="container">
            <article>
                <header class="container-header">
                    <img class="profile-img" src="${post.avatar}">
                    <div class="user-data">
                        <h1>${post.name}</h1>
                        <h2>${post.location}</h2>
                    </div>
                </header>
                <img class="post-img" src="${post.post}">
                <div class="post-section">
                    <div class="icons">
                        <img class="icon" src="./images/icon-heart.png">
                        <img class="icon" src="./images/icon-comment.png">
                        <img class="icon" src="./images/icon-dm.png">
                    </div>
                    <p class="likes">${post.likes.toLocaleString()} likes</p>
                </div>
                <div class="comment-section">
                    <p class="username">${post.username}</p>
                    <p class="comment">${post.comment}</p>
                </div>
            </article>
        </section>
    `;
}
