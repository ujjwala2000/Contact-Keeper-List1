import React from 'react'
import styles from '../styles/ContactTable.module.css'
function ContactTable({contacts})
{
return (
<div className={styles. TableContainer}>
     <table className={styles.contactTable}>
         <thead>
            <tr>
               <th>Name</th>
               <th>Email</th>
               <th>Phone</th>
               <th>Actions</th>
</tr>
</thead>
<tbody>
    {
        
    }
    <tr>
        <td>Atul</td>
        <td>a@gmail.com</td>
        <td>7720908210</td>
        <td>
            <button
            className={styles.editButton}
            >
                Edit 
            </button>
            <button 
            className={styles.deleteButton}
            >
                Delete
            </button>
        </td>
    </tr>
</tbody>
</table>
</div>

)

}

export default ContactTable