function create(name)
{
    const div =document.createElement('div')
    div.innerText=name
    const ul=document.querySelector('.parent')
    ul.appendChild(div)

}
create("Wednesday")
create("Thursday")
const sec = document.querySelectorAll(".day")
sec[0].innerText="Sunday"
