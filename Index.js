let books = [
    {id: 1, bookName: "Basic JavaScript", author: "Svetlin Nakov", category: "Computer Programming", quantity: 2, status: "Available"},
    {id: 2, bookName: "Software Engineering", author: "Rajib Mall", category: "Computers & Technology", quantity: 4, status: "Available"},
    {id: 3, bookName: "DBS Concepts", author: "Abraham ", category: "Database Management Systems", quantity: 1, status: "Available"},
    {id: 4, bookName: "JavaSpaces Principles", author: "Eric Freeman", category: "Software Design ", quantity: 5, status: "Available"}
];

console.log(books);

document.querySelector('.display').onclick = function (){
    document.querySelector('table').classList.add('show');
    for (const datas of books) {
    document.querySelector('tbody').innerHTML +=  `
        <tr>
            <td>${datas.id}</td>
            <td>${datas.bookName}</td>
            <td>${datas.author}</td>
            <td>${datas.category}</td>
            <td>${datas.quantity}</td>
            <td>${datas.status}</td>
        </tr>`;
}
}

document.querySelector('.add').onclick = function (){
    var datas = {
        id : Number(prompt("Enter Book ID : ")),
        bookName : prompt("Enter Book Name : "),
        author :  prompt("Enter Book Author Name : "),
        category :  prompt("Enter Book Category : "),
        quantity : Number(prompt("Enter Book Quantity :")),
        status : prompt("Enter Book Status : ")
    };

        books.push(datas);
        console.log(books);
    alert("Book Added Successfully...!");
}

document.querySelector('.issue').onclick = function ()
{
    var id =  Number(prompt("Enter Book ID : "));

    for (const book of books) 
    {
    if (book.id == id) 
        {
        if (book.quantity > 0) 
            {
            book.quantity--;
            if (book.quantity == 0) {
                book.status = "Unavailable";
            }
            alert("Book is Issued...!");
            }else{
                alert("Book is Not Available...!");
            }
                return;
        }
    }
    alert("Book ID Not Found...!");
}

document.querySelector('.return').onclick = function (){
    var id =  Number(prompt("Enter Book ID : "));

    for (let book of books) {
        if (book.id == id) {
            book.quantity++;
            book.status = "Available";
            alert("Book Returned Successfully...!");
            return;
        }
    }
    alert("Book ID Not Found...!");
}

document.querySelector('.delete').onclick = function (){
    var id =  Number(prompt("Enter Book ID : "));

    books = books.filter((data)=>{
        return data.id != id;
    });
    alert("Deleted Successfully...!");
}

document.querySelector('.status').onclick = function (){
    var id =  Number(prompt("Enter Book ID : "));

    for (let book of books) 
    {
        if (book.id == id) {
            if (book.quantity > 0) {
                alert("Book is Available...!");
            }else{
                alert("Book is not Available...!");
            }
            return;
        }
    }
    alert("Book id not Found...!"); 
}