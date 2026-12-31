const courses = [
    {name: "Math", instructor: "Abebe"},
    {name: "Science", instructor: "Kebede"},
    {name: "Civic", instructor: "Amdebirhan"}
];

const list = document.querySelector('.course');

courses.forEach(course => {

    const li = document.createElement('li');

    li.innerHTML = `
        <b>Course Name: ${course.name}</b> <br>
        <b>Course Instructor: ${course.instructor}</b>
    `;

    list.append(li);

});