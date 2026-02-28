import React from "react";
import'./Table.css';
const Table=()=>{
    return(
        <>
        <center>
            <h1>Difference B/N State and Props</h1>
        <table>
            <tr className="mm">
                <th>PROPS</th>
                <th>STSTE</th>
            </tr>
            <tr className="mm">
                <td>The data is passed one components to other</td>
                <td>The data is passed within the components only</td>
            </tr>
            <tr className="mm">
                <td>another</td>
                <td>component</td>
                   </tr>
            <tr className="mm">
                <td>its is immutable(cannot be modified)</td>
                <td>its is mutable(can be modified)</td>
                   </tr>
            <tr className="mm">
                <td>Props can be used with state and function</td>
                <td>The state can be used only with state</td>
            </tr>
                <tr className="mm">
                <td>components</td>
                <td>components/class components (befour 16.0)</td>
            </tr>
                <tr className="mm">
                <td>Props are read-only</td>
                <td>The state is both read and write</td>
            </tr>
        </table>
        </center>
        </>
    )
}
export default Table