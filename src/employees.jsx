
let sally = 'Sally Smith'
let mark = 'Mark Martin'
let holly = 'Holly Unlikely'
//let amol = 'Amol Shookup'
let Robin='Robin Hood'
let kenedy='kenedy John'
const element = (
    <ul style={{'color':'blue', 'fontSize': '24px'}}>
        <li>{Robin}</li>
        <li>{sally}</li>
        <li>{mark}</li>
        <li>{holly}</li>
        <li>{kenedy}</li>
      
    </ul>
)
ReactDOM.render(element, document.getElementById('content'))