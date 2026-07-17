function Default(){

    let students=[
        {id:1,name:'std1',age:21 },
        {id:2,name:'std2',age:22 },
        {id:3,name:'std3',age:21 },
        {id:4,name:'std4',age:22 },
        {id:5,name:'std5',age:21 },
    ]

    return(
<>
<h1> List and Keys</h1>

{
    students.map((student)=>{
        return<ul key={student.id}>
            <li>{student.id}-{student.name}</li>
            <li>{student.age}</li>
        </ul>
    })
}
</>
    );
}

export default Default;