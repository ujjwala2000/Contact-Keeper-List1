import React from 'react'
import styles from '../styles/ContactForm.module.css'

function ContactForm()
{
    return(
        <form className={styles.formContainer}>
            <input type ="text" placeholder="Name" className={styles.inputField}/>
            <input type ="text" placeholder="Email id" className={styles.inputField}/>
            <input type ="text" placeholder="Phone No" className={styles.inputField}/>

            <button type='submit' className={styles.submitButton}
            >
                 Submit
            </button>
        </form>
    )
}

export default ContactForm;//Without this, React cannot render the component.
