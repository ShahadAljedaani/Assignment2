function searchUniversity() {
    let name = document.getElementById("searchInput").value.trim();

    if (name === "") {
        alert("Please type a university name");
        return;
    }

    let url = `http://universities.hipolabs.com/search?name=${name}`;

    let resultsDiv = document.getElementById("results");
    resultsDiv.innerHTML = "Loading results...";

    fetch(url)
        .then(response => response.json())
        .then(data => {
            displayResults(data);
        })
        .catch(error => {
            console.log("Error:", error);
            resultsDiv.innerHTML = "Something went wrong.";
        });
}

function displayResults(data) {
    let resultsDiv = document.getElementById("results");
    resultsDiv.innerHTML = "";

    if (data.length === 0) {
        resultsDiv.innerHTML = "No universities found.";
        return;
    }

    data.forEach(university => {
        let card = `
            <div class="card">
                <h3>${university.name}</h3>
                <p><strong>Country:</strong> ${university.country}</p>
                <p><strong>Website:</strong> 
                    <a href="${university.web_pages[0]}" target="_blank">
                        ${university.web_pages[0]}
                    </a>
                </p>
            </div>
        `;
        resultsDiv.innerHTML += card;
    });
}
