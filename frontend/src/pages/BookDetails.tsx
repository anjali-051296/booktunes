import { useParams } from "react-router-dom"

function BookDetails(){

    const {bookId} = useParams()

    return(
        <div>
            <h1>Book Details Page</h1>
            <p>Book ID is {bookId}</p>
        </div>
    )
}

export default BookDetails