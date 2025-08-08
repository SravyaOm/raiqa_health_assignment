import React, { useState} from 'react';

function ListView({list}) {
    const [ascending, setAscending] = useState(true);

    const sortedList = [...list].sort((a,b) =>
        ascending ? a-b:b-a
    );

    const toggleSort = () => {
        setAscending(!ascending);
    };

    return (
        <div  className="list-section">
            <h3>List of Added Values</h3>
            <button onClick={toggleSort}>
                Sort {ascending ? 'Ascending':'Descending'}
            </button>
            <ul>
                {sortedList.map((item,index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>

        </div>
    );
}

export default ListView;


