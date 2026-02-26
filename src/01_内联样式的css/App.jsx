import React, { PureComponent } from 'react'

export class App extends PureComponent {
  constructor() {
    super()
    this.state = {
      size: 20
    }
  }
  addS() {
    this.setState({size: this.state.size + 10})
  }
  render() {
    const {size} = this.state
    return (
      <div>
        <button onClick={(e) => this.addS()}>+</button>
        <h2 style={{color: 'red', fontSize: `${size}px`}}>111</h2>
      </div>
    )
  }
}

export default App