

const school = {
    name: "Jamdia High school",
    class: ["11", "12"],
    exam: "HSc",

    unique :{
        color : "blue" ,

        result : {
            'in 2020' : "95% passed",
            gpa: 5,
            merit : "top"
        }
    }
}


// nested value and kyes check

console.log(school); /**{
    name: 'Jamdia High school',
    class: [ '11', '12' ],
    exam: 'HSc',
    unique: {
      color: 'blue',
      result: { 'in 2020': '95% passed', gpa: 5, merit: 'top' }
    }
  } */

console.log("school value", school.unique); /**school value {
    color: 'blue',
    result: { 'in 2020': '95% passed', gpa: 5, merit: 'top' }
  } */





    /** 
    akhn nested er sobseh value ta dkhte gele jevabe dkhte hobe /
     sob sesh valu change korte gele jevabe change korte hobe
*/

console.log(school.unique.result.gpa);

school.unique.result.merit = "fail fail" ;

console.log( school);

school.class[1] = "45"

console.log( school.class);
/**
 * all avobe output
 * 
 * 
 * 
5


{
  name: 'Jamdia High school',
  class: [ '11', '12' ],
  exam: 'HSc',
  unique: {
    color: 'blue',
    result: { 'in 2020': '95% passed', gpa: 5, merit: 'fail fail' }
  }
}

[ '11', '45' ]
 */


// how to delete 

delete school.name;
console.log(school);
