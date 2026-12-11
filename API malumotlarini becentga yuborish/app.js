const BASE_URL = 'https://jsonplaceholder.typicode.com'

const getData = () => {
    fetch('https://jsonplaceholder.typicode.com/posts')
        .then(response => response.json())
        .then(data => {
            console.log(data)
        }).catch(error => console.log(error));
}

const getLimit5 = () => {
    fetch(`${BASE_URL}/posts?_limit=5`)
        .then(response => response.json())
        .then(data => {
            console.log(data)
        })
}

const save = () => {
    const title = document.getElementById('title').value;
    const body = document.getElementById('body').value;
    const userNumber = document.getElementById('userId').value;

    let user = {
        title,
        body,
        userId: userNumber,
    }

    fetch(`${BASE_URL}/posts`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(user),
    }).then(response => response.json()).then((data) => {
        console.log(data)
    })
}