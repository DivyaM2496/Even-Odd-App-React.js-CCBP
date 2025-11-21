import {Component} from 'react'
import './index.css'

class EvenOddApp extends Component {
   state={number:0,text:'Even'}

   changeNumber=()=>{
    const randomNumber=Math.ceil(Math.random()*100)
    let typeOfNum
    if (randomNumber%2===0){
       typeOfNum='Even'
    }else{
      typeOfNum='Odd'
    }
    this.setState({number:randomNumber, text:typeOfNum})
   }

   
  render() {
    const{number,text}=this.state
    return (
      <div className="container">
        <div className="card">
          <h1 className="heading">
            Count {number}
          </h1>
          <p className="para1">Count is {text}</p>
          <button type="button" className="button" onClick={this.changeNumber}>
            Increment
          </button>
          <p className="para2">*Increase By Random Number Between 0 to 100</p>
        </div>
      </div>
    )
  }
}
export default EvenOddApp
