var Props = (props) => {
    return(
        <div>
            <img src="VCET Logo.jfif" alt="VCET logo"/>
            <h3>Faculties Attend MERN FDP</h3>
            <h4>Departments:</h4>
            {
                <ol>
                    <li>{props.dept1}</li>
                    <li>{props.dept2}</li>
                    <li>{props.dept3}</li>
                    <li>{props.dept4}</li>
                </ol>
            }
            <hr/>
        </div>  
    )
};
export default Props;
