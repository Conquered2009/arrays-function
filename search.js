const webStudents = ["Conquered", "Ifeanyi", "Amadi", "Emma", "Joshua", "Precious"];
const designStudents = ["NK", "Bob", "Joy", "Khloe", "Kunle", "Daniel", "Praise"];
const allStudents = webStudents.concat(designStudents);
console.log(allStudents);


// grab the html elements
const searchInputElem = documents.getElementsById("searchInput");
const searchBtnElem = documents.getElementsById("btn");
const listContainerElem = documents.getElementsById("list-container");
function displayResults(injectedArray) {
    // clear previous result
    listContainerElem.innerHTML = "";
    if (
        injectedArray.forEach ((name)) => {

        }
    )
}

// create function to handle search input
    function handleSearch(event) {
        //grab user's search input 
        const SearchQuery = event.target.value.trim().toLowerCase();

        if(SearchQuery.length > 0) {
            // filter the allstudents array, based on their user's input query
            const filterBysearch = allStudents.filter((students))

        }

    }