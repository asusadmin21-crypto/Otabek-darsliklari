const BASE_URL = 'https://fakerestapi.azurewebsites.net/api/v1'

const getData = () => {
    fetch(`${BASE_URL}/Books`)
        .then(response => response.json())
        .then(data => {
            console.log(data)
        }).catch(error => console.log(error));
}

const getLimit5 = () => {
    fetch(`${BASE_URL}/Books?_limit=5`)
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

    fetch(`${BASE_URL}/Books`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(user),
    }).then(response => response.json()).then((data) => {
        console.log(data)
    })
}