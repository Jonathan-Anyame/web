import { initialise, db } from './db.js'
initialise()
db.close()
console.log('Roomly database ready.')
