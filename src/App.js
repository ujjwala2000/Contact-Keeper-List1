import styles from './styles/App.module.css';
import ContactForm from './components/ContactForm';
import ContactTable from './components/ContactTable';



function App() {

const [contacts, setContacts] = useState(()=>{
const savedContacts = localStorage.getItem('contacts');
if(savedContacts){
return JSON.parse(savedContacts)
}
return []
})

  return (
    <div className={styles.appContainer}>
      <h1 className={styles.heading}>Contact Keeper</h1>
      <input 
      type="text"
      placeholder='Search Contacts'
      className={styles.searchInput}
      />
      <div className={styles.mainContent}>
     <ContactForm />
     <ContactTable contacts={contacts}/>
     
     </div>

      
      
    </div>
  );
}

export default App;
